const view = document.getElementById('view'), metro = document.getElementById('metro');
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const TYPES = { e: 'exhibition / event', a: 'artwork', p: 'bigger project', o: 'other' };
// newest first, by the start date
const start = p => p.date.slice(0, 7).replace('-2', ' 12');
// "hidden": true in content.js keeps a project off the site
const sorted = SITE.projects.filter(p => !p.hidden).sort((a, b) => start(b).localeCompare(start(a)));
// web addresses in texts become links; [a short name](https://...) shows only the name
const LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|((?:https?:\/\/|www\.)[^\s<>"“”]+|\b[\w-]+(?:\.[\w-]+)*\.(?:lt|com|app|org|net)\/[^\s<>"“”]*)/g;
function linked(text) {
  const out = []; let end = 0;
  for (const m of text.matchAll(LINK)) {
    let [all, label, href, bare] = m;
    if (bare) { bare = bare.replace(/[.,;:!?)\]]+$/, ''); all = label = bare; href = bare.startsWith('http') ? bare : 'https://' + bare; }
    out.push(text.slice(end, m.index), el('a', { href, textContent: label, target: '_blank', rel: 'noopener', className: 'out' }));
    end = m.index + all.length;
  }
  return [...out, text.slice(end)];
}
// TEST: a horizontal home line with small pictures, only when the address has ?thumbs
const THUMBS = location.href.includes('?thumbs');
function thumb(p) {
  const found = window.FILES && !p.noGallery ? folders(p)[0]?.[0] : null;
  const file = found || (p.noGallery ? null : p.blocks.find(b => b.type === 'gallery')?.files?.[0]);
  const yt = p.blocks.find(b => b.type === 'video')?.url.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/);
  const src = file ? `images/${p.id}/${file.split('/').map(encodeURIComponent).join('/')}`
    : yt ? `https://i.ytimg.com/vi/${yt[1]}/mqdefault.jpg` : null;
  if (!src) return '';
  const img = el('img', { src, alt: '', loading: 'lazy', className: 'thumb' });
  img.onerror = () => img.remove();
  return img;
}
function across(list) {
  const l = line(null, list, true);
  l.classList.add('across');
  // the mouse wheel moves along the line; at either end it scrolls the page as usual
  l.addEventListener('wheel', e => { const x = l.scrollLeft; l.scrollLeft += e.deltaY; if (l.scrollLeft !== x) e.preventDefault(); }, { passive: false });
  const arrow = (text, label, d) => el('button', { type: 'button', className: 'arrow', textContent: text, ariaLabel: label,
    onclick: () => l.scrollBy({ left: d * l.clientWidth * .7, behavior: 'smooth' }) });
  return el('div', { className: 'across-wrap' }, arrow('‹', 'newer projects', -1), l, arrow('›', 'older projects', 1));
}
// newer / older links under a project (shown on phones only)
function pager(p) {
  const i = sorted.indexOf(p);
  const link = (q, text, cls) => q ? el('a', { href: '#/p/' + q.id, className: cls }, el('small', {}, text), q.title) : '';
  return el('div', { className: 'pager' }, link(sorted[i - 1], '← newer', 'newer'), link(sorted[i + 1], 'older →', 'older'));
}
const line = (current, list = sorted, pictures = false) => el('ol', { className: 'line' }, ...list.map(p =>
  el('li', { className: `t-${p.type}${p.minor ? ' minor' : ''}` },
    el('a', { href: '#/p/' + p.id, className: p.id === current ? 'here' : '' }, p.title, el('small', {}, p.date), pictures ? thumb(p) : ''))));
// filter buttons on the home page; click the chosen one again (or "all") to show everything
let filter = '';
const matches = (p, t) => !t || p.type.includes(t); // "ae" counts as artwork and as exhibition
const key = () => el('p', { className: 'key' },
  ...[['', 'all'], ...Object.entries(TYPES).filter(([t]) => sorted.some(p => matches(p, t)))].map(([t, name]) => {
    const b = el('button', { type: 'button', className: t ? 't-' + t : '', textContent: name,
      onclick: () => { filter = filter === t ? '' : t; const y = scrollY; render(); scrollTo(0, y); } });
    b.setAttribute('aria-pressed', filter === t);
    return b;
  }));
// Large gallery: opens on hover (or tap), has the arrows, closes when the mouse leaves it.
const big = el('img', { alt: '' }), count = el('span');
let set = [], at = 0, wait, closedAt = 0;
const show = d => { at = (at + d + set.length) % set.length; big.src = set[at].src; big.alt = set[at].alt; count.textContent = `${at + 1} / ${set.length}`; };
const button = (text, label, cls, act) => el('button', { type: 'button', textContent: text, ariaLabel: label, className: cls, onclick: act });
const stage = el('div', { className: 'stage' }, big, button('←', 'previous picture', 'prev', () => show(-1)),
  button('→', 'next picture', 'next', () => show(1)), button('×', 'close', 'close', () => shut()), count);
const zoom = el('div', { className: 'zoom-view' }, stage);
function shut() { clearTimeout(wait); zoom.classList.remove('on'); closedAt = Date.now(); document.activeElement?.blur(); }
function open(a) {
  if (!a.isConnected) return;
  set = [...a.parentNode.querySelectorAll('img')];
  at = set.indexOf(a.firstChild);
  if (at < 0) return;
  zoom.classList.toggle('single', set.length < 2);
  show(0); zoom.classList.add('on');
}
zoom.onclick = e => { if (e.target === zoom) shut(); };
document.body.append(zoom);
addEventListener('hashchange', shut);
addEventListener('keydown', e => {
  if (!zoom.classList.contains('on')) return;
  if (e.key === 'Escape') shut(); else if (e.key === 'ArrowLeft') show(-1); else if (e.key === 'ArrowRight') show(1);
});
function picture(p, file) {
  const src = `images/${p.id}/${file.split('/').map(encodeURIComponent).join('/')}`;
  const img = el('img', { src, alt: `${p.title}, ${file}`, loading: 'lazy' });
  img.onerror = () => img.replaceWith(el('div', { className: 'missing' }, 'add ' + src));
  const a = el('a', { tabIndex: 0 }, img);
  a.onclick = () => open(a);
  a.onkeydown = e => { if (e.key === 'Enter') open(a); };
  return a;
}
const block = (p, b) =>
  b.type === 'text' ? el('p', { className: b.big ? 'big' : '' }, ...linked(b.text)) :
  b.type === 'image' ? el('figure', {}, picture(p, b.file)) :
  b.type === 'gallery' ? el('div', { className: 'gallery' }, ...b.files.map(f => picture(p, f))) :
  b.type === 'video' ? video(p, b.url) :
  b.type === 'page' ? el('iframe', { src: b.src, title: p.title }) : '';
// Grid: first text box = project name (if there are two or more),
// picture box = sliding gallery of all pictures, other text box = description.
function slider(p, files) {
  const track = el('div', { className: 'track' }, ...files.map(f => picture(p, f.file)));
  const count = el('span', {}, `1 / ${files.length}`);
  // wraps around: after the last picture comes the first
  const go = d => { const i = Math.round(track.scrollLeft / track.clientWidth);
    track.scrollTo({ left: (i + d + files.length) % files.length * track.clientWidth, behavior: 'smooth' }); };
  track.onscroll = () => count.textContent = `${Math.round(track.scrollLeft / track.clientWidth) + 1} / ${files.length}`;
  if (files.length < 2) return el('div', { className: 'slider' }, track);
  const box = el('div', { className: 'slider' }, track, el('div', { className: 'arrows' },
    el('button', { onclick: () => go(-1), ariaLabel: 'previous picture' }, '←'), count,
    el('button', { onclick: () => go(1), ariaLabel: 'next picture' }, '→')));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const timer = setInterval(() => {
      if (!box.isConnected) return clearInterval(timer);
      if (!box.matches(':hover, :focus-within') && !zoom.classList.contains('on') && !document.hidden) go(1);
    }, 4000);
  }
  return box;
}
// Pictures come from the folders: images/<id>/ is the first gallery, images/<id>/2/ the second, and so on.
const local = {};
function folders(p) {
  if (!window.FILES) return local[p.id] || (probe(p), []);
  const found = {}, start = `/images/${p.id}/`;
  for (const f of window.FILES) {
    const i = f.indexOf(start), name = f.slice(i + start.length);
    if (i < 0 || !/\.(jpe?g|png|gif|webp)$/i.test(name)) continue;
    (found[name.slice(0, name.lastIndexOf('/') + 1)] ||= []).push(name);
  }
  const abc = (a, b) => a.localeCompare(b, undefined, { numeric: true });
  return Object.keys(found).sort(abc).map(k => found[k].sort(abc));
}
// Preview on your computer can't list folders, so there it looks for 1.jpg, 2.jpg, 3.jpg ...
async function probe(p) {
  local[p.id] = [];
  const exists = src => new Promise(done => { const i = new Image(); i.onload = () => done(true); i.onerror = () => done(false); i.src = src; });
  const groups = [];
  for (const dir of ['', '2/', '3/', '4/']) {
    const names = [];
    while (await exists(`images/${p.id}/${dir}${names.length + 1}.jpg`)) names.push(`${dir}${names.length + 1}.jpg`);
    if (names.length) groups.push(names);
  }
  local[p.id] = groups;
  if (groups.length) render();
}
// a YouTube or Vimeo link becomes a video frame
function video(p, url) {
  const yt = url.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/), vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  const src = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}` : vm ? `https://player.vimeo.com/video/${vm[1]}${vm[2] ? '?h=' + vm[2] : ''}` : url;
  return el('iframe', { src, title: p.title + ', video', className: 'video', allow: 'fullscreen; picture-in-picture', allowFullscreen: true });
}
// texts/<id>.txt replaces the text in content.js (works online, not when double-clicking index.html)
const txt = {};
function ownText(id) {
  if (id in txt) return txt[id];
  txt[id] = '';
  fetch(`texts/${id}.txt`, { cache: 'no-cache' }).then(r => r.ok ? r.text() : '')
    .then(t => { if (t.trim()) { txt[id] = t.trim(); render(); } }).catch(() => {});
  return '';
}
function gridded(p, g) {
  let groups = p.noGallery ? [] : folders(p);
  if (!groups.length && !p.noGallery) {
    const listed = p.blocks.flatMap(b => b.type === 'gallery' ? b.files || [] : b.type === 'image' ? [b.file] : []);
    groups = [listed.length ? listed : ['1.jpg']];
  }
  const sliders = groups.map(names => slider(p, names.map(file => ({ file }))));
  const own = ownText(p.id);
  const texts = own ? [{ type: 'text', text: own }] : p.blocks.filter(b => b.type === 'text'), frames = p.blocks.filter(b => b.type === 'page' || b.type === 'video');
  const sorted = [...g.boxes].sort((a, b) => a.y - b.y || a.x - b.x);
  const textBoxes = sorted.filter(b => b.type === 'text');
  const titleBox = textBoxes.length > 1 ? textBoxes[0] : null, descBox = textBoxes.find(b => b !== titleBox);
  const put = (box, node) => { node.style.gridColumn = `${box.x + 1} / span ${box.w}`; node.style.gridRow = `${box.y + 1} / span ${box.h}`; return node; };
  // video-only projects: the videos take the gallery's place
  const videos = p.noGallery ? el('div', { className: 'videos' }, ...frames.filter(b => b.type === 'video').map(b => block(p, b))) : null;
  if (videos) frames.splice(0, frames.length, ...frames.filter(b => b.type !== 'video'));
  let placed = false;
  const nodes = sorted.map(box => {
    if (box === titleBox) return put(box, el('div', {}, el('h1', {}, p.title), el('small', {}, p.date)));
    if (box === descBox) return put(box, el('div', {}, ...texts.map(b => block(p, b))));
    if (box.type === 'image' && videos && !placed) { placed = true; return put(box, videos); }
    if (box.type === 'image' && sliders.length) return put(box, sliders.shift());
    if (box.type === 'page' && frames.length) return put(box, block(p, frames.shift()));
    return '';
  });
  // name and first gallery share one column, so a long description can't push the picture down
  const imageBox = sorted.find(b => b.type === 'image');
  const t = nodes[sorted.indexOf(titleBox)], s = nodes[sorted.indexOf(imageBox)];
  if (t && s && imageBox.y >= titleBox.y + titleBox.h) {
    const x = Math.min(titleBox.x, imageBox.x), w = Math.max(titleBox.x + titleBox.w, imageBox.x + imageBox.w) - x;
    const indent = n => `calc((100% + ${g.gap}px) * ${n} / ${w})`;
    t.className = 'name';
    t.style.marginLeft = indent(titleBox.x - x);
    s.style.marginLeft = indent(imageBox.x - x);
    s.style.width = `calc((100% + ${g.gap}px) * ${imageBox.w} / ${w} - ${g.gap}px)`;
    s.style.setProperty('--pic', `${imageBox.h * g.row + (imageBox.h - 1) * g.gap}px`);
    // a second gallery (images/<id>/2/) goes right under the first one
    const more = videos ? [] : sliders.splice(0);
    for (const m of more) { m.style.cssText = s.style.cssText; m.style.gridColumn = m.style.gridRow = ''; }
    const stack = put({ x, w, y: titleBox.y, h: imageBox.y + imageBox.h - titleBox.y }, el('div', { className: 'stack' }, t, s, ...more));
    nodes[sorted.indexOf(titleBox)] = stack;
    nodes[sorted.indexOf(imageBox)] = '';
  }
  const grid = el('div', { className: 'grid' }, ...nodes);
  grid.style.cssText = `--cols:${g.cols};--row:${g.row}px;--gap:${g.gap}px`;
  // anything without a box goes underneath
  sliders.forEach(x => x.classList.add('extra'));
  return [...(titleBox ? [] : [el('h1', {}, p.title), el('p', {}, p.date)]), grid,
    ...(descBox ? [] : texts.map(b => block(p, b))), ...sliders, ...frames.map(b => block(p, b))];
}
function render() {
  const [, kind, id] = location.hash.split('/');
  const p = sorted.find(x => x.id === id);
  let parts, map = 'home';
  if (kind === 'p' && p) {
    map = p.type;
    parts = p.layout || SITE.layout ? gridded(p, p.layout || SITE.layout)
      : [el('h1', {}, p.title), el('p', {}, p.date), ...p.blocks.map(b => block(p, b))];
  } else if (kind === 'cv') { map = 'o'; parts = [el('h1', {}, 'cv'), el('p', {}, ...linked(ownText('cv') || SITE.cv))]; }
  else { const list = sorted.filter(p => matches(p, filter)); parts = [key(), THUMBS && !matchMedia('(max-width:700px)').matches ? across(list) : line(null, list, THUMBS)]; }
  document.body.className = 't-' + map;
  const arrow = (text, label, d) => el('button', { type: 'button', className: 'arrow', textContent: text, ariaLabel: label,
    onclick: () => { const l = metro.querySelector('.line'); l.scrollBy({ left: d * l.clientWidth * .7, behavior: 'smooth' }); } });
  metro.replaceChildren(...(map === 'home' ? [] : [arrow('‹', 'newer projects', -1), line(id), arrow('›', 'older projects', 1)]));
  view.replaceChildren(...parts, ...(kind === 'p' && p ? [pager(p)] : []));
  scrollTo(0, 0);
  const here = metro.querySelector('.here');
  if (here) here.closest('ol').scrollLeft = here.parentNode.offsetLeft - innerWidth / 2;
}
addEventListener('hashchange', render); render();
// mouse wheel scrolls the top line sideways
metro.addEventListener('wheel', e => { const l = metro.querySelector('.line'); if (l) { l.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });