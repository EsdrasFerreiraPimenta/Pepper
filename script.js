{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = matchMedia('(max-width: 820px)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
// Write a style only when it changes: rewriting it every frame makes the browser recalculate for nothing.
const written = new WeakMap();
const put = (el, name, value) => {
  let seen = written.get(el);
  if (!seen) written.set(el, seen = {});
  if (seen[name] === value) return;
  seen[name] = value;
  name.startsWith('--') ? el.style.setProperty(name, value) : (el.style[name] = value);
};
const { t: tr, onChange } = window.BFI_LANG;

// ---------- Navigation ----------
const toggle = $('#menu-toggle'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); toggle.setAttribute('aria-label', tr(open ? 'Close navigation' : 'Open navigation')); };
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });

// ---------- Hero layers ----------
// box: position in the 2616 x 1640 scene. depth: parallax strength. out: direction it flies on scroll. from: entrance offset.
const layers = [
  { id: 'shirt',   box: [880, 0, 1080],     r: 1.048, depth: .35,  out: [10, -34, 4],    from: ['0', '-60%', '6deg'],     d: .15, t: 6,   label: 'Apparel', at: [.5, .4] },
  { id: 'bag',     box: [1690, 300, 900],   r: 1.055, depth: .6,   out: [60, -22, 14],   from: ['70%', '-20%', '18deg'],  d: .4,  t: 5.2, label: 'Leather goods', at: [.55, .6] },
  { id: 'perfume', box: [1370, 680, 420],   r: 1.464, depth: .75,  out: [22, -46, 18],   from: ['0', '-120%', '24deg'],   d: .5,  t: 5.4, label: 'Perfume', at: [.4, .35], suspect: true, marks: [[.5, .15], [.5, .62]] },
  { id: 'shoe',    box: [60, 420, 1360],    r: .801,  depth: .95,  out: [-52, -18, -20], from: ['-80%', '10%', '-28deg'], d: .6,  t: 4.6, label: 'Footwear', at: [.5, .45], suspect: true, marks: [[.66, .08], [.5, .9]] },
  { id: 'cap',     box: [1870, 1010, 730],  r: .703,  depth: 1.1,  out: [52, 26, 26],    from: ['90%', '40%', '30deg'],   d: .8,  t: 5.6, label: 'Headwear', at: [.5, .5], suspect: true, marks: [[.62, .4], [.72, .74]] },
  { id: 'watch',   box: [1580, 950, 420],   r: 1.521, depth: 1.35, out: [14, 48, -40],   from: ['0', '120%', '-40deg'],   d: .95, t: 4.2, label: 'Watch', at: [.5, .5] },
  { id: 'glasses', box: [820, 1240, 600],   r: .43,   depth: 1.6,  out: [-30, 46, 30],   from: ['-20%', '180%', '20deg'], d: 1.1, t: 4.9, label: 'Eyewear', at: [.3, .5] },
  { id: 'tag',     box: [1150, 1290, 520],  r: .564,  depth: 1.9,  out: [-4, 62, -16],   from: ['0', '0', '0'],           d: 0,   t: 1,   label: '' },
];
const hero = $('.hero'), heroPin = $('.hero-pin'), copy = $('.hero-copy'), stage = $('#stage'), stageX = $('#stage-x'), xray = $('#xray'), lens = $('#lens'), lensText = $('b', lens);
const pct = (n, of) => n / of * 100 + '%';
// Natural pixel sizes, so the browser can pick the small file on small screens.
const NATURAL = {shirt: [776, 813], bag: [732, 772], perfume: [481, 704], shoe: [777, 623], cap: [832, 585], watch: [486, 739], glasses: [690, 296], tag: [590, 333]};
for (const [host, suffix] of [[stage, ''], [stageX, '-x']]) for (const l of layers) {
  const el = document.createElement('div'), inner = document.createElement('div'), img = document.createElement('img');
  el.className = `layer ${l.id}`;
  el.style.cssText = `--ix:${l.from[0]};--iy:${l.from[1]};--ir:${l.from[2]};--d:${l.d}s;--t:${l.t}s`;
  if (l.suspect) el.classList.add('suspect');
  const [w, h] = NATURAL[l.id], base = `assets/img/${l.id}${suffix}`;
  Object.assign(img, { alt: '', draggable: false, width: w, height: h, fetchPriority: 'low' });   // the headline comes first
  img.sizes = `(max-width: 820px) ${Math.round(l.box[2] / 14)}vw, ${Math.round(l.box[2] / 2616 * 65)}vw`;
  const set = `${base}-sm.webp ${Math.round(w * .55)}w, ${base}.webp ${w}w`;
  if (suffix) { img.dataset.srcset = set; img.dataset.src = `${base}.webp`; }   // the inspection view waits for the lens
  else { img.srcset = set; img.src = `${base}.webp`; }
  inner.append(img);
  for (const [x, y] of (suffix && l.marks) || []) {
    const mark = document.createElement('i');
    mark.className = 'mark';
    mark.style.left = `${x * 100}%`; mark.style.top = `${y * 100}%`;
    inner.append(mark);
  }
  el.append(inner);
  host.append(el);
  (l.els ||= []).push(el);
}
const loadXray = () => $$('img[data-src]', stageX).forEach(img => {
  img.srcset = img.dataset.srcset; img.src = img.dataset.src;
  delete img.dataset.src; delete img.dataset.srcset;
});

// Each screen shape has its own scene: item boxes.
const SCENES = {
  wide: {
    w: 2616, h: 1640, boxes: Object.fromEntries(layers.map(l => [l.id, l.box])),
  },
  tall: {
    w: 1500, h: 1290,
    boxes: { shirt: [420, 0, 660], bag: [905, 330, 590], perfume: [735, 560, 250], shoe: [0, 340, 820], cap: [1010, 815, 480], watch: [755, 745, 260], glasses: [150, 915, 400], tag: [420, 985, 350] },
  },
};
let scene;
function layout() {
  const next = SCENES[small.matches ? 'tall' : 'wide'];
  if (next !== scene) {
    scene = next;
    for (const l of layers) {
      l.box = scene.boxes[l.id];
      for (const el of l.els) Object.assign(el.style, { left: pct(l.box[0], scene.w), top: pct(l.box[1], scene.h), width: pct(l.box[2], scene.w) });
    }
    for (const s of [stage, stageX]) s.style.aspectRatio = `${scene.w} / ${scene.h}`;
  }
  // On phones the scene takes exactly the room left under the text, never cropped.
  if (small.matches) {
    const top = copy.offsetTop + copy.offsetHeight + 10, H = heroPin.clientHeight, W = heroPin.clientWidth;
    const width = Math.min(W - 12, Math.max(200, H - top - 14) * scene.w / scene.h);
    const height = width * scene.h / scene.w;
    heroPin.style.setProperty('--mw', width + 'px');
    heroPin.style.setProperty('--ml', (W - width) / 2 + 'px');
    heroPin.style.setProperty('--mt', top + Math.max(0, H - top - 14 - height) / 2 + 'px');
  }
}
addEventListener('resize', layout);
document.fonts?.ready.then(layout);
layout();

const ptr = { x: 0, y: 0, tx: 0, ty: 0, last: -1e9 };          // -0.5..0.5, parallax
const loupe = { x: innerWidth * .7, y: innerHeight * .5, r: 0 };
heroPin.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' && e.pressure === 0) return;
  const b = heroPin.getBoundingClientRect();
  ptr.tx = e.clientX / b.width - .5; ptr.ty = (e.clientY - b.top) / b.height - .5;
  ptr.mx = e.clientX; ptr.my = e.clientY - b.top; ptr.last = performance.now();
});
heroPin.addEventListener('pointerleave', () => { ptr.last = -1e9; ptr.tx = ptr.ty = 0; });

let verdictNow = '';
// Alpha maps let the lens report the product really under it, not just its rectangle.
const SIZE = 64;
for (const l of layers) {
  const img = l.els[0].querySelector('img');
  const read = () => {
    const c = document.createElement('canvas'); c.width = c.height = SIZE;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, SIZE, SIZE);
    try { l.alpha = g.getImageData(0, 0, SIZE, SIZE).data; } catch { /* file:// keeps the rectangle test */ }
  };
  img.complete && img.naturalWidth ? read() : img.addEventListener('load', read, { once: true });
}
const hits = (l, u, v) => {                                    // u, v in the 2616 x 1640 scene
  const x = (u - l.box[0]) / l.box[2], y = (v - l.box[1]) / (l.box[2] * l.r);
  if (x < 0 || x >= 1 || y < 0 || y >= 1) return false;
  return !l.alpha || l.alpha[((y * SIZE | 0) * SIZE + (x * SIZE | 0)) * 4 + 3] > 90;
};
const tour = ['watch', 'shoe', 'perfume', 'bag', 'glasses', 'shirt', 'cap'].map(id => layers.find(l => l.id === id));
heroPin.addEventListener('pointerdown', e => {                 // a tap on phones inspects that spot
  if (e.target.closest('a')) return;
  const b = heroPin.getBoundingClientRect();
  ptr.mx = e.clientX; ptr.my = e.clientY - b.top; ptr.last = performance.now();
});
function drawHero(p, now) {
  const W = heroPin.clientWidth, H = heroPin.clientHeight;
  ptr.x += (ptr.tx - ptr.x) * .07; ptr.y += (ptr.ty - ptr.y) * .07;
  const o = p * p, S = W / 100;
  const phone = small.matches;
  for (const l of layers) {
    const spread = o;
    const drift = phone ? .25 : 1;                              // a finger should hit what it touches
    const x = -ptr.x * 38 * l.depth * drift + l.out[0] * spread * S, y = -ptr.y * 24 * l.depth * drift + l.out[1] * spread * S;
    const tf = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(l.out[2] * spread * 1.6).toFixed(2)}deg) scale(${(1 + spread * .35 * l.depth).toFixed(3)})`;
    for (const el of l.els) put(el, 'transform', tf);
  }
  put(copy, 'translate', `0 ${(-p * 34).toFixed(1)}vh`);
  put(copy, 'opacity', String(clamp(1.25 - p * 2)));

  // The lens follows the pointer; left alone, it patrols the evidence by itself.
  const s = stage.getBoundingClientRect(), pin = heroPin.getBoundingClientRect(), sx = s.left - pin.left, sy = s.top - pin.top;
  const idle = still || now - ptr.last > 2600, t = still ? 1.2 : now / 1000;
  // Left alone, it visits one product after another.
  const stop = tour[still ? 0 : Math.floor(t / 3.2) % tour.length];
  const gx = idle ? sx + s.width * (stop.box[0] + stop.box[2] * stop.at[0]) / scene.w : ptr.mx;
  const gy = idle ? sy + s.height * (stop.box[1] + stop.box[2] * stop.r * stop.at[1]) / scene.h : ptr.my;
  const k = still ? 1 : idle ? .06 : .16;
  loupe.x += (gx - loupe.x) * k; loupe.y += (gy - loupe.y) * k;
  const over = loupe.x > sx - 40 && loupe.y > sy - (phone ? 10 : 60);         // stay off the headline
  const want = (still || now > 2500) && over && p < .55 ? Math.min(W * (small.matches ? .19 : .28), H * .19, 165) : 0;
  if (want) loadXray();
  loupe.r += (want - loupe.r) * (still ? 1 : .1);
  const r = loupe.r < 1 ? 0 : loupe.r;
  for (const el of [xray, lens]) {
    put(el, '--lx', loupe.x.toFixed(1) + 'px'); put(el, '--ly', loupe.y.toFixed(1) + 'px');
    put(el, '--r', r.toFixed(1) + 'px');
  }
  put(lens, 'opacity', r ? '1' : '0');
  if (r) put(stageX, 'transformOrigin', `${(loupe.x - sx).toFixed(1)}px ${(loupe.y - sy).toFixed(1)}px`);
  put(stageX, 'scale', '1.05');
  const u = (loupe.x - sx) / s.width * scene.w, v = (loupe.y - sy) / s.height * scene.h;
  let found = null;
  for (const l of layers) if (l.label && hits(l, u, v)) found = l;   // the front-most one wins
  const state = !found ? '' : found.suspect ? 'alert' : 'clear';
  const key = found ? found.id : '';
  if (key !== verdictNow) {
    verdictNow = key;
    lens.dataset.state = state;
    lensText.replaceChildren();
    if (found) {
      const head = document.createElement('strong');
      head.textContent = tr(found.suspect ? 'Fake' : 'Original');
      lensText.append(head);
    }
  }
  lensText.hidden = !found;
  // Keep the verdict on screen.
  const half = lensText.offsetWidth / 2 + 8;
  put(lensText, 'marginLeft', (clamp(loupe.x, half, Math.max(half, W - half)) - loupe.x).toFixed(0) + 'px');
  lens.classList.toggle('above', loupe.y + r + 115 > H);
}

// ---------- Service panels ----------
const panels = $$('.panel');
const openPanel = p => panels.forEach(q => q.classList.toggle('open', q === p));
panels.forEach(p => { for (const ev of ['pointerenter', 'focus', 'click']) p.addEventListener(ev, () => !small.matches && openPanel(p)); });
if ('IntersectionObserver' in window) {   // on phones the panel in view plays its effect
  const panelWatch = new IntersectionObserver(es => es.forEach(e => small.matches && e.isIntersecting && openPanel(e.target)), { rootMargin: '-45% 0px -45%' });
  panels.forEach(p => panelWatch.observe(p));
}

// ---------- Process ----------
const proc = $('#process'), exhibit = $('#exhibit'), flash = $('.flash'), steps = $$('.steps li');
let step = -1;
function drawProcess(p) {
  const f = clamp(p * 4.15, 0, 3.999), n = Math.floor(f);
  if (n !== step) {
    if (n === 2 && step >= 0) { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); }
    step = n; proc.dataset.step = n; steps.forEach((s, i) => s.classList.toggle('on', i === n));
  }
  steps.forEach((s, i) => s.style.setProperty('--f', clamp(f - i).toFixed(3)));
  const cut = ease(clamp((f - 2) / .8)), set = (k, v) => exhibit.style.setProperty(k, v);
  set('--xo', (.16 + .84 * ease(clamp((f - .35) / .8))).toFixed(3));
  set('--cut', (cut * 104).toFixed(2) + '%'); set('--so', cut > 0 && cut < 1 ? 1 : 0);
  set('--ry', (-34 + 34 * ease(clamp(f / 2))).toFixed(2) + 'deg'); set('--rz', (-9 * (1 - ease(clamp(f / 2)))).toFixed(2) + 'deg');
  set('--s', (.82 + .18 * ease(clamp(f / 1.6)) - .1 * ease(clamp((f - 2.9) / .4))).toFixed(3));
}

// ---------- Lit paragraph and drawn icons ----------
const lit = $('#lit'), litEnglish = lit.textContent;
let litWords = [];
function relight() {
  const words = tr(litEnglish).split(' ');
  lit.replaceChildren();
  words.forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; if (still) s.className = 'on'; lit.append(s, i < words.length - 1 ? ' ' : ''); });
  litWords = $$('span', lit);
}
relight();
const watch = $('#watch'), contactBg = $('.contact-bg');
const inView = $$('.reveal, .anim, .ico, #tag-form');
if ('IntersectionObserver' in window) {
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold: .15 });
  inView.forEach(el => seen.observe(el));
  const here = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && $$('a', nav).forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id))), { rootMargin: '-40% 0px -55%' });
  $$('main section[id]').forEach(s => here.observe(s));
} else inView.forEach(el => el.classList.add('in'));

// ---------- Coverage map ----------
// Positions projected from each city's latitude and longitude into the outline's own units.
const cities = [['Cianorte', 333.99, 460.32, 's'], ['Maringá', 344.30, 456.19, 'n'], ['Apucarana', 351.69, 458.40, 's'], ['Arapongas', 352.25, 456.17, 'w'], ['Londrina', 356.30, 454.31, 'n']];
const cov = $('#coverage'), covPin = $('.coverage-pin'), map = $('#map'), cityBox = $('#cities');
$('.m-others').setAttribute('d', BFI_MAP.others); $('.m-pr').setAttribute('d', BFI_MAP.pr);
$$('.m-net').forEach(n => n.setAttribute('d', 'M' + cities.map(c => c[1] + ' ' + c[2]).join('L')));
cities.forEach((c, i) => {
  const city = document.createElement('div'), name = document.createElement('b');
  city.className = 'city'; city.style.setProperty('--d', `${i * .4}s`);
  name.className = c[3]; name.textContent = c[0];
  city.append(name); cityBox.append(city);
});
const pins = $$('.city', cityBox);
function drawMap(p) {
  const W = covPin.clientWidth, H = covPin.clientHeight, m = small.matches;
  const fx = m ? .5 : .69, fy = m ? .3 : .5;                    // where the target sits on screen
  // stops: [centre x, centre y, units visible across the free area]
  const free = m ? Math.min(W, H * .5) : Math.min(W * .56, H * .95);
  const stops = [[306, 320, 690], [354, 476, 125], [345.200, 457.200, m ? 31 : 32]];
  const q = clamp(p * 1.25) * 2, i = Math.min(1, Math.floor(q)), t = ease(q - i), a = stops[i], b = stops[i + 1];
  const span = a[2] * Math.pow(b[2] / a[2], t);                 // exponential zoom feels constant
  const mix = a[2] === b[2] ? t : (a[2] - span) / (a[2] - b[2]);
  const cx = a[0] + (b[0] - a[0]) * mix, cy = a[1] + (b[1] - a[1]) * mix, u = span / free;
  const x0 = cx - W * fx * u, y0 = cy - H * fy * u;
  map.setAttribute('viewBox', `${x0} ${y0} ${W * u} ${H * u}`);
  covPin.style.setProperty('--net', ease(clamp((q - 1.5) / .4)).toFixed(3));
  pins.forEach((el, k) => el.style.transform = `translate(${((cities[k][1] - x0) / u).toFixed(1)}px,${((cities[k][2] - y0) / u).toFixed(1)}px)`);
}

// ---------- One loop drives everything tied to scroll ----------
const progress = $('.progress'), seams = $$('.seam');
const through = el => { const b = el.getBoundingClientRect(); return clamp(-b.top / Math.max(1, b.height - innerHeight)); };
const near = el => { const b = el.getBoundingClientRect(); return b.bottom > -50 && b.top < innerHeight + 50; };
const pass = el => { const b = el.getBoundingClientRect(); return clamp((innerHeight - b.top) / (innerHeight + b.height)); };
let pp = 0, pm = 0;
function frame(now) {
  put(progress, '--p', (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4));
  if (near(hero)) drawHero(still ? 0 : through(hero), now);
  if (near(proc)) { pp += (through(proc) - pp) * .14; drawProcess(pp); } else pp = through(proc);
  if (near(cov)) { pm += (through(cov) - pm) * .12; drawMap(pm); } else pm = through(cov);
  for (const s of seams) if (near(s)) put(s, '--s', ease(clamp((innerHeight - s.getBoundingClientRect().top) / (innerHeight * .55))).toFixed(3));
  if (near(lit)) { const n = clamp((pass(lit) - .18) / .4) * litWords.length; litWords.forEach((s, i) => s.classList.toggle('on', i < n)); }
  if (near(watch)) watch.style.transform = `rotate(${(pass(watch) * 50 - 25).toFixed(2)}deg)`;
  if (near(contactBg)) contactBg.style.transform = `translateY(${(pass(contactBg) * 14 - 7).toFixed(2)}%)`;
  requestAnimationFrame(frame);
}
if (still) {                                                    // finished states, no movement
  const once = () => { drawHero(0, 1e6); drawProcess(1); drawMap(1); };
  proc.dataset.step = 3; litWords.forEach(s => s.classList.add('on')); addEventListener('resize', once); addEventListener('load', once); once();
} else requestAnimationFrame(frame);

// ---------- Founder portrait ----------
// A mouse gets the colour from CSS :hover. Touch and keyboard toggle it instead.
const portrait = $('#portrait');
const toggleColour = () => portrait.setAttribute('aria-pressed', portrait.classList.toggle('color'));
let pointer = '';
portrait.addEventListener('pointerdown', e => { pointer = e.pointerType; });
portrait.addEventListener('click', () => { if (pointer !== 'mouse') toggleColour(); pointer = ''; });

// ---------- Contact ----------
// Replace with a request to your form service when there is one.
$('#contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target), to = 'info@brazilfieldintelligence.com';
  const body = `${tr('Name')}: ${d.get('name')}\n${tr('Company')}: ${d.get('company') || '-'}\n${tr('Email')}: ${d.get('email')}\n\n${d.get('message')}`;
  location.href = `mailto:${to}?subject=${encodeURIComponent(tr('Investigation inquiry'))}&body=${encodeURIComponent(body)}`;
  $('#form-note').textContent = `${tr('Finish sending in your email app. If it did not open, write to')} ${to}.`;
});

// Text length changes with the language, so rebuild what depends on it.
onChange(() => {
  relight();
  verdictNow = '';
  setMenu(nav.classList.contains('open'));
  layout();
});
}
