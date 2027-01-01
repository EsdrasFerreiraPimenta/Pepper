// Brazil Counterfeit Map.
// Only records with verified: true are shown. Before setting it, fill in sourceText and sourceUrl.
// Everything in this file is public, including records that are still hidden.
{
const cities = [
  { name: 'Apucarana', state: 'Paraná, Brazil', lat: -23.5508, lon: -51.4608, left: true,
    category: 'Apparel & Headwear', segment: 'apparel', type: 'production', activity: 'Manufacturing / Production',
    description: 'Documented occurrences involving counterfeit caps, T-shirts and apparel manufacturing materials.',
    evidence: 'Documented operations', sourceText: 'Add the official operation records, dates and individual sources here.',
    sourceUrl: '', verified: false },
  { name: 'Nova Serrana', state: 'Minas Gerais, Brazil', lat: -19.8760, lon: -44.9847,
    category: 'Footwear', segment: 'footwear', type: 'pending', activity: 'Pending verification',
    description: 'Footwear-related regional pattern. Confirm specific cases before publishing.',
    evidence: 'Pending verification', sourceText: 'Source not yet added.',
    sourceUrl: '', verified: false },
  { name: 'São Paulo', state: 'São Paulo, Brazil', lat: -23.5505, lon: -46.6333,
    category: 'Accessories', segment: 'accessories', type: 'distribution', activity: 'Distribution / Retail',
    description: 'Commercial areas with documented counterfeit product activity. Specific records must be added.',
    evidence: 'Pending verification', sourceText: 'Source not yet added.',
    sourceUrl: '', verified: false },
];

const $ = id => document.getElementById(id);
const group = $('cmap-markers'), filters = [...document.querySelectorAll('.cmap-filter')];
let filter = 'all', selected = null;

$('cmap-land').setAttribute('d', BFI_MAP.others + BFI_MAP.pr);

const svg = (tag, attrs) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
};
// Latitude and longitude into the outline's own units.
const place = c => [302.86 + (c.lon + 54.619) * 15.46, 440.80 + (-22.516 - c.lat) * 17.01];

function render() {
  const shown = cities.filter(c => c.verified && (filter === 'all' || c.segment === filter));
  group.replaceChildren(...shown.map(c => {
    const [x, y] = place(c);
    const g = svg('g', { class: `cmap-marker ${c.type}${c === selected ? ' selected' : ''}`, transform: `translate(${x} ${y})`, tabindex: 0, role: 'button', 'aria-label': c.name, 'data-city': c.name });
    const label = svg('text', c.left ? { x: -13, y: 5, 'text-anchor': 'end' } : { x: 13, y: 5 });
    label.textContent = c.name;
    g.append(svg('circle', { class: 'hit', r: 22 }), svg('circle', { class: 'pulse', r: 10 }), svg('circle', { class: 'core', r: 6 }), label);
    g.addEventListener('click', () => select(c, false));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(c, true); } });
    return g;
  }));
  $('cmap-none').hidden = shown.length > 0;
  $('cmap-none').textContent = cities.some(c => c.verified) ? 'No verified records in this segment yet.' : 'Records are being verified. Locations will appear here once documented.';
}

function select(city, byKeyboard) {
  selected = city;
  const fields = { state: city.state, name: city.name, category: city.category, description: city.description, activity: city.activity, segment: city.category, evidence: city.evidence, 'source-text': city.sourceText };
  for (const k in fields) $('city-' + k).textContent = fields[k];
  const link = $('city-source-link');
  link.hidden = !city.sourceUrl;
  if (city.sourceUrl) link.href = city.sourceUrl; else link.removeAttribute('href');
  $('cmap-empty').hidden = true; $('cmap-content').hidden = false;
  render();
  if (byKeyboard) group.querySelector(`[data-city="${city.name}"]`)?.focus({ preventScroll: true });
  if (innerWidth <= 820) $('cmap-city').scrollIntoView({ block: 'start' });
}

filters.forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  if (selected && filter !== 'all' && selected.segment !== filter) {
    selected = null;
    $('cmap-content').hidden = true; $('cmap-empty').hidden = false;
  }
  render();
}));

render();
}
