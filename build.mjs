import { build } from 'esbuild';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { crc32, deflateSync } from 'node:zlib';

const out = 'extension';
await rm(out, { recursive: true, force: true });
await mkdir(`${out}/icons`, { recursive: true });

await build({
  entryPoints: ['src/background.js', 'src/popup.js'],
  outdir: out, bundle: true, format: 'esm', target: 'chrome123', charset: 'utf8',
});
for (const f of ['manifest.json', 'popup.html', 'popup.css']) await cp(`src/${f}`, `${out}/${f}`);
// Chrome 的中文介面只有 zh-TW 與 zh-CN，兩者共用同一份字串。
for (const [from, to] of [['en', 'en'], ['zh', 'zh_TW'], ['zh', 'zh_CN']]) {
  await cp(`src/_locales/${from}`, `${out}/_locales/${to}`, { recursive: true });
}
await cp('node_modules/csp_evaluator/LICENSE', `${out}/LICENSE.csp_evaluator.txt`);
for (const size of [16, 32, 48, 128]) await writeFile(`${out}/icons/${size}.png`, icon(size));

/** 盾牌加勾勾的圖示，以 4x4 超取樣反鋸齒。 */
function icon(size) {
  const inShield = (x, y) => {
    const half = y < 0.5 ? 0.4 : 0.4 * Math.sqrt(Math.max(0, 1 - ((y - 0.5) / 0.46) ** 2));
    return y > 0.06 && y < 0.96 && Math.abs(x - 0.5) < half;
  };
  const near = (x, y, [ax, ay], [bx, by]) => {
    const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
    return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) < 0.065;
  };
  const inCheck = (x, y) => near(x, y, [0.31, 0.5], [0.45, 0.64]) || near(x, y, [0.45, 0.64], [0.7, 0.35]);

  const rows = [];
  for (let py = 0; py < size; py++) {
    const row = Buffer.alloc(1 + size * 4);
    for (let px = 0; px < size; px++) {
      let shield = 0;
      let check = 0;
      for (let s = 0; s < 16; s++) {
        const x = (px + ((s % 4) + 0.5) / 4) / size;
        const y = (py + (Math.floor(s / 4) + 0.5) / 4) / size;
        if (inShield(x, y)) { shield++; if (inCheck(x, y)) check++; }
      }
      const mix = shield ? check / shield : 0;
      row.set([57, 73, 171].map((c) => Math.round(c + (255 - c) * mix)), 1 + px * 4);
      row[4 + px * 4] = Math.round((shield / 16) * 255);
    }
    rows.push(row);
  }
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const len = Buffer.alloc(4);
    const crc = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    crc.writeUInt32BE(crc32(body));
    return Buffer.concat([len, body, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr.set([8, 6], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.concat(rows))), chunk('IEND', Buffer.alloc(0)),
  ]);
}
