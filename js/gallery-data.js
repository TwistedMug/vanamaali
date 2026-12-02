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
window.GALLERY_CATEGORIES = ["Kerala Murals", "Mixed Media", "Wall Murals", "Traditional", "Student Work"];

/* The entries below are PLACEHOLDERS. Replace them with Lavanya's real photos. */
window.GALLERY_ITEMS = [
  { src: "images/gallery/kerala-mural-1", ext: "svg", title: "Divine Melody",        category: "Kerala Murals", alt: "Kerala mural of a deity with flute",           w: 600, h: 800 },
  { src: "images/gallery/mixed-media-1",  ext: "svg", title: "Lotus Pond",           category: "Mixed Media",   alt: "Mixed media lotus artwork",                    w: 600, h: 450 },
  { src: "images/gallery/wall-mural-1",   ext: "svg", title: "Dining Room Mural",    category: "Wall Murals",   alt: "Large floral wall mural in a home",            w: 600, h: 450 },
  { src: "images/gallery/traditional-1",  ext: "svg", title: "Temple Peacock",       category: "Traditional",   alt: "Traditional Indian peacock painting",          w: 600, h: 750 },
  { src: "images/gallery/kerala-mural-2", ext: "svg", title: "Ammā",                 category: "Kerala Murals", alt: "Kerala mural of a goddess in prayer",          w: 600, h: 700 },
  { src: "images/gallery/student-1",      ext: "svg", title: "Young Artists",        category: "Student Work",  alt: "Paintings made by children in art class",      w: 600, h: 450 },
  { src: "images/gallery/mixed-media-2",  ext: "svg", title: "Texas Bluebonnets",    category: "Mixed Media",   alt: "Award-winning bluebonnet painting",            w: 600, h: 600 },
  { src: "images/gallery/traditional-2",  ext: "svg", title: "Kolam Garden",         category: "Traditional",   alt: "Traditional pattern artwork",                  w: 600, h: 600 },
  { src: "images/gallery/wall-mural-2",   ext: "svg", title: "Temple Wall Commission", category: "Wall Murals", alt: "Mural painted for a local temple",             w: 600, h: 800 }
];
