import { CspEvaluator, DEFAULT_CHECKS, STRICTCSP_CHECKS } from 'csp_evaluator/dist/evaluator.js';
import { CspParser } from 'csp_evaluator/dist/parser.js';
import { Severity } from 'csp_evaluator/dist/finding.js';

export { Severity };

// 與 csp-evaluator.withgoogle.com 的選單相同：4 = CSP3 再加上 strict CSP / 向下相容檢查。
export const STRICT_MODE = 4;

// 風險等級代號；顯示文字在 i18n.js。
export const LEVELS = {
  [Severity.HIGH]: 'high',
  [Severity.SYNTAX]: 'syntax',
  [Severity.MEDIUM]: 'medium',
  [Severity.HIGH_MAYBE]: 'high-maybe',
  [Severity.STRICT_CSP]: 'strict',
  [Severity.MEDIUM_MAYBE]: 'medium-maybe',
  [Severity.INFO]: 'info',
  [Severity.NONE]: 'ok',
};
export const IGNORED = 'ignored';

const worst = (findings) => findings.reduce((s, f) => Math.min(s, f.severity), Severity.NONE);

const toMessage = (f) => ({ severity: f.severity, text: f.description });

/** 分析一條政策，回傳依指示詞整理好的結果。 */
export function evaluatePolicy(text, mode = STRICT_MODE) {
  const version = Math.min(mode, 3);
  const parsed = new CspParser(text).csp;
  const effective = parsed.getEffectiveCsp(version);
  // 核心會對 script-src、-attr、-elem 各檢查一次，三者落在同一指示詞時會產生重複項目。
  const findings = new CspEvaluator(parsed, version)
    .evaluate(mode === STRICT_MODE ? STRICTCSP_CHECKS : [], DEFAULT_CHECKS)
    .filter((f, i, all) => all.findIndex((other) => other.equals(f)) === i);

  const names = Object.keys(parsed.directives);
  const missing = [...new Set(findings.map((f) => f.directive))].filter((d) => !names.includes(d));

  const directives = [...names, ...missing].map((name) => {
    const own = findings.filter((f) => f.directive === name);
    const kept = effective.directives[name];
    const values = (parsed.directives[name] ?? []).map((value) => {
      const hits = own.filter((f) => f.value === value);
      return {
        value,
        severity: worst(hits),
        ignored: !kept?.includes(value),
        messages: hits.map(toMessage),
      };
    });
    return {
      name,
      missing: !names.includes(name),
      ignored: names.includes(name) && !kept,
      severity: worst(own),
      messages: own.filter((f) => !f.value).map(toMessage),
      values,
    };
  });

  const counts = {};
  for (const f of findings) counts[f.severity] = (counts[f.severity] ?? 0) + 1;
  return { directives, counts, severity: worst(findings) };
}
