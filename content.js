// EDIT ONLY THIS FILE to change what is on the site.
// Pictures: put them in images/<project id>/ and write their exact file names below.
const SITE = {
  intro: "artist researcher walker and traveller",
  cv: "Write your CV here.\n\nNew lines are kept.",
  themes: [
    { id: "travels", name: "travels, wanders" },
    { id: "meteorology", name: "meteorology / atmospheric art" },
    { id: "drafts", name: "drafts, processes, unfinished works" }
  ],
  projects: [
    { id: "artwork-a", title: "artwork a", year: 2026, theme: "meteorology",
      // The page is built from these blocks, in this order.
      // Types: text, gallery, image, page (your own vibe-coded html file)
      blocks: [
        { type: "text", text: "short description" },
        { type: "gallery", files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"] },
        { type: "text", text: "longer explanation" }
        // { type: "page", src: "pages/my-experiment.html" }
      ] },
    { id: "art-b", title: "art b", year: 2024, theme: "travels",
      blocks: [ { type: "image", file: "1.jpg" }, { type: "text", text: "about this work" } ] },
    { id: "sketches", title: "sketches", year: 2025, theme: "drafts",
      blocks: [ { type: "gallery", files: ["1.jpg", "2.jpg"] } ] }
  ]
};
