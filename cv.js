// Your CV page. Each line is [years, text, link]. A link is optional.
const K = 'https://www.kunonetwork.org/', E = 'https://echogonewrong.com/photo-reportage-from-the-exhibition-';
const CV = [
 ['Education', true, [['', [
  ['2026–27', 'Supplementary studies, Atmospheric Sciences and Meteorology, Vilnius University'],
  ['2025–27', 'MA Photography and Media Art, Vilnius Academy of Arts (VAA)'],
  ['2026', 'MA exchange, Time and Space, University of the Arts Helsinki'],
  ['2023–25', 'BA Photography and Media Art, VAA'],
  ['2021–23', 'BA studies in Printmaking, VAA']]]]],
 ['Exhibitions', true, [
  ['solo', [
   ['2025', 'Travels and Wanders, VAA gallery Artifex, Vilnius', E+'travels-and-wanders-by-emilija-zakarauskaite-at-vaa-gallery-artifex/'],
   ['2024', 'Strategies of Slowing Down Time, VDA Telšiai Gallery', 'https://artnews.lt/emilijos-zakarauskaites-paroda-laiko-letinimo-strategijos-vda-telsiu-galerijoje-108526'],
   ['2024', 'Streets of Vilnius, Kreatoriumas, Vilnius', E+'streets-of-vilnius-by-emilija-zakarauskaite-at-vaa-exposition-space-kreatoriumas/']]],
  ['curated', [
   ['2025', 'Changes: Relations, VAA gallery Muitinė, Kaunas', E+'kismas-santykiai-at-the-muitine-gallery-in-kaunas/'],
   ['2025', 'means of travel, Railway Museum, Vilnius', E+'means-of-travel-at-the-railway-park-hangar/']]],
  ['group and presentations', [
   ['2026', 'analog to digital, research presentation, ASABA, Vilnius', 'https://artnews.lt/renginys/emilijos-zak-tyrimo-projekto-virtes-skaiciais-tapes-garsu-pristatymas-atviros-studijos-formatu-meno-erdveje-asaba'],
   ['2026', 'Translation (also wrote the exhibition text), Vapaan Taiteen Tila, Helsinki', 'https://vapaantaiteentila.fi/en/kalenteri/'],
   ['2025', 'Windward notes, sound work, UNM festival Preparty, Helsinki', 'https://www.instagram.com/p/DNgJaT_tlkP/'],
   ['2025', '#FAMM.BA.2025 / Transmit, Atletika, Entity and VAA spaces, Vilnius', 'https://www.atletikaprojects.lt/en/2025-05-30-06-27-famm-ba-2025-pernasa/'],
   ['2024', 'ICamp`as, pop-up, Sluškai Palace, Vilnius'],
   ['2024', 'Pop-ups and open studios: Full Foot (Nida Art Colony, SODAS2123), AltLab']]]]],
 ['Research and residencies', false, [['', [
  ['2026', 'Sonification of Meteorological Data Using Digital Media, summer internship funded by the Research Council of Lithuania, supervisor Dr. Vygintas Orlovas'],
  ['2025', 'UNM festival residency, Villa Vikan, Finland', 'https://unmfestival.fi/program']]]]],
 ['Curatorial and cultural work', false, [['', [
  ['2024–', 'Freelance art curator: concept, communication, design and exhibition architecture'],
  ['2024–25', 'Producer and curatorial assistant, Ūmėdė festival, SODAS2123', 'https://umede.lt/about/'],
  ['2023–25', 'Gallery assistant (volunteer), VAA gallery Artifex', 'https://www.vda.lt/en/gallery-artifex'],
  ['2023', 'Volunteer at Walking is still honest, Not Quite King, Not Quite Fish, SODAS2123, Atletika, InTheCloset'],
  ['2022', 'Organiser, VAA art fairs in support of Ukraine', 'https://www.vda.lt/en/news/christmas-ukraine-support-art-fair'],
  ['2022', 'Guide: Panemunė Castle (also installations, education), Open House Vilnius']]]]],
 ['Courses and workshops', false, [['', [
  ['2025', 'The Anatomy of Vaporwave Vol. 5, KUNO, Mizarai', K+'available-courses/2025/11/3/the-anatomy-of-vol-5-mizarai-edition'],
  ['2025', 'Artist work in the post-rural context, KUNO, Rejmyre', K+'ongoing-past-intensive-courses/2025/9/10/artist-work-in-the-post-rural-context-everything-you-want-was-already-here'],
  ['2025', 'Sonic Greenhouse, Erasmus+ BIP, Tallinn', 'https://www.artun.ee/en/bip-sonic-greenhouse-workshop/'],
  ['2025', 'Basics of Interactive Art and Pure Data, KUNO, Mizarai', K+'available-courses/2025/1/22/basics-of-interactive-art-and-the-environment-of-pure-data'],
  ['2024', 'On Walking and Being Together, KUNO, Nida', K+'available-courses/2024/9/17/about-walking-and-being-together'],
  ['2024', 'Small Realities: Reconstructing Reality, KUNO, Nida', K+'available-courses/2024/9/3/small-realities-reconstructing-reality'],
  ['2024', 'Imagined Site: Rural Contextual Practice, KUNO, Kilpisjärvi', K+'ongoing-past-intensive-courses/2024/7/18/imagined-site-rural-contextual-practice'],
  ['2024', 'Sound Days, Liepaja', 'https://aste.gallery/en/sound-days-2024/'],
  ['2024', 'Being a Unicellular Organism, AltLab', 'https://www.facebook.com/events/3111683862297463'],
  ['2024', 'Love letters to my fellow human, AltLab', 'https://www.o-o.lt/workshop-love-letters-to-my-fellow-human/'],
  ['2023', 'How to Become an Antenna, National Art Gallery', 'https://www.jcdecauxpremija.lt/en/parodos/jcdecaux-premija-2023-mainais-i-amzius'],
  ['2023', 'The Uncertainty Principle, KUNO, EKA and Uniarts']]]]],
 ['Media', false, [['', [
  ['2024', 'Interview on national television LRT (in Lithuanian)', 'https://www.lrt.lt/mediateka/irasas/2000328199/vilniaus-gatviu-istorijas-iamzinanti-menininke-emilija-zakarauskaite-man-svarbus-ir-labiausiai-vertingas-atrodo-ejimas']]]]],
 ['Skills and languages', false, [['', [
  ['practice', 'Curating and exhibition design, writing and artist texts, analog photography, site-specific and walking-based work'],
  ['data', 'ESP32 and sensors, Arduino IDE, AI-assisted coding (JavaScript, Python)'],
  ['sound', 'Audacity; learning VCV Rack'],
  ['design', 'Photoshop, InDesign'],
  ['languages', 'Lithuanian (native), English (fluent), Finnish (learning)']]]]]
];
(function () {
  const view = document.getElementById('view');
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const row = ([when, what, href]) => el('li', {}, el('span', {}, when), href ? el('a', { href, target: '_blank', rel: 'noopener' }, what + ' ↗') : el('span', {}, what));
  function draw() {
    if (location.hash !== '#/cv' || view.querySelector('.cv')) return;
    view.replaceChildren(el('div', { className: 'cv' },
      el('h2', {}, 'Emilija Zakarauskaitė'),
      el('p', {}, 'meteorology, art, science · ', el('a', { href: 'https://www.linkedin.com/in/emilija-zak', target: '_blank', rel: 'noopener' }, 'LinkedIn ↗')),
      ...CV.map(([title, open, groups]) => el('details', { open }, el('summary', {}, title),
        el('div', {}, ...groups.flatMap(([sub, rows]) => [sub ? el('h3', {}, sub) : '', el('ul', {}, ...rows.map(row))]))))));
  }
  new MutationObserver(draw).observe(view, { childList: true });
  draw();
  document.head.insertAdjacentHTML('beforeend', `<style>
  .cv h2,.cv h3,.cv summary{font-family:var(--text-font,Carlito),Carlito,sans-serif}
  .cv h2{margin:0;font-size:28px}.cv h3{margin:12px 0 0;font-size:16px}
  .cv details{border-left:5px solid var(--b);padding:8px 14px;margin-top:10px;background:rgba(255,255,255,.6)}
  .cv summary{display:flex;justify-content:space-between;align-items:center;font-size:20px;font-weight:700;list-style:none}
  .cv summary::-webkit-details-marker{display:none}
  .cv summary::after{content:"";width:12px;height:12px;border:3px solid #090c05;border-radius:50%}
  .cv [open]>summary::after{background:var(--b)}
  .cv ul{list-style:none;margin:6px 0;padding:0}.cv li{display:grid;grid-template-columns:80px 1fr;gap:10px;margin:5px 0}
  .cv li a{font-weight:400;text-decoration:underline}
  .cv details[open]>div{animation:pop .25s ease-out}
  @keyframes pop{from{opacity:0;transform:translateY(-8px) scale(.98)}}
  @media(prefers-reduced-motion:reduce){.cv details>div{animation:none!important}}
  </style>`);
})();
