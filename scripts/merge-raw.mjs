// Ham yanıtları moves/<IMO>.raw.json dosyasında biriktirir. Hiçbir alan atılmaz.
// Gemi sorgusunun her günkü yanıtı status_log'a eklenir (varış yeri, ETA, hız, rüzgâr vb. günlük kayıt).
// Konum kayıtları ve liman olayları yeni pencereden öncekiler korunarak birleştirilir.
// Kullanım: node scripts/merge-raw.mjs <yeni.raw.json> <moves/IMO.raw.json>
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const [newPath, appPath] = process.argv.slice(2);
if (!existsSync(newPath)) { console.log('Yeni ham veri yok.'); process.exit(0); }
const nw = JSON.parse(readFileSync(newPath, 'utf8'));
const old = existsSync(appPath) ? JSON.parse(readFileSync(appPath, 'utf8')) : {};
const t = s => Date.parse(s) || 0;
const from = t(nw.from);
const key = e => [e.event, e.time_utc, e.port_id ?? e.port_name].join('|');
const newCalls = new Set((nw.port_calls || []).map(key));
const port_calls = (old.port_calls || []).filter(e => t(e.time_utc) < from && !newCalls.has(key(e))).concat(nw.port_calls || []);
const track = (old.track || []).filter(p => t(p.time) < from).concat(nw.track || []);
const status_log = (old.status_log || []).concat([{ fetched: nw.fetched, ...nw.vessel }]);
const out = { imo: nw.imo, source: nw.source, first: old.first || nw.from, fetched: nw.fetched, vessel: nw.vessel, port_calls, track, status_log };
writeFileSync(appPath, JSON.stringify(out) + '\n');
console.log(`Ham veri: ${port_calls.length} liman olayı, ${track.length} konum, ${status_log.length} günlük durum.`);
