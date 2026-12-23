import { translate } from './messages.js';

const plural = (n, noun) => `${n} ${noun}${n === 1 ? '' : 's'}`;

export const STRINGS = {
  zh: {
    title: 'CSP 檢測器',
    openTab: '在分頁中開啟',
    language: '語言',
    autoLanguage: '自動（系統語言）',
    policies: '偵測到的政策',
    sampleBad: '不安全範例',
    sampleGood: '安全範例',
    placeholder: '貼上 CSP，或以 http://、https:// 開頭的網址',
    version: 'CSP 版本',
    mode4: 'CSP 3（nonce 與向下相容檢查）',
    check: '檢查 CSP',
    copy: '複製報告',
    copied: '已複製',
    expandAll: '全部展開',
    collapseAll: '全部收合',
    reload: '重新載入頁面',
    header: 'HTTP 標頭',
    reportOnly: '（Report-Only）',
    missing: '（缺少）',
    noValue: '（沒有值）',
    separator: '、',
    noFindings: '沒有發現問題',
    reportTitle: (mode) => `CSP 檢測報告（${mode}）`,
    levels: {
      high: '高風險', syntax: '語法錯誤', medium: '中風險', 'high-maybe': '可能高風險', strict: '強化建議',
      'medium-maybe': '可能中風險', info: '資訊', ok: '通過', ignored: '此版本忽略',
    },
    multiple: '此頁有多條政策同時生效，資源必須通過每一條才會載入；以下逐條分析。',
    onlyReportOnly: '只有 Report-Only 政策：只回報違規，不會實際阻擋。',
    fetching: '正在讀取網址…',
    urlNoCsp: (status) => `此網址沒有設定 CSP（HTTP ${status}）。`,
    urlFailed: (message) => `無法讀取此網址：${message}`,
    tabClosed: '原本的分頁已關閉，仍可貼上 CSP 或網址來檢查。',
    unsupported: '此頁面無法讀取 CSP，可改為貼上 CSP 或網址。',
    needsReload: '尚未取得此頁的 HTTP 標頭，重新載入頁面後即可分析。',
    reloading: '正在重新載入…',
    noCsp: '此頁面沒有設定 CSP，無法藉此減輕 XSS 攻擊。',
    badgeNone: '無',
    tipNone: 'CSP 檢測器：此頁面沒有 CSP',
    tipReportOnly: 'CSP 檢測器：只有 Report-Only 政策，不會實際阻擋',
    tipHigh: (n) => `CSP 檢測器：${n} 個高風險項目`,
    tipOk: 'CSP 檢測器：沒有高風險項目',
  },
  en: {
    title: 'CSP Checker',
    openTab: 'Open in tab',
    language: 'Language',
    autoLanguage: 'Auto (system)',
    policies: 'Detected policies',
    sampleBad: 'Unsafe sample',
    sampleGood: 'Safe sample',
    placeholder: 'Paste a CSP, or a URL starting with http:// or https://',
    version: 'CSP version',
    mode4: 'CSP 3 (nonce + backward compatibility checks)',
    check: 'Check CSP',
    copy: 'Copy report',
    copied: 'Copied',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    reload: 'Reload page',
    header: 'HTTP header',
    reportOnly: ' (Report-Only)',
    missing: ' (missing)',
    noValue: '(no values)',
    separator: ', ',
    noFindings: 'No issues found',
    reportTitle: (mode) => `CSP report: ${mode}`,
    levels: {
      high: 'High', syntax: 'Syntax error', medium: 'Medium', 'high-maybe': 'Possible high', strict: 'Hardening',
      'medium-maybe': 'Possible medium', info: 'Info', ok: 'OK', ignored: 'Ignored',
    },
    multiple: 'This page enforces several policies, and a resource must pass all of them to load. Each one is evaluated separately.',
    onlyReportOnly: 'Report-Only policies only: violations are reported but nothing is blocked.',
    fetching: 'Fetching URL…',
    urlNoCsp: (status) => `This URL does not set a CSP (HTTP ${status}).`,
    urlFailed: (message) => `Could not fetch this URL: ${message}`,
    tabClosed: 'The original tab is closed. You can still paste a CSP or a URL to check.',
    unsupported: 'The CSP of this page cannot be read. Paste a CSP or a URL instead.',
    needsReload: 'The HTTP headers of this page have not been captured yet. Reload the page to analyze it.',
    reloading: 'Reloading…',
    noCsp: 'This page does not set a CSP, so it has no CSP protection against XSS.',
    badgeNone: '–',
    tipNone: 'CSP Checker: this page has no CSP',
    tipReportOnly: 'CSP Checker: Report-Only policies only, nothing is blocked',
    tipHigh: (n) => `CSP Checker: ${plural(n, 'high severity finding')}`,
    tipOk: 'CSP Checker: no high severity findings',
  },
};

/** 使用者選擇優先；'auto' 時跟隨瀏覽器介面語言（預設即系統語言），中文以外一律用英文。 */
export function resolveLanguage(preference, uiLanguage) {
  if (Object.hasOwn(STRINGS, preference)) return preference;
  return /^zh\b/i.test(uiLanguage) ? 'zh' : 'en';
}

export async function getPreference() {
  const { language = 'auto' } = await chrome.storage.local.get('language');
  return language;
}

export const currentLanguage = async () =>
  resolveLanguage(await getPreference(), chrome.i18n.getUILanguage());

export const findingText = (description, lang) =>
  (lang === 'zh' ? translate(description) : description.trim());
