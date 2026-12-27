// Weather-map background: a moving "wind speed" field with swirls,
// coloured with the page's --g scale (always in that order).
const cv = document.createElement('canvas'); cv.id = 'sky'; cv.ariaHidden = 'true'; document.body.prepend(cv);
const cx = cv.getContext('2d');
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y) => .6 * noise(x, y) + .3 * noise(2 * x, 2 * y) + .1 * noise(4 * x, 4 * y);
// swirl centres: x, y (0-1), size, twist
const LOWS = [[.22, .28, .38, 5], [.8, .65, .32, -4], [.55, .08, .22, 3.5]];
function field(x, y, t, ratio) {
  for (const [lx, ly, r, k] of LOWS) {
    const px = lx + .08 * Math.sin(t * .7 + k), py = (ly + .06 * Math.cos(t * .5 + k)) * ratio;
    const dx = x - px, dy = y - py, a = k * Math.exp(-(dx * dx + dy * dy) / (r * r));
    const c = Math.cos(a), s = Math.sin(a);
    x = px + dx * c - dy * s; y = py + dx * s + dy * c;
  }
  const wx = fbm(x * 3 + t, y * 3), wy = fbm(x * 3, y * 3 - t);
  return Math.min(1, Math.max(0, (fbm(x * 2.5 + wx * 1.5, y * 2.5 + wy * 1.5 + t * .3) - .25) * 1.9));
}
let lut = [], img, W, H;
function palette() {
  const stops = getComputedStyle(document.body).getPropertyValue('--g').split(',')
    .map(h => [1, 3, 5].map(i => parseInt(h.trim().slice(i, i + 2), 16)));
  return Array.from({ length: 256 }, (_, n) => {
    // soft bands, like the contour steps on a chart
    const p = Math.floor(n / 256 * 28) / 27 * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(p)), f = p - i;
    return stops[i].map((c, k) => c + (stops[i + 1][k] - c) * f);
  });
}
function size() { W = cv.width = 260; H = cv.height = Math.round(260 * innerHeight / innerWidth); img = cx.createImageData(W, H); draw(); }
let t = 0, last = 0;
function draw() {
  for (let y = 0, o = 0; y < H; y++) for (let x = 0; x < W; x++, o += 4) {
    const c = lut[field(x / W, y / W, t, H / W) * 255 | 0];
    img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255;
  }
  cx.putImageData(img, 0, 0);
}
function tick(now) {
  if (now - last > 80) {
    if (document.querySelector('.zoom-view.on')) return requestAnimationFrame(tick); // rest while a picture is open
    last = now; t += .002 + .0012 * Math.min(window.windSpeed ?? 3.3, 15); // faster on windy days
    if (next) { // melt from the old colours into the new ones
      const k = Math.min(1, (now - since) / 2500);
      lut = prev.map((c, i) => c.map((v, j) => v + (next[i][j] - v) * k));
      if (k === 1) next = null;
    }
    draw();
  }
  requestAnimationFrame(tick);
}
lut = palette(); size();
addEventListener('resize', size);
let prev, next = null, since = 0;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('hashchange', () => {
  if (still) { lut = palette(); draw(); return; }
  prev = lut; next = palette(); since = performance.now();
  document.getElementById('view').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease-in' });
});
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(tick);
