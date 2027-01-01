{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = matchMedia('(max-width: 820px)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);

// ---------- Navigation ----------
const toggle = $('#menu-toggle'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); };
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });

// ---------- Hero layers ----------
// box: position in the 2616 x 1640 scene. depth: parallax strength. out: direction it flies on scroll. from: entrance offset.
const layers = [
  { id: 'shirt',   box: [880, 0, 1080],     r: 1.048, depth: .35,  out: [10, -34, 4],    from: ['0', '-60%', '6deg'],     d: .15, t: 6,   label: 'Apparel', at: [.5, .4] },
  { id: 'bag',     box: [1690, 300, 900],   r: 1.055, depth: .6,   out: [60, -22, 14],   from: ['70%', '-20%', '18deg'],  d: .4,  t: 5.2, label: 'Leather goods', at: [.55, .6] },
  { id: 'perfume', box: [1370, 680, 420],   r: 1.464, depth: .75,  out: [22, -46, 18],   from: ['0', '-120%', '24deg'],   d: .5,  t: 5.4, label: 'Perfume', at: [.4, .35], suspect: true, marks: [[.5, .15], [.5, .62]] },
  { id: 'shoe',    box: [60, 420, 1360],    r: .801,  depth: .95,  out: [-52, -18, -20], from: ['-80%', '10%', '-28deg'], d: .6,  t: 4.6, label: 'Footwear', at: [.5, .45] },
  { id: 'cap',     box: [1870, 1010, 730],  r: .703,  depth: 1.1,  out: [52, 26, 26],    from: ['90%', '40%', '30deg'],   d: .8,  t: 5.6, label: 'Headwear', at: [.5, .5] },
  { id: 'watch',   box: [1580, 950, 420],   r: 1.521, depth: 1.35, out: [14, 48, -40],   from: ['0', '120%', '-40deg'],   d: .95, t: 4.2, label: 'Watch', at: [.5, .5], suspect: true, marks: [[.5, .42], [.5, .87]] },
  { id: 'glasses', box: [820, 1240, 600],   r: .43,   depth: 1.6,  out: [-30, 46, 30],   from: ['-20%', '180%', '20deg'], d: 1.1, t: 4.9, label: 'Eyewear', at: [.3, .5], suspect: true, marks: [[.12, .34], [.72, .42]] },
  { id: 'tag',     box: [1150, 1290, 520],  r: .564,  depth: 1.9,  out: [-4, 62, -16],   from: ['0', '0', '0'],           d: 0,   t: 1,   label: '' },
];
const hero = $('.hero'), heroPin = $('.hero-pin'), copy = $('.hero-copy'), stage = $('#stage'), stageX = $('#stage-x'), xray = $('#xray'), lens = $('#lens'), lensText = $('b', lens);
const pct = (n, of) => n / of * 100 + '%';
for (const [host, suffix] of [[stage, ''], [stageX, '-x']]) for (const l of layers) {
  const el = document.createElement('div');
  el.className = `layer ${l.id}`;
  el.style.cssText = `--ix:${l.from[0]};--iy:${l.from[1]};--ir:${l.from[2]};--d:${l.d}s;--t:${l.t}s`;
  if (l.suspect) el.classList.add('suspect');
  const marks = suffix ? (l.marks || []).map(([x, y]) => `<i class="mark" style="left:${x * 100}%;top:${y * 100}%"></i>`).join('') : '';
  el.innerHTML = `<div><img src="assets/img/${l.id}${suffix}.webp" alt="" draggable="false">${marks}</div>`;
  host.append(el);
  (l.els ||= []).push(el);
}

// Each screen shape has its own scene: item boxes, and the table and plinths they rest on.
const SCENES = {
  wide: {
    w: 2616, h: 1640, boxes: Object.fromEntries(layers.map(l => [l.id, l.box])),
    table: { back: 1230, front: 1590, face: 130, left: 0, right: 2660, inset: 150 },
    plinths: [[1740, 2540, 1225, 1500], [1360, 1810, 1275, 1450]],
    shadows: [[700, 1470, 600], [1140, 1480, 280], [2230, 1500, 340], [1790, 1570, 220], [2140, 1250, 380], [1580, 1292, 210]],
  },
  tall: {
    w: 1500, h: 1290,
    boxes: { shirt: [420, 0, 660], bag: [905, 330, 590], perfume: [735, 560, 250], shoe: [0, 340, 820], cap: [1010, 815, 480], watch: [755, 745, 260], glasses: [150, 915, 400], tag: [420, 985, 350] },
    table: { back: 850, front: 1170, face: 120, left: 0, right: 1500, inset: 80 },
    plinths: [[930, 1480, 925, 1060], [705, 1015, 905, 1040]],
    shadows: [[430, 960, 370], [350, 1075, 200], [1250, 1135, 220], [885, 1125, 140], [1200, 950, 260], [860, 925, 125]],
  },
};
const table = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
table.setAttribute('class', 'table'); table.setAttribute('aria-hidden', 'true');
stage.prepend(table);

function tableArt({ w, h, table: t, plinths, shadows }) {
  const poly = (p, fill) => `<polygon points="${p}" fill="${fill}"/>`;
  const line = (x1, y1, x2, y2, c, s) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${s}" stroke-linecap="round"/>`;
  const mid = t.left + (t.right - t.left) * .68, edge = t.front + t.face;
  return `<defs>
      <linearGradient id="t-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15263e"/><stop offset="1" stop-color="#34527a"/></linearGradient>
      <linearGradient id="t-face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2f4a"/><stop offset="1" stop-color="#070e1a"/></linearGradient>
      <radialGradient id="t-shade"><stop offset="0" stop-color="#000" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    </defs>`
    + poly(`${t.left + t.inset},${t.back} ${t.right - t.inset},${t.back} ${t.right},${t.front} ${t.left},${t.front}`, 'url(#t-top)')
    + line(t.left + t.inset, t.back, t.right - t.inset, t.back, '#6b93c0', 5)
    + poly(`${t.left},${t.front} ${t.right},${t.front} ${t.right},${edge} ${t.left},${edge}`, 'url(#t-face)')
    + line(t.left + 6, t.front, mid, t.front, '#1fea5f', 8) + line(mid, t.front, t.right - 6, t.front, '#7a14ff', 8)
    + plinths.map(([a, b, top, bottom]) =>
        poly(`${a + 30},${top} ${b - 30},${top} ${b},${top + 40} ${a},${top + 40}`, '#3d5d86')
        + poly(`${a},${top + 40} ${b},${top + 40} ${b},${bottom} ${a},${bottom}`, 'url(#t-face)')
        + line(a, top + 40, b, top + 40, '#86aeda', 5)).join('')
    + shadows.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${Math.max(22, r * .11)}" fill="url(#t-shade)"/>`).join('');
}

let scene;
function layout() {
  const next = SCENES[small.matches ? 'tall' : 'wide'];
  if (next !== scene) {
    scene = next;
    for (const l of layers) {
      l.box = scene.boxes[l.id];
      for (const el of l.els) Object.assign(el.style, { left: pct(l.box[0], scene.w), top: pct(l.box[1], scene.h), width: pct(l.box[2], scene.w) });
    }
    table.setAttribute('viewBox', `0 0 ${scene.w} ${scene.h}`);
    table.innerHTML = tableArt(scene);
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
    const spread = phone ? 0 : o;                               // phones have no room to scatter
    const x = -ptr.x * 16 * l.depth + l.out[0] * spread * S, y = -ptr.y * 5 * l.depth + l.out[1] * spread * S;
    const tf = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(l.out[2] * spread * 1.6).toFixed(2)}deg) scale(${(1 + spread * .35 * l.depth).toFixed(3)})`;
    for (const el of l.els) el.style.transform = tf;
  }
  // Phones: as the text leaves, the scene glides to the middle of the screen.
  const lift = phone ? ease(clamp(p * 1.6)) : 0;
  const rise = lift * Math.max(0, stage.offsetTop + stage.offsetHeight / 2 - H * .52);
  for (const s of [stage, stageX]) s.style.translate = phone ? `0 ${(-rise).toFixed(1)}px` : '';
  table.style.opacity = phone ? 1 : clamp(1 - p * 2.2);
  copy.style.translate = `0 ${(-p * (phone ? 60 : 34)).toFixed(1)}vh`;
  copy.style.opacity = clamp(1.25 - p * (phone ? 3.5 : 2));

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
  loupe.r += (want - loupe.r) * (still ? 1 : .1);
  const r = loupe.r < 1 ? 0 : loupe.r;
  heroPin.style.setProperty('--lx', loupe.x.toFixed(1) + 'px'); heroPin.style.setProperty('--ly', loupe.y.toFixed(1) + 'px');
  heroPin.style.setProperty('--r', r.toFixed(1) + 'px');
  lens.style.opacity = r ? 1 : 0;
  stageX.style.transformOrigin = `${loupe.x - sx}px ${loupe.y - sy}px`;
  stageX.style.scale = '1.22';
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
      head.textContent = found.suspect ? 'Fake' : 'Original';
      lensText.append(head);
    }
  }
  lensText.hidden = !found;
  // Keep the verdict on screen.
  const half = lensText.offsetWidth / 2 + 8;
  lensText.style.marginLeft = (clamp(loupe.x, half, Math.max(half, W - half)) - loupe.x).toFixed(0) + 'px';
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
const lit = $('#lit'), words = lit.textContent.split(' ');
lit.innerHTML = '';
words.forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; lit.append(s, i < words.length - 1 ? ' ' : ''); });
const litWords = $$('span', lit), watch = $('#watch'), aboutImg = $('#about-img'), contactBg = $('.contact-bg');
const inView = $$('.reveal, .ico, #tag-form');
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
cityBox.innerHTML = cities.map((c, i) => `<div class="city" style="--d:${i * .4}s"><b class="${c[3]}">${c[0]}</b></div>`).join('');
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
const header = $('.site-header');
const through = el => { const b = el.getBoundingClientRect(); return clamp(-b.top / Math.max(1, b.height - innerHeight)); };
const near = el => { const b = el.getBoundingClientRect(); return b.bottom > -50 && b.top < innerHeight + 50; };
const pass = el => { const b = el.getBoundingClientRect(); return clamp((innerHeight - b.top) / (innerHeight + b.height)); };
let pp = 0, pm = 0;
function frame(now) {
  header.style.setProperty('--p', scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
  if (near(hero)) drawHero(still ? 0 : through(hero), now);
  if (near(proc)) { pp += (through(proc) - pp) * .14; drawProcess(pp); } else pp = through(proc);
  if (near(cov)) { pm += (through(cov) - pm) * .12; drawMap(pm); } else pm = through(cov);
  if (near(lit)) { const n = clamp((pass(lit) - .18) / .4) * words.length; litWords.forEach((s, i) => s.classList.toggle('on', i < n)); }
  if (near(watch)) watch.style.transform = `rotate(${(pass(watch) * 50 - 25).toFixed(2)}deg)`;
  if (near(aboutImg)) aboutImg.style.transform = `translateY(${(pass(aboutImg) * 18 - 9).toFixed(2)}%)`;
  if (near(contactBg)) contactBg.style.transform = `translateY(${(pass(contactBg) * 14 - 7).toFixed(2)}%)`;
  requestAnimationFrame(frame);
}
if (still) {                                                    // finished states, no movement
  const once = () => { drawHero(0, 1e6); drawProcess(1); drawMap(1); };
  proc.dataset.step = 3; litWords.forEach(s => s.classList.add('on')); addEventListener('resize', once); addEventListener('load', once); once();
} else requestAnimationFrame(frame);

// ---------- Contact ----------
// Replace with a request to your form service when there is one.
$('#contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target), to = 'info@brazilfieldintelligence.com';
  const body = `Name: ${d.get('name')}\nCompany: ${d.get('company') || '-'}\nEmail: ${d.get('email')}\n\n${d.get('message')}`;
  location.href = `mailto:${to}?subject=${encodeURIComponent('Investigation inquiry')}&body=${encodeURIComponent(body)}`;
  $('#form-note').textContent = `Finish sending in your email app. If it did not open, write to ${to}.`;
});
}
