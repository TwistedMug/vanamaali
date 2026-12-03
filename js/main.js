/* ==========================================================================
   Vanamaali by Lavanya’s Art — site behaviour
   Plain JavaScript, no build step. Each feature is a small function.
   ========================================================================== */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Header: solid background after scrolling ---------- */
  function initHeader() {
    const header = $(".site-header");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  function initNav() {
    const btn = $(".nav-toggle");
    const menu = $("#nav-menu");
    const setOpen = (open) => {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("open", open);
    };
    btn.addEventListener("click", () => setOpen(btn.getAttribute("aria-expanded") !== "true"));
    // Close after a link is chosen
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  /* ---------- Hero slideshow + soft parallax ---------- */
  function initHero() {
    const slides = $$(".hero-slide");
    const dotsWrap = $(".hero-dots");
    let current = 0;
    let timer;

    const show = (i) => {
      slides[current].classList.remove("is-active");
      dotsWrap.children[current].setAttribute("aria-pressed", "false");
      current = (i + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      dotsWrap.children[current].setAttribute("aria-pressed", "true");
    };
    const start = () => { if (!reduceMotion) timer = setInterval(() => show(current + 1), CFG.heroInterval || 6000); };

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Show slide " + (i + 1));
      dot.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      dot.addEventListener("click", () => { clearInterval(timer); show(i); start(); });
      dotsWrap.appendChild(dot);
    });
    start();

    // Parallax: move the slide layer at 30% of scroll speed while hero is on screen
    if (!reduceMotion) {
      const layer = $("[data-parallax]");
      const hero = $(".hero");
      let ticking = false;
      window.addEventListener("scroll", () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y < hero.offsetHeight) layer.style.transform = `translate3d(0, ${y * 0.3}px, 0)`;
          ticking = false;
        });
      }, { passive: true });
    }
  }

  /* ---------- Gallery: build grid, filters, lightbox ---------- */
  function initGallery() {
    const items = window.GALLERY_ITEMS || [];
    const cats = window.GALLERY_CATEGORIES || [];
    const grid = $("#gallery-grid");
    const filterBar = $(".filters");

    // Build each artwork card. Real photos use <picture> with WebP + JPG fallback.
    items.forEach((item, index) => {
      const fig = document.createElement("figure");
      fig.className = "art";
      fig.tabIndex = 0;
      fig.dataset.category = item.category;
      fig.dataset.index = index;
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", `Open ${item.title}`);

      const img = `<img src="${fullSrc(item)}" alt="${esc(item.alt)}" loading="lazy" decoding="async" width="${item.w || 600}" height="${item.h || 600}">`;
      const media = item.ext ? img : `<picture><source srcset="${item.src}.webp" type="image/webp">${img}</picture>`;
      fig.innerHTML = `${media}<figcaption><strong>${esc(item.title)}</strong><span>${esc(item.category)}</span></figcaption>`;
      grid.appendChild(fig);
    });

    // "All" shows the first PREVIEW pieces until "See more" is pressed;
    // a category filter always shows every piece in that category.
    const PREVIEW = 12;
    let current = "All";
    let expanded = items.length <= PREVIEW;
    const more = document.createElement("button");
    more.type = "button";
    more.className = "btn btn-outline gallery-more";
    more.textContent = "See more";
    more.setAttribute("aria-controls", "gallery-grid");
    grid.after(more);
    // Once everything here is shown, point to Instagram for the rest of her work
    const insta = document.createElement("a");
    insta.className = "btn btn-outline gallery-more";
    insta.href = CFG.instagramUrl || "https://www.instagram.com/vanamaali_lavanya/";
    insta.target = "_blank";
    insta.rel = "noopener";
    insta.innerHTML = 'See more on Instagram <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>';
    insta.setAttribute("aria-label", "See more on Instagram (opens in a new tab)");
    insta.hidden = true;
    more.after(insta);

    // Collapsed: every piece is laid out, but the grid is clipped just below the
    // first PREVIEW pieces, so the columns end evenly behind a fade.
    const apply = () => {
      const cards = $$(".art", grid);
      cards.forEach((card) => {
        card.classList.toggle("is-hidden", current !== "All" && card.dataset.category !== current);
        card.inert = false;
        card.removeAttribute("aria-hidden");
      });
      const collapsed = current === "All" && !expanded;
      more.hidden = !collapsed;
      insta.hidden = collapsed;
      grid.classList.toggle("is-clipped", collapsed);
      grid.style.maxHeight = "";
      if (!collapsed) return;
      const clipY = Math.max(...cards.slice(0, PREVIEW).map((c) => c.offsetTop + c.offsetHeight)) + 110; // room for the fade
      grid.style.maxHeight = `${clipY}px`;
      cards.forEach((card) => {               // cut-off pieces stay out of tab order and screen readers
        if (card.offsetTop + card.offsetHeight > clipY + 1) { card.inert = true; card.setAttribute("aria-hidden", "true"); }
      });
    };
    more.addEventListener("click", () => {
      expanded = true;
      apply();
      const next = $$(".art", grid)[PREVIEW];   // move keyboard focus to the first newly shown piece
      if (next) next.focus({ preventScroll: true });
    });

    // Filter buttons: "All" + each category that has at least one item
    const used = cats.filter((c) => items.some((i) => i.category === c));
    ["All", ...used].forEach((cat, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = cat;
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", () => {
        $$("button", filterBar).forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        current = cat;
        apply();
      });
      filterBar.appendChild(b);
    });

    initLightbox(items, grid);

    // Phones: drop the right-edge fade once the swipeable filter row is scrolled to its end
    const edge = () => filterBar.classList.toggle("at-end", filterBar.scrollLeft + filterBar.clientWidth >= filterBar.scrollWidth - 4);
    filterBar.addEventListener("scroll", edge, { passive: true });
    window.addEventListener("resize", edge);
    edge();

    // Masonry: give each piece a row span matching its image's shape (grid rows are 4px)
    const layout = () => {
      const cs = getComputedStyle(grid);
      const cols = cs.gridTemplateColumns.split(" ").length;
      const gap = parseFloat(cs.columnGap) || 0;
      const row = parseFloat(cs.gridAutoRows) || 4;
      const colW = (grid.clientWidth - gap * (cols - 1)) / cols;
      $$(".art", grid).forEach((card) => {
        const item = items[card.dataset.index];
        const ratio = (item.h || 600) / (item.w || 600);
        const span = cols > 1 && ratio < 0.5 ? 2 : 1;          // very wide pieces span two columns
        const width = colW * span + gap * (span - 1);
        card.style.gridColumnEnd = `span ${span}`;
        card.style.gridRowEnd = `span ${Math.ceil((width * ratio + gap) / row)}`;
      });
    };
    layout();
    apply();
    let t;
    window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { layout(); apply(); }, 120); });
  }

  function fullSrc(item) { return `${item.src}.${item.ext || "jpg"}`; }
  function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  function initLightbox(items, grid) {
    const lb = $("#lightbox");
    const img = $(".lb-img", lb);
    const cap = $(".lb-caption", lb);
    let visible = [];   // indexes of items not hidden by the filter
    let pos = 0;
    let lastFocus = null;

    const render = () => {
      const item = items[visible[pos]];
      img.src = fullSrc(item);
      img.alt = item.alt;
      cap.innerHTML = `${esc(item.title)}<small>${esc(item.category)}</small>`;
    };
    const open = (index) => {
      visible = $$(".art:not(.is-hidden)", grid).map((el) => Number(el.dataset.index));
      pos = Math.max(0, visible.indexOf(index));
      lastFocus = document.activeElement;
      render();
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      $(".lb-close", lb).focus();
    };
    const close = () => {
      lb.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    };
    const step = (d) => { pos = (pos + d + visible.length) % visible.length; render(); };

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".art");
      if (card) open(Number(card.dataset.index));
    });
    grid.addEventListener("keydown", (e) => {
      const card = e.target.closest(".art");
      if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(Number(card.dataset.index)); }
    });
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => step(-1));
    $(".lb-next", lb).addEventListener("click", () => step(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "Tab") { // keep focus inside the dialog
        const f = $$("button", lb);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // Swipe on phones
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  /* ---------- Instagram: embedded posts, or a follow card ---------- */
  function initInstagram() {
    const wrap = $("#instagram-feed");
    const posts = CFG.instagramPosts || [];
    if (!posts.length) {
      wrap.innerHTML = `
        <a class="follow-card" href="${CFG.instagramUrl}" target="_blank" rel="noopener">
          <i class="fa-brands fa-instagram"></i>
          <strong>@vanamaali_lavanya</strong>
          <span>See the newest paintings, murals and class work on Instagram.</span>
          <span class="btn btn-ruby">Follow on Instagram</span>
        </a>`;
      return;
    }
    wrap.classList.add("has-posts");
    wrap.innerHTML = posts.map((url) =>
      `<blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14"><a href="${url}">View on Instagram</a></blockquote>`
    ).join("");
    lazyScript("https://www.instagram.com/embed.js", wrap, () => window.instgrm && window.instgrm.Embeds.process());
  }

  /* ---------- Facebook Page Plugin (iframe, loads when visible) ---------- */
  function initFacebook() {
    const wrap = $("#facebook-feed");
    if (!CFG.facebookPageUrl) return;
    whenVisible(wrap, () => {
      const width = Math.min(500, Math.max(280, Math.floor(wrap.clientWidth)));
      const src = "https://www.facebook.com/plugins/page.php?href=" + encodeURIComponent(CFG.facebookPageUrl) +
        `&tabs=timeline&width=${width}&height=560&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;
      wrap.innerHTML = `<iframe title="Vanamaali by Lavanya’s Art on Facebook" src="${src}" width="${width}" height="560" loading="lazy" allow="encrypted-media"></iframe>`;
    });
  }

  /* ---------- Forms (contact + newsletter) via Formspree ---------- */
  function initForms() {
    // Until a Formspree endpoint is set, show direct-message buttons instead of forms that cannot send.
    if (!CFG.formEndpoint) {
      $("#contact-form").hidden = true;
      $("#form-fallback").hidden = false;
      $("#newsletter").hidden = true;
      console.warn("Forms hidden: set SITE_CONFIG.formEndpoint in js/config.js (see README).");
      return;
    }
    wireForm($("#contact-form"), "Thank you! Your message was sent. Lavanya will reply soon.");
    wireForm($("#newsletter-form"), "You are subscribed. Thank you!");
  }

  function wireForm(form, successMsg) {
    if (!form) return;
    const status = $(".form-status", form);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form-status";

      // Simple validation with clear messages
      let ok = true;
      $$("[required]", form).forEach((el) => {
        const valid = el.value.trim() !== "" && (el.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));
        el.classList.toggle("invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) { status.textContent = "Please fill in each field with a valid value."; status.classList.add("err"); return; }

      if (!CFG.formEndpoint) {
        status.textContent = "Form is not connected yet. Please message us on Instagram or Facebook.";
        status.classList.add("err");
        console.warn("Set SITE_CONFIG.formEndpoint in js/config.js (see README).");
        return;
      }

      const btn = $("button[type=submit]", form);
      btn.disabled = true;
      status.textContent = "Sending…";
      try {
        const res = await fetch(CFG.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.textContent = successMsg;
        status.classList.add("ok");
        track("generate_lead", { form: form.id });
      } catch (err) {
        status.textContent = "Sorry, something went wrong. Please try again or message us on Instagram.";
        status.classList.add("err");
      } finally {
        btn.disabled = false;
      }
    });
  }

  /* ---------- "Ask about…" links pre-select the matching enquiry type ---------- */
  function initInterestLinks() {
    const select = $("#interest");
    const topic = $("#fallback-topic"); // shown while the form is not connected
    $$("[data-interest]").forEach((a) => a.addEventListener("click", () => {
      if (select) select.value = a.dataset.interest;
      if (topic) topic.textContent = a.dataset.topic || a.dataset.interest.toLowerCase();
    }));
  }

  /* ---------- Google Analytics 4 (only if an ID is set) ---------- */
  function initAnalytics() {
    const id = CFG.gaMeasurementId;
    if (!id) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
  }
  function track(name, params) { if (window.gtag) window.gtag("event", name, params); }

  /* ---------- Helpers ---------- */
  function whenVisible(el, fn) {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) { io.disconnect(); fn(); }
    }, { rootMargin: "300px" });
    io.observe(el);
  }
  function lazyScript(src, el, onload) {
    whenVisible(el, () => {
      const s = document.createElement("script");
      s.src = src; s.async = true; s.onload = onload;
      document.body.appendChild(s);
    });
  }

  /* ---------- Start ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    $("#year").textContent = new Date().getFullYear();
    initHeader();
    initNav();
    initHero();
    initGallery();
    initInstagram();
    initFacebook();
    initForms();
    initInterestLinks();
    initAnalytics();
    if (window.AOS) AOS.init({ duration: 900, easing: "ease-out-cubic", once: true, offset: 60, disable: reduceMotion });
  });
})();
