// csp_evaluator 的英文訊息 → 繁體中文。沒有對應時直接顯示英文原文。
const RULES = [
  [/^unsafe-inline is ignored if a nonce or a hash is present/, () => "已有 nonce 或 hash，因此 'unsafe-inline' 會被忽略（CSP2 以上）。"],
  [/^Because of strict-dynamic this entry is ignored/, () => "因為使用了 'strict-dynamic'，此項目在 CSP3 以上會被忽略。"],
  [/^'unsafe-inline' allows/, () => "'unsafe-inline' 允許執行不安全的頁內腳本與事件處理器。"],
  [/^'unsafe-hashes', while safer/, () => "'unsafe-hashes' 雖比 'unsafe-inline' 安全，但只要雜湊值列在 CSP 中，仍可執行頁內腳本與事件處理器。可以的話請改寫，不要使用頁內腳本。"],
  [/^'unsafe-eval' allows/, () => "'unsafe-eval' 允許執行被注入 eval() 等 DOM API 的程式碼。"],
  [/^(\S+) URI in (\S+) allows the execution/, (m) => `${m[2]} 中的 ${m[1]} URI 允許執行不安全的腳本。`],
  [/^(\S+) should not allow '\*' as source/, (m) => `${m[1]} 不應允許 '*' 作為來源。`],
  [/^Missing object-src/, () => "缺少 object-src，攻擊者可注入能執行 JavaScript 的外掛。能否設為 'none'？"],
  [/^script-src directive is missing/, () => '缺少 script-src 指示詞。'],
  [/^Missing base-uri/, () => "缺少 base-uri，攻擊者可注入 base 標籤，把所有相對（腳本）網址導向自己控制的網域。能否設為 'none' 或 'self'？"],
  [/^'self' can be problematic/, () => "若網站上有 JSONP、AngularJS 或使用者上傳的檔案，'self' 可能有問題。"],
  [/^(\S+) is known to host( JSONP endpoints)?( and)?( Angular libraries)? which allow/, (m) =>
    `已知 ${m[1]} 提供${[m[2] && ' JSONP 端點', m[4] && ' Angular 函式庫'].filter(Boolean).join('與')}，可用來繞過此 CSP。`],
  [/^No bypass found/, () => '未發現已知的繞過方式；請確認此網址不提供 JSONP 回應或 Angular 函式庫。'],
  [/^(\S+) is known to host Flash/, (m) => `已知 ${m[1]} 存有可用來繞過此 CSP 的 Flash 檔案。`],
  [/^Can you restrict object-src/, () => "能否將 object-src 限制為只有 'none'？"],
  [/^(\S+) directive allows localhost/, (m) => `${m[1]} 允許 localhost 作為來源，正式環境請務必移除。`],
  [/^(\S+) directive has an IP-Address as source: (\S+)/, (m) => `${m[1]} 使用 IP 位址作為來源：${m[2]}（瀏覽器會忽略）。`],
  [/^reflected-xss is deprecated/, () => 'reflected-xss 自 CSP2 起已淘汰，請改用 X-XSS-Protection 標頭。'],
  [/^referrer is deprecated/, () => 'referrer 自 CSP2 起已淘汰，請改用 Referrer-Policy 標頭。'],
  [/^disown-opener is deprecated/, () => 'disown-opener 自 CSP3 起已淘汰，請改用 Cross-Origin-Opener-Policy 標頭。'],
  [/^prefetch-src is deprecated/, () => 'prefetch-src 自 CSP3 起已淘汰，隨時可能失效。'],
  [/^Nonces should be at least/, () => 'nonce 長度至少應為 8 個字元。'],
  [/^Nonces should only use/, () => 'nonce 只應使用 base64 字元集。'],
  [/^Use HTTPS to send/, () => '請使用 HTTPS 傳送違規報告。'],
  [/^Allow only resources downloaded over HTTPS/, () => '請只允許透過 HTTPS 下載的資源。'],
  [/^Host allowlists can frequently/, () => "主機白名單經常可被繞過，建議改用 'strict-dynamic' 搭配 nonce 或 hash。"],
  [/^'strict-dynamic' without/, () => "只有 'strict-dynamic' 而沒有 nonce 或 hash，會封鎖所有腳本。"],
  [/^Consider adding 'unsafe-inline'/, () => "建議加上 'unsafe-inline' 以相容舊版瀏覽器（支援 nonce/hash 的瀏覽器會忽略它）。"],
  [/^Consider adding https: and http:/, () => "建議加上 https: 與 http: 以相容舊版瀏覽器（支援 'strict-dynamic' 的瀏覽器會忽略它們）。"],
  [/^Consider requiring Trusted Types/, () => "建議強制使用 Trusted Types 以防堵 DOM XSS 注入點：在政策中加入 require-trusted-types-for 'script'。"],
  [/^CSP directives don't end with a colon/, () => 'CSP 指示詞結尾不應有冒號。'],
  [/^Directive "(.+)" is not a known/, (m) => `「${m[1]}」不是已知的 CSP 指示詞。`],
  [/^Did you forget the semicolon\? "(.+)" seems/, (m) => `是否漏了分號？「${m[1]}」看起來是指示詞，而不是值。`],
  [/^Did you forget to surround "(.+)" with/, (m) => `是否忘了用單引號包住「${m[1]}」？`],
  [/^(.+) seems to be an invalid CSP keyword/, (m) => `${m[1]} 似乎是無效的 CSP 關鍵字。`],
];

export function translate(description) {
  for (const [pattern, render] of RULES) {
    const match = description.match(pattern);
    if (match) return render(match);
  }
  return description;
}
