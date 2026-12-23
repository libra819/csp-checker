const HEADERS = {
  'content-security-policy': false,
  'content-security-policy-report-only': true,
};

// 一個標頭可用逗號夾帶多條政策，瀏覽器會各自獨立套用。
const split = (value) => value.split(',').map((s) => s.trim()).filter(Boolean);

/** @param {{name: string, value?: string}[]} headers */
export function policiesFromHeaders(headers) {
  return headers.flatMap(({ name, value }) => {
    const reportOnly = HEADERS[name.toLowerCase()];
    if (reportOnly === undefined || !value) return [];
    return split(value).map((text) => ({ source: 'header', reportOnly, text }));
  });
}

export const policiesFromMeta = (contents) =>
  contents.flatMap(split).map((text) => ({ source: 'meta', reportOnly: false, text }));

export function metaContents(doc) {
  return [...doc.querySelectorAll('head meta[http-equiv="content-security-policy" i]')]
    .map((m) => m.getAttribute('content') ?? '');
}

/** 讀取分頁中的 <meta> 政策；無法注入的頁面（例如商店頁）回傳空陣列。 */
export async function readTabMeta(tabId) {
  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId },
      // 會被序列化後注入頁面，不能引用外部變數。
      func: () => [...document.querySelectorAll('head meta[http-equiv="content-security-policy" i]')]
        .map((m) => m.getAttribute('content') ?? ''),
    });
    return policiesFromMeta(result ?? []);
  } catch {
    return [];
  }
}

/** 去掉貼上時一併帶入的標頭名稱。 */
export const stripHeaderName = (text) =>
  text.replace(/^\s*content-security-policy(-report-only)?\s*:\s*/i, '');

/** 把政策排成一個指示詞一行，方便閱讀。 */
export const prettify = (text) =>
  text.split(';').map((s) => s.trim().replace(/\s+/g, ' ')).filter(Boolean).map((s) => `${s};`).join('\n');
