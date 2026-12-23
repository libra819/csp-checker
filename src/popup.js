import { evaluatePolicy, LEVELS, IGNORED, Severity } from './evaluate.js';
import {
  findingText, getPreference, resolveLanguage, STRINGS,
} from './i18n.js';
import {
  metaContents, policiesFromHeaders, policiesFromMeta, prettify, readTabMeta, stripHeaderName,
} from './policies.js';

// 與 csp-evaluator.withgoogle.com 相同的兩個範例。
const SAMPLE_BAD = `script-src 'unsafe-inline' 'unsafe-eval' 'self' data: https://www.google.com http://www.google-analytics.com/gtm/js https://*.gstatic.com/feedback/ https://ajax.googleapis.com;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.google.com;
default-src 'self' * 127.0.0.1 https://[2a00:79e0:1b:2:b466:5fd9:dc72:f00e]/foobar;
img-src https: data:;
child-src data:;
foobar-src 'foobar';
report-uri http://csp.example.com;`;
const SAMPLE_GOOD = `script-src 'strict-dynamic' 'nonce-rAnd0m123' 'unsafe-inline' http: https:;
object-src 'none';
base-uri 'none';
require-trusted-types-for 'script';
report-uri https://csp.example.com;`;

const $ = (id) => document.getElementById(id);
const input = $('input');
let tab;
let lastResult;
let awaitingReload = false;
let lang;
let t;
let notice;
let shownPolicies = [];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** 訊息以「語言 → 文字」的函式保存，切換語言時才能重新產生。 */
function notify(render, canReload = false) {
  notice = render;
  const text = render?.(t) ?? '';
  $('notice').hidden = !text;
  $('notice').firstElementChild.textContent = text;
  $('reload').hidden = !canReload;
}

const levelOf = (item) =>
  (item.ignored && item.severity === Severity.NONE ? IGNORED : LEVELS[item.severity]);

function levelTag(item) {
  const level = levelOf(item);
  return el('span', `level ${level === IGNORED ? 'is-ignored' : level}`, t.levels[level]);
}

function messageNodes(item) {
  return item.messages.map((m) => {
    const node = el('p', 'message', findingText(m.text, lang));
    if (lang !== 'en') node.title = m.text;
    return node;
  });
}

function renderDirective(directive) {
  const details = el('details');
  const summary = el('summary', directive.ignored ? 'ignored' : '');
  const name = el('span', 'name', directive.name);
  if (directive.missing) name.append(el('span', 'missing', t.missing));
  summary.append(levelTag(directive), name, ...messageNodes(directive));
  details.append(summary);

  const body = el('div');
  for (const value of directive.values) {
    const row = el('div', value.ignored ? 'value ignored' : 'value');
    row.append(levelTag(value), el('code', '', value.value), ...messageNodes(value));
    body.append(row);
  }
  if (!directive.values.length && !directive.missing) body.append(el('div', 'missing', t.noValue));
  details.append(body);
  details.open = directive.severity < Severity.INFO;
  return details;
}

function summarize({ counts }) {
  const parts = Object.entries(LEVELS)
    .filter(([severity]) => Number(severity) !== Severity.NONE && counts[severity])
    .map(([severity, level]) => `${t.levels[level]} ${counts[severity]}`);
  return parts.length ? parts.join(t.separator) : t.noFindings;
}

function evaluateInput() {
  const text = stripHeaderName(input.value);
  $('results').hidden = !text.trim();
  if (!text.trim()) return;
  lastResult = evaluatePolicy(text, Number($('mode').value));
  renderResults();
}

function renderResults() {
  $('summary').textContent = summarize(lastResult);
  $('list').replaceChildren(...lastResult.directives.map(renderDirective));
  updateToggle();
}

const allDetails = () => [...document.querySelectorAll('#list details')];
function updateToggle() {
  $('toggle').textContent = allDetails().every((d) => d.open) ? t.collapseAll : t.expandAll;
}

function selectPolicy(button, policy) {
  for (const b of $('policies').children) b.setAttribute('aria-pressed', String(b === button));
  input.value = prettify(policy.text);
  evaluateInput();
}

function clearSelection() {
  for (const b of $('policies').children) b.setAttribute('aria-pressed', 'false');
}

function labelPolicies() {
  [...$('policies').children].forEach((button, i) => {
    const { source, reportOnly } = shownPolicies[i];
    button.textContent = `${i + 1}. ${source === 'meta' ? '<meta>' : t.header}${reportOnly ? t.reportOnly : ''}`;
  });
}

function showPolicies(policies) {
  shownPolicies = policies;
  const buttons = policies.map((policy) => {
    const button = el('button');
    button.type = 'button';
    button.addEventListener('click', () => selectPolicy(button, policy));
    return button;
  });
  $('policies').replaceChildren(...buttons);
  labelPolicies();
  if (!policies.length) {
    input.value = '';
    evaluateInput();
    return;
  }
  const first = Math.max(0, policies.findIndex((p) => !p.reportOnly));
  selectPolicy(buttons[first], policies[first]);

  const notes = [];
  if (policies.filter((p) => !p.reportOnly).length > 1) notes.push('multiple');
  if (policies.every((p) => p.reportOnly)) notes.push('onlyReportOnly');
  notify((s) => notes.map((key) => s[key]).join(' '));
}

async function loadFromUrl(url) {
  notify((s) => s.fetching);
  try {
    // 不帶 Cookie，避免以使用者的登入身分發出請求。
    const response = await fetch(url, { credentials: 'omit', cache: 'no-store' });
    const headers = [...response.headers].map(([name, value]) => ({ name, value }));
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
    const policies = [...policiesFromHeaders(headers), ...policiesFromMeta(metaContents(doc))];
    $('page-url').textContent = response.url;
    if (policies.length) {
      showPolicies(policies);
    } else {
      $('policies').replaceChildren();
      $('results').hidden = true;
      notify((s) => s.urlNoCsp(response.status));
    }
  } catch (error) {
    $('results').hidden = true;
    notify((s) => s.urlFailed(error.message));
  }
}

async function check() {
  const text = input.value.trim();
  if (/^https?:\/\/\S+$/i.test(text)) await loadFromUrl(text);
  else evaluateInput();
}

async function loadFromTab() {
  const tabId = Number(new URLSearchParams(location.search).get('tab'));
  document.body.classList.toggle('full', Boolean(tabId));
  try {
    tab = tabId ? await chrome.tabs.get(tabId) : (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
  } catch {
    return notify((s) => s.tabClosed);
  }
  if (!/^https?:/.test(tab?.url ?? '')) {
    return notify((s) => s.unsupported);
  }
  $('page-url').textContent = tab.url;

  const key = `page:${tab.id}`;
  const page = (await chrome.storage.session.get(key))[key];
  const meta = await readTabMeta(tab.id);
  if (!page || new URL(page.url).origin !== new URL(tab.url).origin) {
    showPolicies(meta);
    return notify((s) => s.needsReload, true);
  }
  const policies = [...page.policies, ...meta];
  showPolicies(policies);
  if (!policies.length) notify((s) => s.noCsp);
}

function reportText() {
  const lines = [t.reportTitle($('mode').selectedOptions[0].text), summarize(lastResult)];
  for (const d of lastResult.directives) {
    lines.push('', `[${t.levels[levelOf(d)]}] ${d.name}${d.missing ? t.missing : ''}`);
    for (const m of d.messages) lines.push(`  ${findingText(m.text, lang)}`);
    for (const v of d.values) {
      lines.push(`  - [${t.levels[levelOf(v)]}] ${v.value}`);
      for (const m of v.messages) lines.push(`      ${findingText(m.text, lang)}`);
    }
  }
  return lines.join('\n');
}

function useSample(text) {
  clearSelection();
  notify();
  input.value = text;
  evaluateInput();
}

$('check').addEventListener('click', check);
$('mode').addEventListener('change', evaluateIfPolicy);
function evaluateIfPolicy() {
  if (!/^\s*https?:\/\//i.test(input.value)) evaluateInput();
}
input.addEventListener('input', clearSelection);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) check();
});
$('sample-bad').addEventListener('click', () => useSample(SAMPLE_BAD));
$('sample-good').addEventListener('click', () => useSample(SAMPLE_GOOD));
$('toggle').addEventListener('click', () => {
  const open = !allDetails().every((d) => d.open);
  for (const d of allDetails()) d.open = open;
  updateToggle();
});
$('list').addEventListener('toggle', updateToggle, true);
$('copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText(reportText());
  $('copy').textContent = t.copied;
  setTimeout(() => { $('copy').textContent = t.copy; }, 1500);
});
$('open-tab').addEventListener('click', () => {
  chrome.tabs.create({ url: `popup.html?tab=${tab?.id ?? ''}` });
});
$('reload').addEventListener('click', async () => {
  awaitingReload = true;
  notify((s) => s.reloading);
  await chrome.tabs.reload(tab.id);
});
// 結果寫入與「載入完成」的先後順序不固定，所以兩者都要觸發更新。
chrome.storage.session.onChanged.addListener((changes) => {
  if (awaitingReload && changes[`page:${tab.id}`]?.newValue) {
    awaitingReload = false;
    loadFromTab();
  }
});
chrome.tabs.onUpdated.addListener((id, info) => {
  if (awaitingReload && id === tab.id && info.status === 'complete') loadFromTab();
});

function applyLanguage(preference) {
  lang = resolveLanguage(preference, chrome.i18n.getUILanguage());
  t = STRINGS[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  document.title = t.title;
  $('language').value = preference;
  for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = t[node.dataset.i18n];
  for (const attr of ['aria-label', 'placeholder']) {
    for (const node of document.querySelectorAll(`[data-i18n-${attr}]`)) {
      node.setAttribute(attr, t[node.getAttribute(`data-i18n-${attr}`)]);
    }
  }
}

$('language').addEventListener('change', async () => {
  const preference = $('language').value;
  applyLanguage(preference);
  labelPolicies();
  notify(notice, !$('reload').hidden);
  if (!$('results').hidden) {
    const open = allDetails().map((d) => d.open);
    renderResults();
    allDetails().forEach((d, i) => { d.open = open[i]; });
    updateToggle();
  }
  await chrome.storage.local.set({ language: preference });
});

applyLanguage(await getPreference());
loadFromTab();
