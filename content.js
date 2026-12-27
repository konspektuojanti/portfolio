// EDIT ONLY THIS FILE. Pictures go in images/<id>/.
// type: e = exhibition/event, a = artwork, p = bigger project, ae = both, o = other
// big text: { type: "text", big: true, text: "..." }
// minor: true = shown smaller. Block types: text, image (file), gallery (files), page (src)
const SITE = {
  layout: {"cols":11,"row":20,"gap":20,"boxes":[{"type":"text","x":2,"y":1,"w":4,"h":2},{"type":"image","x":1,"y":3,"w":5,"h":10},{"type":"text","x":6,"y":1,"w":3,"h":12}]},
  cv: "Write your CV here.",
  projects: [
    { id: "analog-to-digital", type: "e", title: "analog to digital", date: "2026 08", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["ADC (1).jpg", "ADC (2).jpg", "ADC (3).jpg", "ADC (4).jpg", "ADC (5).jpg", "ADC (6).jpg", "ADC (7).jpg", "ADC (8).jpg", "ADC (9).jpg", "ADC (10).jpg", "ADC (11).jpg", "ADC (12).jpg", "ADC (13).jpg", "ADC (14).jpg", "ADC (15).jpg", "ADC (16).jpg", "ADC (17).jpg", "ADC (18).jpg", "ADC (19).jpg", "ADC (20).jpg", "ADC (21).jpg", "ADC (22).jpg"] } ] },
    { id: "sonification-of-meteorological-data-using-digital-media", type: "p", title: "Sonification of meteorological data using digital media", date: "2026 07-08", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["V (1).jpg", "V (2).jpg", "V (3).jpg", "V (4).jpg", "V (5).jpg", "V (6).jpg", "V (7).jpg", "V (8).jpg", "V (9).jpg", "KA (1).jpg", "KA (2).jpg", "KL (1).jpg", "KL (2).jpg", "KL (3).jpg", "KL (4).jpg", "H (1).jpg", "H (2).jpg", "H (3).jpg", "H (4).jpg", "H (5).jpg", "H (6).jpg", "H (7).jpg", "H (8).jpg", "H (9).jpg"] } ] },
    { id: "helsinki-heights-travel-map", type: "a", title: "helsinki heights travel map", date: "2026 03-", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "between-the-streets", type: "a", title: "{between the streets}", date: "2026 04", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["H (1).jpg", "H (2).jpg", "H (3).jpg", "H (4).jpg", "H (5).jpg"] } ] },
    { id: "means-of-travel", type: "e", title: "means of travel", date: "2025 08-09", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "susikirtimai", type: "a", title: "susikirtimai", date: "2025 01", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "travels-and-wanders", type: "e", title: "travels and wanders", date: "2025 01-02", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "catching-winds", type: "o", title: "catching winds", date: "2024 10", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "how-a-mountain-silence-looks-like", type: "a", title: "how a mountain silence looks like", date: "2024 07", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "windward", type: "a", title: "windward", date: "2024 05", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "ways-to-slow-down-time-telsiai", type: "e", title: "ways to slow down time, telsiai", date: "2024 03-05", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "streets-of-vilnius", type: "ae", title: "streets of vilnius", date: "2024 03", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "from-the-north", type: "a", title: "from the north", date: "2023 10", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "archive-of-souvenirs", type: "a", title: "archive of souvenirs", date: "2023-2024", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "drifting-noise", type: "a", title: "drifting/noise", date: "2022 10", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "fragments-of-journeys", type: "a", title: "fragments of journeys", date: "2022 05", blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "windwards-ba", type: "p", title: "windwards BA", date: "2025 05", minor: true, blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "wind-compass", type: "a", title: "wind compass", date: "2025 01", minor: true, blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "wave-sound-scape", type: "a", title: "wave:sound:scape", date: "2024 09", minor: true, blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] },
    { id: "undefined", type: "a", title: "undefined", date: "2024 04", minor: true, blocks: [
      { type: "text", text: "short description" }, { type: "gallery", files: ["1.jpg", "2.jpg"] } ] }
  ]
};
