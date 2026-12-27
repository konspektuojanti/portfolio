// The cursor is your wind barb, turned by the live wind direction in Helsinki (FMI open data).
// The station end of the drawing is the clicking point.
// in the editor's preview: ordinary mouse arrow, no wind cursor
const editing = location.search.includes('editing');
if (editing) document.head.insertAdjacentHTML('beforeend', '<style>*{cursor:auto!important}a,button{cursor:pointer!important}</style>');
if (!editing && matchMedia('(pointer: fine)').matches) {
  const cur = document.createElement('img');
  cur.src = 'cursor.png'; cur.alt = ''; cur.className = 'custom-cursor';
  document.body.append(cur);
  document.documentElement.classList.add('windcursor');
  const DRAWN = 255; // compass direction the barb points in the drawing
  let x = 0, y = 0;
  function update() {
    const target = document.elementFromPoint(x, y);
    const clickable = !!target?.closest('a, button, input, select, textarea, [onclick], [role="button"], img');
    cur.style.transform = `rotate(${(window.windDirection ?? DRAWN) - DRAWN + (clickable ? 180 : 0)}deg)`;
    cur.style.filter = (clickable ? 'invert(.45) sepia(1) saturate(8) hue-rotate(-20deg) ' : '') + 'drop-shadow(0 0 2px #fff)';
  }
  addEventListener('wind', update);
  addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    cur.style.left = x - 34 + 'px'; cur.style.top = y - 2 + 'px'; cur.style.opacity = 1;
    update();
  });
  document.documentElement.addEventListener('mouseleave', () => cur.style.opacity = 0);
}
// live wind: turns the cursor, sets the background's speed, and is written at the bottom
function fetchWind() {
  fetch('https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=fmi::observations::weather::multipointcoverage&place=Helsinki&parameters=wd_10min,ws_10min')
    .then(r => r.text())
    .then(str => {
      const values = new DOMParser().parseFromString(str, 'text/xml').getElementsByTagName('gml:doubleOrNilReasonTupleList')[0];
      const rows = (values ? values.textContent.trim().split('\n') : [])
        .map(l => l.trim().split(/\s+/).map(Number)).filter(r => r.length === 2 && r.every(n => !isNaN(n)));
      if (!rows.length) return;
      [window.windDirection, window.windSpeed] = rows[rows.length - 1];
      document.getElementById('wind').textContent = `Helsinki, wind ${Math.round(window.windDirection)}°, ${window.windSpeed} m/s`;
      dispatchEvent(new Event('wind'));
    })
    .catch(e => console.log('FMI failed:', e));
}
fetchWind();
setInterval(fetchWind, 600000);
