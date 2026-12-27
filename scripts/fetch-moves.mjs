// MyShipTracking'den bir geminin son günlerdeki liman uğraklarını çekip moves/<IMO>.json olarak yazar.
// Anahtar yalnızca GitHub Actions gizli değişkeninden (MST_API_KEY) okunur; hiçbir yere yazılmaz.
import { writeFileSync, mkdirSync } from 'node:fs';

const key = process.env.MST_API_KEY;
const imo = String(process.env.IMO || '').replace(/\D/g, '');
const days = Math.min(Math.max(parseInt(process.env.DAYS || '20', 10) || 20, 1), 90);
if (!key) { console.error('MST_API_KEY gizli değişkeni tanımlı değil.'); process.exit(1); }
if (imo.length !== 7) { console.error('IMO 7 haneli olmalı.'); process.exit(1); }

const API = 'https://api.myshiptracking.com/api/v2';
async function get(path) {
  const r = await fetch(API + path, { headers: { 'x-api-key': key } });
  const body = await r.json().catch(() => ({}));
  console.log(path.split('?')[0], r.status, 'kredi:', r.headers.get('x-credit-charged') || 0);
  if (!r.ok || body.status === 'error') { console.error(body.code || '', body.message || ''); process.exit(1); }
  return body.data;
}

const vessel = await get(`/vessel?imo=${imo}`);
const v = Array.isArray(vessel) ? vessel[0] : vessel;
if (!v || !v.mmsi) { console.error('Gemi bulunamadı.'); process.exit(1); }

const to = new Date(), from = new Date(to - days * 86400000);
const events = (await get(`/port/calls?mmsi=${v.mmsi}&days=${days}`)) || [];

// Varış ve ayrılış olaylarını liman uğraklarına çevir
const calls = [];
events
  .map(e => ({ ev: String(e.event || '').toUpperCase(), t: e.time_utc, port: e.port_name, unloco: e.unloco }))
  .filter(e => e.t)
  .sort((a, b) => Date.parse(a.t) - Date.parse(b.t))
  .forEach(e => {
    const open = calls.length && !calls[calls.length - 1].dep && calls[calls.length - 1].port === e.port ? calls[calls.length - 1] : null;
    if (e.ev === 'ARRIVAL') calls.push({ port: e.port, unloco: e.unloco || undefined, arr: e.t });
    else if (e.ev === 'DEPARTURE') {
      if (open) open.dep = e.t;
      else calls.push({ port: e.port, unloco: e.unloco || undefined, arr: from.toISOString(), dep: e.t });
    }
  });

mkdirSync('moves', { recursive: true });
const out = { imo, mmsi: String(v.mmsi), vessel: v.vessel_name, source: 'MyShipTracking', from: from.toISOString(), to: to.toISOString(), calls };
writeFileSync(`moves/${imo}.json`, JSON.stringify(out, null, 2) + '\n');
console.log(`${calls.length} liman uğrağı yazıldı: moves/${imo}.json`);
