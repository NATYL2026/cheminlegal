// Drives every element with data-a (animation) and data-d (delay in seconds, from its scene's start).
const cl = x => Math.max(0, Math.min(1, x));
const ease = x => 1 - Math.pow(1 - cl(x), 3);
const back = x => { x = cl(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const scenes = [...document.querySelectorAll('.scene')].map(el => ({
  el, a: +el.dataset.a0, b: +el.dataset.a1,
  parts: [...el.querySelectorAll('[data-a]')].map(e => ({ e, k: e.dataset.a, d: +(e.dataset.d || 0) })),
}));
const brand = document.querySelector('.brand');
window.render = t => {
  for (const s of scenes) {
    const on = cl((t - s.a) / .35) * cl((s.b - t) / .35);
    s.el.style.opacity = on;
    s.el.style.visibility = on > 0 ? 'visible' : 'hidden';
    if (!on) continue;
    const l = t - s.a;
    for (const { e, k, d } of s.parts) {
      const x = l - d;
      if (k === 'up') { e.style.opacity = ease(x / .5); e.style.transform = `translateY(${(1 - ease(x / .7)) * 40}px)`; }
      else if (k === 'left') { e.style.opacity = ease(x / .5); e.style.transform = `translateX(${(1 - ease(x / .7)) * -80}px)`; }
      else if (k === 'pop') { e.style.transform = `scale(${back(x / .5)})`; }
      else if (k === 'hl') { e.style.setProperty('--p', ease(x / .5)); }
      else if (k === 'draw') { e.style.strokeDasharray = 1; e.style.strokeDashoffset = 1 - ease(x / .9); }
      else if (k === 'zoom') { e.style.transform = `scale(${1.04 + l * .012})`; }
    }
    if (brand) brand.style.opacity = s.el.classList.contains('end') || s.el.classList.contains('dark') ? 0 : 1;
  }
};
render(0);
