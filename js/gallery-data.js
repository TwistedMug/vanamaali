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

/* TEMPORARY: these photos were taken from Instagram (max 640px), so they are small.
   Replace each with Lavanya's original file when available — same file name keeps the entry working. */
window.GALLERY_ITEMS = [
  { src: "images/gallery/krishna-balarama-kerala-mural", title: "Krishna & Balarama",   category: "Kerala Murals", alt: "Kerala mural of Krishna and Balarama standing beside a white cow under a tree", w: 361, h: 640 },
  { src: "images/gallery/vishnu-kerala-mural",           title: "Vishnu",               category: "Kerala Murals", alt: "Kerala mural of Lord Vishnu holding a conch and discus, on an orange ground, displayed on an easel", w: 330, h: 531 },
  { src: "images/gallery/krishna-lotus-kerala-mural",    title: "Krishna on a Lotus",   category: "Kerala Murals", alt: "Kerala-style painting of a smiling blue Krishna seated on a lotus, with a background of colourful dots", w: 345, h: 640 },
  { src: "images/gallery/mural-sketch",                  title: "Mural Sketch",         category: "Kerala Murals", alt: "Pencil line drawing of a parrot among scrolling flowers and leaves, the first stage of a mural", w: 640, h: 640 },
  { src: "images/gallery/exhibition",                    title: "At the Exhibition",    category: "Exhibitions",   alt: "Visitors at a gallery exhibition looking at a framed painting on a white wall", w: 361, h: 482 }
];
