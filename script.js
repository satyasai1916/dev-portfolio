(function () {
  const D = window.PORTFOLIO || {};

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const sun = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  function applyTheme(t) {
    root.classList.toggle("dark", t === "dark");
    toggle.innerHTML = t === "dark" ? sun : moon;
  }
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
  toggle.addEventListener("click", function () {
    const next = root.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  /* ---------- Navbar shadow on scroll ---------- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* ---------- Section scrollspy ---------- */
  const spyLinks = [...document.querySelectorAll(".scrollspy a")];
  const spySections = spyLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function updateScrollspy() {
    const marker = window.scrollY + window.innerHeight * 0.38;
    let active = spySections[0]?.id;

    spySections.forEach((section) => {
      if (section.offsetTop <= marker) active = section.id;
    });

    spyLinks.forEach((link) => {
      const selected = link.dataset.section === active;
      link.classList.toggle("active", selected);
      if (selected) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", updateScrollspy, { passive: true });
  window.addEventListener("resize", updateScrollspy);
  updateScrollspy();

  /* ---------- Render helpers ---------- */
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

  /* ---------- Projects ---------- */
  const pg = document.getElementById("projectsGrid");
  (D.projects || []).forEach((p) => {
    const tech = p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    const link = p.github
      ? `<a class="card-link" href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>`
      : `<span class="card-link muted">No public repo</span>`;
    pg.appendChild(
      el(
        "article",
        "card project-card reveal",
        `<h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><div class="tags">${tech}</div><div class="card-foot">${link}</div>`
      )
    );
  });

  /* ---------- Timeline ---------- */
  const tl = document.getElementById("timeline");
  (D.experiences || []).forEach((x) => {
    const pts = x.points.map((pt) => `<li>${esc(pt)}</li>`).join("");
    const badge = x.current ? '<span class="badge-now">Now</span>' : "";
    tl.appendChild(
      el(
        "div",
        "tl-item reveal",
        `<div class="tl-dot"></div><div class="card tl-card"><div class="tl-head"><h3>${esc(x.role)} ${badge}</h3><span class="tl-duration">${esc(x.duration)}</span></div><p class="tl-company">${esc(x.company)}</p><ul>${pts}</ul></div>`
      )
    );
  });

  /* ---------- Skills ---------- */
  const sg = document.getElementById("skillsGrid");
  (D.skills || []).forEach((c) => {
    const items = c.items.map((i) => `<span class="tag">${esc(i)}</span>`).join("");
    sg.appendChild(
      el("div", "card skill-card reveal", `<h3>${esc(c.category)}</h3><div class="tags">${items}</div>`)
    );
  });

  /* ---------- Patents ---------- */
  const pl = document.getElementById("patentsList");
  (D.patents || []).forEach((p) => {
    pl.appendChild(
      el(
        "div",
        "card patent-card reveal",
        `<h3>${esc(p.title)}</h3><div class="patent-meta"><span class="tag">${esc(p.status)}</span><span class="muted">${esc(p.number)}</span></div>`
      )
    );
  });

  /* ---------- Blogs ---------- */
  const bg = document.getElementById("blogsGrid");
  (D.blogs || []).forEach((b) => {
    const tags = b.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    bg.appendChild(
      el(
        "article",
        "card blog-card reveal",
        `<span class="blog-date">${esc(b.date)}</span><h3>${esc(b.title)}</h3><p>${esc(b.summary)}</p><div class="tags">${tags}</div>`
      )
    );
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  /* ---------- Year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
