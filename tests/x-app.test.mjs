// 規格（使用者 2026-12-26 20:15）：從 X 打開時，它的按鈕和貼文面板會蓋住底部 142px，頁面底部要留 150px；其他瀏覽器照舊。
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const s = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
test('有 X 的那一段，頁面底部留 150px', () => {
  assert.match(s, /<script id="x-app">[^]*TwitterAndroid\|Twitter for i[^]*<\/script>/);
  assert.match(s, /\.in-x body\{padding-bottom:150px\}/);
  assert.ok(s.indexOf('id="x-app"') < s.indexOf('<body'));
});
