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
window.GALLERY_CATEGORIES = ["Kerala Murals", "Wall Murals", "Traditional", "Mixed Media", "Landscapes", "Painted Décor", "Student Work", "Exhibitions"];

/* Order = order on the page. Entries under "Instagram" are small (max 640px):
   replace each with Lavanya's original file when available — same file name keeps the entry working. */
window.GALLERY_ITEMS = [
  { src: "images/gallery/krishna-pastimes-mural", title: "Krishna’s Stories — First Kerala Mural in Texas", category: "Kerala Murals", alt: "Large Kerala mural of Krishna dancing on a lotus among a crowd of villagers, cows and peacocks, below orange hills, with two visitors looking at it", w: 1440, h: 1440 },
  { src: "images/gallery/radha-krishna",               title: "Radha & Krishna",          category: "Traditional",   alt: "Painting of Krishna playing the flute beside Radha holding a lotus, with a white cow, under a scalloped arch on a starry blue night", w: 1090, h: 1600 },
  { src: "images/gallery/guruvayurappan-kerala-mural", title: "Guruvayurappan",           category: "Kerala Murals", alt: "Kerala mural of child Krishna as Guruvayurappan standing on a lotus pedestal under a jasmine garland arch, on an orange ground", w: 720, h: 860 },
  { src: "images/gallery/ashtalakshmi-temple-wall", title: "Ashtalakshmi Temple Wall", category: "Wall Murals", alt: "Wall painting in an orange panel with a maroon border: Garuda and Hanuman kneeling on either side of the conch, discus and namam, above a row of pink lotuses", w: 1600, h: 654 },
  { src: "images/gallery/ashtalakshmi-temple-mural", title: "Cows & Lotuses — Ashtalakshmi Temple", category: "Wall Murals", alt: "Wall mural at the Ashtalakshmi Temple of two cows with calves among pink lotuses under a mandala on a golden sky, with Lavanya standing in front", w: 1429, h: 772 },
  { src: "images/gallery/lakshmi-on-lotus", title: "Lakshmi on a Lotus", category: "Traditional", alt: "Painting of the goddess Lakshmi in gold and yellow seated on a pink lotus, holding lotuses, under a blue and gold arch", w: 855, h: 1095 },
  { src: "images/gallery/lakshmi-narasimha", title: "Lakshmi Narasimha", category: "Traditional", alt: "Painting of Narasimha seated with Lakshmi beneath a many-headed serpent canopy, in a golden arch on a red ground", w: 515, h: 775 },
  { src: "images/gallery/floating-mixed-media",        title: "Floating — First Place",   category: "Mixed Media",   alt: "Round textured mixed media painting in pink, blue and gold with a glowing orb, shown with a blue First Place ribbon from the Imperial Art Alliance, Sugar Land", w: 815, h: 735 },
  { src: "images/gallery/yashoda-krishna", title: "Yashoda & Krishna", category: "Traditional", alt: "Painting of Yashoda kneeling to hold young Krishna, who has butter on his face, beside a broken butter pot under a starry arch", w: 840, h: 1090 },
  { src: "images/gallery/radha-krishna-teal", title: "Radha & Krishna in Teal", category: "Kerala Murals", alt: "Teal and green line painting of Radha and Krishna cheek to cheek, with two birds among leaves and flowers", w: 1010, h: 1275 },
  { src: "images/gallery/devi-with-swans",             title: "Sri Sharadhambal — Sringeri Temple", category: "Traditional",   alt: "Lavanya seated beside her large painting of Sri Sharadhambal for the Sringeri Vidya Bharati Foundation South Temple, the goddess enthroned between two white swans on a deep blue ground", w: 1024, h: 768 },
  { src: "images/gallery/iris-mixed-media", title: "Iris", category: "Mixed Media", alt: "Gold-outlined pink and purple iris with green leaves on a marbled poured-paint background", w: 780, h: 1460 },
  { src: "images/gallery/lippan-mandala",              title: "Lippan Mandala",           category: "Mixed Media",   alt: "Lippan mirror-work mandala on a deep red circle, set on a yellow and orange damask background", w: 1398, h: 1500 },
  { src: "images/gallery/painting-the-mural", title: "Painting the Mural", category: "Kerala Murals", alt: "Lavanya beside the Krishna mural in progress, with scaffolding in front of the wall", w: 1600, h: 1200 },
  { src: "images/gallery/painting-temple-mural", title: "Painting the Temple Mural", category: "Wall Murals", alt: "Three people painting the cows-and-lotuses mural at the Ashtalakshmi Temple, with the outlines still white", w: 1024, h: 768 },
  { src: "images/gallery/dancer-with-mirror",          title: "Dancer with a Mirror",     category: "Traditional",   alt: "Painting of a classical dancer in an orange sari holding a hand mirror, framed by a carved golden arch", w: 1129, h: 1500 },
  { src: "images/gallery/bluebonnet-night", title: "Bluebonnet Night", category: "Landscapes", alt: "Field of textured bluebonnets under a tree and a purple Milky Way sky", w: 1060, h: 1060 },
  { src: "images/gallery/krishna-painted-pot", title: "Krishna Painted Pot", category: "Kerala Murals", alt: "Pot painted with young Krishna between two trees on an orange ground, with a band of peacock feathers around the rim", w: 962, h: 1600 },
  { src: "images/gallery/song-of-life-mixed-media",    title: "Song of Life — Second Place", category: "Mixed Media", alt: "Framed mixed media painting of a dancing couple silhouetted against a pink heart, with mandala patterns, flowers and a butterfly, shown with a red Second Place ribbon", w: 555, h: 560 },
  { src: "images/gallery/hand-painted-sari", title: "Hand-painted Sari — Commission", category: "Painted Décor", alt: "Commissioned hand-painted sari and blouse in deep blue and pink, with lotuses and peacock motifs", w: 650, h: 554 },
  { src: "images/gallery/peacock-feather-tray", title: "Peacock Feather Tray", category: "Painted Décor", alt: "Black tray hand-painted with a peacock feather and gold scrolls", w: 899, h: 1440 },
  { src: "images/gallery/krishna-banyan-leaf",         title: "Krishna on a Banyan Leaf", category: "Kerala Murals", alt: "Kerala mural-style painting of baby Krishna lying on a banyan leaf above swirling waves, painted on a pot", w: 653, h: 804 },
  { src: "images/gallery/sunset-sea", title: "Sunset Sea", category: "Landscapes", alt: "Painting of a golden sunset over a calm turquoise sea", w: 752, h: 615 },
  { src: "images/gallery/krishna-with-peacocks",       title: "Krishna with Peacocks",    category: "Traditional",   alt: "Painting of Krishna dancing in a forest clearing surrounded by peacocks", w: 1171, h: 1600 },
  { src: "images/gallery/lotus-painted-furniture",     title: "Lotus Panel",              category: "Painted Décor",   alt: "Hand-painted pink lotuses with green scrolling stems and white kolam borders on a yellow wooden piece", w: 1600, h: 461 },
  { src: "images/gallery/art-fair-booth", title: "At an Art Fair", category: "Exhibitions", alt: "Lavanya at her Vanamaali by Lavanya’s Art booth with Kerala murals, mandalas and hand-painted saris on display", w: 1600, h: 1200 },
  { src: "images/gallery/student-art-show", title: "Student Art Show", category: "Student Work", alt: "Families and children at Lavanya’s student art show, with the students’ paintings on display boards", w: 1600, h: 1062 },
  /* Instagram (small) */
  { src: "images/gallery/krishna-balarama-kerala-mural", title: "Krishna & Balarama",   category: "Kerala Murals", alt: "Kerala mural of Krishna and Balarama standing beside a white cow under a tree", w: 361, h: 640 },
  { src: "images/gallery/vishnu-kerala-mural",           title: "Vishnu",               category: "Kerala Murals", alt: "Kerala mural of Lord Vishnu holding a conch and discus, on an orange ground, displayed on an easel", w: 330, h: 531 },
  { src: "images/gallery/krishna-lotus-kerala-mural",    title: "Krishna on a Lotus",   category: "Kerala Murals", alt: "Kerala-style painting of a smiling blue Krishna seated on a lotus, with a background of colourful dots", w: 345, h: 640 },
  { src: "images/gallery/mural-sketch",                  title: "Mural Sketch",         category: "Kerala Murals", alt: "Pencil line drawing of a parrot among scrolling flowers and leaves, the first stage of a mural", w: 640, h: 640 },
  { src: "images/gallery/exhibition",                    title: "At the Exhibition",    category: "Exhibitions",   alt: "Visitors at a gallery exhibition looking at a framed painting on a white wall", w: 361, h: 482 }
];
