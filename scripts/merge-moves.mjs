// Yeni çekilen 20 günlük veriyi uygulamanın okuduğu dosyayla birleştirir.
// Yeni pencereden önceki uğraklar korunur, pencere içi yeni veriyle değişir.
// Demir yerlerinin adı (near) ve ülke kodu (cc) eski kayıttan taşınır.
// Kullanım: node scripts/merge-moves.mjs <yeni.json> <uygulama/moves/IMO.json>
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const [newPath, appPath] = process.argv.slice(2);
if (!existsSync(newPath)) { console.log('Yeni veri yok, dosya değişmedi.'); process.exit(0); }
const nw = JSON.parse(readFileSync(newPath, 'utf8'));
if (!nw.complete || !Array.isArray(nw.calls)) { console.log('Çekim eksik kaldı, dosya değişmedi.'); process.exit(0); }
const old = existsSync(appPath) ? JSON.parse(readFileSync(appPath, 'utf8')) : null;
const t = s => Date.parse(s) || 0;
const from = t(nw.from);
const km = (a, b) => { const r = x => x * Math.PI / 180, dl = r(b.lat - a.lat), dn = r(b.lng - a.lng); const h = Math.sin(dl / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dn / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
const oldCalls = old ? old.calls || [] : [];
// Eski kayıtlardan demir adı ve ülke kodunu, aynı zamana denk gelen ya da 15 km yakındaki demirden al
nw.calls.forEach(c => {
  if (c.kind !== 'anchor' || (c.near && c.cc)) return;
  const a = t(c.arr), d = c.dep ? t(c.dep) : Infinity;
  const m = oldCalls.find(o => o.kind === 'anchor' && (o.near || o.cc) && t(o.arr) < d && (o.dep ? t(o.dep) : Infinity) > a)
    || oldCalls.find(o => o.kind === 'anchor' && (o.near || o.cc) && typeof o.lat === 'number' && typeof c.lat === 'number' && km(o, c) < 15);
  if (m) { if (!c.near && m.near) c.near = m.near; if (!c.cc && m.cc) c.cc = m.cc; }
});
// Pencerenin başında kesilen durak: eski kayıttaki gerçek varış saatini kullan
nw.calls.forEach(c => {
  if (t(c.arr) - from > 2 * 3600e3) return;
  const m = oldCalls.find(o => (o.kind || '') === (c.kind || '') && t(o.arr) < t(c.arr) && (o.dep ? t(o.dep) : Infinity) > from);
  if (m) c.arr = m.arr;
});
// Limanlar: eski kayıttaki konum ve ülke kodunu aynı limana taşı
nw.calls.forEach(c => {
  if (c.kind === 'anchor' || !c.port) return;
  const m = oldCalls.find(o => o.port === c.port);
  if (m) ['lat', 'lng', 'cc'].forEach(k => { if (c[k] == null && m[k] != null) c[k] = m[k]; });
});
const keep = oldCalls.filter(o => (o.dep ? t(o.dep) : t(o.arr)) <= from && !nw.calls.some(c => c.arr === o.arr));
const calls = keep.concat(nw.calls).sort((a, b) => t(a.arr) - t(b.arr));
const gaps = (old && old.gaps || []).filter(g => t(g.to) <= from).concat(nw.gaps || []);
const out = Object.assign({}, nw, { from: old && t(old.from) && t(old.from) < from ? old.from : nw.from, gaps, calls });
const txt = JSON.stringify(out, null, 2) + '\n';
if (old && JSON.stringify(old, null, 2) + '\n' === txt) { console.log('Değişiklik yok.'); process.exit(0); }
writeFileSync(appPath, txt);
console.log(`${keep.length} eski + ${nw.calls.length} yeni kayıt yazıldı.`);
