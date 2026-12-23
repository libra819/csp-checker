import { evaluatePolicy, Severity } from './evaluate.js';
import { currentLanguage, STRINGS } from './i18n.js';
import { policiesFromHeaders, readTabMeta } from './policies.js';

const store = chrome.storage.session;
const pendingKey = (tabId) => `pending:${tabId}`;
const pageKey = (tabId) => `page:${tabId}`;
const historyKey = (tabId) => `history:${tabId}`;
const HISTORY_LIMIT = 10;
const noHash = (url) => url.split('#')[0];

// 依序處理事件，避免「收到標頭」與「頁面切換」的非同步讀寫互相穿插。
let queue = Promise.resolve();
const enqueue = (task) => { queue = queue.then(task).catch(console.error); };

const filter = { urls: ['http://*/*', 'https://*/*'], types: ['main_frame'] };

// 用 onResponseStarted 而非 onHeadersReceived：它也涵蓋快取回應，且 304 時會給完整標頭。
chrome.webRequest.onResponseStarted.addListener((details) => {
  if (details.tabId < 0 || details.documentLifecycle === 'prerender') return;
  enqueue(() => store.set({
    [pendingKey(details.tabId)]: {
      url: details.url,
      policies: policiesFromHeaders(details.responseHeaders ?? []),
    },
  }));
}, filter, ['responseHeaders']);

// 頁面真正切換後才採用標頭，因此下載、204 或取消的導覽不會蓋掉目前頁面的結果。
// 另外依 documentId 保留最近幾頁：按「上一頁」從 bfcache 還原時不會有新的網路回應。
chrome.webNavigation.onCommitted.addListener(({ tabId, frameId, url, documentId }) => {
  if (frameId !== 0) return;
  enqueue(async () => {
    const keys = { pending: pendingKey(tabId), page: pageKey(tabId), history: historyKey(tabId) };
    const saved = await store.get(Object.values(keys));
    const pending = saved[keys.pending];
    const history = saved[keys.history] ?? [];
    const restored = history.find((h) => h.documentId === documentId);
    const fresh = pending && noHash(pending.url) === noHash(url) ? { ...pending, documentId } : undefined;
    const page = restored ?? fresh;

    await store.remove([keys.pending, keys.page]);
    if (!page) return;
    await store.set({
      [keys.page]: page,
      [keys.history]: [page, ...history.filter((h) => h !== restored)].slice(0, HISTORY_LIMIT),
    });
    if (restored) await showBadge(tabId, [...page.policies, ...await readTabMeta(tabId)]);
  });
});

chrome.webNavigation.onDOMContentLoaded.addListener(({ tabId, frameId }) => {
  if (frameId !== 0) return;
  enqueue(async () => {
    const page = (await store.get(pageKey(tabId)))[pageKey(tabId)];
    if (page) await showBadge(tabId, [...page.policies, ...await readTabMeta(tabId)]);
  });
});

chrome.tabs.onRemoved.addListener((tabId) => {
  enqueue(() => store.remove([pendingKey(tabId), pageKey(tabId), historyKey(tabId)]));
});

// 切換語言後，更新所有已分析分頁的徽章。
chrome.storage.local.onChanged.addListener(({ language }) => {
  if (!language) return;
  enqueue(async () => {
    for (const [key, page] of Object.entries(await store.get())) {
      if (!key.startsWith('page:')) continue;
      const tabId = Number(key.slice('page:'.length));
      await showBadge(tabId, [...page.policies, ...await readTabMeta(tabId)]);
    }
  });
});

function badgeFor(policies, t) {
  const enforced = policies.filter((p) => !p.reportOnly);
  if (!enforced.length) {
    return policies.length
      ? ['RO', '#5f6368', t.tipReportOnly]
      : [t.badgeNone, '#5f6368', t.tipNone];
  }
  // 多條政策會同時生效，所以以高風險項目最少的那條代表整頁。
  const high = Math.min(...enforced.map((p) => evaluatePolicy(p.text).counts[Severity.HIGH] ?? 0));
  return high
    ? [String(high), '#c5221f', t.tipHigh(high)]
    : ['✓', '#188038', t.tipOk];
}

async function showBadge(tabId, policies) {
  const [text, color, title] = badgeFor(policies, STRINGS[await currentLanguage()]);
  try {
    await chrome.action.setBadgeBackgroundColor({ tabId, color });
    await chrome.action.setBadgeTextColor({ tabId, color: '#ffffff' });
    await chrome.action.setBadgeText({ tabId, text });
    await chrome.action.setTitle({ tabId, title });
  } catch {
    // 分頁已在分析途中關閉。
  }
}
