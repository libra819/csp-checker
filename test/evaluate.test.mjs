import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluatePolicy, Severity as S } from '../src/evaluate.js';
import { findingText, resolveLanguage, STRINGS } from '../src/i18n.js';
import { policiesFromHeaders, prettify, stripHeaderName } from '../src/policies.js';

const BAD = `script-src 'unsafe-inline' 'unsafe-eval' 'self' data: https://www.google.com
 http://www.google-analytics.com/gtm/js https://*.gstatic.com/feedback/ https://ajax.googleapis.com;
 style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.google.com;
 default-src 'self' * 127.0.0.1 https://[2a00:79e0:1b:2:b466:5fd9:dc72:f00e]/foobar;
 img-src https: data:; child-src data:; foobar-src 'foobar'; report-uri http://csp.example.com;`;
const GOOD = `script-src 'strict-dynamic' 'nonce-rAnd0m123' 'unsafe-inline' http: https:; object-src 'none';
 base-uri 'none'; require-trusted-types-for 'script'; report-uri https://csp.example.com;`;

const get = (r, name) => r.directives.find((d) => d.name === name);

// 預期值取自 csp-evaluator.withgoogle.com 對同一範例的實際輸出。
test('不安全範例的判定與官方網站一致', () => {
  const r = evaluatePolicy(BAD);
  assert.deepEqual(r.directives.map((d) => [d.name, d.severity]), [
    ['script-src', S.HIGH], ['style-src', S.NONE], ['default-src', S.HIGH], ['img-src', S.NONE],
    ['child-src', S.NONE], ['foobar-src', S.SYNTAX], ['report-uri', S.MEDIUM],
    ['require-trusted-types-for', S.INFO],
  ]);
  assert.deepEqual(get(r, 'script-src').values.map((v) => v.severity),
    [S.HIGH, S.MEDIUM_MAYBE, S.MEDIUM_MAYBE, S.HIGH, S.HIGH, S.HIGH, S.MEDIUM_MAYBE, S.HIGH]);
  assert.deepEqual(get(r, 'default-src').values.map((v) => v.severity), [S.NONE, S.HIGH, S.INFO, S.INFO]);
  assert.ok(get(r, 'require-trusted-types-for').missing);
});

test('安全範例全部通過', () => {
  const r = evaluatePolicy(GOOD);
  assert.equal(r.severity, S.NONE);
  assert.equal(r.directives.length, 5);
});

test('依 CSP 版本標示被忽略的值', () => {
  const ignored = (mode) => get(evaluatePolicy(GOOD, mode), 'script-src').values.filter((v) => v.ignored).map((v) => v.value);
  assert.deepEqual(ignored(3), ["'unsafe-inline'", 'http:', 'https:']);
  assert.deepEqual(ignored(2), ["'strict-dynamic'", "'unsafe-inline'"]);
  assert.ok(ignored(1).includes("'nonce-rAnd0m123'"));
  assert.ok(get(evaluatePolicy(GOOD, 2), 'require-trusted-types-for').ignored);
});

test('所有訊息都有中文翻譯', () => {
  const more = [
    "script-src 'nonce-a!' 'unsafe-hashes' self 'strict-dynamic'; object-src https://ajax.googleapis.com https://x.example",
    "script-src 'strict-dynamic' style-src; referrer x; reflected-xss x; disown-opener; prefetch-src x; img-src: x",
    "script-src 'nonce-rAnd0m123'", "img-src 'self'",
  ];
  for (const text of [BAD, GOOD, ...more]) {
    for (const mode of [1, 2, 3, 4]) {
      for (const d of evaluatePolicy(text, mode).directives) {
        for (const m of [...d.messages, ...d.values.flatMap((v) => v.messages)]) {
          assert.match(findingText(m.text, 'zh'), /[\u4e00-\u9fff]/, m.text);
          assert.doesNotMatch(findingText(m.text, 'en'), /[\u4e00-\u9fff]/);
        }
      }
    }
  }
});

test('標頭解析：逗號分隔、多個標頭、Report-Only', () => {
  assert.deepEqual(policiesFromHeaders([
    { name: 'Content-Security-Policy', value: "default-src 'self', script-src 'none'" },
    { name: 'content-security-policy-report-only', value: 'img-src *' },
    { name: 'Content-Type', value: 'text/html' },
  ]).map((p) => [p.text, p.reportOnly]), [["default-src 'self'", false], ["script-src 'none'", false], ['img-src *', true]]);
  assert.equal(stripHeaderName('Content-Security-Policy: a b'), 'a b');
  assert.equal(prettify('a  b;c d'), 'a b;\nc d;');
});

test('同一則訊息不會重複出現', () => {
  const value = get(evaluatePolicy(GOOD, 2), 'script-src').values.find((v) => v.value === "'unsafe-inline'");
  assert.equal(value.messages.length, 1);
});

test('語言：自動偵測、手動指定、兩種語言的字串齊全', () => {
  assert.deepEqual(['zh-TW', 'zh-CN', 'zh', 'en-US', 'ja'].map((l) => resolveLanguage('auto', l)), ['zh', 'zh', 'zh', 'en', 'en']);
  assert.equal(resolveLanguage('en', 'zh-TW'), 'en');
  assert.equal(resolveLanguage('zh', 'en-US'), 'zh');
  const shape = (o) => Object.entries(o).map(([k, v]) => [k, typeof v === 'object' ? shape(v) : typeof v]);
  assert.deepEqual(shape(STRINGS.en), shape(STRINGS.zh));
});
