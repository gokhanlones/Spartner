// Geminin olaylar arasındaki her saati için konumunu bulur ve o saat/konum için Open-Meteo'dan hava durumunu alır.
// Konum: limanda/demirde sabit; seyirde kayıtlı konumlardan, kayıt yoksa iki bilinen konum arasından zamana göre tahmin.
// Sonuç moves/<IMO>.weather.json dosyasında birikir; dolu saatler bir daha sorgulanmaz. Koordinat yazılmaz.
// MyShipTracking'e hiç istek atmaz.
// Kullanım: node scripts/weather.mjs <moves/IMO.json> <moves/IMO.raw.json> <moves/IMO.weather.json>
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const [movesPath, rawPath, outPath] = process.argv.slice(2);
if (!existsSync(movesPath)) { console.log('Hareket dosyası yok.'); process.exit(0); }
const H = 3600000, t = s => Date.parse(s) || 0;
const mv = JSON.parse(readFileSync(movesPath, 'utf8'));
const raw = rawPath && existsSync(rawPath) ? JSON.parse(readFileSync(rawPath, 'utf8')) : null;
let out = existsSync(outPath) ? JSON.parse(readFileSync(outPath, 'utf8')) : null;
// Sürüm 2: konum karaya düşmüyor, hava deniz hücresinden; eski kayıtlar bir kez yeniden hesaplanır
const VER = 2;
if (!out || out.v !== VER) out = { source: 'Open-Meteo', v: VER, hours: {} };
const calls = (mv.calls || []).filter(c => typeof c.lat === 'number' && typeof c.lng === 'number')
  .map(c => ({ a: t(c.arr), d: c.dep ? t(c.dep) : t(mv.to), lat: c.lat, lng: c.lng }));
if (!calls.length) { console.log('Konumlu olay yok.'); process.exit(0); }
// Bilinen konumlar: kayıtlı konumlar + olayların başı ve sonu
const known = [];
(raw && raw.track || []).forEach(p => { const tm = t(p.time); if (tm && typeof p.lat === 'number' && typeof p.lng === 'number') known.push({ t: tm, lat: p.lat, lng: p.lng }); });
(raw && raw.status_log || []).forEach(v => { const tm = t(v.received) || t(v.fetched); if (tm && typeof v.lat === 'number' && typeof v.lng === 'number') known.push({ t: tm, lat: v.lat, lng: v.lng }); });
calls.forEach(c => { known.push({ t: c.a, lat: c.lat, lng: c.lng }); known.push({ t: c.d, lat: c.lat, lng: c.lng }); });
known.sort((x, y) => x.t - y.t);
function posAt(h) {
  const c = calls.find(c => h >= c.a && h <= c.d);
  if (c) return { lat: c.lat, lng: c.lng };
  let b = null, a = null;
  for (const k of known) { if (k.t <= h) b = k; else { a = k; break; } }
  if (!b || !a) return null;
  const f = (h - b.t) / (a.t - b.t);
  return { lat: b.lat + (a.lat - b.lat) * f, lng: b.lng + (a.lng - b.lng) * f };
}
const first = Math.min(...calls.map(c => c.a)), last = t(mv.to);
const key = h => new Date(h).toISOString().slice(0, 13) + ':00Z';
const need = [];
for (let h = Math.ceil(first / H) * H; h <= last; h += H) {
  const k = key(h), cur = out.hours[k];
  if (cur && cur.t != null) continue;
  const p = posAt(h);
  if (p) need.push({ h, k, lat: +p.lat.toFixed(2), lng: +p.lng.toFixed(2) });
}
console.log('Hava durumu gereken saat:', need.length);
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Tahmini konum karaya düştüyse en yakın deniz noktasına kaydır (Open-Meteo yükseklik verisi: denizde 0)
async function elevations(pts) {
  const res = [];
  for (let i = 0; i < pts.length; i += 100) {
    const part = pts.slice(i, i + 100);
    const r = await fetch(`https://api.open-meteo.com/v1/elevation?latitude=${part.map(p => p.lat).join(',')}&longitude=${part.map(p => p.lng).join(',')}`);
    const j = r.ok ? await r.json() : {};
    (j.elevation || part.map(() => 0)).forEach(e => res.push(Number(e) || 0));
    await sleep(200);
  }
  return res;
}
const el = await elevations(need);
const onLand = need.filter((n, i) => el[i] > 0);
console.log('Karaya düşen konum:', onLand.length);
const ring = [];
for (const r of [0.05, 0.1, 0.2, 0.3, 0.5]) for (let a = 0; a < 360; a += 45) ring.push([r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)]);
for (const n of onLand) {
  const cands = ring.map(([dy, dx]) => ({ lat: +(n.lat + dy).toFixed(3), lng: +(n.lng + dx).toFixed(3) }));
  const ce = await elevations(cands);
  const k = ce.findIndex(e => e <= 0);
  if (k >= 0) { n.lat = cands[k].lat; n.lng = cands[k].lng; }
}
async function series(base, vars, day, pts, extra = '') {
  const u = `${base}?latitude=${pts.map(p => p.lat).join(',')}&longitude=${pts.map(p => p.lng).join(',')}&hourly=${vars}&start_date=${day}&end_date=${day}&timezone=GMT${extra}`;
  const r = await fetch(u);
  if (!r.ok) { console.log(base, r.status, (await r.text()).slice(0, 120)); return null; }
  const j = await r.json();
  return Array.isArray(j) ? j : [j];
}
// Gün gün, en fazla 50 konum bir istekte
const byDay = {};
need.forEach(n => (byDay[n.k.slice(0, 10)] ||= []).push(n));
let filled = 0;
for (const [day, list] of Object.entries(byDay)) {
  for (let i = 0; i < list.length; i += 50) {
    const pts = list.slice(i, i + 50);
    const wx = await series('https://api.open-meteo.com/v1/forecast', 'temperature_2m,wind_speed_10m,wind_direction_10m,pressure_msl,visibility', day, pts, '&wind_speed_unit=kn&cell_selection=sea')
      || await series('https://archive-api.open-meteo.com/v1/archive', 'temperature_2m,wind_speed_10m,wind_direction_10m,pressure_msl', day, pts, '&wind_speed_unit=kn&cell_selection=sea');
    await sleep(300);
    const sea = await series('https://marine-api.open-meteo.com/v1/marine', 'wave_height,wave_direction,wave_period', day, pts);
    await sleep(300);
    pts.forEach((p, j) => {
      const at = (res, v) => { const s = res && res[j] && res[j].hourly; if (!s || !s.time) return null; const ix = s.time.indexOf(p.k.slice(0, 16).replace('Z', '')); const x = ix < 0 || !s[v] ? null : s[v][ix]; return x == null ? null : x; };
      const rec = { t: at(wx, 'temperature_2m'), ws: at(wx, 'wind_speed_10m'), wdir: at(wx, 'wind_direction_10m'), p: at(wx, 'pressure_msl'), vis: at(wx, 'visibility'), wh: at(sea, 'wave_height'), wd: at(sea, 'wave_direction'), wp: at(sea, 'wave_period') };
      Object.keys(rec).forEach(k => rec[k] == null && delete rec[k]);
      if (Object.keys(rec).length) { out.hours[p.k] = rec; filled++; }
    });
  }
}
out.source = 'Open-Meteo';
out.v = VER;
out.hours = Object.fromEntries(Object.entries(out.hours).sort());
writeFileSync(outPath, JSON.stringify(out) + '\n');
console.log(`${filled} saat dolduruldu, toplam ${Object.keys(out.hours).length} saat.`);
