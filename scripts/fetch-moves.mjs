// MyShipTracking'den bir geminin son günlerdeki liman uğraklarını ve demir beklemelerini çekip moves/<IMO>.json olarak yazar.
// Anahtar yalnızca GitHub Actions gizli değişkeninden (MST_API_KEY) okunur; hiçbir yere yazılmaz.
import { writeFileSync, mkdirSync } from 'node:fs';

const key = process.env.MST_API_KEY;
const imo = String(process.env.IMO || '').replace(/\D/g, '');
const days = Math.min(Math.max(parseInt(process.env.DAYS || '20', 10) || 20, 1), 90);
if (!key) { console.error('MST_API_KEY gizli değişkeni tanımlı değil.'); process.exit(1); }
if (imo.length !== 7) { console.error('IMO 7 haneli olmalı.'); process.exit(1); }

const API = 'https://api.myshiptracking.com/api/v2';
const H = 3600000;
let credits = 0;
async function get(path, optional) {
  const r = await fetch(API + path, { headers: { 'x-api-key': key } });
  const body = await r.json().catch(() => ({}));
  const c = Number(r.headers.get('x-credit-charged') || 0); credits += c;
  console.log(path.split('?')[0], r.status, 'kredi:', c, body.code || '');
  if (!r.ok || body.status === 'error') {
    if (optional) return null;
    console.error(body.code || '', body.message || ''); process.exit(1);
  }
  return body.data;
}
const iso = ms => new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z');
const ms = s => { const t = Date.parse(s); return isNaN(t) ? null : t; };

// 0) Kalan kredi (ücretsiz)
const acct = await get('/account/info', true);
const startCoins = acct ? Number(acct.available_coins) : null;
console.log('Kalan kredi:', startCoins, 'bitiş:', acct && acct.expire_date);
// Kredi azaldıysa hiçbir şey yazmadan dur; eldeki veri olduğu gibi kalır
const MIN = Number(process.env.MIN_CREDITS || 0);
if (MIN && startCoins != null && startCoins < MIN) { console.log(`Kredi ${MIN}'in altında, çekim yapılmadı.`); process.exit(0); }
const BUDGET = Math.min(Number(process.env.MAX_CREDITS || 1200), startCoins == null ? 1200 : Math.max(0, startCoins - 50));

// 1) Gemi ve güncel durumu (şu anki liman, son liman)
const vessel = await get(`/vessel?imo=${imo}&response=extended`);
const v = Array.isArray(vessel) ? vessel[0] : vessel;
if (!v || !v.mmsi) { console.error('Gemi bulunamadı.'); process.exit(1); }
const to = Date.now(), from = to - days * 86400000;

// 2) Liman olayları (varış / ayrılış)
const events = (await get(`/port/calls?mmsi=${v.mmsi}&days=${days}`, true)) || [];
const calls = [];
events
  .map(e => ({ ev: String(e.event || '').toUpperCase(), t: ms(e.time_utc), port: e.port_name, unloco: e.unloco }))
  .filter(e => e.t)
  .sort((a, b) => a.t - b.t)
  .forEach(e => {
    const last = calls[calls.length - 1];
    const open = last && last.d === null && last.port === e.port ? last : null;
    if (e.ev === 'ARRIVAL') calls.push({ port: e.port, unloco: e.unloco, a: e.t, d: null });
    else if (e.ev === 'DEPARTURE') { if (open) open.d = e.t; else calls.push({ port: e.port, unloco: e.unloco, a: from, d: e.t }); }
  });
// Kapanmamış varışlar: sonrasında başka bir uğrak varsa, o uğraktan önce bitmiş say
calls.forEach((c, i) => { if (c.d === null && calls[i + 1]) c.d = calls[i + 1].a; });

// Son liman ve şu anki liman bilgisi listede yoksa ekle
const near = (c, t) => Math.abs(c - t) < 12 * H;
const lpDep = ms(v.last_port_dep_utc);
if (v.last_port && lpDep && lpDep > from && !calls.some(c => c.port === v.last_port && c.d && near(c.d, lpDep)))
  calls.push({ port: v.last_port, unloco: v.last_port_unloco, a: from, d: lpDep, guessArr: true });

// 3) Hız kayıtları: limanın dışında uzun süre durduysa demirde say
const pts = [];
const TG = Math.min(Math.max(parseInt(process.env.TIMEGROUP || '1', 10) || 1, 1), 60);
let capped = false;
const rawTrack = []; // sorgunun döndürdüğü kayıtlar, tüm alanlarıyla
async function trackWindow(s, e) {
  if (credits >= BUDGET) { capped = true; return; }
  const d = (await get(`/vessel/track?mmsi=${v.mmsi}&fromdate=${iso(s)}&todate=${iso(e)}&timegroup=${TG}`, true)) || [];
  // Deneme anahtarında bir istek en fazla 100 kayıt döner: dolduysa pencereyi ikiye bölüp yeniden iste
  if (d.length >= 100 && e - s > 10 * 60000) { const m = s + Math.floor((e - s) / 2); await trackWindow(s, m); await trackWindow(m, e); return; }
  rawTrack.push(...d);
  d.forEach(p => { const t = ms(p.time); if (t) pts.push({ t, sp: Number(p.speed), lat: p.lat, lng: p.lng }); });
}
for (let s = from; s < to; s += 86400000) await trackWindow(s, Math.min(s + 86400000, to));
pts.sort((a, b) => a.t - b.t);
for (let i = pts.length - 1; i > 0; i--) if (pts[i].t === pts[i - 1].t) pts.splice(i, 1);
// Şu anki liman: varış saati yoksa son hareketten sonrası sayılır
const cpArr = ms(v.current_port_arr_utc);
if (v.current_port && !calls.some(c => c.port === v.current_port && c.d === null)) {
  const lastMove = [...pts].reverse().find(p => p.sp >= 1);
  calls.push({ port: v.current_port, unloco: v.current_port_unloco, a: cpArr && cpArr > from ? cpArr : (lastMove ? lastMove.t : from), d: null });
}
const inPort = t => calls.some(c => t >= c.a - H && t <= (c.d === null ? to : c.d) + H);
// Duran kayıtlar: hız 1 knotun altında ve liman dışında. Arada kayıt olmasa da iki ucu duruyorsa (en çok 72 saat) beklemenin sürdüğü sayılır.
const anchors = [];
let run = null;
const flush = () => { if (run && run.e - run.s >= 6 * H) anchors.push({ port: '', kind: 'anchor', a: run.s, d: run.e }); run = null; };
pts.forEach(p => {
  const still = p.sp < 1 && !inPort(p.t);
  if (still) { if (run && p.t - run.e <= 72 * H) run.e = p.t; else { flush(); run = { s: p.t, e: p.t }; } }
  else flush();
});
flush();
for (let i = anchors.length - 1; i > 0; i--) if (anchors[i].a - anchors[i - 1].d <= 6 * H) { anchors[i - 1].d = anchors[i].d; anchors.splice(i, 1); }
// Durduktan sonra kayıt kesilip gemi hareket hâlinde yeniden görünürse: kalkış, yeniden görüldüğü yere olan mesafe ve hızdan tahmin edilir
const nm = (a, b) => { const R = 3440.065, r = x => x * Math.PI / 180, dl = r(b.lat - a.lat), dn = r(b.lng - a.lng); const h = Math.sin(dl / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
anchors.forEach(a => {
  const after = pts.filter(p => p.t > a.d);
  const i = after.findIndex(p => p.sp >= 3);
  if (i < 0) return;
  const slow = after.slice(0, i), mv = after[i], lastSlow = slow.length ? slow[slow.length - 1] : pts.filter(p => p.t <= a.d).pop();
  if (!lastSlow || mv.t - lastSlow.t <= 6 * H || calls.some(c => c.a > a.d && c.a < mv.t)) return;
  let dep = mv.t;
  if (typeof lastSlow.lat === 'number' && typeof mv.lat === 'number' && mv.sp > 0) dep = mv.t - nm(lastSlow, mv) / mv.sp * H;
  a.d = Math.round(Math.max(lastSlow.t, dep));
});
// Demir yerinin ortalama konumu (konum kaydı varsa)
anchors.forEach(a => { const q = pts.filter(p => p.t >= a.a && p.t <= a.d && typeof p.lat === 'number'); if (q.length) { a.lat = +(q.reduce((x, p) => x + p.lat, 0) / q.length).toFixed(3); a.lng = +(q.reduce((x, p) => x + p.lng, 0) / q.length).toFixed(3); } });
// Kayıt olmayan aralıklar (6 saatten uzun, liman ve demir dışında): bilinmiyor olarak ayrı yazılır
const covered = calls.map(c => [c.a, c.d === null ? to : c.d]).concat(anchors.map(a => [a.a, a.d]));
const gaps = [];
const edges = [from].concat(pts.map(p => p.t), [to]);
for (let i = 1; i < edges.length; i++) {
  let s = edges[i - 1], e = edges[i];
  if (e - s <= 6 * H) continue;
  // Liman ve demir sürelerini aralıktan çıkar
  let parts = [[s, e]];
  covered.forEach(([cs, ce]) => { parts = parts.flatMap(([a, b]) => ce <= a || cs >= b ? [[a, b]] : [[a, Math.max(a, cs)], [Math.min(b, ce), b]].filter(([x, y]) => y - x > 0)); });
  parts.filter(([a, b]) => b - a > 6 * H).forEach(([a, b]) => gaps.push({ from: iso(a), to: iso(b) }));
}
// Gemi şu an duruyorsa ve son demir kaydı sona yakınsa, demir devam ediyor say
const lastA = anchors[anchors.length - 1];
if (lastA && to - lastA.d < 3 * H && Number(v.speed) < 1 && !v.current_port) lastA.d = null;
// Demirden hemen sonra (12 saat içinde) aynı yere yanaşma varsa demir yerine o limanın adını ver
anchors.forEach(a => { const nx = calls.find(c => c.a >= (a.d || to) && c.a - (a.d || to) < 12 * H); if (nx) { a.port = nx.port; if (nx.unloco) a.cc = String(nx.unloco).slice(0, 2); } });

const all = calls.concat(anchors).sort((x, y) => x.a - y.a).map(c => {
  const o = { port: c.port || '', arr: iso(c.a) };
  if (c.d !== null) o.dep = iso(c.d);
  if (c.kind) o.kind = c.kind;
  if (c.unloco) o.unloco = c.unloco;
  if (c.cc) o.cc = c.cc;
  if (c.lat != null) { o.lat = c.lat; o.lng = c.lng; }
  return o;
});

const OUT = process.env.OUT_DIR || 'moves';
mkdirSync(OUT, { recursive: true });
// Sıradaki varış: ekibin AIS'e girdiği ETA, yoksa kaynağın sıradaki liman tahmini. Gemi limandaysa yazılmaz.
const etaMs = ms(v.eta) || ms(v.next_port_eta_utc);
const lastPt = pts[pts.length - 1] || {};
const next = !v.current_port && etaMs && etaMs > to - 6 * H
  ? { place: v.next_port || v.destination || '', unloco: v.next_port_unloco || '', dest: v.destination || '', eta: iso(etaMs), lng: typeof lastPt.lng === 'number' ? lastPt.lng : null }
  : null;
// Adı bilinmeyen demir yeri, geminin bildirdiği varış yerine ETA'dan en fazla 12 saat sapmayla vardıysa o yerin adını alır
const destPlace = v.next_port || '', destCc = v.next_port_unloco ? String(v.next_port_unloco).slice(0, 2) : '';
if (destPlace && etaMs) all.forEach(c => {
  if (c.kind === 'anchor' && !c.near && Math.abs((ms(c.arr) || 0) - etaMs) <= 12 * H) { c.near = destPlace; if (!c.cc && destCc) c.cc = destCc; }
});
const out = { imo, mmsi: String(v.mmsi), vessel: v.vessel_name, source: 'MyShipTracking', from: iso(from), to: iso(to), points: pts.length, complete: !capped, gaps, calls: all };
if (next && next.place) out.next = next;
writeFileSync(`${OUT}/${imo}.json`, JSON.stringify(out, null, 2) + '\n');
// Ham yanıtlar: gemi sorgusu, liman olayları ve konum kayıtları hiçbir alanı atılmadan
const seenT = new Set();
const track = rawTrack.filter(p => !seenT.has(p.time) && seenT.add(p.time)).sort((x, y) => (ms(x.time) || 0) - (ms(y.time) || 0));
writeFileSync(`${OUT}/${imo}.raw.json`, JSON.stringify({ imo, source: 'MyShipTracking', fetched: iso(to), from: iso(from), to: iso(to), complete: !capped, vessel: v, port_calls: events, track }) + '\n');
writeFileSync(`${OUT}/${imo}.track.json`, JSON.stringify({ imo, from: iso(from), to: iso(to), fields: ['time', 'speed', 'lat', 'lng'], points: pts.map(p => [iso(p.t), p.sp, p.lat ?? null, p.lng ?? null]) }) + '\n');
console.log(`${calls.length} liman, ${anchors.length} demir, ${pts.length} konum kaydı; harcanan kredi ${credits}${capped ? ' (kredi sınırında durdu)' : ''}`);
console.log('Durum:', JSON.stringify({ speed: v.speed, nav_status: v.nav_status, current_port: v.current_port || null, last_port: v.last_port || null, last_port_dep_utc: v.last_port_dep_utc || null, next_port: v.next_port || null, destination: v.destination || null, eta: v.eta || null, next_port_eta_utc: v.next_port_eta_utc || null }));
