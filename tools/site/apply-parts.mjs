#!/usr/bin/env node
// 各ページの <!-- parts:nav --> と <!-- parts:foot --> の間を tools/site/parts.mjs の内容で入れ替える。
// 使い方: node tools/site/apply-parts.mjs（ブログは tools/blog/build.mjs が作るので対象外）
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {nav, foot} from './parts.mjs';
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../site/tk-creative.org');
const opts = {
  'drone-filming.html': { cta: 'contact.html?service=drone', ctaLabel: '撮影を依頼する', contact: 'contact.html?service=drone' },
  'contact.html': { cta: 'mailto:contact@tk-creative.org', ctaLabel: 'メールする' },
  'pricing.html': { cta: 'contact.html', ctaLabel: '相談する' },
  'surf-school-drone.html': { cta: 'contact.html?service=surf-school-drone', ctaLabel: '導入を相談する', contact: 'contact.html?service=surf-school-drone' },
  'web-subscription.html': { cta: '#free', ctaLabel: '無料の構成案', contact: 'contact.html?service=web-subscription' },
  'web-apply.html': { cta: 'contact.html?service=web-subscription', contact: 'contact.html?service=web-subscription' },
  'web-hearing.html': { cta: 'contact.html?service=web-subscription', contact: 'contact.html?service=web-subscription' },
  'web-terms.html': { cta: 'contact.html?service=web-subscription', contact: 'contact.html?service=web-subscription' },
  'service-ai.html': { cta: 'contact.html?service=ai', contact: 'contact.html?service=ai' },
};
let n = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
  const p = path.join(dir, f), s = fs.readFileSync(p, 'utf8'); const o = { ...(opts[f] || {}), current: f };
  const swap = (t, name, html) => t.replace(new RegExp(`<!-- parts:${name} -->[\\s\\S]*?<!-- /parts:${name} -->`), () => `<!-- parts:${name} -->\n${html}\n<!-- /parts:${name} -->`);
  const r = swap(swap(s, 'nav', nav('', o)), 'foot', foot('', o));
  if (r !== s) { fs.writeFileSync(p, r); n++; }
}
console.log(`ヘッダーとフッターを ${n} ページに入れました`);
