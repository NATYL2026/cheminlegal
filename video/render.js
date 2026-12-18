// Chemin Légal video renderer.
// Usage: node render.js scenes.json [landscape|portrait|both]
// Turns a list of scenes into MP4 files (1920x1080 and/or 1080x1920).
const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const { commons } = require('./image');

const FPS = 30;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// *words* become a yellow highlight that sweeps in; \n becomes a line break.
const rich = (s, d) => esc(s).replace(/\*([^*]+)\*/g, `<span class="hl" data-a="hl" data-d="${d}">$1</span>`).replace(/\n/g, '<br>');

const SCENES = {
  question: s => `
    <div class="label" data-a="up" data-d="0">${esc(s.label || 'VRAI OU FAUX ?')}</div>
    <div class="qgrid">
      ${s.message ? `<div class="phone" data-a="pop" data-d=".3"><div class="from">${esc(s.from || 'WhatsApp')}</div><div class="bubble">${esc(s.message)}</div></div>` : ''}
      <div class="qside">
        <div class="q" data-a="up" data-d="1.2">${rich(s.question, 1.6)}</div>
        <div class="cards">${(s.choices || ['Vrai', 'Faux']).map((c, i) => `<div class="card" data-a="pop" data-d="${2 + i * .35}">${esc(c)}</div>`).join('')}</div>
        ${s.note ? `<div class="note" data-a="up" data-d="3">${esc(s.note)}</div>` : ''}
      </div>
    </div>`,
  statement: s => `${s.label ? `<div class="label" data-a="up" data-d="0">${esc(s.label)}</div>` : ''}
    <div class="big center" data-a="up" data-d=".1">${rich(s.text, 1.3)}</div>`,
  fact: s => `
    <div class="label" data-a="up" data-d="0">${esc(s.label || '')}</div>
    <div class="datecard" data-a="left" data-d=".3"><div class="d">${esc(s.date || '')}</div><p>${rich(s.text, 1.2)}</p></div>
    ${s.sub ? `<div class="sub" data-a="up" data-d="1.8">${rich(s.sub, 2.4)}</div>` : ''}
    ${s.source ? `<div class="src">Source : ${esc(s.source)}</div>` : ''}`,
  list: s => `
    <div class="label" data-a="up" data-d="0">${esc(s.label || '')}</div>
    <h1 data-a="up" data-d=".2">${rich(s.title, .9)}</h1>
    <div class="items">${s.items.map((it, i) => `<div class="item ${it.ok ? 'good' : 'bad'}" data-a="pop" data-d="${1.4 + i * .7}"><span>${esc(it.text)}</span><span class="mark">${it.ok ? '✓' : '✕'}</span></div>`).join('')}</div>
    ${s.source ? `<div class="src">Source : ${esc(s.source)}</div>` : ''}`,
  photo: s => `
    <div class="photo" data-a="zoom" style="background-image:url('${esc(s.image)}')"></div>
    <div class="shade"></div>
    <div class="chap">CHEMIN LÉGAL&nbsp; <b>${esc(s.chapter || '')}</b></div>
    <div class="ptext" data-a="up" data-d=".4">${rich(s.text, 1.2)}</div>
    <div class="credit">${esc(s.credit || '')}</div>`,
  end: s => `
    <div class="logo" data-a="up" data-d="0"><svg width="110" height="110" viewBox="0 0 110 110"><path class="draw" data-a="draw" data-d=".2" pathLength="1" d="M20 95 C 40 60, 70 70, 60 40 S 75 15, 92 12"/><circle class="draw" data-a="draw" data-d=".8" pathLength="1" cx="92" cy="12" r="6"/></svg>Chemin Légal</div>
    <div class="big endbig" data-a="up" data-d=".5">${rich(s.text || "Nous ne demandons\njamais d'argent.", 99)}</div>
    <div class="foot">cheminlegal.com<br>Information générale, pas un conseil juridique.</div>`,
};

function page(video, fmt) {
  const W = fmt === 'portrait' ? 1080 : 1920, H = fmt === 'portrait' ? 1920 : 1080;
  let t = 0;
  const scenes = video.scenes.map(s => {
    const dur = s.dur || 5; const a = t; t += dur;
    const cls = s.type === 'end' ? 'end' : s.type === 'photo' ? 'dark' : '';
    return `<div class="scene ${s.type} ${cls}" data-a0="${a}" data-a1="${t}">${SCENES[s.type](s)}</div>`;
  }).join('');
  const html = `<!doctype html><html class="${fmt}"><head><meta charset="utf-8">
<link rel="stylesheet" href="file://${__dirname}/fonts/f.css"><link rel="stylesheet" href="file://${__dirname}/style.css">
<style>html,body{width:${W}px;height:${H}px}</style></head><body>${scenes}
<div class="brand">CHEMIN LÉGAL</div><script src="file://${__dirname}/anim.js"></script></body></html>`;
  return { html, W, H, total: t };
}

async function renderOne(file, fmt) {
  const video = JSON.parse(fs.readFileSync(file, 'utf8'));
  const base = path.resolve(path.dirname(file));
  const credits = [];
  for (const s of video.scenes) {
    if (s.commons) {           // an image picked by hand on Wikimedia Commons, by its exact file name
      const c = await commons(s.commons, path.join(base, 'images'));
      s.image = c.file; s.credit = s.credit || c.credit; credits.push(`${c.credit} · ${c.page}`);
    }
    if (s.image && !/^(file|data):/.test(s.image)) s.image = 'file://' + path.resolve(base, s.image);
  }
  if (credits.length) fs.writeFileSync(path.join(base, `${path.basename(file, '.json')}-credits.txt`), credits.join('\n') + '\n');
  const { html, W, H, total } = page(video, fmt);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cl-'));
  fs.writeFileSync(path.join(tmp, 'v.html'), html);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('file://' + path.join(tmp, 'v.html'));
  await p.evaluate(() => document.fonts.ready);
  const n = Math.round(total * FPS);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => render(t), i / FPS);
    await p.screenshot({ path: path.join(tmp, `f${String(i).padStart(5, '0')}.png`) });
  }
  await b.close();
  const out = path.join(base, `${path.basename(file, '.json')}-${fmt}.mp4`);
  const args = ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%05d.png')];
  if (video.audio) args.push('-i', path.resolve(base, video.audio), '-shortest');
  args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', out);
  execFileSync('ffmpeg', args);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`${out}  (${total.toFixed(1)} s)`);
}

(async () => {
  const [file, which = 'both'] = process.argv.slice(2);
  if (!file) { console.error('Usage: node render.js scenes.json [landscape|portrait|both]'); process.exit(1); }
  for (const fmt of which === 'both' ? ['landscape', 'portrait'] : [which]) await renderOne(file, fmt);
})();
