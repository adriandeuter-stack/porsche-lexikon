/* Porsche-Lexikon – App-Logik (ohne Frameworks, läuft direkt im Browser) */
(() => {
  "use strict";

  const DATA = window.PORSCHE_DATA;
  const NOW = new Date().getFullYear();
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const view = $("#view");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nf = new Intl.NumberFormat("de-AT");
  const nf1 = new Intl.NumberFormat("de-AT", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  /* ---------- Daten aufbereiten ---------- */
  const GENS = [];
  const ENGINES = [];
  for (const s of DATA.series) {
    s.generations.forEach((g, i) => {
      g.series = s; g.index = i;
      g.label = s.id === "911" ? `911 · ${g.name}` : g.name;
      g.fuels = [...new Set(g.engines.map((e) => e.fuel))];
      GENS.push(g);
      g.engines.forEach((e) => { e.gen = g; e.uid = `${g.id}|${e.name}`; ENGINES.push(e); });
    });
  }
  const genById = Object.fromEntries(GENS.map((g) => [g.id, g]));
  const seriesById = Object.fromEntries(DATA.series.map((s) => [s.id, s]));
  const engByUid = Object.fromEntries(ENGINES.map((e) => [e.uid, e]));
  const yrs = (g) => `${g.from} – ${g.to ?? "heute"}`;
  const seriesYears = (s) => {
    const from = Math.min(...s.generations.map((g) => g.from));
    const open = s.generations.some((g) => g.to == null);
    const to = open ? "heute" : Math.max(...s.generations.map((g) => g.to));
    return `${from} – ${to}`;
  };
  const latestGen = (s) => s.generations[s.generations.length - 1];
  const dispName = (g) => g.series.id === "911" && !/911/.test(g.name) ? "911 " + g.name : g.name;

  /* ---------- Speicher ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  let favs = store.get("pl-favs", []);
  const isFav = (id) => favs.includes(id);
  const toggleFav = (id) => {
    favs = isFav(id) ? favs.filter((x) => x !== id) : [...favs, id];
    store.set("pl-favs", favs);
    return isFav(id);
  };

  /* ---------- Haptik ---------- */
  // iPhone (iOS 18+): Ein Tipp auf einen versteckten „switch“-Schalter löst eine feine Vibration aus.
  // Android & Co.: navigator.vibrate.
  function buzz(ms = 10) {
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch {}
    try { $("#haptl").click(); } catch {}
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("on");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 1900);
  }

  /* ---------- Fotos (Wikimedia Commons, frei lizenziert) ---------- */
  const API = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=1280";
  let photoMeta = store.get("pl-photos-v1", {});
  const pending = {};
  const stripHtml = (h) => { const d = document.createElement("div"); d.innerHTML = h || ""; return d.textContent.replace(/\s+/g, " ").trim(); };
  function toMeta(page) {
    const ii = page && page.imageinfo && page.imageinfo[0];
    if (!ii || !/^image\/(jpeg|png|webp)/.test(ii.mime || "")) return null;
    const m = ii.extmetadata || {};
    return {
      src: ii.thumburl || ii.url,
      page: ii.descriptionurl,
      title: page.title.replace(/^File:/, ""),
      artist: stripHtml(m.Artist && m.Artist.value) || "unbekannt",
      license: stripHtml(m.LicenseShortName && m.LicenseShortName.value) || "siehe Quelle",
      licenseUrl: (m.LicenseUrl && m.LicenseUrl.value) || ""
    };
  }
  async function fetchPhoto(g) {
    if (g.photo) {
      const r = await fetch(`${API}&titles=${encodeURIComponent("File:" + g.photo)}`);
      const j = await r.json();
      const page = j.query && Object.values(j.query.pages)[0];
      const meta = page && !("missing" in page) ? toMeta(page) : null;
      if (meta) return meta;
    }
    const q = g.photoSearch || `Porsche ${g.name}`;
    const r = await fetch(`${API}&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${encodeURIComponent(q + " filetype:bitmap")}`);
    const j = await r.json();
    const pages = j.query ? Object.values(j.query.pages).sort((a, b) => a.index - b.index) : [];
    for (const p of pages) {
      if (/interior|innenraum|cockpit|engine|motor|logo|badge|emblem|schriftzug|wappen|crest/i.test(p.title)) continue;
      const m = toMeta(p); if (m) return m;
    }
    return null;
  }
  function getPhoto(g) {
    if (photoMeta[g.id]) return Promise.resolve(photoMeta[g.id]);
    if (pending[g.id]) return pending[g.id];
    pending[g.id] = fetchPhoto(g).then((m) => {
      if (m) { photoMeta[g.id] = m; store.set("pl-photos-v1", photoMeta); }
      return m;
    }).catch(() => null).finally(() => { delete pending[g.id]; });
    return pending[g.id];
  }
  // Platzhalter mit Modellname als Schrift, darüber wird das Foto weich eingeblendet
  function photoBox(g, cls = "") {
    return `<div class="ph ${cls}" data-photo="${esc(g.id)}"><div class="ph-fallback">${esc(g.series.id === "911" ? g.name : g.series.name)}</div></div>`;
  }
  function loadImg(src, el, onDone) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.alt = "";
    img.onload = () => { el.appendChild(img); requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add("in"))); const fb = $(".ph-fallback", el); if (fb) setTimeout(() => fb.remove(), 1400); onDone && onDone(true); };
    img.onerror = () => onDone && onDone(false);
    img.src = src;
  }
  function hydratePhotos(root = view) {
    $$("[data-photo]", root).forEach((el) => {
      const g = genById[el.dataset.photo]; if (!g || el.dataset.done) return;
      el.dataset.done = "1";
      getPhoto(g).then((m) => {
        if (!m) return;
        loadImg(m.src, el);
        const cr = el.closest(".page") && $(`[data-credit="${g.id}"]`, el.closest(".page"));
        if (cr) cr.innerHTML = creditHtml(m);
      });
    });
    $$("[data-bg]", root).forEach((el) => {
      const g = genById[el.dataset.bg]; if (!g || el.dataset.done) return;
      el.dataset.done = "1";
      getPhoto(g).then((m) => {
        if (!m) return;
        const img = new Image(); img.crossOrigin = "anonymous";
        img.onload = () => { el.style.backgroundImage = `url("${m.src}")`; el.classList.add("in"); };
        img.src = m.src;
      });
    });
    $$("[data-thumb]", root).forEach((el) => {
      const g = genById[el.dataset.thumb]; if (!g || el.dataset.done) return;
      el.dataset.done = "1";
      getPhoto(g).then((m) => { if (m) { const img = new Image(); img.crossOrigin = "anonymous"; img.onload = () => { el.style.backgroundImage = `url("${m.src}")`; el.classList.add("has"); }; img.src = m.src; } });
    });
  }
  const creditHtml = (m) => `Foto: ${esc(m.artist)} · <a href="${esc(m.page)}" target="_blank" rel="noopener">${esc(m.license)}</a> · Wikimedia Commons`;

  /* ---------- Werte-Darstellung (unsichere Angaben markieren) ---------- */
  const UNITS = { ps: "PS", acc: "s", vmax: "km/h", kg: "kg", ccm: "cm³" };
  function val(e, k, withUnit = true) {
    const v = e[k];
    if (v == null) return `<span class="muted">—</span>`;
    const txt = (k === "acc" ? nf1.format(v) : nf.format(v)) + (withUnit ? ` ${UNITS[k]}` : "");
    return (e.u || []).includes(k) ? `<span class="unsure" title="Angabe unsicher">≈ ${txt}</span>` : txt;
  }

  /* ---------- Druck-Effekte (Aufleuchten / Anheben) ---------- */
  document.addEventListener("touchstart", (ev) => {
    const t = ev.target.closest(".tile,.gen,.item,.btn,.opt,.pager a,.chip,.heart");
    if (t) { t.classList.add("pressed"); }
  }, { passive: true });
  const unpress = () => $$(".pressed").forEach((x) => x.classList.remove("pressed"));
  document.addEventListener("touchend", () => setTimeout(unpress, 120), { passive: true });
  document.addEventListener("touchcancel", unpress, { passive: true });
  document.addEventListener("click", (ev) => {
    if (ev.target.closest("a,button,.tile,.gen,.color")) buzz();
  }, true);

  /* ---------- Router ---------- */
  const routes = [];
  const route = (re, fn) => routes.push([re, fn]);
  let cleanup = null;
  function render() {
    const hash = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = hash.split("?");
    const params = new URLSearchParams(qs || "");
    if (cleanup) { cleanup(); cleanup = null; }
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) {
        const out = fn(m, params) || {};
        view.innerHTML = `<div class="page">${out.html}</div>`;
        $("#topTitle").textContent = out.title || "";
        $("#back").hidden = !out.back;
        $$(".tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === out.tab));
        window.scrollTo(0, out.keepScroll || 0);
        hydratePhotos();
        reveal();
        if (out.after) cleanup = out.after() || null;
        onScroll();
        return;
      }
    }
    location.hash = "#/";
  }
  window.addEventListener("hashchange", render);
  // Zurück: innerhalb der App einen Schritt zurück, sonst zur Startseite
  let moved = false;
  window.addEventListener("hashchange", () => { moved = true; });
  $("#back").addEventListener("click", () => { if (moved) history.back(); else location.hash = "#/"; });
  $("#infoBtn").addEventListener("click", () => { location.hash = "#/info"; });

  /* Sanftes Einblenden beim Scrollen */
  let io;
  function reveal() {
    if (io) io.disconnect();
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((x) => x.classList.add("in")); return; }
    io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach((x) => io.observe(x));
  }

  /* Parallax + Kopfleiste */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = window.scrollY;
      $("#top").classList.toggle("solid", y > 60);
      if (reduce) return;
      const hero = $(".hero .ph");
      if (hero) hero.style.transform = `translate3d(0,${Math.min(y, 800) * 0.32}px,0) scale(${1 + Math.min(y, 600) / 4000})`;
      $$("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.transform = `translate3d(0,${c * -14}px,0)`;
      });
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ================= SEITEN ================= */

  /* ---------- Startseite ---------- */
  const DECADES = [1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];
  const FUELS = ["Benzin", "Hybrid", "Elektro"];
  const homeState = store.get("pl-home", { q: "", dec: null, fuel: null });
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  function genMatches(g) {
    const { q, dec, fuel } = homeState;
    if (dec != null && !(g.from <= dec + 9 && (g.to ?? NOW) >= dec)) return false;
    if (fuel && !g.fuels.includes(fuel)) return false;
    if (q) {
      const hay = norm([g.series.name, g.series.fullName, g.name, g.code, g.from, g.to, ...g.engines.map((e) => e.name + " " + e.motor), ...g.variants.map((v) => v.name)].join(" "));
      return norm(q).split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
    }
    return true;
  }
  const filtering = () => !!(homeState.q || homeState.dec != null || homeState.fuel);

  function tile(s) {
    const lg = latestGen(s);
    const long = s.name.length > 6;
    return `<a class="tile reveal" href="#/reihe/${esc(s.id)}">
      <div class="bg" data-bg="${esc(lg.id)}"></div>
      <span class="gens">${s.generations.length} ${s.generations.length === 1 ? "Generation" : "Generationen"}</span>
      <div class="name${long ? " long" : ""}">${esc(s.name)}</div>
      <div class="sub">${s.fullName ? `<b>${esc(s.fullName)}</b><br>` : ""}${seriesYears(s)}</div>
    </a>`;
  }
  function genItem(g) {
    return `<a class="item reveal" href="#/modell/${esc(g.id)}">
      <div class="th" data-thumb="${esc(g.id)}" data-n="${esc(g.series.id === "911" ? g.name : g.series.name)}"></div>
      <div><b>${esc(dispName(g))}</b><span>${yrs(g)} · ${g.fuels.join(", ")}</span></div>
    </a>`;
  }
  function homeResults() {
    if (!filtering()) {
      const groups = ["Modellreihen", "Klassiker"];
      return groups.map((gr) => `<h2>${gr === "Klassiker" ? "Klassiker & Ikonen" : gr}</h2>
        <div class="grid">${DATA.series.filter((s) => s.group === gr).map(tile).join("")}</div>`).join("");
    }
    const hits = GENS.filter(genMatches);
    return `<h2>${hits.length} ${hits.length === 1 ? "Treffer" : "Treffer"}</h2>` +
      (hits.length ? `<div class="list">${hits.map(genItem).join("")}</div>` :
        `<div class="empty">Nichts gefunden. Versuch einen anderen Begriff oder Filter.</div>`);
  }
  function chipRow() {
    return `<div class="chips" role="group" aria-label="Jahrzehnt">
        <span class="chip-label">Jahrzehnt</span>
        ${DECADES.map((d) => `<button class="chip" data-dec="${d}" aria-pressed="${homeState.dec === d}">${String(d).slice(2)}er</button>`).join("")}
      </div>
      <div class="chips" role="group" aria-label="Antrieb">
        <span class="chip-label">Antrieb</span>
        ${FUELS.map((f) => `<button class="chip" data-fuel="${f}" aria-pressed="${homeState.fuel === f}">${f}</button>`).join("")}
      </div>`;
  }
  route(/^\/$/, () => ({
    tab: "home", title: "Porsche-Lexikon", keepScroll: +sessionStorage.getItem("pl-home-y") || 0,
    html: `
      <div class="kicker">Porsche</div>
      <h1>Lexikon<span class="acc">.</span></h1>
      <p class="lead">Alle Modellreihen, Generationen, Motoren und Farben – von 356 bis Taycan.</p>
      <div class="search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>
        <input id="q" type="search" inputmode="search" autocomplete="off" placeholder="Modell, Motor, Variante …" value="${esc(homeState.q)}" aria-label="Suche">
        <button class="clear" id="qclear" aria-label="Suche leeren" ${homeState.q ? "" : "hidden"}>×</button>
      </div>
      <div id="chips">${chipRow()}</div>
      <div class="row"><button class="btn wide" id="rnd"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/></svg>Zufälliges Modell</button></div>
      <div id="results">${homeResults()}</div>`,
    after() {
      const res = $("#results");
      const update = () => {
        store.set("pl-home", homeState);
        res.innerHTML = homeResults(); hydratePhotos(res); reveal();
        $("#chips").innerHTML = chipRow();
        $("#qclear").hidden = !homeState.q;
      };
      let t;
      $("#q").addEventListener("input", (e) => { homeState.q = e.target.value.trim(); clearTimeout(t); t = setTimeout(update, 120); });
      $("#q").addEventListener("keydown", (e) => { if (e.key === "Enter") e.target.blur(); });
      $("#qclear").addEventListener("click", () => { homeState.q = ""; $("#q").value = ""; update(); });
      $("#chips").addEventListener("click", (e) => {
        const c = e.target.closest(".chip"); if (!c) return;
        if (c.dataset.dec) { const d = +c.dataset.dec; homeState.dec = homeState.dec === d ? null : d; }
        if (c.dataset.fuel) { const f = c.dataset.fuel; homeState.fuel = homeState.fuel === f ? null : f; }
        update();
      });
      $("#rnd").addEventListener("click", () => {
        const pool = filtering() ? GENS.filter(genMatches) : GENS;
        const g = (pool.length ? pool : GENS)[Math.floor(Math.random() * (pool.length || GENS.length))];
        location.hash = `#/modell/${g.id}`;
      });
      const save = () => sessionStorage.setItem("pl-home-y", String(window.scrollY));
      window.addEventListener("scroll", save, { passive: true });
      return () => window.removeEventListener("scroll", save);
    }
  }));

  /* ---------- Modellreihe mit Zeitleiste ---------- */
  route(/^\/reihe\/([\w-]+)$/, (m) => {
    const s = seriesById[m[1]];
    if (!s) return route404();
    const gens = s.generations;
    const min = gens[0].from, max = gens[gens.length - 1].to ?? NOW;
    const span = Math.max(1, max - min);
    const pos = (y) => gens.length === 1 ? 50 : ((y - min) / span) * 100;
    return {
      tab: "home", back: true, title: s.name,
      html: `
        <div class="kicker">Modellreihe</div>
        <h1>${esc(s.name)}<span class="acc">.</span></h1>
        ${s.fullName ? `<div class="years">${esc(s.fullName)}</div>` : ""}
        <p class="lead" style="margin-top:12px">${esc(s.tagline)}</p>
        <div class="muted">${seriesYears(s)} · ${gens.length} ${gens.length === 1 ? "Generation" : "Generationen"}</div>
        <div class="rail">
          <div class="track" id="track">
            ${gens.map((g, i) => `<a class="gen" href="#/modell/${esc(g.id)}" data-i="${i}">
              ${photoBox(g)}
              <div class="meta"><div class="yrs">${yrs(g)}${g.uYears ? " ≈" : ""}</div>
              <div class="gname">${esc(g.name)}</div>
              <div class="gsub">${esc(g.design[0] || "")}</div></div>
            </a>`).join("")}
          </div>
          <div class="line" aria-hidden="true">
            ${gens.map((g, i) => `<span class="dot" data-i="${i}" style="left:${pos(g.from)}%"></span>`).join("")}
            <span class="lbl" style="left:${gens.length === 1 ? 50 : 0}%;${gens.length === 1 ? "" : "transform:none"}">${min}</span>
            ${gens.length > 1 ? `<span class="lbl" style="left:100%;transform:translateX(-100%)">${gens[gens.length - 1].to ?? "heute"}</span>` : ""}
          </div>
        </div>
        ${gens.length > 1 ? `<div class="hint">Zum Durchblättern wischen <span style="color:var(--accent)">→</span></div>` : ""}
        <h2>Alle Generationen</h2>
        <div class="list">${gens.map(genItem).join("")}</div>`,
      after() {
        const track = $("#track");
        const dots = $$(".line .dot");
        const mark = () => {
          const cards = $$(".gen", track);
          const x = track.scrollLeft + 20;
          let best = 0, bd = 1e9;
          cards.forEach((c, i) => { const d = Math.abs(c.offsetLeft - x); if (d < bd) { bd = d; best = i; } });
          if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = cards.length - 1;
          dots.forEach((d, i) => d.classList.toggle("on", i === best));
        };
        let last = -1;
        const onS = () => { mark(); const on = dots.findIndex((d) => d.classList.contains("on")); if (on !== last && last !== -1) buzz(6); last = on; };
        track.addEventListener("scroll", onS, { passive: true });
        mark(); last = 0;
        const key = "pl-track-" + s.id;
        track.scrollLeft = +sessionStorage.getItem(key) || 0;
        const save = () => sessionStorage.setItem(key, String(track.scrollLeft));
        track.addEventListener("scroll", save, { passive: true });
      }
    };
  });

  /* ---------- Detailseite ---------- */
  route(/^\/modell\/([\w-]+)$/, (m) => {
    const g = genById[m[1]];
    if (!g) return route404();
    const s = g.series;
    const prev = s.generations[g.index - 1], next = s.generations[g.index + 1];
    const anyUnsure = g.engines.some((e) => (e.u || []).length) || g.uYears;
    const engineCard = (e) => `<div class="eng reveal">
        <div class="en">${esc(e.name)}<small>${esc(e.fuel)}</small></div>
        <div class="em">${esc(e.motor)}${e.ccm ? " · " + val(e, "ccm") : ""}</div>
        <div class="stats">
          <div class="stat"><b>${val(e, "ps", false)}</b><span>PS</span></div>
          <div class="stat"><b>${val(e, "acc", false)}</b><span>0–100 km/h (s)</span></div>
          <div class="stat"><b>${val(e, "vmax", false)}</b><span>km/h max.</span></div>
        </div>
      </div>`;
    return {
      tab: "home", back: true, title: dispName(g),
      html: `
        <div class="hero">${photoBox(g)}</div>
        <div class="hero-text">
          <div class="kicker">${esc(s.name)}${g.code && g.code !== g.name ? " · " + esc(g.code) : ""}</div>
          <h1>${esc(g.name)}</h1>
          <div class="years">${yrs(g)}${g.uYears ? ` <span class="unsure" title="Baujahre unsicher">≈</span>` : ""}</div>
          <p class="credit" data-credit="${esc(g.id)}">Foto wird geladen …</p>
          <div class="actions">
            <button class="heart ${isFav(g.id) ? "on" : ""}" id="fav" aria-label="Favorit" aria-pressed="${isFav(g.id)}">
              <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>
            </button>
            <a class="btn" href="#/vergleich?a=${encodeURIComponent(g.engines[0].uid)}"><svg viewBox="0 0 24 24"><path d="M6 20V10M12 20V4M18 20v-7"/></svg>Vergleichen</a>
          </div>
        </div>

        <h2>Design</h2>
        <ul class="bullets">${g.design.map((d) => `<li class="reveal">${esc(d)}</li>`).join("")}</ul>

        <h2>Motorisierungen</h2>
        <div class="engines">${g.engines.map(engineCard).join("")}</div>
        ${anyUnsure ? `<p class="note"><span class="unsure">≈</span> markiert Angaben, bei denen ich mir nicht sicher bin – bitte bei Bedarf nachprüfen.</p>` : ""}

        <h2>Original-Farben</h2>
        <div class="colors">${g.colors.map((c) => `<div class="color reveal"><i style="background:${esc(c.hex)}"></i>${esc(c.name)}</div>`).join("")}</div>
        <p class="note">Auswahl typischer Farben. Die Farbtöne sind Annäherungen für den Bildschirm.</p>

        ${g.variants.length ? `<h2>Besondere Varianten</h2>
        <div class="variants">${g.variants.map((v) => `<div class="var reveal"><b>${esc(v.name)}</b><p>${esc(v.text)}</p></div>`).join("")}</div>` : ""}

        <h2>Spannende Fakten</h2>
        <div class="facts">${g.facts.map((f) => `<div class="fact reveal" data-parallax>${esc(f)}</div>`).join("")}</div>

        <div class="pager">
          ${prev ? `<a href="#/modell/${esc(prev.id)}"><span>‹ Vorher</span><b>${esc(prev.name)}</b></a>` : ""}
          ${next ? `<a class="nx" href="#/modell/${esc(next.id)}"><span>Danach ›</span><b>${esc(next.name)}</b></a>` : ""}
        </div>`,
      after() {
        const btn = $("#fav");
        btn.addEventListener("click", () => {
          const on = toggleFav(g.id);
          btn.classList.toggle("on", on); btn.setAttribute("aria-pressed", on);
          btn.classList.remove("pop"); void btn.offsetWidth; btn.classList.add("pop");
          toast(on ? "Zu Favoriten hinzugefügt" : "Aus Favoriten entfernt");
        });
        const cr = $(`[data-credit="${g.id}"]`);
        if (photoMeta[g.id]) cr.innerHTML = creditHtml(photoMeta[g.id]);
        else setTimeout(() => { if (cr.textContent.includes("geladen") && !navigator.onLine) cr.textContent = "Foto ist offline noch nicht verfügbar."; }, 2500);
      }
    };
  });

  /* ---------- Favoriten ---------- */
  route(/^\/favoriten$/, () => {
    const list = favs.map((id) => genById[id]).filter(Boolean);
    return {
      tab: "fav", title: "Favoriten",
      html: `<div class="kicker">Deine Sammlung</div><h1>Favoriten<span class="acc">.</span></h1>
        ${list.length ? `<p class="lead">${list.length} ${list.length === 1 ? "Modell" : "Modelle"} gespeichert.</p><div class="list">${list.map(genItem).join("")}</div>`
          : `<div class="empty"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><br>Noch keine Favoriten.<br>Tippe auf einer Modellseite auf das Herz.</div>
             <div class="row"><a class="btn wide" href="#/">Modelle entdecken</a></div>`}`
    };
  });

  /* ---------- Vergleich ---------- */
  function engineOptions(sel) {
    return DATA.series.map((s) => s.generations.map((g) => `<optgroup label="${esc(dispName(g))} (${yrs(g)})">
      ${g.engines.map((e) => `<option value="${esc(e.uid)}" ${e.uid === sel ? "selected" : ""}>${esc(e.name)} · ${e.ps} PS</option>`).join("")}
    </optgroup>`).join("")).join("");
  }
  route(/^\/vergleich$/, (m, p) => {
    const saved = store.get("pl-cmp", {});
    const a = engByUid[p.get("a")] || engByUid[saved.a] || engByUid["911-993|Carrera RS"] || ENGINES[0];
    let b = engByUid[p.get("b")] || engByUid[saved.b] || engByUid["911-992|GT3"] || ENGINES[1];
    if (b === a) b = ENGINES.find((e) => e !== a);
    return {
      tab: "cmp", title: "Vergleich",
      html: `<div class="kicker">Zwei Modelle</div><h1>Vergleich<span class="acc">.</span></h1>
        <div class="cmp-pick">
          <div class="sel a"><label for="ca">Modell A</label><select id="ca">${engineOptions(a.uid)}</select></div>
          <div class="sel"><label for="cb">Modell B</label><select id="cb">${engineOptions(b.uid)}</select></div>
        </div>
        <div id="cmp"></div>`,
      after() {
        const draw = () => {
          const A = engByUid[$("#ca").value], B = engByUid[$("#cb").value];
          store.set("pl-cmp", { a: A.uid, b: B.uid });
          history.replaceState(null, "", `#/vergleich?a=${encodeURIComponent(A.uid)}&b=${encodeURIComponent(B.uid)}`);
          const metrics = [
            ["ps", "Leistung", true], ["kg", "Gewicht (leer, ca.)", false], ["acc", "0–100 km/h", false],
            ["vmax", "Höchstgeschwindigkeit", true], ["ccm", "Hubraum", true]
          ];
          const head = (e, cls) => `<a class="c ${cls}" href="#/modell/${esc(e.gen.id)}">${photoBox(e.gen)}<div class="t"><b>${esc(dispName(e.gen))}</b><span>${esc(e.name)} · ${yrs(e.gen)}</span></div></a>`;
          const rows = metrics.map(([k, label, higher]) => {
            const va = A[k], vb = B[k];
            if (va == null && vb == null) return "";
            const mx = Math.max(va || 0, vb || 0) || 1;
            // Bei „weniger ist besser“ (Gewicht, Beschleunigung) wird der Balken umgedreht, damit länger = besser bleibt
            const w = (v) => v == null ? 0 : higher ? (v / mx) * 100 : (Math.min(va ?? Infinity, vb ?? Infinity) / v) * 100;
            const win = (v, o) => v != null && o != null && v !== o && (higher ? v > o : v < o);
            return `<div class="metric"><div class="mh"><span>${label}</span><span>${higher ? "mehr ist besser" : "weniger ist besser"}</span></div>
              <div class="bar a"><div class="b"><i data-w="${w(va)}"></i></div><div class="v ${win(va, vb) ? "win" : ""}">${val(A, k)}</div></div>
              <div class="bar"><div class="b"><i data-w="${w(vb)}"></i></div><div class="v ${win(vb, va) ? "win" : ""}">${val(B, k)}</div></div>
            </div>`;
          }).join("");
          const pw = (e) => e.kg && e.ps ? nf1.format(e.kg / e.ps) : null;
          $("#cmp").innerHTML = `<div class="cmp-head">${head(A, "a")}${head(B, "")}</div>${rows}
            <div class="metric"><div class="mh"><span>Leistungsgewicht</span><span>kg pro PS</span></div>
              <div class="bar a"><div class="b"></div><div class="v">${pw(A) ?? "—"}</div></div>
              <div class="bar"><div class="b"></div><div class="v">${pw(B) ?? "—"}</div></div></div>
            <p class="note"><span class="unsure">≈</span> = Angabe unsicher. Werte je nach Baujahr, Getriebe und Ausstattung leicht unterschiedlich.</p>`;
          hydratePhotos($("#cmp"));
          requestAnimationFrame(() => requestAnimationFrame(() => $$("#cmp .b i").forEach((i) => { i.style.width = i.dataset.w + "%"; })));
        };
        $("#ca").addEventListener("change", () => { buzz(); draw(); });
        $("#cb").addEventListener("change", () => { buzz(); draw(); });
        draw();
      }
    };
  });

  /* ---------- Quiz ---------- */
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const gName = dispName;
  function makeQuestion() {
    const type = pick(["year", "year", "engine", "power", "photo"]);
    if (type === "year" || type === "photo") {
      const g = pick(GENS);
      const others = [];
      for (const x of shuffle(GENS)) {
        if (others.length >= 3) break;
        if ([g, ...others].every((y) => Math.abs(y.from - x.from) >= 3)) others.push(x);
      }
      const opts = shuffle([g, ...others]).map((x) => ({ t: `ab ${x.from}`, ok: x === g }));
      return type === "photo"
        ? { g, photo: true, text: "Welches Baujahr ist das? Ab wann wurde dieses Modell gebaut?", opts, explain: `Das ist der ${gName(g)} (${yrs(g)}).` }
        : { g, text: `Ab welchem Jahr wurde der ${gName(g)} gebaut?`, opts, explain: `${gName(g)}: ${yrs(g)}.` };
    }
    if (type === "engine") {
      const e = pick(ENGINES.filter((x) => x.ccm));
      const others = shuffle(GENS.filter((x) => x !== e.gen && !x.engines.some((y) => y.motor === e.motor))).slice(0, 3);
      const opts = shuffle([e.gen, ...others]).map((x) => ({ t: gName(x), ok: x === e.gen }));
      return { g: e.gen, text: `Welcher Motor gehört zu welchem Modell?\n„${e.motor}, ${e.ps} PS“`, opts, explain: `Das ist der ${e.name} im ${gName(e.gen)}.` };
    }
    const e = pick(ENGINES);
    const set = new Set([e.ps]);
    const pool = shuffle(ENGINES.map((x) => x.ps).filter((p) => Math.abs(p - e.ps) > 25));
    for (const p of pool) { if (set.size >= 4) break; if ([...set].every((q) => Math.abs(q - p) > 25)) set.add(p); }
    const opts = shuffle([...set]).map((p) => ({ t: `${nf.format(p)} PS`, ok: p === e.ps }));
    return { g: e.gen, text: `Wie viel Leistung hat der ${gName(e.gen)} ${e.name}?`, opts, explain: `${nf.format(e.ps)} PS${(e.u || []).includes("ps") ? " (Angabe unsicher)" : ""}.` };
  }
  route(/^\/quiz$/, () => {
    const N = 10;
    const best = store.get("pl-quiz-best", 0);
    return {
      tab: "quiz", title: "Quiz",
      html: `<div class="kicker">Teste dein Wissen</div><h1>Quiz<span class="acc">.</span></h1>
        <p class="lead">${N} Fragen zu Baujahren, Motoren und Leistung.${best ? ` Dein Rekord: ${best} von ${N}.` : ""}</p>
        <div id="quiz"></div>`,
      after() {
        let i = 0, score = 0, locked = false;
        const box = $("#quiz");
        const step = () => {
          if (i >= N) {
            const rec = score > store.get("pl-quiz-best", 0);
            if (rec) store.set("pl-quiz-best", score);
            box.innerHTML = `<div class="quiz-card page"><div class="q" style="text-align:center">
              <div class="score">${score}<span>/</span>${N}</div>
              <p class="lead" style="margin:10px auto 20px">${score >= 9 ? "Weltklasse – du bist ein echter Kenner." : score >= 6 ? "Stark! Da steckt Benzin im Blut." : "Guter Start – stöbere im Lexikon und versuch es nochmal."}${rec ? "<br>Neuer Rekord!" : ""}</p>
              <button class="btn primary wide" id="again">Nochmal spielen</button></div></div>`;
            $("#again").addEventListener("click", () => { i = 0; score = 0; step(); });
            return;
          }
          const q = makeQuestion();
          locked = false;
          box.innerHTML = `<div class="quiz-card page">
            ${q.photo ? photoBox(q.g) : ""}
            <div class="q">
              <div class="qprog">${Array.from({ length: N }, (_, k) => `<i class="${k < i ? "done" : k === i ? "cur" : ""}"></i>`).join("")}</div>
              <p class="qtext">${esc(q.text).replace("\n", "<br>")}</p>
              <div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o.t)}</button>`).join("")}</div>
              <div class="qfeedback" id="fb"></div>
            </div></div>`;
          if (q.photo) {
            // Bild-Frage nur, wenn ein Foto verfügbar ist – sonst als Textfrage
            getPhoto(q.g).then((m) => { if (!m) { const ph = $(".quiz-card .ph", box); if (ph) ph.remove(); $(".qtext", box).textContent = `Ab welchem Jahr wurde der ${gName(q.g)} gebaut?`; } });
            hydratePhotos(box);
          }
          $$(".opt", box).forEach((b) => b.addEventListener("click", () => {
            if (locked) return; locked = true;
            const o = q.opts[+b.dataset.k];
            $$(".opt", box).forEach((x, k) => { x.disabled = true; if (q.opts[k].ok) x.classList.add("right"); });
            if (o.ok) { score++; buzz(12); } else { b.classList.add("wrong"); buzz(30); setTimeout(() => buzz(30), 120); }
            $("#fb").innerHTML = `${o.ok ? "Richtig! " : "Leider nicht. "}${esc(q.explain)} <a href="#/modell/${esc(q.g.id)}" style="color:var(--accent)">Mehr ›</a>`;
            setTimeout(() => { i++; step(); }, o.ok ? 1500 : 2600);
          }));
        };
        step();
      }
    };
  });

  /* ---------- Info & Quellen ---------- */
  route(/^\/info$/, () => {
    const credits = GENS.filter((g) => photoMeta[g.id]).map((g) => {
      const m = photoMeta[g.id];
      return `<div><b style="color:var(--soft);font-weight:400">${esc(gName(g))}:</b> „${esc(m.title)}“ von ${esc(m.artist)}, <a href="${esc(m.page)}" target="_blank" rel="noopener">${esc(m.license)}</a></div>`;
    }).join("");
    return {
      tab: "", back: true, title: "Info",
      html: `<div class="kicker">Über die App</div><h1>Info<span class="acc">.</span></h1>
        <div class="prose">
          <p>Ein privates Nachschlagewerk zu Porsche-Modellen. Keine offizielle Porsche-Seite; „Porsche“ und die Modellnamen sind Marken der Dr. Ing. h.c. F. Porsche AG. Logos werden bewusst nicht verwendet.</p>
          <p><span class="unsure">≈</span> kennzeichnet Zahlen, bei denen die Angabe unsicher ist. Werte schwanken je nach Baujahr, Markt, Getriebe und Ausstattung. Farbpunkte sind Annäherungen.</p>
        </div>
        <h2>Offline</h2>
        <p class="prose" style="color:var(--soft)">Die App funktioniert nach dem ersten Laden ohne Internet. Fotos werden gespeichert, sobald du sie einmal angesehen hast – oder alle auf einmal:</p>
        <button class="btn wide" id="dl"><svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Alle Fotos offline speichern</button>
        <p class="note" id="dlnote"></p>
        <h2>Fotos & Lizenzen</h2>
        <p class="note">Alle Fotos stammen von Wikimedia Commons und stehen unter freien Lizenzen. Urheber und Lizenz:</p>
        <div class="credits">${credits || "Noch keine Fotos geladen."}</div>
        <h2>Daten</h2>
        <p class="note">Stand der Daten: ${esc(DATA.updated)} · ${DATA.series.length} Modellreihen · ${GENS.length} Generationen · ${ENGINES.length} Motorisierungen.</p>`,
      after() {
        $("#dl").addEventListener("click", async () => {
          if (!navigator.onLine) { toast("Dafür brauchst du Internet"); return; }
          const note = $("#dlnote"); let n = 0;
          for (const g of GENS) {
            const m = await getPhoto(g);
            if (m) { try { await fetch(m.src, { mode: "cors" }); } catch {} }
            note.textContent = `${++n} von ${GENS.length} geprüft …`;
          }
          note.textContent = `Fertig – ${GENS.filter((g) => photoMeta[g.id]).length} Fotos sind jetzt offline verfügbar.`;
          buzz(20);
        });
      }
    };
  });

  function route404() { return { html: `<h1>Nicht gefunden</h1><a class="btn" href="#/">Zur Startseite</a>`, back: true }; }

  /* ---------- Start ---------- */
  render();
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
