/* ==========================================================================
   GALLERY CONTENT — one entry per artwork.
   To add a piece:
     1. Put the photo in images/gallery/ (e.g. "ganesha-mural.jpg").
     2. Run:  python3 tools/optimize_images.py   (makes a small .webp + .jpg)
     3. Add an entry below with  src: "images/gallery/ganesha-mural"  (no extension).
   Fields:
     src       path WITHOUT extension. The site loads .webp, with .jpg as fallback.
     ext       optional. Set to "svg" for the sample placeholders only.
     title     shown on hover and in the lightbox
     category  must match one of CATEGORIES below
     alt       short description for screen readers and Google
     w, h      image size in pixels (prevents layout jump while loading)
   ========================================================================== */
window.GALLERY_CATEGORIES = ["Kerala Murals", "Mixed Media", "Wall Murals", "Traditional", "Student Work", "Exhibitions"];

/* Order = order on the page. Entries marked "Instagram" are small (max 640px):
   replace each with Lavanya's original file when available — same file name keeps the entry working. */
window.GALLERY_ITEMS = [
  { src: "images/gallery/radha-krishna",               title: "Radha & Krishna",          category: "Traditional",   alt: "Painting of Krishna playing the flute beside Radha holding a lotus, with a white cow, under a scalloped arch on a starry blue night", w: 1090, h: 1600 },
  { src: "images/gallery/guruvayurappan-kerala-mural", title: "Guruvayurappan",           category: "Kerala Murals", alt: "Kerala mural of child Krishna as Guruvayurappan standing on a lotus pedestal under a jasmine garland arch, on an orange ground", w: 720, h: 860 },
  { src: "images/gallery/floating-mixed-media",        title: "Floating — First Place",   category: "Mixed Media",   alt: "Round textured mixed media painting in pink, blue and gold with a glowing orb, shown with a blue First Place ribbon from the Imperial Art Alliance, Sugar Land", w: 815, h: 735 },
  { src: "images/gallery/dancer-with-mirror",          title: "Dancer with a Mirror",     category: "Traditional",   alt: "Painting of a classical dancer in an orange sari holding a hand mirror, framed by a carved golden arch", w: 1129, h: 1500 },
  { src: "images/gallery/devi-with-swans",             title: "Devi with Swans",          category: "Traditional",   alt: "Lavanya seated beside her large painting of a goddess holding a parrot, enthroned between two white swans on a deep blue ground", w: 1024, h: 768 },
  { src: "images/gallery/lippan-mandala",              title: "Lippan Mandala",           category: "Mixed Media",   alt: "Lippan mirror-work mandala on a deep red circle, set on a yellow and orange damask background", w: 1398, h: 1500 },
  { src: "images/gallery/song-of-life-mixed-media",    title: "Song of Life — Second Place", category: "Mixed Media", alt: "Framed mixed media painting of a dancing couple silhouetted against a pink heart, with mandala patterns, flowers and a butterfly, shown with a red Second Place ribbon", w: 555, h: 560 },
  { src: "images/gallery/krishna-banyan-leaf",         title: "Krishna on a Banyan Leaf", category: "Kerala Murals", alt: "Kerala mural-style painting of baby Krishna lying on a banyan leaf above swirling waves, painted on a pot", w: 653, h: 804 },
  { src: "images/gallery/krishna-with-peacocks",       title: "Krishna with Peacocks",    category: "Traditional",   alt: "Painting of Krishna dancing in a forest clearing surrounded by peacocks", w: 1171, h: 1600 },
  { src: "images/gallery/lotus-painted-furniture",     title: "Lotus Panel",              category: "Traditional",   alt: "Hand-painted pink lotuses with green scrolling stems and white kolam borders on a yellow wooden piece", w: 1600, h: 461 },
  /* Instagram */
  { src: "images/gallery/krishna-balarama-kerala-mural", title: "Krishna & Balarama",   category: "Kerala Murals", alt: "Kerala mural of Krishna and Balarama standing beside a white cow under a tree", w: 361, h: 640 },
  { src: "images/gallery/vishnu-kerala-mural",           title: "Vishnu",               category: "Kerala Murals", alt: "Kerala mural of Lord Vishnu holding a conch and discus, on an orange ground, displayed on an easel", w: 330, h: 531 },
  { src: "images/gallery/krishna-lotus-kerala-mural",    title: "Krishna on a Lotus",   category: "Kerala Murals", alt: "Kerala-style painting of a smiling blue Krishna seated on a lotus, with a background of colourful dots", w: 345, h: 640 },
  { src: "images/gallery/mural-sketch",                  title: "Mural Sketch",         category: "Kerala Murals", alt: "Pencil line drawing of a parrot among scrolling flowers and leaves, the first stage of a mural", w: 640, h: 640 },
  { src: "images/gallery/exhibition",                    title: "At the Exhibition",    category: "Exhibitions",   alt: "Visitors at a gallery exhibition looking at a framed painting on a white wall", w: 361, h: 482 }
];
