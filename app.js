const view = document.getElementById('view'), metro = document.getElementById('metro');
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const TYPES = { e: 'exhibition / event', a: 'artwork', p: 'bigger project', o: 'other' };
// newest first, by the start date
const start = p => p.date.slice(0, 7).replace('-2', ' 12');
const sorted = [...SITE.projects].sort((a, b) => start(b).localeCompare(start(a)));
const line = current => el('ol', { className: 'line' }, ...sorted.map(p =>
  el('li', { className: `t-${p.type}${p.minor ? ' minor' : ''}` },
    el('a', { href: '#/p/' + p.id, className: p.id === current ? 'here' : '' }, p.title, el('small', {}, p.date)))));
const key = () => el('p', { className: 'key' }, ...Object.entries(TYPES).map(([t, name]) => el('span', { className: 't-' + t }, name)));
function picture(p, file) {
  const src = `images/${p.id}/${file}`;
  const img = el('img', { src, alt: `${p.title}, ${file}`, loading: 'lazy' });
  img.onerror = () => img.replaceWith(el('div', { className: 'missing' }, 'add ' + src));
  return el('a', { href: src, target: '_blank' }, img);
}
const block = (p, b) =>
  b.type === 'text' ? el('p', { className: b.big ? 'big' : '' }, b.text) :
  b.type === 'image' ? el('figure', {}, picture(p, b.file)) :
  b.type === 'gallery' ? el('div', { className: 'gallery' }, ...b.files.map(f => picture(p, f))) :
  b.type === 'page' ? el('iframe', { src: b.src, title: p.title }) : '';
// Pours a project's texts, pictures and pages into the grid's boxes, in order.
function gridded(p, g) {
  const pool = { text: [], image: [], page: [] };
  for (const b of p.blocks) {
    if (b.type === 'gallery') pool.image.push(...b.files.map(file => ({ type: 'image', file })));
    else pool[b.type].push(b);
  }
  const boxes = [...g.boxes].sort((a, b) => a.y - b.y || a.x - b.x).map(box => {
    const b = pool[box.type].shift();
    if (!b) return '';
    const n = block(p, b), node = b.type === 'image' ? n.firstChild : n;
    node.style.gridColumn = `${box.x + 1} / span ${box.w}`;
    node.style.gridRow = `${box.y + 1} / span ${box.h}`;
    return node;
  });
  const grid = el('div', { className: 'grid' }, ...boxes);
  grid.style.cssText = `--cols:${g.cols};--row:${g.row}px;--gap:${g.gap}px`;
  return [grid, ...Object.values(pool).flat().map(b => block(p, b))];
}
function render() {
  const [, kind, id] = location.hash.split('/');
  const p = SITE.projects.find(x => x.id === id);
  let parts, map = 'home';
  if (kind === 'p' && p) {
    map = p.type;
    parts = [el('h1', {}, p.title), el('p', {}, p.date), ...(p.layout || SITE.layout ? gridded(p, p.layout || SITE.layout) : p.blocks.map(b => block(p, b)))];
  } else if (kind === 'cv') { map = 'o'; parts = [el('h1', {}, 'cv'), el('p', {}, SITE.cv)]; }
  else parts = [key(), line()];
  document.body.className = 't-' + map;
  metro.replaceChildren(map === 'home' ? '' : line(id));
  view.replaceChildren(...parts);
  scrollTo(0, 0);
  const here = metro.querySelector('.here');
  if (here) here.closest('ol').scrollLeft = here.offsetLeft - innerWidth / 2;
}
addEventListener('hashchange', render); render();
// mouse wheel scrolls the top line sideways
metro.addEventListener('wheel', e => { const l = metro.querySelector('.line'); if (l) { l.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
