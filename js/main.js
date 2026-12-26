{
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const W = window;
  const SITE = W.SITE || {}, WORKS = W.WORKS || [], TAGS = W.TAGS || [], ROLES = W.ROLES || {};
  const SKILLS = W.SKILLS || [], QUOTES = W.QUOTES || [], BTS = W.BTS || [], CLIENTS = W.CLIENTS || [], AR = W.AR || {};
  const PAGE = 12;

  let lang = "en", filter = "all", shown = PAGE, top = true; // top: home view shows the top 7 works
  try { lang = localStorage.getItem("zcf-lang2") || "en"; } catch (e) {}

  const EN = {};
  document.querySelectorAll("[data-i]").forEach(el => { EN[el.dataset.i] = el.textContent; });

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;
  const fmtDur = s => { s = Math.round(s || 0); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const title = w => (lang === "ar" && w.titleAr) || w.title;

  const icons = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" class="f"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" class="f"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.5 2.5 2.5 4 5 4"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="4"/><path d="M10 9.5v5l4.5-2.5z" class="f"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
  };
  const skillIcons = {
    directing: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16v10H4z"/><path d="M4 10l2.5-5 3 1.2L7 11M9.5 6.2l3 1.2L10 12.5M14.5 8.2l3 1.2"/></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="M15.5 10.5 21 8v8l-5.5-2.5"/><circle cx="7" cy="12" r="1.6" class="f"/></svg>',
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5 20 17M8 15.5 20 7"/></svg>',
    color: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M12 20a6 6 0 0 0 6-6H6a6 6 0 0 0 6 6z" class="f"/></svg>',
    motion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" class="f"/></svg>',
    social: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z" class="f"/></svg>'
  };

  /* scroll reveal: everything with .rv glides in when it enters the screen */
  const io = "IntersectionObserver" in W && !still
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 })
    : null;
  function reveal(els, step = 70) {
    [...els].forEach((el, i) => {
      el.classList.add("rv"); el.style.setProperty("--d", Math.min(i, 8) * step + "ms");
      if (io) io.observe(el); else el.classList.add("in");
    });
  }

  /* quote: characters rise into place one after another (left→right in English; words, right→left in Arabic) */
  function splitRise(el, text, isAr) {
    let n = 0;
    el.innerHTML = text.split(" ").map(word => isAr
      ? `<span class="ch" style="--i:${n++}">${esc(word)}</span>`
      : `<span class="wd">${[...word].map(c => `<span class="ch" style="--i:${n++}">${esc(c)}</span>`).join("")}</span>`
    ).join(" ");
    el.style.setProperty("--n", n);
  }

  function quotes() {
    ["q1", "q2", "q3"].forEach((id, i) => {
      const q = QUOTES[i]; const el = $("#" + id); if (!el) return;
      el.closest("section").hidden = !q;
      if (!q) return;
      const first = lang === "ar" ? q.ar : q.en, second = lang === "ar" ? q.en : q.ar;
      el.innerHTML = `<p class="q-main rise"></p><p class="q-sub" lang="${lang === "ar" ? "en" : "ar"}" dir="${lang === "ar" ? "ltr" : "rtl"}">${esc(second)}</p>`;
      const m = el.querySelector(".q-main"); splitRise(m, first, lang === "ar");
      m.style.setProperty("--step", (lang === "ar" ? 90 : 28) + "ms"); el.style.setProperty("--n", lang === "ar" ? m.style.getPropertyValue("--n") * 3 : m.style.getPropertyValue("--n"));
      el.classList.remove("in"); reveal([el]);
    });
  }

  function filters() {
    const count = id => id === "all" ? WORKS.length : WORKS.filter(w => (w.tags || []).includes(id)).length;
    $("#filters").innerHTML = TAGS.filter(c => count(c.id) > 0).map(c => {
      const n = count(c.id);
      return `<button type="button" role="tab" class="chip" id="f-${esc(c.id)}" data-f="${esc(c.id)}" aria-selected="${c.id === filter}">${esc(c[lang])} <small>${n}</small></button>`;
    }).join("");
  }

  const TOP = 7;
  function list() {
    if (filter === "all" && top) return (W.TOP ? W.TOP.map(id => WORKS.find(w => w.id === id)).filter(Boolean) : WORKS.filter(w => w.featured)).slice(0, TOP);
    const l = WORKS.filter(w => filter === "all" || (w.tags || []).includes(filter));
    return filter === "all" ? [...l.filter(w => w.featured), ...l.filter(w => !w.featured)] : l;
  }

  function grid() {
    const items = list();
    $("#grid").innerHTML = items.slice(0, shown).map(w => {
      const role = ROLES[w.role];
      return `<button type="button" class="card" data-id="${esc(w.id)}">
        <span class="thumb fmt-${esc(w.fmt)}">
          <img src="${esc(w.poster)}" alt="" loading="lazy">
          <video muted loop playsinline preload="none" data-src="${esc(w.video)}"></video>
          <span class="play">${icons.play}</span>
          <span class="dur" dir="ltr">${fmtDur(w.dur)}</span>
          ${role ? `<span class="role-tag">${esc(role[lang])}</span>` : ""}
        </span>
        <span class="meta"><b>${esc(title(w))}</b>${w.client ? `<i>${esc(w.client)}</i>` : ""}</span>
      </button>`;
    }).join("");
    const isTop = filter === "all" && top, more = $("#more");
    $("#grid").classList.toggle("top7", isTop);
    if (isTop) {
      more.hidden = false;
      more.textContent = lang === "ar" ? `شوف كل الأعمال (${WORKS.length})` : `View all ${WORKS.length} works`;
      $("#count").textContent = "";
    } else {
      more.hidden = items.length <= shown;
      more.textContent = lang === "ar" ? (AR["work.more"] ?? EN["work.more"]) : EN["work.more"];
      $("#count").textContent = lang === "ar" ? `${items.length} عمل` : `${items.length} films`;
    }
    reveal($("#grid").children, 60);
  }

  function skills() {
    $("#skillList").innerHTML = SKILLS.map(s => `<li><h3><span class="sk-ic">${skillIcons[s.icon] || ""}</span>${esc(s[lang][0])}</h3><p>${esc(s[lang][1])}</p></li>`).join("");
    reveal($("#skillList").children, 80);
  }

  function bts() {
    $("#btsSlots").innerHTML = BTS.map(b => {
      const label = esc(b[lang] || b.en);
      if (!b.src) return `<div class="slot"><span>${label}</span><small>${lang === "ar" ? "قريباً" : "Coming soon"}</small></div>`;
      return b.type === "video"
        ? `<figure class="slot full vplay" data-bts="${BTS.indexOf(b)}" role="button" tabindex="0"><video src="${esc(b.src)}"${b.poster ? ` poster="${esc(b.poster)}"` : ""} muted loop playsinline ${still ? "" : "autoplay"} preload="metadata" aria-label="${label}"></video></figure>`
        : `<figure class="slot full"><img src="${esc(b.src)}" alt="" loading="lazy"><figcaption>${label}</figcaption></figure>`;
    }).join("");
    reveal($("#btsSlots").children, 90);
    const P = W.BTS_PHOTOS || [];
    $("#btsPhotos").innerHTML = P.map(p => {
      const svg = p.notes.map((n, k) => {
        /* hand-drawn arrow: a bowed, slightly uneven curve from the label to the gear, open arrowhead at the gear */
        const [fx, fy] = [n.from[0] * 3, n.from[1] * 4], [tx, ty] = [n.to[0] * 3, n.to[1] * 4];
        const dx = fx - tx, dy = fy - ty, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, s = (k % 2 ? -1 : 1) * (n.bend ?? 1);
        const c1 = [tx + dx * .3 + nx * L * .22 * s, ty + dy * .3 + ny * L * .22 * s], c2 = [tx + dx * .72 + nx * L * .12 * s, ty + dy * .72 + ny * L * .12 * s];
        const a = Math.atan2(fy - c2[1], fx - c2[0]), h = 11;
        const f = v => v.toFixed(1);
        const head = `M${f(fx - h * Math.cos(a - .5))} ${f(fy - h * Math.sin(a - .5))} L${f(fx)} ${f(fy)} L${f(fx - h * Math.cos(a + .42))} ${f(fy - h * Math.sin(a + .42))}`;
        return `<path d="M${f(tx)} ${f(ty)} C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(fx)} ${f(fy)}" pathLength="1"/><path class="ah" d="${head}" pathLength="1"/>`;
      }).join("");
      const labels = p.notes.map(n => `<span class="bl" style="left:${n.to[0]}%;top:${n.to[1]}%;--ax:${n.ax};--ay:${n.ay}">${esc(n.t)}</span>`).join("");
      return `<figure class="bp"><img src="${esc(p.src)}" alt="" loading="lazy"><svg viewBox="0 0 300 400" aria-hidden="true">${svg}</svg>${labels}</figure>`;
    }).join("");
    reveal($("#btsPhotos").children, 120);
  }

  function clients() {
    $("#clientWall").innerHTML = CLIENTS.map(c => `<li dir="ltr">${esc(c)}</li>`).join("");
    reveal($("#clientWall").children, 35);
  }

  function contacts() {
    const l = [];
    if (SITE.instagram) l.push(["instagram", "Instagram", "@" + SITE.instagram, "https://www.instagram.com/" + SITE.instagram]);
    if (SITE.phone) l.push(["phone", lang === "ar" ? "اتصال" : "Call", "+" + SITE.phone.replace(/^(\d{3})(\d{2})(\d{3})(\d+)$/, "$1 $2 $3 $4"), "tel:+" + SITE.phone]);
    if (SITE.whatsapp) l.push(["whatsapp", "WhatsApp", "+" + SITE.whatsapp, "https://wa.me/" + SITE.whatsapp]);
    if (SITE.email) l.push(["email", lang === "ar" ? "إيميل" : "Email", SITE.email, "mailto:" + SITE.email]);
    if (SITE.tiktok) l.push(["tiktok", "TikTok", "@" + SITE.tiktok, "https://tiktok.com/@" + SITE.tiktok]);
    if (SITE.youtube) l.push(["youtube", "YouTube", "YouTube", SITE.youtube]);
    if (SITE.linkedin) l.push(["linkedin", "LinkedIn", "zakariachaki", SITE.linkedin]);
    $("#contactLinks").innerHTML = l.map(([k, n, t, h]) =>
      `<a class="clink" href="${esc(h)}"${/^(tel|mailto):/.test(h) ? "" : ' target="_blank" rel="noopener"'}>${icons[k]}<span><b>${esc(n)}</b><small dir="ltr">${esc(t)}</small></span></a>`).join("")
      + `<a class="clink qr-link" href="links.html"><img src="media/qr/links-qr.png" alt="QR code" width="44" height="44" loading="lazy"><span><b>${lang === "ar" ? "كل روابطي" : "All my links"}</b><small>${lang === "ar" ? "امسح الرمز أو اضغط هون" : "Scan the code or tap"}</small></span></a>`;
    reveal($("#contactLinks").children, 70);
  }

  function applyLang() {
    const r = document.documentElement;
    r.lang = lang; r.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i]").forEach(el => {
      const k = el.dataset.i; el.textContent = lang === "ar" ? (AR[k] ?? EN[k]) : EN[k];
    });
    $("#lang").textContent = lang === "ar" ? "English" : "عربي";
    quotes(); filters(); grid(); skills(); bts(); clients(); contacts();
  }

  /* intro, once per visit (browser session): the green dot sweeps across and writes "Welcome to the world of ideas" (right-to-left in Arabic),
     "ideas" flips up into "creativity" while the dot glides to its end, then the intro lifts away like a curtain */
  (function intro() {
    const root = document.documentElement, box = $("#intro");
    if (!root.classList.contains("intro") || !box) return;
    const ar = lang === "ar";
    const t = ar ? ["مرحبا في عالم", "الأفكار", "الإبداع"] : ["Welcome to the world of", "ideas", "creativity"];
    const line = box.querySelector(".intro-line"), dot = box.querySelector(".intro-dot");
    const w1 = box.querySelector(".w1"), w2 = box.querySelector(".w2");
    line.lang = lang; line.dir = ar ? "rtl" : "ltr";
    box.querySelector(".i1").textContent = t[0]; w1.textContent = t[1]; w2.textContent = t[2];
    try { sessionStorage.setItem("zcf-intro3", "1"); } catch (e) {}
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = [], wait = (ms, f) => timers.push(setTimeout(f, ms));
    let done = false;
    const end = () => {
      if (done) return; done = true;
      timers.forEach(clearTimeout); box.classList.add("out"); root.classList.add("reveal");
      setTimeout(() => { root.classList.remove("intro"); box.remove(); }, 650);
    };
    // where the dot sits: just after the end of a word (left of it in Arabic), at mid x-height
    const spot = w => {
      const r = w.getBoundingClientRect(), gap = Math.max(8, r.height * 0.16);
      return { x: ar ? r.left - gap : r.right + gap, y: r.top + r.height * (ar ? 0.56 : 0.62) };
    };
    let started = false;
    const go = () => {
      if (started) return; started = true;
      if (reduce) { line.style.clipPath = "none"; wait(900, () => box.classList.add("s2")); wait(1600, end); return; }
      const L = line.getBoundingClientRect(), a = spot(w1);
      // "creativity" is still flipped away (transformed), so place its dot from w1's box and w2's untransformed width
      const r1 = w1.getBoundingClientRect(), g = Math.max(8, r1.height * 0.16);
      const b = { x: ar ? r1.right - w2.offsetWidth - g : r1.left + w2.offsetWidth + g, y: a.y };
      const startX = ar ? L.right + 10 : L.left - 10, size = Math.max(9, L.height * 0.14);
      dot.style.width = dot.style.height = size + "px"; dot.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
      const ease = "cubic-bezier(.55,0,.25,1)", SWEEP = 650;
      // 1) dot pops in at the start and sweeps across, revealing the text behind it
      dot.animate([
        { transform: `translate(${startX}px,${a.y}px) scale(0)`, opacity: 1 },
        { transform: `translate(${startX}px,${a.y}px) scale(1)`, opacity: 1, offset: .12 },
        { transform: `translate(${a.x}px,${a.y}px) scale(1)`, opacity: 1 }
      ], { duration: SWEEP, easing: ease, fill: "forwards" });
      const hidden = ar ? `inset(-40% 0 -40% 100%)` : `inset(-40% 100% -40% 0)`;
      const shown = ar ? `inset(-40% 0 -40% ${Math.max(0, a.x - L.left)}px)` : `inset(-40% ${Math.max(0, L.right - a.x)}px -40% 0)`;
      line.animate([{ clipPath: hidden }, { clipPath: hidden, offset: .12 }, { clipPath: shown }], { duration: SWEEP, easing: ease, fill: "forwards" });
      // 2) flip "ideas" → "creativity" and glide the dot to the new end
      wait(SWEEP + 300, () => {
        line.getAnimations().forEach(x => x.cancel()); line.style.clipPath = "none";
        box.classList.add("s2");
        dot.animate([{ transform: `translate(${a.x}px,${a.y}px)` }, { transform: `translate(${b.x}px,${b.y}px)` }],
          { duration: 420, easing: "cubic-bezier(.45,0,.2,1)", fill: "forwards" });
      });
      // 3) lift the curtain
      wait(SWEEP + 300 + 700, end);
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(go));
    setTimeout(go, 800);
    box.addEventListener("click", end, { once: true });
  })();

  $("#lang").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("zcf-lang2", lang); } catch (e) {}
    applyLang();
  });

  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    filter = b.dataset.f; shown = PAGE; top = false; filters(); grid();
  });
  $("#more").addEventListener("click", () => { if (filter === "all" && top) { top = false; shown = PAGE; } else shown += PAGE; grid(); });

  $("#grid").addEventListener("pointerover", e => {
    if (!canHover || still) return;
    const c = e.target.closest(".card"); if (!c) return;
    const v = c.querySelector("video");
    if (!v.src) v.src = v.dataset.src;
    v.play().then(() => c.classList.add("live")).catch(() => {});
  });
  $("#grid").addEventListener("pointerout", e => {
    const c = e.target.closest(".card"); if (!c || c.contains(e.relatedTarget)) return;
    c.querySelector("video").pause(); c.classList.remove("live");
  });

  /* player */
  const dlg = $("#player"), pv = $("#pv");
  function open(src, poster, fmt, t, role, d) {
    pv.src = src; pv.poster = poster || "";
    dlg.dataset.fmt = fmt || "h";
    $("#pt").textContent = t || ""; $("#pr").textContent = role || ""; $("#pd").textContent = d || "";
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    pv.play().catch(() => {});
  }
  $("#grid").addEventListener("click", e => {
    const c = e.target.closest(".card"); if (!c) return;
    const w = WORKS.find(x => x.id === c.dataset.id); if (!w) return;
    const role = ROLES[w.role];
    open(w.video, w.poster, w.fmt, title(w), role ? role[lang] : "", w.client || "");
  });
  $("#playReel").addEventListener("click", () => open("media/hero-onplan.mp4", "media/hero-onplan.jpg", "h", lang === "ar" ? "Onplan — هايلايت الحفل" : "Onplan — Event Highlight", "", "Onplan Real Estate"));
  const shut = () => { pv.pause(); pv.removeAttribute("src"); pv.load(); dlg.close ? dlg.close() : dlg.removeAttribute("open"); };
  $("#close").addEventListener("click", shut);
  dlg.addEventListener("click", e => { if (e.target === dlg) shut(); });
  const btsOpen = e => {
    const f = e.target.closest("[data-bts]"); if (!f) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    const b = BTS[+f.dataset.bts]; open(b.src, b.poster || "", b.fmt || "v", b[lang] || b.en, "", "");
  };
  $("#btsSlots").addEventListener("click", btsOpen);
  $("#btsSlots").addEventListener("keydown", btsOpen);
  dlg.addEventListener("cancel", e => { e.preventDefault(); shut(); });

  /* hero timecode */
  const hv = $("#heroVideo"), tc = $("#tc");
  if (still) { hv.removeAttribute("autoplay"); hv.pause(); }
  const pad = n => String(n).padStart(2, "0");
  hv.addEventListener("timeupdate", () => {
    const t = hv.currentTime;
    tc.textContent = `00:00:${pad(Math.floor(t))}:${pad(Math.floor((t % 1) * 30))}`;
  });

  const nav = $(".nav"), menu = $("#menu");
  menu.addEventListener("click", () => { const o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", o); });
  $("#navLinks").addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });

  $("#year").textContent = new Date().getFullYear();
  applyLang();
  // static blocks that glide in on scroll (section titles, intro lines, filters, buttons, footer)
  reveal(document.querySelectorAll("main section:not(.hero) h2, main section:not(.hero) .lede, .section-line, #filters, .more-wrap, .qr-card, .foot-line"), 0);
}
