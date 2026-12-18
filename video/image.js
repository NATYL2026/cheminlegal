// Downloads one Wikimedia Commons file chosen by name, checks its licence and returns its credit.
// Usage: node image.js "File:Name.jpg" [out-dir]
// Used by render.js for scenes with "commons": "File:...". Nothing is searched: the file is picked by hand.
const fs = require('fs'), path = require('path');
const UA = 'ChemiLegalVideoTool/0.1 (https://cheminlegal.com)';
const OK = /^(public domain|pd|cc0|cc by(-sa)?( \d\.\d)?)/i;

const sleep = ms => new Promise(r => setTimeout(r, ms));
// Wikimedia rate-limits busy addresses (HTTP 429): wait and try again, a few times.
async function get(url) {
  for (let i = 0, wait = 10; ; i++, wait *= 2) {
    const r = await fetch(url, { headers: { 'User-Agent': UA, 'Api-User-Agent': UA } });
    if (r.status !== 429 || i === 4) return r;
    const after = Number(r.headers.get('retry-after')) || wait;
    console.error(`Wikimedia asks to slow down, retrying in ${after} s`);
    await sleep(after * 1000);
  }
}

async function commons(title, outDir) {
  title = title.startsWith('File:') ? title : 'File:' + title;
  const api = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', titles: title,
    prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: '1920',
  });
  const cache = path.join(outDir, title.slice(5).replace(/[^\w.-]+/g, '_').slice(-80) + '.json');
  if (fs.existsSync(cache)) return JSON.parse(fs.readFileSync(cache, 'utf8'));
  const r = await get(api);
  if (!r.ok) throw new Error(`Commons API ${r.status} for ${title}`);
  const page = (await r.json()).query.pages[0];
  if (page.missing) throw new Error(`Not found on Commons: ${title}`);
  const info = page.imageinfo[0];
  const meta = Object.fromEntries(Object.entries(info.extmetadata || {}).map(([k, v]) => [k, String(v.value || '')]));
  const licence = meta.LicenseShortName || '';
  if (!OK.test(licence) || /\b(NC|ND)\b/.test(licence)) throw new Error(`Licence not allowed for ${title}: "${licence}"`);
  const strip = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const author = strip(meta.Artist || '') || 'auteur inconnu';
  // Same file, served from upload.wikimedia.org (thumb.wikimedia.org is an alias for thumbnails).
  const url = (info.thumburl || info.url).replace('://thumb.wikimedia.org/', '://upload.wikimedia.org/').split('?')[0];
  const name = title.slice(5).replace(/[^\w.-]+/g, '_').slice(-80);
  const dest = path.join(outDir, name);
  if (!fs.existsSync(dest)) {
    const img = await get(url);
    const type = img.headers.get('content-type') || '';
    if (!img.ok || !type.startsWith('image/')) throw new Error(`Download failed for ${title}: ${img.status} ${type}`);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(dest, Buffer.from(await img.arrayBuffer()));
  }
  const out = { file: dest, credit: `Photo : ${author} · ${licence} · Wikimedia Commons`, licence, page: `https://commons.wikimedia.org/wiki/${encodeURIComponent(title)}` };
  fs.writeFileSync(cache, JSON.stringify(out, null, 2));
  return out;
}

module.exports = { commons };
if (require.main === module) {
  const [t, out = 'images'] = process.argv.slice(2);
  commons(t, out).then(r => console.log(JSON.stringify(r, null, 2))).catch(e => { console.error(e.message); process.exit(1); });
}
