const view = document.getElementById('view'), metro = document.getElementById('metro');
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const sorted = [...SITE.projects].sort((a, b) => b.year - a.year);
const line = current => el('ol', { className: 'line' }, ...sorted.map(p =>
  el('li', {}, el('a', { href: '#/p/' + p.id, className: p.id === current ? 'here' : '' }, p.title, el('small', {}, String(p.year))))));
const bubble = (label, href, cls = '') => el('a', { className: 'bubble ' + cls, href }, el('span', {}, label));
function picture(p, file) {
  const src = `images/${p.id}/${file}`;
  const img = el('img', { src, alt: `${p.title}, ${file}`, loading: 'lazy' });
  img.onerror = () => img.replaceWith(el('div', { className: 'missing' }, 'add ' + src));
  return el('a', { href: src, target: '_blank' }, img);
}
const block = (p, b) =>
  b.type === 'text' ? el('p', {}, b.text) :
  b.type === 'image' ? el('figure', {}, picture(p, b.file)) :
  b.type === 'gallery' ? el('div', { className: 'gallery' }, ...b.files.map(f => picture(p, f))) :
  b.type === 'page' ? el('iframe', { src: b.src, title: p.title }) : '';
function render() {
  const [, kind = '', id] = location.hash.split('/');
  const p = SITE.projects.find(x => x.id === id), t = SITE.themes.find(x => x.id === id);
  metro.replaceChildren(line(kind === 'p' ? id : ''));
  document.body.dataset.view = kind || 'home';
  let parts;
  if (kind === 'p' && p) parts = [el('h1', {}, p.title, el('small', {}, String(p.year))),
    ...p.blocks.map(b => block(p, b)), el('a', { href: '#/t/' + p.theme }, 'back to theme')];
  else if (kind === 't' && t) parts = [el('h1', {}, t.name), el('div', { className: 'bubbles zoom' },
    ...SITE.projects.filter(x => x.theme === t.id).map(x => bubble(x.title, '#/p/' + x.id)), bubble('back', '#/', 'small'))];
  else if (kind === 'cv') parts = [el('h1', {}, 'cv'), el('p', {}, SITE.cv)];
  else if (kind === 'timeline') parts = [el('h1', {}, 'timeline'), line()];
  else parts = [el('h1', {}, 'emilija zak', el('small', {}, SITE.intro)), el('div', { className: 'bubbles' },
    ...SITE.themes.map(x => bubble(x.name, '#/t/' + x.id)), bubble('cv', '#/cv', 'small'))];
  view.replaceChildren(...parts);
  scrollTo(0, 0);
}
addEventListener('hashchange', render); render();
