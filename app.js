/**
 * ROHINI METALS - PREMIUM INDUSTRIAL EXPERIENCE
 * High-performance motion design, particle simulation, and 3D interactions.
 */

// Force the page to always start at the top (scroll position 0) on open or refresh, unless a hash anchor is explicitly targeted
if (typeof window !== "undefined") {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  if (!window.location.hash && window.scrollY > 0) {
    window.scrollTo(0, 0);
  }
}

const navigation = [
  ["Home", "index.html", "home"],
  ["About us", "about.html", "about"],
  ["Products", "products.html", "products"],
  ["Quality", "quality.html", "quality"],
  ["Contact", "contact.html", "contact"],
];

const companyIntro = "Established in 1999 in Tamil Nadu, India, Rohini Metals manufactures specialized aluminium powders for AAC block, pyrotechnic and industrial applications.";

/* ============================================================
   1. SITE CHROME (HEADER & FOOTER) & GLOBAL ELEMENTS
   ============================================================ */
function renderChrome() {
  const page = document.body.dataset.page || "home";
  const header = document.querySelector("#site-header");
  const footer = document.querySelector("#site-footer");
  const isProductsOverview = window.location.pathname.replace(/\/+$/, "").split("/").pop() === "products.html";

  const links = navigation.map(([label, href, key]) =>
    key === "products" ? `<details class="nav-products"><summary>Products</summary><div class="nav-products-menu"><a href="products.html"${isProductsOverview ? ' aria-current="page"' : ""}>All products</a><a href="products-pyrotechnic.html">Pyrotechnic</a><a href="products-industrial.html">Industrial / Air atomized</a><a href="products-aac.html">AAC blocks</a></div></details>` :
    `<a href="${href}"${key === page ? ' aria-current="page"' : ""}${key === "contact" ? ' class="nav-cta"' : ""}>${label}</a>`
  ).join("");

  const brand = `<a class="brand" href="index.html" aria-label="Rohini Metals home">
    <img class="brand-logo" src="assets/images/rohini-metals-logo.png" alt="Rohini Metals">
  </a>`;

  if (header) {
    header.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to content</a>
      <div class="header-inner">
        ${brand}
        <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-navigation">
          <span></span><span></span><span></span>
        </button>
        <nav class="main-nav" id="primary-navigation" aria-label="Primary navigation">
          ${links}
        </nav>
      </div>`;
  }

  if (footer) {
    const currentYear = new Date().getFullYear();
    footer.innerHTML = `
      <div class="wrap footer-main">
        <div class="footer-about">
          ${brand}
          <p>${companyIntro} Serving customers across India and preparing to extend its international market presence.</p>
        </div>
        <div class="footer-column">
          <h3>Navigation</h3>
          <div class="footer-links">
            ${navigation.map(([label, href]) => `<a href="${href}">${label}</a>`).join("")}
          </div>
        </div>
        <div class="footer-column">
          <h3>Product Range</h3>
          <div class="footer-links">
            <a href="products.html#aac">AAC Block Aluminium Powder</a>
            <a href="products.html#pyro">Pyrotechnic Aluminium Powder</a>
            <a href="products.html#industrial">Atomised Aluminium Powder</a>
            <a href="quality.html">Technical Specifications</a>
          </div>
        </div>
        <div class="footer-column footer-contact">
          <h3>Contact</h3>
          <p><a href="tel:+919843052912">+91 98430 52912</a><br><a href="tel:+919944422122">+91 99444 22122</a><br><a href="tel:+919902724399">+91 99027 24399</a><br><a href="tel:+919488252912">+91 94882 52912</a></p>
          <p><a href="mailto:rohini@tksp.in">rohini@tksp.in</a></p>
          <p>Virudhunagar – 626 001<br>Tamil Nadu, India</p>
          <div class="footer-social">
            <a href="https://wa.me/qr/6OKYAKEHY22RO1?s=p" target="_blank" rel="noopener noreferrer" aria-label="Open WhatsApp">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.88 9.88 0 0 0-8.45 14.99L2.2 22l5.15-1.35A9.9 9.9 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.06.8.82-2.98-.2-.31a8.22 8.22 0 1 1 6.92 3.81Zm4.51-6.15c-.25-.12-1.46-.72-1.68-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.96-.14.17-.29.19-.53.07-.25-.13-1.05-.39-2-1.23a7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.83-.2-.47-.4-.41-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.37 1 2.53c.12.17 1.73 2.65 4.19 3.71.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.46-.28Z"/></svg><span>WhatsApp</span>
            </a>
            <a href="https://local.google.com/place?placeid=ChIJa27rjossATsRH_9OJTSRnF4&amp;utm_medium=noren&amp;utm_source=gbp&amp;utm_campaign=2026" target="_blank" rel="noopener noreferrer" aria-label="Open Google business listing">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.52h3.24c1.9-1.75 2.98-4.32 2.98-7.37Z"/><path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.4l-3.24-2.52c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.41 13.92a6 6 0 0 1 0-3.84v-2.6H3.07a10 10 0 0 0 0 9.04l3.34-2.6Z"/><path fill="#EA4335" d="M12 5.96c1.47 0 2.79.51 3.83 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.48l3.34 2.6C7.2 7.72 9.4 5.96 12 5.96Z"/></svg><span>Google</span>
            </a>
          </div>
        </div>
      </div>
      <div class="wrap footer-bottom">
        <span>© 1999–${currentYear} Rohini Metals. All rights reserved.</span>
        <span>Precision In Every Particle · Virudhunagar, India</span>
      </div>`;
  }
}

/* ============================================================
   2. CINEMATIC INITIAL LOADER
   ============================================================ */
function initCinematicLoader() {
  const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isReduced) return;

  // Once seen in this session, do not show again
  if (sessionStorage.getItem("rm_loader_seen")) return;

  let loader = document.querySelector("#site-loader");
  if (!loader) {
    loader = document.createElement("div");
    loader.id = "site-loader";
    loader.className = "site-loader";
    loader.innerHTML = `
      <canvas id="loader-canvas" class="loader-canvas"></canvas>
      <div class="loader-content">
        <div class="loader-mark-wrap">
          <img class="loader-mark" src="assets/images/rohini-metals-logo.png" alt="Rohini Metals">
        </div>
        <div class="loader-tagline">Precision In Every Particle</div>
        <div class="loader-progress-wrap">
          <div class="loader-bar"><div class="loader-bar-fill" id="loader-bar-fill"></div></div>
          <div class="loader-counter"><span id="loader-pct">0</span>%</div>
        </div>
      </div>`;
    document.body.prepend(loader);
  }

  // Failsafe: permanently remove loader element after 800ms
  const cleanUpLoader = () => {
    sessionStorage.setItem("rm_loader_seen", "true");
    if (loader) {
      loader.classList.add("loader-hidden");
      setTimeout(() => {
        try { loader.remove(); } catch (e) {}
      }, 350);
    }
  };

  const failsafeTimeout = setTimeout(cleanUpLoader, 850);

  // Animate Loader Canvas
  const canvas = document.getElementById("loader-canvas");
  let ctx, animId;
  let particles = [];

  if (canvas) {
    ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.8,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -Math.random() * 0.9 - 0.3,
        alpha: Math.random() * 0.6 + 0.2,
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) p.y = canvas.height;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${p.alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(drawParticles);
    };
    drawParticles();
  }

  // Fast progress counter - 550ms
  const fill = document.getElementById("loader-bar-fill");
  const pct = document.getElementById("loader-pct");
  const duration = 550;
  const start = performance.now();

  const updateProgress = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(eased * 100);

    if (fill) fill.style.width = `${value}%`;
    if (pct) pct.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(updateProgress);
    } else {
      clearTimeout(failsafeTimeout);
      if (animId) cancelAnimationFrame(animId);
      cleanUpLoader();
    }
  };

  requestAnimationFrame(updateProgress);
}


/* ============================================================
   4. INTERACTIVE ALUMINIUM POWDER PARTICLE CANVAS (HERO)
   ============================================================ */
function initHeroParticleCanvas() {
  const hero = document.querySelector(".hero");
  if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let canvas = hero.querySelector(".hero-particle-canvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.className = "hero-particle-canvas";
    canvas.setAttribute("aria-hidden", "true");
    hero.insertBefore(canvas, hero.firstChild);
  }

  const ctx = canvas.getContext("2d");
  let width, height;
  let particles = [];
  let mouse = { x: -1000, y: -1000, radius: 140 };
  let isVisible = true;

  const resize = () => {
    width = canvas.width = hero.offsetWidth || window.innerWidth;
    height = canvas.height = hero.offsetHeight || 800;
  };
  resize();
  window.addEventListener("resize", resize);

  // Generate physical aluminium powder flakes with silver and blue spectrum
  const particleCount = Math.min(Math.floor(window.innerWidth / 22), 70);
  for (let i = 0; i < particleCount; i++) {
    const rnd = Math.random();
    let colorType = "silver";
    if (rnd < 0.22) colorType = "sky-blue";
    else if (rnd < 0.38) colorType = "royal-blue";

    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      baseRadius: Math.random() * 2.2 + 0.8,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -Math.random() * 0.6 - 0.2, // Gentle rising air current
      alpha: Math.random() * 0.55 + 0.2,
      shimmerSpeed: Math.random() * 0.03 + 0.01,
      shimmerPhase: Math.random() * Math.PI * 2,
      colorType: colorType,
    });
  }

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }, { passive: true });

  hero.addEventListener("mouseleave", () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  // Pause when offscreen
  const observer = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting;
  }, { threshold: 0.1 });
  observer.observe(hero);

  const draw = () => {
    if (!isVisible) {
      requestAnimationFrame(draw);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      // Brownian drift + vertical air current
      p.x += p.vx + Math.sin(p.shimmerPhase) * 0.25;
      p.y += p.vy;
      p.shimmerPhase += p.shimmerSpeed;

      // Wrap around bounds
      if (p.y < 0) p.y = height;
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;

      // Mouse repulsion / vortex effect
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        const force = (1 - dist / mouse.radius) * 2.5;
        p.x += (dx / dist) * force;
        p.y += (dy / dist) * force;
      }

      // Shimmering metallic flake reflection
      const shimmer = Math.sin(p.shimmerPhase);
      const currentAlpha = Math.max(0.12, Math.min(p.alpha + shimmer * 0.25, 0.85));

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

      if (p.colorType === "royal-blue") {
        ctx.fillStyle = `rgba(23, 105, 170, ${currentAlpha * 0.85})`;
      } else if (p.colorType === "sky-blue") {
        ctx.fillStyle = `rgba(72, 169, 230, ${currentAlpha * 0.9})`;
      } else {
        // Metallic Silver (#C0C8D2) / Cool White (#F7FAFC)
        ctx.fillStyle = `rgba(192, 200, 210, ${currentAlpha})`;
      }
      ctx.fill();
    });

    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ============================================================
   5. 3D CARD TILT & SPECULAR GLARE
   ============================================================ */
function init3DCardTilt() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.innerWidth <= 768) return; // Skip on mobile for performance

  const cards = document.querySelectorAll(".product-card, .category-card, .industry-card, .feature-band");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles (subtle & professional: max 6 degrees)
      const rotateX = ((y - centerY) / centerY) * -5.5;
      const rotateY = ((x - centerX) / centerX) * 5.5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`;
    }, { passive: true });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    });
  });
}

/* ============================================================
   6. MAGNETIC CTA BUTTONS
   ============================================================ */
function initMagneticButtons() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.innerWidth <= 768) return;

  const buttons = document.querySelectorAll(".button, .nav-cta");

  buttons.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate3d(${x * 0.22}px, ${y * 0.22}px, 0)`;
    }, { passive: true });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate3d(0, 0, 0)";
    });
  });
}

/* ============================================================
   7. NAVIGATION & SCROLL EVENTS
   ============================================================ */
function initNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const mobileQuery = window.matchMedia("(max-width: 990px)");

  const syncMenuOffset = () => {
    if (header) {
      document.documentElement.style.setProperty("--mobile-nav-top", `${header.offsetHeight}px`);
    }
  };

  const setMenuState = (open) => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  };

  const updateScroll = () => {
    const scrolled = window.scrollY > 24;
    header?.classList.toggle("scrolled", scrolled);
    syncMenuOffset();
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  toggle?.addEventListener("click", () => {
    setMenuState(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    setMenuState(false);
  }));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") {
      setMenuState(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!mobileQuery.matches || toggle?.getAttribute("aria-expanded") !== "true") return;
    if (!nav?.contains(event.target) && !toggle?.contains(event.target)) setMenuState(false);
  });

  const handleViewportChange = () => {
    syncMenuOffset();
    if (!mobileQuery.matches) setMenuState(false);
  };
  mobileQuery.addEventListener("change", handleViewportChange);
  window.addEventListener("resize", syncMenuOffset, { passive: true });
  syncMenuOffset();
}

/* ============================================================
   8. SCROLL REVEAL & COUNTERS
   ============================================================ */
function initReveal() {
  const elements = document.querySelectorAll(".reveal, .reveal-slide-up, .reveal-slide-left, .reveal-slide-right, .reveal-scale, .image-slide-mask");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: "0px 0px 50px 0px" });

  elements.forEach((element) => observer.observe(element));

  // Immediate visibility guarantee for elements in or near initial viewport
  setTimeout(() => {
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add("is-visible");
      }
    });
  }, 250);
}

function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const animate = (element) => {
    const target = Number(element.dataset.count);
    if (reducedMotion) {
      element.textContent = target.toLocaleString();
      return;
    }
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((counter) => observer.observe(counter));
}

/* ============================================================
   9. EXACT PRODUCT DATA & CATALOG ENGINE
   ============================================================ */
const productData = [
  {
    id: "rmdg", category: "aac", grade: "AAC block powder", name: "RMDG 60",
    desc: "Aluminium powder for AAC block manufacturing with controlled gas volumetry and DEG solvent.",
    image: "assets/images/atomising-plant-building.jpg",
    specs: [
      ["Screen Analysis <45 µm", "65–75%"],
      ["Metallic Aluminium (Gas Volumetry)", "92% Min."],
      ["Average Particle Size D50", "45–55 µm Typical"],
      ["Miscibility in Water", "Miscible"],
      ["Non-Volatile Matter", "80 ± 2%"],
      ["Solvent", "DEG"],
    ]
  },
  {
    id: "rmc", category: "aac", grade: "AAC block powder", name: "RMC 60",
    desc: "Aluminium powder grade developed for AAC block manufacturing with high active metal content.",
    image: "assets/images/atomisation-ball-mill.jpg",
    specs: [
      ["Particle Size <45 µm", "65–78%"],
      ["Bulk Density", "0.18–0.25 g/cm³"],
      ["Specific Surface Area", "12,000–15,000 cm²/g"],
      ["Average Particle Size D50", "35–45 µm"],
      ["Active Metal Content", "92.0% Min."],
      ["Miscibility in Water", "Miscible"],
    ]
  },
  {
    id: "rma", category: "pyro", grade: "Pyrotechnic powder", name: "RMA",
    desc: "A defined particle-size and physical-property grade in the pyrotechnic range.",
    image: "assets/images/pyrotechnic-powder-drums.jpg",
    specs: [
      ["−45 µm", "%", "75–88"],
      ["+45 µm", "%", "12–25"],
      ["Aluminium Content", "%", "98 min"],
      ["Bulk Density", "g/cc", "0.24 max"],
      ["Additive / Fatty Matter", "%", "1.2 max"],
      ["Acid Insolubles", "%", "0.1 max"],
      ["Iron", "%", "0.2 max"],
      ["Wettability", "—", "Non-Wettable"],
    ]
  },
  {
    id: "rmr", category: "pyro", grade: "Pyrotechnic powder", name: "RMR",
    desc: "A defined particle-size and physical-property grade in the pyrotechnic range.",
    image: "assets/images/pyrotechnic-burn-test.jpg",
    specs: [
      ["−45 µm", "%", "60–70"],
      ["+45 µm", "%", "30–40"],
      ["Aluminium Content", "%", "98 min"],
      ["Bulk Density", "g/cc", "0.18 max"],
      ["Additive / Fatty Matter", "%", "1.2 max"],
      ["Acid Insolubles", "%", "0.1 max"],
      ["Iron", "%", "0.2 max"],
      ["Wettability", "—", "Non-Wettable"],
    ]
  },
  {
    id: "rmf", category: "pyro", grade: "Pyrotechnic powder", name: "RMF",
    desc: "A defined particle-size and physical-property grade in the pyrotechnic range with wettable formulation.",
    image: "assets/images/powder-drum-inventory.jpg",
    specs: [
      ["−45 µm", "%", "40–50"],
      ["+45 µm", "%", "50–60"],
      ["Aluminium Content", "%", "99 min"],
      ["Bulk Density", "g/cc", "0.24 max"],
      ["Additive / Fatty Matter", "%", "0.7 max"],
      ["Acid Insolubles", "%", "0.1 max"],
      ["Iron", "%", "0.2 max"],
      ["Wettability", "—", "Wettable"],
    ]
  },
  {
    id: "coarse", category: "industrial", grade: "Atomised powder", name: "Coarse",
    desc: "Coarse atomised aluminium powder for metallurgy, chemical and industrial requirements.",
    image: "assets/images/raw-aluminium-ingots.jpg",
    specs: [
      ["+25 BSS Mesh", "Nil"],
      ["+60 BSS Mesh", "40% Max"],
      ["+100 BSS Mesh", "70% Max"],
      ["+200 BSS Mesh", "—"],
      ["+350 BSS Mesh", "—"],
      ["−100 BSS Mesh", "5% Max"],
      ["−350 BSS Mesh", "—"],
      ["Bulk Density", "1.1–1.2 g/cc"],
    ]
  },
  {
    id: "fine", category: "industrial", grade: "Atomised powder", name: "Fine",
    desc: "Fine atomised aluminium powder for industrial requirements.",
    image: "assets/images/powder-collection-station.jpg",
    specs: [
      ["+25 BSS Mesh", "—"],
      ["+60 BSS Mesh", "—"],
      ["+100 BSS Mesh", "2% Max"],
      ["+200 BSS Mesh", "30% Max"],
      ["+350 BSS Mesh", "30% Max"],
      ["−100 BSS Mesh", "—"],
      ["−350 BSS Mesh", "45% Min"],
      ["Bulk Density", "1.15–1.25 g/cc"],
    ]
  },
  {
    id: "super-fine", category: "industrial", grade: "Atomised powder", name: "Super Fine",
    desc: "Super fine atomised aluminium powder for specialized industrial applications.",
    image: "assets/images/cyclone-classifier-tower.jpg",
    specs: [
      ["+25 BSS Mesh", "—"],
      ["+60 BSS Mesh", "—"],
      ["+100 BSS Mesh", "—"],
      ["+200 BSS Mesh", "2% Max"],
      ["+350 BSS Mesh", "40% Max"],
      ["−100 BSS Mesh", "—"],
      ["−350 BSS Mesh", "60% Min"],
      ["Bulk Density", "1.2–1.4 g/cc"],
    ]
  },
  {
    id: "dust", category: "industrial", grade: "Atomised powder", name: "Dust",
    desc: "Dust grade atomised aluminium powder with high sub-350 mesh distribution.",
    image: "assets/images/sieve-shaker-room.jpg",
    specs: [
      ["+25 BSS Mesh", "—"],
      ["+60 BSS Mesh", "—"],
      ["+100 BSS Mesh", "—"],
      ["+200 BSS Mesh", "—"],
      ["+350 BSS Mesh", "20% Max"],
      ["−100 BSS Mesh", "—"],
      ["−350 BSS Mesh", "80% Min"],
      ["Bulk Density", "1.2–1.4 g/cc"],
    ]
  },
];

const categories = {
  aac: {
    name: "AAC Block Aluminium Powder",
    eyebrow: "AAC block applications",
    description: "Grades for AAC block manufacturing with defined particle-size, active metal and gas volumetry specifications."
  },
  pyro: {
    name: "Pyrotechnic Aluminium Powder",
    eyebrow: "Pyrotechnic applications",
    description: "RMA, RMR and RMF grades with defined particle-size and physical-property specifications."
  },
  industrial: {
    name: "Atomised Aluminium Powder",
    eyebrow: "Industrial applications",
    description: "Technical specifications across our Coarse, Fine, Super Fine and Dust grades."
  },
};

function renderProducts() {
  const root = document.querySelector("#product-catalog");
  if (!root) return;

  root.innerHTML = Object.entries(categories).map(([category, details]) => {
    const cards = productData
      .filter((product) => product.category === category)
      .map((product, index) => `
        <article class="product-card reveal reveal-delay-${Math.min(index + 1, 3)}" data-category="${category}">
          <div class="product-visual">
            <img class="product-visual-img" src="${product.image}" alt="${product.name} – ${details.eyebrow}" loading="lazy">
            <div class="product-visual-overlay"></div>
            <span class="product-visual-tag">${details.eyebrow}</span>
          </div>
          <div class="product-card-body">
            <span class="product-grade-pill">${product.grade}</span>
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <button class="spec-button" type="button" data-product="${product.id}" aria-haspopup="dialog">
              View specifications <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>`).join("");

    return `
      <section class="product-section" id="${category}" data-product-section="${category}">
        <div class="product-section-heading reveal">
          <div>
            <p class="eyebrow ${category === 'pyro' ? 'eyebrow-blue' : category === 'industrial' ? 'eyebrow-teal' : ''}">${details.eyebrow}</p>
            <h2>${details.name}</h2>
            <p class="lead">${details.description}</p>
          </div>
          <span class="product-count-badge">${productData.filter((p) => p.category === category).length} Available Grades</span>
        </div>
        <div class="product-grid">${cards}</div>
      </section>`;
  }).join("");

  initReveal();
  initProductInteractions();
  init3DCardTilt();
}

function initProductInteractions() {
  const dialog = document.querySelector("#spec-dialog");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const sections = document.querySelectorAll("[data-product-section]");

  filterButtons.forEach((button) => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    sections.forEach((section) => {
      section.hidden = filter !== "all" && section.dataset.productSection !== filter;
    });
  }));

  document.querySelectorAll(".spec-button").forEach((button) => button.addEventListener("click", () => {
    const product = productData.find((item) => item.id === button.dataset.product);
    if (!product || !dialog) return;
    const category = categories[product.category];

    const rows = product.specs.map((row) => row.length === 3
      ? `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`
      : `<tr><td>${row[0]}</td><td>${row[1]}</td></tr>`).join("");

    const headers = product.specs[0].length === 3
      ? "<tr><th>Parameter</th><th>Unit</th><th>Published Value</th></tr>"
      : "<tr><th>Specification Parameter</th><th>Published Value</th></tr>";

    dialog.querySelector(".dialog-content").innerHTML = `
      <p class="eyebrow">${category.eyebrow}</p>
      <h2 id="dialog-title">${product.name}</h2>
      <p>${product.desc}</p>
      <div class="spec-table-wrap">
        <table class="spec-table">
          <thead>${headers}</thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;

    // Add direct enquiry button linking to contact page with pre-filled grade
    const dialogBody = dialog.querySelector(".dialog-body");
    if (dialogBody) {
      dialogBody.innerHTML = `
        <p>Technical values are reproduced from published manufacturing data. For quotes, batch certificates, or custom particle specifications, contact our team.</p>
        <div class="dialog-actions">
          <a class="button" href="contact.html?grade=${encodeURIComponent(product.name)}">
            Enquire about ${product.name} <span class="button-arrow" aria-hidden="true">→</span>
          </a>
        </div>`;
    }

    dialog.showModal();
  }));

  dialog?.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function initProductAnchors() {
  const links = document.querySelectorAll(".product-subnav a");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  document.querySelectorAll(".product-section").forEach((section) => observer.observe(section));
}

/* ============================================================
   PRODUCT GUIDE CHAT WIDGET
   Reads the published product cards from products.html.
   ============================================================ */
function initProductGuide() {
  const widget = document.createElement("div");
  widget.className = "product-guide";
  widget.innerHTML = `
    <section class="product-guide-panel" id="product-guide-panel" role="dialog" aria-labelledby="product-guide-title" aria-modal="false" hidden>
      <header class="product-guide-header">
        <div class="product-guide-brand"><span class="product-guide-mark" aria-hidden="true">RM</span><div><h2 id="product-guide-title">Rohini Metals Chatbot</h2><p>Product guide · catalogue-based</p></div></div>
        <button class="product-guide-close" type="button" aria-label="Close product guide">×</button>
      </header>
      <div class="product-guide-body">
        <p class="product-guide-intro">Welcome. Choose a grade to review its published description and specifications, then open its product details or enquire with our team.</p>
        <p class="product-guide-disclosure">This is a product guide, not a generative AI chatbot. It uses the website catalogue only.</p>
        <p class="product-guide-status" role="status" aria-live="polite">Loading product catalogue…</p>
        <div class="product-guide-options" aria-label="Product grades"></div>
        <article class="product-guide-detail" hidden>
          <button class="product-guide-back" type="button"><span aria-hidden="true">←</span> All grades</button>
          <p class="product-guide-category"></p>
          <h3 class="product-guide-product" tabindex="-1"></h3>
          <p class="product-guide-description"></p>
          <h4>Published specifications</h4>
          <dl class="product-guide-specs"></dl>
          <div class="product-guide-actions">
            <a class="product-guide-link product-guide-detail-link">View product details <span aria-hidden="true">↗</span></a>
            <a class="product-guide-link product-guide-contact-link">Enquire about this grade <span aria-hidden="true">↗</span></a>
          </div>
          <button class="product-guide-speak" type="button">Read description aloud</button>
          <p class="product-guide-speech-note" hidden></p>
        </article>
      </div>
    </section>
    <button class="product-guide-launcher" type="button" aria-expanded="false" aria-controls="product-guide-panel" aria-label="Open Rohini Metals product guide">
      <span class="product-guide-launcher-mark" aria-hidden="true">RM</span>
      <span class="product-guide-launcher-copy"><strong>Product guide</strong><small>Need help choosing?</small></span>
      <span class="product-guide-launcher-arrow" aria-hidden="true">↗</span>
    </button>`;
  document.body.appendChild(widget);

  const panel = widget.querySelector(".product-guide-panel");
  const body = widget.querySelector(".product-guide-body");
  const launcher = widget.querySelector(".product-guide-launcher");
  const closeButton = widget.querySelector(".product-guide-close");
  const status = widget.querySelector(".product-guide-status");
  const options = widget.querySelector(".product-guide-options");
  const detail = widget.querySelector(".product-guide-detail");
  const productHeading = widget.querySelector(".product-guide-product");
  const speechButton = widget.querySelector(".product-guide-speak");
  const speechNote = widget.querySelector(".product-guide-speech-note");
  let catalogue = [];
  let selectedProduct = null;
  let isSpeaking = false;
  const speechAvailable = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  const stopSpeech = () => {
    if (speechAvailable) window.speechSynthesis.cancel();
    isSpeaking = false;
    speechButton.textContent = "Read product info aloud";
  };

  const normalizeText = (value) => value.replace(/\s+/g, " ").trim();
  const slugify = (value) => normalizeText(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const readCatalogue = (documentToRead, assignAnchors) => Array.from(documentToRead.querySelectorAll(".shop-section .shop-card")).map((card) => {
    const section = card.closest(".shop-section");
    const heading = card.querySelector("h3");
    if (!section || !heading) return null;
    const name = normalizeText(heading.textContent);
    const id = `grade-${slugify(name)}`;
    if (assignAnchors) card.id = id;
    const description = card.querySelector(".shop-card-content > p:not(.shop-card-type)");
    const category = card.querySelector(".shop-tag");
    const specs = Array.from(card.querySelectorAll(".shop-specs > div")).map((row) => [
      normalizeText(row.querySelector("dt")?.textContent || ""),
      normalizeText(row.querySelector("dd")?.textContent || "")
    ]).filter(([label, value]) => label && value);
    return {
      id,
      name,
      category: normalizeText(category?.textContent || section.querySelector(".shop-kicker")?.textContent || "Product"),
      description: normalizeText(description?.textContent || ""),
      specs,
      detailUrl: `products.html#${id}`,
      contactUrl: `contact.html?grade=${encodeURIComponent(name)}#enquiry-form`
    };
  }).filter((product) => product && product.description);

  const renderChoices = () => {
    options.replaceChildren();
    const groups = new Map();
    catalogue.forEach((product) => {
      if (!groups.has(product.category)) groups.set(product.category, []);
      groups.get(product.category).push(product);
    });

    groups.forEach((products, category) => {
      const group = document.createElement("section");
      group.className = "product-guide-group";
      const label = document.createElement("h3");
      label.textContent = category;
      group.appendChild(label);
      products.forEach((product) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "product-guide-choice";
        button.dataset.productId = product.id;
        const name = document.createElement("strong");
        name.textContent = product.name;
        const description = document.createElement("span");
        description.textContent = product.description;
        const arrow = document.createElement("span");
        arrow.className = "product-guide-choice-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";
        button.append(name, description, arrow);
        group.appendChild(button);
      });
      options.appendChild(group);
    });
  };

  const displayCatalogue = () => {
    if (!catalogue.length) return;
    renderChoices();
    status.textContent = `${catalogue.length} published product grades available.`;
    status.hidden = false;
  };

  const showProduct = (product, moveFocus) => {
    stopSpeech();
    selectedProduct = product;
    body.scrollTop = 0;
    options.hidden = true;
    detail.hidden = false;
    status.hidden = true;
    widget.querySelector(".product-guide-category").textContent = product.category;
    productHeading.textContent = product.name;
    widget.querySelector(".product-guide-description").textContent = product.description;

    const specs = widget.querySelector(".product-guide-specs");
    specs.replaceChildren();
    product.specs.forEach(([label, value]) => {
      const term = document.createElement("dt");
      term.textContent = label;
      const definition = document.createElement("dd");
      definition.textContent = value;
      specs.append(term, definition);
    });

    const detailLink = widget.querySelector(".product-guide-detail-link");
    detailLink.href = product.detailUrl;
    const contactLink = widget.querySelector(".product-guide-contact-link");
    contactLink.href = product.contactUrl;
    speechButton.disabled = !speechAvailable;
    speechButton.textContent = speechAvailable ? "Read product info aloud" : "Read-aloud unavailable";
    speechNote.hidden = speechAvailable;
    speechNote.textContent = speechAvailable ? "" : "Speech is not supported in this browser.";
    if (moveFocus) productHeading.focus({ preventScroll: true });
  };

  const showChoices = () => {
    stopSpeech();
    selectedProduct = null;
    body.scrollTop = 0;
    detail.hidden = true;
    options.hidden = false;
    status.hidden = true;
    widget.querySelector(".product-guide-options .product-guide-choice")?.focus();
  };

  const closeGuide = () => {
    stopSpeech();
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  };

  launcher.addEventListener("click", () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    launcher.setAttribute("aria-expanded", String(opening));
    if (opening) {
      (selectedProduct ? productHeading : closeButton).focus();
    } else {
      stopSpeech();
    }
  });
  closeButton.addEventListener("click", closeGuide);
  widget.querySelector(".product-guide-back").addEventListener("click", showChoices);
  widget.querySelectorAll(".product-guide-detail-link, .product-guide-contact-link").forEach((link) => {
    link.addEventListener("click", closeGuide);
  });
  options.addEventListener("click", (event) => {
    const button = event.target.closest("[data-product-id]");
    if (!button) return;
    const product = catalogue.find((item) => item.id === button.dataset.productId);
    if (product) showProduct(product, true);
  });
  speechButton.addEventListener("click", () => {
    if (!speechAvailable || !selectedProduct) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    const utterance = new SpeechSynthesisUtterance([
      selectedProduct.name,
      selectedProduct.description,
      ...selectedProduct.specs.map(([label, value]) => `${label}: ${value}`)
    ].join(". "));
    utterance.onend = () => {
      isSpeaking = false;
      speechButton.textContent = "Read product info aloud";
    };
    utterance.onerror = () => {
      isSpeaking = false;
      speechButton.textContent = "Read product info aloud";
      speechNote.hidden = false;
      speechNote.textContent = "Read-aloud could not start in this browser.";
    };
    isSpeaking = true;
    speechButton.textContent = "Stop reading";
    window.speechSynthesis.speak(utterance);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) closeGuide();
  });

  const currentPageProducts = document.querySelectorAll(".shop-section .shop-card");
  if (currentPageProducts.length) {
    catalogue = readCatalogue(document, true);
    const showProductCard = () => {
      if (!window.location.hash.startsWith("#grade-")) return;
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (!target) return;
      const specs = target.querySelector("details");
      if (specs) specs.open = true;
      requestAnimationFrame(() => {
        target.scrollIntoView({ block: "start" });
        const heading = target.querySelector("h3");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        }
      });
    };
    window.addEventListener("hashchange", showProductCard);
    showProductCard();
  } else {
    fetch(new URL("products.html", window.location.href), { credentials: "same-origin" })
      .then((response) => {
        if (!response.ok) throw new Error("Catalogue request failed");
        return response.text();
      })
      .then((html) => {
        const source = new DOMParser().parseFromString(html, "text/html");
        catalogue = readCatalogue(source, false);
        if (!catalogue.length) throw new Error("No products found");
        displayCatalogue();
      })
      .catch(() => {
        status.textContent = "The catalogue could not be loaded. Please view the product range or contact our team.";
        const fallback = document.createElement("a");
        fallback.className = "product-guide-link product-guide-fallback";
        fallback.href = "products.html";
        fallback.textContent = "View all products";
        options.appendChild(fallback);
      });
  }

  displayCatalogue();
}

/* ============================================================
   10. CONTACT FORM WITH AUTO-PREFILL & VALIDATION
   ============================================================ */
function initContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  // Auto pre-fill product grade if passed in query param (?grade=RMDG 60)
  const urlParams = new URLSearchParams(window.location.search);
  const requestedGrade = urlParams.get("grade") || urlParams.get("product");
  const productSelect = form.querySelector("#product");
  const messageInput = form.querySelector("#message");

  if (requestedGrade && productSelect) {
    const options = Array.from(productSelect.options);
    let match = options.find((opt) => opt.value.toLowerCase() === requestedGrade.toLowerCase() || opt.text.toLowerCase().includes(requestedGrade.toLowerCase()));
    if (!match) {
      match = new Option(requestedGrade, requestedGrade);
      productSelect.add(match);
    }
    productSelect.value = match.value;
    if (messageInput && !messageInput.value) {
      messageInput.value = `I would like to inquire about specifications, pricing, and availability for ${requestedGrade}.`;
    }
  }

  const response = form.querySelector(".form-response");
  const fields = [...form.querySelectorAll("[required]")];

  const validate = (field) => {
    const valid = field.checkValidity();
    field.setAttribute("aria-invalid", String(!valid));
    const error = form.querySelector(`[data-error-for="${field.name}"]`);
    if (error) {
      error.textContent = valid ? "" : field.validity.typeMismatch ? "Enter a valid email address." : "This field is required.";
    }
    return valid;
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () => validate(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validate(field);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const valid = fields.map(validate).every(Boolean);
    if (!valid) {
      fields.find((field) => !field.checkValidity())?.focus();
      return;
    }

    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    if (response) {
      response.hidden = false;
      response.textContent = "Sending your enquiry…";
    }
    try {
      await fetch("https://script.google.com/macros/s/AKfycbzKaLiezENEDJFYhaRP5whzxPCEBZHSc38UXtmKdgRIv4AhJzpBgWfHsUmnkOVWYCCZ/exec", {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(new FormData(form))
      });
      if (response) response.textContent = "Your enquiry was sent. We cannot confirm delivery automatically; please contact us if you need confirmation.";
    } catch (error) {
      if (response) response.textContent = "We couldn't send your enquiry. Please try again or email rohini@tksp.in.";
    } finally {
      button.disabled = false;
      if (response) response.focus();
    }
  });
}

/* ============================================================
   11. FULL-WIDTH CINEMATIC HERO SLIDESHOW
   ============================================================ */
function initHeroSlideshow() {
  const slider = document.querySelector("#hero-slider");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll(".hero-slide"));
  const indicators = Array.from(slider.querySelectorAll(".hero-indicator"));
  const prevBtn = slider.querySelector("#hero-prev-btn");
  const nextBtn = slider.querySelector("#hero-next-btn");

  if (!slides.length) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  let isPaused = false;
  let isSliderVisible = true;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slideDuration = 6000; // 6 seconds per slide

  const resetKenBurns = (slideEl) => {
    const img = slideEl.querySelector(".hero-slide-bg img");
    if (img) {
      img.style.animation = "none";
      void img.offsetWidth; // Force CSS reflow
      img.style.animation = "heroKenBurns 10s ease-out forwards";
    }
  };

  const goToSlide = (targetIndex) => {
    if (targetIndex < 0) {
      targetIndex = slides.length - 1;
    } else if (targetIndex >= slides.length) {
      targetIndex = 0;
    }

    // Deactivate previous slide
    slides[currentIndex].classList.remove("active");
    slides[currentIndex].setAttribute("aria-hidden", "true");
    if (indicators[currentIndex]) {
      indicators[currentIndex].classList.remove("active");
      indicators[currentIndex].setAttribute("aria-selected", "false");
    }

    // Activate target slide
    currentIndex = targetIndex;
    slides[currentIndex].classList.add("active");
    slides[currentIndex].setAttribute("aria-hidden", "false");
    resetKenBurns(slides[currentIndex]);

    if (indicators[currentIndex]) {
      indicators[currentIndex].classList.add("active");
      indicators[currentIndex].setAttribute("aria-selected", "true");
    }

    resetAutoplayTimer();
  };

  const startAutoplay = () => {
    if (reducedMotion) return;
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => {
      if (!isPaused && isSliderVisible && !document.hidden) {
        goToSlide(currentIndex + 1);
      }
    }, slideDuration);
  };

  const resetAutoplayTimer = () => {
    if (autoplayTimer) clearInterval(autoplayTimer);
    startAutoplay();
  };

  // Previous and Next buttons
  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
  }

  // Minimalist Indicator dots
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => goToSlide(index));
  });

  // Pause on hover or focus
  slider.addEventListener("mouseenter", () => {
    isPaused = true;
  });

  slider.addEventListener("mouseleave", () => {
    isPaused = false;
  });

  slider.addEventListener("focusin", () => {
    isPaused = true;
  });

  slider.addEventListener("focusout", () => {
    isPaused = false;
  });

  if ("IntersectionObserver" in window) {
    const sliderObserver = new IntersectionObserver(([entry]) => {
      isSliderVisible = entry.isIntersecting;
    }, { threshold: 0.1 });
    sliderObserver.observe(slider);
  }

  // Keyboard navigation when slider is active
  window.addEventListener("keydown", (e) => {
    const rect = slider.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (!isVisible) return;

    if (e.key === "ArrowLeft") {
      goToSlide(currentIndex - 1);
    } else if (e.key === "ArrowRight") {
      goToSlide(currentIndex + 1);
    }
  });

  // Touch Swipe Support on mobile
  let touchStartX = 0;
  let touchEndX = 0;

  slider.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slider.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        goToSlide(currentIndex - 1); // Swiped right
      } else {
        goToSlide(currentIndex + 1); // Swiped left
      }
    }
  }, { passive: true });

  // Initialize first slide
  goToSlide(0);
  startAutoplay();
}

/* ============================================================
   12. FULL-SCREEN FACILITY & INFRASTRUCTURE SHOWCASE SLIDESHOW
   ============================================================ */
function initFacilityShowcase() {
  const container = document.querySelector("#facility-viewer-container");
  if (!container) return;

  const slides = Array.from(container.querySelectorAll(".facility-slide"));
  const thumbs = Array.from(container.querySelectorAll(".facility-thumb"));
  const thumbsStrip = container.querySelector("#facility-thumbs-strip") || container.querySelector(".facility-thumbs-scroll");
  const prevBtn = container.querySelector("#facility-prev-btn");
  const nextBtn = container.querySelector("#facility-next-btn");
  const fsBtn = container.querySelector("#facility-fs-btn");
  const stageTag = container.querySelector("#facility-stage-tag");
  const counterEl = container.querySelector("#facility-counter");
  const captionTitle = container.querySelector("#facility-caption-title");
  const captionDesc = container.querySelector("#facility-caption-desc");

  if (!slides.length) return;

  const facilityData = [
    {
      title: "Factory Campus & Main Entrance Gate",
      tag: "Plant Infrastructure",
      desc: "Official factory entrance and administrative office in Virudhunagar, welcoming commercial partners and logistics fleet since 1999."
    },
    {
      title: "Internal Campus Roadway",
      tag: "Logistics Infrastructure",
      desc: "A view along the internal road and surrounding buildings."
    },
    {
      title: "Laboratory Exterior",
      tag: "Facility Infrastructure",
      desc: "The laboratory building and equipment in the surrounding grounds."
    },
    {
      title: "Aluminium Ingots & Furnace",
      tag: "Raw Materials",
      desc: "Stacks of aluminium ingots beside a melting furnace."
    },
    {
      title: "Production Building Exterior",
      tag: "Processing Facility",
      desc: "An exterior view of a production building on the campus."
    },
    {
      title: "Atomising Plant Primary Facility",
      tag: "Atomisation Plant",
      desc: "The atomising plant building within the factory campus."
    },
    {
      title: "Analytical & Quality Testing Laboratory",
      tag: "Quality Control",
      desc: "The entrance to the laboratory building at the facility."
    },
    {
      title: "Sieve Shaker Separation Hall",
      tag: "Precision Sieving",
      desc: "The entrance to the sieve shaker room."
    },
    {
      title: "Pyrotechnic Ignition & Burn Testing",
      tag: "Combustion Assays",
      desc: "A view of flame testing equipment."
    },
    {
      title: "Pyrotechnic Powder Drums",
      tag: "Product Storage",
      desc: "Drums of pyrotechnic aluminium powder in a covered area."
    },
    {
      title: "Weatherproof Steel Drum Inventory Yard",
      tag: "Finished Inventory",
      desc: "Rows of drums in a covered storage area."
    },
    {
      title: "Rohini Metals Facility Entrance",
      tag: "Facility Grounds",
      desc: "A view of the entrance and surrounding greenery."
    }
  ];

  slides.forEach((slide, index) => { slide.dataset.index = index; });
  thumbs.forEach((thumb, index) => {
    thumb.dataset.thumbIndex = index;
    const label = thumb.querySelector(".thumb-label");
    if (label) label.textContent = label.textContent.replace(/^\d+/, String(index + 1).padStart(2, "0"));
    const ariaLabel = thumb.getAttribute("aria-label");
    if (ariaLabel) thumb.setAttribute("aria-label", ariaLabel.replace(/^Slide \d+/, `Slide ${index + 1}`));
  });

  let currentIndex = 0;
  let autoplayTimer = null;
  let isAutoplay = true;
  const slideDuration = 5000; // 5 seconds per slide

  const goToSlide = (targetIndex) => {
    if (targetIndex < 0) {
      targetIndex = slides.length - 1;
    } else if (targetIndex >= slides.length) {
      targetIndex = 0;
    }

    // Toggle active slide
    slides[currentIndex].classList.remove("active");
    if (thumbs[currentIndex]) {
      thumbs[currentIndex].classList.remove("active");
      thumbs[currentIndex].setAttribute("aria-selected", "false");
    }

    currentIndex = targetIndex;
    slides[currentIndex].classList.add("active");

    if (thumbs[currentIndex]) {
      thumbs[currentIndex].classList.add("active");
      thumbs[currentIndex].setAttribute("aria-selected", "true");
      // Scroll ONLY the horizontal thumbnail strip inside its container; NEVER scroll the webpage window
      if (thumbsStrip) {
        const thumb = thumbs[currentIndex];
        const scrollTarget = thumb.offsetLeft - (thumbsStrip.clientWidth / 2) + (thumb.clientWidth / 2);
        thumbsStrip.scrollTo({ left: Math.max(0, scrollTarget), behavior: "smooth" });
      }
    }

    // Update Captions and Badges
    const data = facilityData[currentIndex];
    if (data) {
      if (captionTitle) captionTitle.textContent = data.title;
      if (captionDesc) captionDesc.textContent = data.desc;
      if (stageTag) stageTag.textContent = data.tag;
      if (counterEl) {
        counterEl.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      }
    }

    resetTimer();
  };

  const startAutoplay = () => {
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, slideDuration);
  };

  const resetTimer = () => {
    if (autoplayTimer) clearInterval(autoplayTimer);
    startAutoplay();
  };

  // Nav buttons
  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
  }

  // Thumbnails click
  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => goToSlide(index));
  });

  // Full-screen mode toggle
  if (fsBtn) {
    fsBtn.addEventListener("click", () => {
      container.classList.toggle("is-fullscreen");
      const isFs = container.classList.contains("is-fullscreen");
      fsBtn.querySelector("span").textContent = isFs ? "Exit Full Screen" : "Full Screen";

      if (isFs && document.fullscreenEnabled && !document.fullscreenElement) {
        container.requestFullscreen().catch(() => {});
      } else if (!isFs && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    });
  }

  // Exit full-screen on ESC key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && container.classList.contains("is-fullscreen")) {
      container.classList.remove("is-fullscreen");
      if (fsBtn) fsBtn.querySelector("span").textContent = "Full Screen";
    }
  });

  // Pause autoplay on mouse hover over viewport
  const viewport = container.querySelector("#facility-viewport");
  if (viewport) {
    viewport.addEventListener("mouseenter", () => {
      if (autoplayTimer) clearInterval(autoplayTimer);
    });
    viewport.addEventListener("mouseleave", () => {
      startAutoplay();
    });

    // Touch swipe support
    let touchStartX = 0;
    viewport.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    viewport.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) goToSlide(currentIndex - 1);
        else goToSlide(currentIndex + 1);
      }
    }, { passive: true });
  }

  goToSlide(0);
}

/* ============================================================
   INIT ON DOM READY
   ============================================================ */
function initProductComparison() {
  const selector = document.querySelector('#product-category');
  if (!selector) return;
  const sections = Array.from(document.querySelectorAll('.shop-section'));

  sections.forEach((section) => {
    const grid = section.querySelector('.shop-grid');
    const cards = Array.from(grid.querySelectorAll('.shop-card'));
    if (!cards.length) return;
    const products = cards.map((card) => ({
      name: card.querySelector('h3').textContent.trim().replace(/\s+/g, ' '),
      application: card.querySelector('.shop-card-content > p:not(.shop-card-type)').textContent.trim(),
      specs: Array.from(card.querySelectorAll('.shop-specs > div')).map((row) => [row.querySelector('dt').textContent, row.querySelector('dd').textContent]),
      link: card.querySelector('.shop-enquire').getAttribute('href')
    }));
    const wrapper = document.createElement('div');
    wrapper.className = 'catalog-table-scroll';
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', `${section.querySelector('h2').textContent.trim()} specifications`);
    wrapper.tabIndex = 0;
    const table = document.createElement('table');
    table.className = 'catalog-table';
    const head = table.createTHead();
    const header = head.insertRow();
    const heading = document.createElement('th');
    heading.scope = 'col';
    heading.textContent = 'Specification';
    header.append(heading);
    products.forEach((product) => {
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = product.name;
      header.append(th);
    });
    const body = table.createTBody();
    const addRow = (label, values) => {
      const row = body.insertRow();
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = label;
      row.append(th);
      values.forEach((value) => { const cell = row.insertCell(); cell.textContent = value; });
      return row;
    };
    addRow('Application', products.map((product) => product.application));
    products[0].specs.forEach(([label], index) => addRow(label, products.map((product) => product.specs[index]?.[1] ?? '–')));
    const downloads = addRow('Product sheet', products.map(() => ''));
    products.forEach((product, index) => {
      const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const link = document.createElement('a');
      link.href = `assets/product-pdfs/${slug}.pdf`;
      link.download = `${slug}.pdf`;
      link.textContent = 'Download PDF ↓';
      link.setAttribute('aria-label', `Download ${product.name} product sheet (PDF)`);
      downloads.cells[index + 1].append(link);
    });
    const enquiry = addRow('Enquiry', products.map(() => ''));
    products.forEach((product, index) => {
      const link = document.createElement('a');
      link.href = product.link;
      link.textContent = 'Enquire ↗';
      link.setAttribute('aria-label', `Enquire about ${product.name}`);
      enquiry.cells[index + 1].append(link);
    });
    wrapper.append(table);
    const hint = document.createElement('p');
    hint.className = 'catalog-scroll-hint';
    hint.textContent = 'Scroll horizontally to compare all grades →';
    grid.replaceWith(hint, wrapper);
  });

  const showCategory = (category) => {
    if (!sections.some((section) => section.id === category)) category = 'pyro';
    selector.value = category;
    sections.forEach((section) => { section.hidden = section.id !== category; });
  };
  const categoryPages = { pyro: 'products-pyrotechnic.html', industrial: 'products-industrial.html', aac: 'products-aac.html' };
  selector.addEventListener('change', () => { window.location.href = categoryPages[selector.value]; });
  window.addEventListener('hashchange', () => {
    const category = location.hash.slice(1);
    if (['pyro', 'industrial', 'aac'].includes(category)) showCategory(category);
  });
  const pageCategory = { 'products-pyrotechnic.html': 'pyro', 'products-industrial.html': 'industrial', 'products-aac.html': 'aac' }[location.pathname.split('/').pop()];
  const hashCategory = location.hash.slice(1);
  if (pageCategory) showCategory(pageCategory);
  else if (['pyro', 'industrial', 'aac'].includes(hashCategory)) showCategory(hashCategory);
  else sections.forEach((section) => { section.hidden = false; });
}

document.addEventListener("DOMContentLoaded", () => {
  initProductComparison();
  renderChrome();
  initProductGuide();
  initCinematicLoader();
  initHeroParticleCanvas();
  initHeroSlideshow();
  initFacilityShowcase();
  renderProducts();
  initNavigation();
  initReveal();
  initCounters();
  init3DCardTilt();
  initMagneticButtons();
  initProductAnchors();
  initContactForm();

  // Guarantee page stays at the very top (scroll 0) when opened or refreshed
  if (!window.location.hash && window.scrollY > 0) {
    window.scrollTo(0, 0);
  }
});

// Extra safeguard on full window load
window.addEventListener("load", () => {
  if (!window.location.hash && window.scrollY > 0) {
    window.scrollTo(0, 0);
  }
});
