(function () {
  "use strict";

  const DATA = window.PARTIES || {};
  const EP = window.EP_GROUPS || {};
  // logo-data.js loads after this file (so the map can draw first); read it when needed.
  const logoData = () => window.LOGO_DATA || {};
  const LABEL_POS = window.LABEL_POS || {};
  const NAMES = Object.assign({
    GB: "United Kingdom", BE: "Belgium", US: "United States", "US-T": "United States", CA: "Canada",
    FR: "France", NL: "Netherlands", DK: "Denmark", KN: "Saint Kitts and Nevis", TT: "Trinidad and Tobago", FED: "Federal level"
  }, window.COUNTRY_NAMES || {});
  const NO_EP_COLOR = "#9aa0a6";
  const SITE_URL = "europepartymap.app";
  const STORE_KEY = "europe-party-map:v1";
  const NS = "http://www.w3.org/2000/svg";
  // Opened from disk (the project folder or the Desktop copy) rather than the website.
  const LOCAL = location.protocol === "file:";
  const TOUCH = window.matchMedia && matchMedia("(pointer: coarse)").matches;

  // ---------- Maps ----------
  // Two continents, each its own SVG. A region id that appears in both (Greenland, "GL")
  // is the same region: one pick colours it on both maps.
  // Each continent also has a whole-countries map (Regions: off), where a country lists its own
  // parties and all of its regions'. Every drawing but Europe's detailed one is only downloaded
  // when it's first needed (the file named in its <meta>, else `file`).
  const EU_HOME = { x: 650, y: 300, w: 4550, h: 3900 }; // mainland Europe + Iceland
  // Save image adds this area, enlarged, beside the map: the islands are too small to read otherwise.
  const NA_INSET = { title: "Eastern Caribbean", x: 7480, y: 6880, w: 2490, h: 2180 };
  const MAPS = {
    eu: { key: "eu", continent: "eu", title: "Europe", src: window.MAP_SVG, home: Object.assign({}, EU_HOME) },
    na: { key: "na", continent: "na", title: "North America", src: window.MAP_SVG_NA,
      meta: "na-map", file: "na-map-svg.js", global: "MAP_SVG_NA", inset: NA_INSET,
      // No region falls back to its group's parties here: "US" and "CA" hold the federal parties
      // (not every state's), and Bermuda, Aruba... shouldn't get their European country's parties.
      inherit: new Set() },
    euC: { key: "euC", continent: "eu", countries: true, title: "Europe", home: Object.assign({}, EU_HOME),
      meta: "eu-countries-map", file: "map-svg-countries.js", global: "MAP_SVG_COUNTRIES" },
    naC: { key: "naC", continent: "na", countries: true, title: "North America", inset: NA_INSET,
      meta: "na-countries-map", file: "na-map-svg-countries.js", global: "MAP_SVG_NA_COUNTRIES" },
    // Asia: regions without their own entry fall back to their country's parties (Kerala -> India).
    as: { key: "as", continent: "as", title: "Asia", meta: "asia-map", file: "asia-map-svg.js", global: "MAP_SVG_ASIA" },
    asC: { key: "asC", continent: "as", countries: true, title: "Asia",
      meta: "asia-countries-map", file: "asia-map-svg-countries.js", global: "MAP_SVG_ASIA_COUNTRIES" }
  };
  const CONTINENTS = ["eu", "na", "as"];
  const host = document.getElementById("map");
  const allShapes = {}; // id -> [svg elements on every map]

  function mountMap(m) {
    const tmp = document.createElement("div");
    tmp.innerHTML = m.src || "<svg></svg>";
    const svg = m.svg = tmp.querySelector("svg");
    host.appendChild(svg);
    // The whole map (used for Save image): Europe uses its drawing area; North America is
    // fitted to its shapes, so every country is inside the frame.
    const [x, y, w, h] = (svg.getAttribute("viewBox") || "0 0 1000 1000").split(/[\s,]+/).map(Number);
    m.full = { x, y, w, h };
    svg.removeAttribute("width");
    svg.removeAttribute("height");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.querySelectorAll("title").forEach(t => t.remove()); // we use our own tooltip

    m.regions = {}; // id -> { id, name, group, map }
    m.shapes = {};  // id -> [svg elements]
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    svg.querySelectorAll("path.region").forEach(p => {
      if (!m.regions[p.id]) {
        // The first shape of each region can be reached with Tab (Enter picks it).
        p.setAttribute("tabindex", "0");
        p.setAttribute("role", "button");
        const g = p.dataset.group;
        p.setAttribute("aria-label", p.dataset.name + (g && g !== p.id && NAMES[g] ? `, ${NAMES[g]}` : ""));
      }
      // members: on a whole-countries map, the detailed map's regions this country covers.
      m.regions[p.id] = { id: p.id, name: p.dataset.name, group: p.dataset.group, map: m.key,
        members: p.dataset.members ? p.dataset.members.split(" ") : null };
      (m.shapes[p.id] = m.shapes[p.id] || []).push(p);
      (allShapes[p.id] = allShapes[p.id] || []).push(p);
      if (m.continent !== "eu") p.getAttribute("d").replace(/(-?\d*\.?\d+),(-?\d*\.?\d+)/g, (_, a, b) => {
        x0 = Math.min(x0, +a); x1 = Math.max(x1, +a); y0 = Math.min(y0, +b); y1 = Math.max(y1, +b);
      });
    });
    svg.querySelectorAll("circle.micro").forEach(c => {
      c.dataset.r = c.getAttribute("r");
      // Tab reaches a small place at its dot (the visible part), not at its tiny outline.
      const id = c.dataset.for;
      if (!svg.querySelector(`circle.micro[data-for="${id}"][tabindex]`)) {
        (m.shapes[id] || []).forEach(p => p.removeAttribute("tabindex"));
        c.setAttribute("tabindex", "0");
        c.setAttribute("role", "button");
        const t = c.querySelector("title"), name = NAMES[id] || (t && t.textContent) || id;
        c.setAttribute("aria-label", name);
      }
      (m.shapes[c.dataset.for] = m.shapes[c.dataset.for] || []).push(c);
      (allShapes[c.dataset.for] = allShapes[c.dataset.for] || []).push(c);
    });
    if (m.continent !== "eu" && x1 > x0) {
      const pad = Math.max(x1 - x0, y1 - y0) * 0.02;
      m.full = { x: x0 - pad, y: y0 - pad, w: x1 - x0 + 2 * pad, h: y1 - y0 + 2 * pad };
    }
    if (!m.home) m.home = Object.assign({}, m.full);
    m.vb = Object.assign({}, m.home);

    // Outlines of the selected / keyboard-focused region, drawn above every shape.
    m.overlay = document.createElementNS(NS, "g");
    m.overlay.setAttribute("class", "overlay");
    m.overlay.setAttribute("pointer-events", "none");
    svg.appendChild(m.overlay);
    m.logoLayer = document.createElementNS(NS, "g");
    m.logoLayer.setAttribute("pointer-events", "none");
    svg.appendChild(m.logoLayer);
    m.anchors = {};
    m.mapLogos = {};
    wireMap(m);
  }
  const mounted = m => !!m.svg;
  mountMap(MAPS.eu);
  if (MAPS.na.src) mountMap(MAPS.na);
  let cur = MAPS.eu; // the map on screen
  const regionOf = id => (cur.regions && cur.regions[id]) ||
    ["eu", "na", "as", "euC", "naC", "asC"].map(k => MAPS[k].regions && MAPS[k].regions[id]).find(Boolean) || null;
  // The map a continent is shown with: detailed, or whole countries when Regions is off.
  const mapFor = continent => MAPS[state.regions === false ? continent + "C" : continent];

  const loading = {};
  function loadMap(m) {
    if (mounted(m)) return Promise.resolve(true);
    return loading[m.key] = loading[m.key] || new Promise(res => {
      const meta = document.querySelector(`meta[name="${m.meta}"]`);
      const s = document.createElement("script");
      s.src = (meta && meta.dataset.src) || m.file;
      s.onload = () => {
        m.src = window[m.global];
        if (!m.src) { delete loading[m.key]; res(false); return; }
        mountMap(m);
        m.svg.style.display = "none";
        Object.keys(m.shapes).forEach(paint);
        res(true);
      };
      s.onerror = () => { delete loading[m.key]; res(false); };
      document.head.appendChild(s);
    });
  }

  const groupName = g => NAMES[g] || (regionOf(g) && regionOf(g).name) || g;

  // ---------- Party lookup ----------
  // PARTIES[key] may be an array, or { parties, inherit, exclude }.
  // A region uses its own entry; if missing it falls back to its country (data-group).
  function entry(key) {
    const e = DATA[key];
    if (!e) return null;
    return Array.isArray(e) ? { parties: e } : e;
  }
  // Each party's default logo folder comes from the key it was first listed under: "ES-CT" -> "es".
  Object.keys(DATA).forEach(key => {
    const e = entry(key);
    const folder = key.split("-")[0].toLowerCase();
    (e ? e.parties : []).forEach(p => { if (!p._folder) p._folder = folder; });
  });

  function partiesFor(id) {
    const r = regionOf(id);
    if (!r || !r.members) return regionParties(id);
    // A whole country (Regions: off): its own parties, then each region's, each party once.
    const list = [], seen = new Set();
    r.members.forEach(mid => regionParties(mid).forEach(p => {
      if (!seen.has(p.id)) { seen.add(p.id); list.push(p); }
    }));
    return list;
  }
  // A region of a detailed map (looked up there, the current continent's first).
  function regionParties(id) {
    const sub = k => MAPS[k].regions && MAPS[k].regions[id];
    const r = sub(cur.continent) || sub("eu") || sub("na") || sub("as") || null;
    const own = entry(id);
    const inherits = r && r.group !== id && (!MAPS[r.map].inherit || MAPS[r.map].inherit.has(r.group));
    const parent = inherits ? entry(r.group) : null;
    if (!own) return parent ? parent.parties : [];
    let list = own.parties.slice();
    if (own.inherit && parent) {
      const skip = new Set(own.exclude || []);
      parent.parties.forEach(p => {
        if (!skip.has(p.id) && !list.some(x => x.id === p.id)) list.push(p);
      });
    }
    return list;
  }
  const findParty = (id, pid) => partiesFor(id).find(p => p.id === pid) || null;

  // ---------- Logos ----------
  // logo-data.js holds two versions of each logo:
  //   side/<folder>/<id>  the original, for the sidebar
  //   map/<folder>/<id>   the map version (recoloured, cropped, smooth)
  // In the Desktop copy they are embedded; on the website each one is a link to its own file.
  // Opened from the project folder, a file dropped into logos/ but not yet built still shows in the sidebar.
  const EXTS = ["svg", "png", "jpg", "webp"];
  const logoCache = new Map();
  const loadImg = src => new Promise(res => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => res(null);
    i.src = src;
  });
  function cached(key, fn) {
    if (!logoCache.has(key)) logoCache.set(key, fn());
    return logoCache.get(key);
  }
  function sideLogo(folder, id) {
    const key = `side/${folder}/${id}`;
    return cached(key, async () => {
      if (logoData()[key]) return logoData()[key];
      if (LOCAL) for (const x of EXTS) if (await loadImg(`logos/${folder}/${id}.${x}`)) return `logos/${folder}/${id}.${x}`;
      return null;
    });
  }
  // A logo drawn mostly in white (made to sit on the party colour) would vanish on the
  // sidebar's white square, so those squares get the party colour instead.
  // The build lists those logos (LOGO_LIGHT); otherwise each one is checked here.
  const lightSet = () => window.LOGO_LIGHT ? new Set(window.LOGO_LIGHT) : null;
  let LIGHT = lightSet();
  function isLightLogo(url) {
    return cached(`light/${url}`, async () => {
      const img = await loadImg(url);
      if (!img) return false;
      try {
        const c = document.createElement("canvas");
        c.width = c.height = 48;
        const g = c.getContext("2d");
        g.drawImage(img, 0, 0, 48, 48);
        const d = g.getImageData(0, 0, 48, 48).data;
        let ink = 0, light = 0, clear = 0;
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] < 128) { clear++; continue; }
          ink++;
          if (d[i] > 225 && d[i + 1] > 225 && d[i + 2] > 225) light++;
        }
        return clear > 48 * 48 * 0.05 && ink > 0 && light / ink > 0.6;
      } catch (e) { return false; }
    });
  }
  // "Title" links to English Wikipedia; "nl:Title" to another language's Wikipedia.
  function wikiURL(w) {
    const m = w.match(/^([a-z]{2,3}(?:-[a-z]+)?):(.+)$/);
    const lang = m ? m[1] : "en", title = m ? m[2] : w;
    return `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
  }
  const epSlug = k => k.toLowerCase().replace(/&/g, "").replace(/[\/\s]+/g, "-");
  const partyLogo = p => sideLogo(p._folder, p.id);
  const epLogo = k => (EP[k] ? sideLogo("ep", epSlug(k)) : Promise.resolve(null));
  // Starts downloading a region's sidebar logos when the pointer reaches it, so they're
  // usually there by the time it's clicked.
  const warmed = new Set();
  function warmLogos(id) {
    if (warmed.has(id)) return;
    warmed.add(id);
    partiesFor(id).forEach(p => { const url = logoData()[`side/${p._folder}/${p.id}`]; if (url && !url.startsWith("data:")) new Image().src = url; });
  }
  function mapLogoFor(p) {
    const key = `map/${p._folder}/${p.id}`;
    return cached(key, async () => {
      const url = logoData()[key];
      if (!url) return null;
      const img = await loadImg(url);
      return img ? { url, w: img.naturalWidth || 1, h: img.naturalHeight || 1 } : null;
    });
  }

  // ---------- State ----------
  let state = { choices: {}, mode: "party", showLogos: true };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && saved.choices) state = Object.assign(state, saved);
  } catch (e) { /* storage unavailable */ }
  const save = () => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
    syncHash();
  };

  // ---------- Shareable links ----------
  // The address always holds the current picks, so it can be shared as is: #p=<picks>, plus map=na.
  // <picks> lists the party picked in each region of LINK_REGIONS, in that order, comma-separated
  // ("~" stands for the region's own code at the start of an id: US-AK "akdem" -> "~dem"),
  // then compressed. Picks in a region missing from the list are added as REGION=party.
  // Older links (#FR=lr&DE=cdu...) still open.
  // NEVER reorder or remove entries: that would change old links. New regions go at the end.
  const LINK_REGIONS = ("AD AG AI AL AM AT AW AX AZ AZ-NK BA BA-SRP BB BE-BRU BE-DG BE-VLG BE-WAL BG BL BM BQ-BO BQ-SA BQ-SE BS BY BZ " +
    "CA CA-AB CA-BC CA-MB CA-NB CA-NL CA-NS CA-NT CA-NU CA-ON CA-PE CA-QC CA-SK CA-YT CH CR CU CW CY CY-N CZ DE DE-BY DK DM DO EE " +
    "ES ES-CN ES-CT ES-GA ES-NC ES-PV FI FO FR GB-ENG GB-NIR GB-SCT GB-WLS GD GE GE-AB GE-SO GG GI GL GP GR GT HN HR HT HU IE IM IS IT " +
    "JE JM KN KN-N KY KZ LC LI LT LU LV MC MD MD-TR ME MF MK MQ MS MT MX NI NL NO PA PL PM PR PT RO RS RU SE SI SK SM SV SX TC TR TT " +
    "TT-TOB UA US US-AK US-AL US-AR US-AZ US-CA US-CO US-CT US-DC US-DE US-FL US-GA US-HI US-IA US-ID US-IL US-IN US-KS US-KY US-LA " +
    "US-MA US-MD US-ME US-MI US-MN US-MO US-MS US-MT US-NC US-ND US-NE US-NH US-NJ US-NM US-NV US-NY US-OH US-OK US-OR US-PA US-RI " +
    "US-SC US-SD US-TN US-TX US-UT US-VA US-VT US-WA US-WI US-WV US-WY VA VC VG VI XK " +
    "ES-AN FR-20R IT-23 IT-BZ IT-TN BE GB BQ").split(" ");
  const LINK_INDEX = new Set(LINK_REGIONS);
  const ownCode = id => (id.includes("-") ? id.split("-").pop().toLowerCase() : null);
  function packPicks(choices) {
    return LINK_REGIONS.map(id => {
      const v = choices[id] || "", c = ownCode(id);
      return c && v.startsWith(c) ? "~" + v.slice(c.length) : v;
    }).join(",").replace(/,+$/, "");
  }
  function unpackPicks(text, choices) {
    text.split(",").forEach((v, i) => {
      const id = LINK_REGIONS[i];
      if (id && v) choices[id] = v[0] === "~" ? ownCode(id) + v.slice(1) : v;
    });
  }
  // deflate-raw + base64url ("1…"); "0…" is the plain list, for browsers without compression.
  const b64url = bytes => { let s = ""; bytes.forEach(b => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const pipeText = (data, stream) => new Response(new Blob([data]).stream().pipeThrough(stream));
  async function deflate(text) { return b64url(new Uint8Array(await pipeText(text, new CompressionStream("deflate-raw")).arrayBuffer())); }
  async function inflate(b64) {
    const bin = atob(b64.replace(/-/g, "+").replace(/_/g, "/"));
    return pipeText(Uint8Array.from(bin, c => c.charCodeAt(0)), new DecompressionStream("deflate-raw")).text();
  }
  async function hashFor() {
    const ids = Object.keys(state.choices);
    if (!ids.length) return "";
    const q = new URLSearchParams();
    if (state.continent === "na" || state.continent === "as") q.set("map", state.continent);
    if (state.regions === false) q.set("sub", "0"); // shown without regions
    const packed = packPicks(state.choices);
    if (packed) {
      let z = null;
      try { if (window.CompressionStream) z = "1" + await deflate(packed); } catch (e) {}
      const raw = "0" + packed, len = v => new URLSearchParams({ p: v }).toString().length;
      q.set("p", z && len(z) < len(raw) ? z : raw);
    }
    ids.filter(k => !LINK_INDEX.has(k)).sort().forEach(k => q.set(k, state.choices[k]));
    return "#" + q.toString();
  }
  let hashSeq = 0, currentHash = "";
  function syncHash() {
    const seq = ++hashSeq;
    hashFor().then(h => {
      if (seq !== hashSeq) return; // a newer change is on its way
      currentHash = h;
      if (h === location.hash || (!h && !location.hash)) return;
      try { history.replaceState(null, "", location.href.split("#")[0] + h); } catch (e) {}
    });
  }
  // Short links (#s=<id>) are saved on the website: /api/share keeps each shared map's picks.
  const SHARE_API = location.protocol === "https:" && location.hostname === SITE_URL ? "/api/share" : `https://${SITE_URL}/api/share`;
  async function api(opts, query = "") {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 6000);
    try {
      const r = await fetch(SHARE_API + query, Object.assign({ signal: ctl.signal }, opts));
      if (!r.ok) throw new Error(r.status);
      return r;
    } finally { clearTimeout(t); }
  }
  // The short link for the current picks; the full link if the website can't be reached.
  async function shareLink(hash) {
    const full = `https://${SITE_URL}/${hash}`;
    try {
      const { id } = await (await api({ method: "POST", headers: { "Content-Type": "text/plain" }, body: hash.slice(1) })).json();
      return `https://${SITE_URL}/#s=${id}`;
    } catch (e) { return full; }
  }
  async function readHash(text) {
    const q = new URLSearchParams(text == null ? location.hash.slice(1) : text); // read now, before anything rewrites it
    const s = q.get("s");
    if (s && text == null) {
      try { return await readHash(await (await api({}, `?id=${encodeURIComponent(s)}`)).text()); }
      catch (e) { notice("That shared map couldn't be loaded. Check your connection, or ask for the link again."); return null; }
    }
    const choices = {}, p = q.get("p");
    if (p) {
      try { unpackPicks(p[0] === "1" ? await inflate(p.slice(1)) : p.slice(1), choices); } catch (e) { /* damaged link */ }
    }
    q.forEach((v, k) => { if (/^[A-Z]/.test(k) && v) choices[k] = v; });
    return Object.keys(choices).length ? { choices, map: CONTINENTS.includes(q.get("map")) ? q.get("map") : "eu", regions: q.get("sub") !== "0" } : null;
  }
  const sameChoices = (a, b) => Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(k => a[k] === b[k]);
  // Read before anything saves (saving rewrites the address with your own picks).
  const sharedAtStart = readHash();
  // Opening someone's link: show their map (asking first if it would replace picks of your own).
  async function applyHash(h) {
    if (!h || (sameChoices(h.choices, state.choices) && h.regions === (state.regions !== false))) return false;
    const mine = Object.keys(state.choices).length;
    if (mine) {
      const n = Object.keys(h.choices).length;
      const ok = await ask(`This link has a map with ${n} pick${n === 1 ? "" : "s"}. Show it? It will replace your own ${mine} pick${mine === 1 ? "" : "s"}.`, "Show shared map", "Keep my map");
      if (!ok) { syncHash(); return false; }
    }
    state.choices = h.choices;
    state.continent = h.map;
    state.regions = h.regions;
    showRegionsBtn();
    return true;
  }

  let selected = null;

  // ---------- Helpers ----------
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function ink(hex) {
    const h = (hex || "#888").replace("#", "");
    const f = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
    const [r, g, b] = [0, 2, 4].map(i => parseInt(f.substr(i, 2), 16) / 255);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return lum > 0.6 ? "#111" : "#fff";
  }
  const shortLabel = p => p.abbr || p.name.split(/\s+/).map(w => w[0]).join("").slice(0, 3);
  const epsOf = p => (Array.isArray(p.ep) ? p.ep : p.ep ? [p.ep] : []).filter(k => EP[k]);
  function colorFor(id) {
    const p = findParty(id, state.choices[id]);
    if (!p) return null;
    if (state.mode === "ep") return epsOf(p).length ? EP[epsOf(p)[0]].color : NO_EP_COLOR;
    return p.color;
  }
  const fold = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  // In-page replacements for confirm() and alert(). ask() resolves true for the main button.
  const dlg = document.getElementById("dialog");
  const dlgMsg = document.getElementById("dialog-msg");
  const dlgOk = document.getElementById("dialog-ok");
  const dlgCancel = document.getElementById("dialog-cancel");
  function ask(msg, ok = "OK", cancel = "Cancel") {
    if (!dlg.showModal) return Promise.resolve(cancel === null ? (alert(msg), true) : confirm(msg));
    return new Promise(res => {
      dlgMsg.textContent = msg;
      dlgOk.textContent = ok;
      dlgCancel.hidden = cancel === null;
      dlgCancel.textContent = cancel || "";
      dlg.returnValue = "";
      dlg.addEventListener("close", () => res(dlg.returnValue === "ok"), { once: true });
      dlg.showModal();
      dlgOk.focus();
    });
  }
  const notice = msg => ask(msg, "OK", null);
  const toastEl = document.getElementById("toast");
  let toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("on"), 2600);
  }

  // ---------- Logo placement on the map ----------
  // Finds a good spot inside the region's largest piece: the point farthest from its edges.
  function ringArea(r) {
    let a = 0;
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]);
    return a / 2;
  }
  function signedDist(x, y, ring) {
    let inside = false, min = Infinity;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[i], [bx, by] = ring[j];
      if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
      const dx = bx - ax, dy = by - ay;
      let t = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1);
      t = Math.max(0, Math.min(1, t));
      const ex = ax + t * dx - x, ey = ay + t * dy - y;
      min = Math.min(min, ex * ex + ey * ey);
    }
    return (inside ? 1 : -1) * Math.sqrt(min);
  }
  function poleOf(d) {
    const rings = d.split("M").map(s => {
      const pts = [];
      s.replace(/(-?\d*\.?\d+),(-?\d*\.?\d+)/g, (_, x, y) => { pts.push([+x, +y]); });
      return pts;
    }).filter(r => r.length > 2);
    let ring = null, best = 0;
    rings.forEach(r => { const a = Math.abs(ringArea(r)); if (a > best) { best = a; ring = r; } });
    if (!ring) return null;
    const k = Math.ceil(ring.length / 400); // simplify detailed coastlines for speed
    if (k > 1) ring = ring.filter((_, i) => i % k === 0);
    // Centre of mass of the shape: where the eye sees the country's middle.
    let cx = 0, cy = 0, A = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const f = ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
      A += f; cx += (ring[j][0] + ring[i][0]) * f; cy += (ring[j][1] + ring[i][1]) * f;
    }
    cx /= 3 * A; cy /= 3 * A;
    // Best spot: roomy (far from the coast/border) but pulled towards the centre of mass.
    const score = (x, y, dd) => dd - 0.45 * Math.hypot(x - cx, y - cy);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    ring.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
    let pt = { x: cx, y: cy, d: signedDist(cx, cy, ring) };
    pt.s = pt.d > 0 ? score(cx, cy, pt.d) : -Infinity;
    let step = Math.max(x1 - x0, y1 - y0) / 32;
    for (let pass = 0; pass < 4; pass++) {
      for (let x = x0; x <= x1; x += step)
        for (let y = y0; y <= y1; y += step) {
          const dd = signedDist(x, y, ring);
          if (dd <= 0) continue;
          const s = score(x, y, dd);
          if (s > pt.s) pt = { x, y, d: dd, s };
        }
      x0 = pt.x - step; x1 = pt.x + step; y0 = pt.y - step; y1 = pt.y + step;
      step /= 4;
    }
    return { x: pt.x, y: pt.y, r: Math.max(pt.d, 1) };
  }
  function anchorFor(id, m) {
    const anchors = m.anchors;
    if (id in anchors) return anchors[id];
    const els = m.shapes[id] || [];
    const micro = els.find(el => el.tagName === "circle");
    const path = els.find(el => el.tagName === "path");
    // R = radius of the circle the logo is fitted into (grows with the country's size).
    const scale = window.MAP_LOGO_SCALE || 1;
    let a = null;
    // (Hand-placed spots are in Europe's coordinates, and still fit the whole-countries shapes.)
    const LPA = window.LABEL_POS_AS || {};
    // ("euC:DE" = only on that map, like COUNTRY_LOGO_SCALE.)
    const LP = LABEL_POS[m.key + ":" + id] || LABEL_POS[id];
    if (LP && m.continent === "eu") a = { x: LP.x, y: LP.y, R: (LP.size || 90) / 2 };
    // Asia's hand-placed spots are in the Asia map's coordinates.
    else if (LPA[id] && m.continent === "as") a = { x: LPA[id].x, y: LPA[id].y, R: (LPA[id].size || 90) / 2 };
    else if (micro) a = { x: +micro.getAttribute("cx"), y: +micro.getAttribute("cy"), R: 20 };
    else if (path) {
      const p = poleOf(path.getAttribute("d"));
      // "as:MM" = only on that map (as = Asia regions, asC = Asia countries...); then the id, then its country.
      const CLS = window.COUNTRY_LOGO_SCALE || {};
      const cs = CLS[m.key + ":" + id] || CLS[id] || CLS[(m.regions[id] || {}).group] || 1;
      // (The scale applies after the minimum size, so tiny countries grow too.)
      if (p) a = { x: p.x, y: p.y, R: Math.max(22, p.r * 0.85 * scale) * cs };
    }
    return (anchors[id] = a);
  }

  // Draws the picked party's logo for a region on every map that shows it.
  function renderMapLogo(id) {
    Object.values(MAPS).forEach(m => { if (mounted(m) && m.shapes[id]) renderMapLogoOn(id, m); });
  }
  function renderMapLogoOn(id, m) {
    const mapLogos = m.mapLogos;
    if (mapLogos[id]) { mapLogos[id].remove(); delete mapLogos[id]; }
    const p = findParty(id, state.choices[id]);
    if (!p || !state.showLogos) return;
    const a = anchorFor(id, m);
    if (!a) return;
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "map-logo");
    mapLogos[id] = g;
    m.logoLayer.appendChild(g);
    mapLogoFor(p).then(logo => {
      if (mapLogos[id] !== g) return;
      const tw = (window.LOGO_TWEAKS || {})[`${p._folder}/${p.id}`] || {};
      const R = a.R * ((p.map && p.map.scale) || tw.scale || 1);
      if (logo) {
        // Largest box of the logo's shape that fits in the circle of radius R.
        const ar = logo.w / logo.h, k = 2 * R / Math.sqrt(1 + ar * ar);
        const bw = k * ar, bh = k;
        g.innerHTML = `<image href="${esc(logo.url)}" x="${a.x - bw / 2}" y="${a.y - bh / 2}" width="${bw}" height="${bh}" preserveAspectRatio="xMidYMid meet"/>`;
      } else {
        const t = shortLabel(p);
        // Long labels with a space go on two lines; the longest line fits the circle.
        const lines = t.length > 6 && t.includes(" ") ? t.split(/\s+/) : [t];
        const longest = Math.max(...lines.map(l => l.length));
        const fs = Math.min(R * (t.length <= 2 ? 1 : t.length <= 4 ? 0.62 : 0.4), (1.8 * R) / (0.62 * longest));
        const fill = state.mode === "ep" ? "#fff" : ink(p.color);
        const y0 = a.y - ((lines.length - 1) * fs * 1.05) / 2;
        g.innerHTML = `<text x="${a.x}" y="${y0}" font-size="${fs}" font-weight="800" font-family="system-ui, sans-serif" fill="${fill}" text-anchor="middle" dominant-baseline="central">${
          lines.map((l, i) => `<tspan x="${a.x}" dy="${i ? fs * 1.05 : 0}">${esc(l)}</tspan>`).join("")}</text>`;
      }
    });
  }

  // ---------- Painting ----------
  function paint(id) {
    const c = colorFor(id);
    (allShapes[id] || []).forEach(el => {
      el.style.fill = c || "";
      el.classList.toggle("picked", !!c);
    });
    renderMapLogo(id);
  }
  const paintAll = () => Object.keys(allShapes).forEach(paint);
  // Picks on the map that's on screen (the legend and saved image count only these).
  const picksHere = () => Object.keys(state.choices).filter(id => cur.shapes[id]);
  // Regions on the map on screen that have parties to pick from, in name order.
  const pickable = () => Object.values(cur.regions).filter(r => partiesFor(r.id).length)
    .sort((a, b) => a.name.localeCompare(b.name));
  const isPicked = id => !!findParty(id, state.choices[id]);

  // Outlines (class "sel" for the selected region, "focus" for keyboard focus), drawn on top.
  function outline(cls, id) {
    Object.values(MAPS).forEach(m => {
      if (!mounted(m)) return;
      m.overlay.querySelectorAll("." + cls).forEach(el => el.remove());
      if (!id || m !== cur) return;
      (m.shapes[id] || []).forEach(el => {
        const o = document.createElementNS(NS, el.tagName);
        ["d", "cx", "cy", "r"].forEach(a => { if (el.hasAttribute(a)) o.setAttribute(a, el.getAttribute(a)); });
        o.setAttribute("class", cls);
        m.overlay.appendChild(o);
      });
    });
  }

  function renderLegend() {
    const counts = {};
    let none = 0, total = 0;
    picksHere().forEach(id => {
      const p = findParty(id, state.choices[id]);
      if (!p) return;
      total++;
      if (epsOf(p).length) epsOf(p).forEach(k => { counts[k] = (counts[k] || 0) + 1; }); else none++;
    });
    const rows = Object.keys(EP).map(k =>
      `<li class="${counts[k] ? "" : "zero"}" title="${esc(EP[k].name)}"><span class="sw" style="background:${EP[k].color}"></span>${esc(EP[k].short)}<span class="n">${counts[k] || 0}</span></li>`
    ).join("") + `<li class="${none ? "" : "zero"}"><span class="sw" style="background:${NO_EP_COLOR}"></span>No group<span class="n">${none}</span></li>`;
    document.getElementById("legend").innerHTML =
      `<h3>Your picks by EP group · ${total}</h3><ul>${rows}</ul>`;
  }

  // ---------- Sidebar ----------
  const sidebar = document.getElementById("sb-body");
  const updatedMeta = document.querySelector('meta[name="data-updated"]');
  const UPDATED = updatedMeta && updatedMeta.content
    ? new Date(updatedMeta.content + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
  const POPULAR = { eu: ["DE", "FR", "GB", "IT", "ES", "PL", "UA", "NL"], na: ["US", "CA", "MX", "CU"],
    as: ["IN", "JP", "KR", "TW", "ID", "PH", "PK", "BD"] };

  // The logo goes straight into the row when its address is known (always, once logo-data.js
  // has loaded), so the browser fetches every logo at once and nothing is swapped in later.
  function logoHTML(p) {
    const key = `side/${p._folder}/${p.id}`, url = logoData()[key];
    // (Long lists only load the logos scrolled into view.)
    if (url) return `<span class="logo has-img${LIGHT && LIGHT.has(key) ? " on-colour" : ""}"><img src="${esc(url)}" alt="" decoding="async" loading="lazy"></span>`;
    const t = shortLabel(p);
    const size = t.length <= 2 ? 19 : t.length <= 4 ? 14 : t.length <= 6 ? 11 : 9;
    return `<span class="logo" style="color:${ink(p.color)};font-size:${size}px">${esc(t)}</span>`;
  }
  function epHTML(p) {
    return epsOf(p).map(k => { const g = EP[k], url = logoData()[`side/ep/${epSlug(k)}`];
      return url
        ? `<span class="ep has-img" data-ep="${esc(k)}" style="--ec:${g.color}" title="${esc(g.name)}"><img src="${esc(url)}" alt="${esc(g.short)}" decoding="async"></span>`
        : `<span class="ep" data-ep="${esc(k)}" style="--ec:${g.color};color:${ink(g.color)}" title="${esc(g.name)}">${esc(g.short)}</span>`; }).join("");
  }
  function footHTML() {
    const all = pickable(), done = all.filter(r => isPicked(r.id)).length;
    const pct = all.length ? Math.round(100 * done / all.length) : 0;
    return `<div class="sb-foot">
        <div class="progress"><span><strong>${done}</strong> of ${all.length} ${cur.countries ? "countries" : "regions"} picked in ${esc(cur.title)}</span>
          ${done < all.length ? `<button type="button" id="next-unpicked">Next unpicked &rarr;</button>` : ""}</div>
        <div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
        ${UPDATED ? `<div class="updated">Party lists last updated ${esc(UPDATED)}. Party names link to Wikipedia.</div>` : ""}
      </div>`;
  }

  function renderSidebar(focusPid) {
    if (!selected) {
      const pop = POPULAR[cur.continent].filter(id => cur.regions[id] && partiesFor(id).length);
      sidebar.innerHTML = `
        <div class="empty intro">
          <h2>Pick a country</h2>
          <ol class="how">
            <li><strong>Choose a country</strong> on the map, or find it with the search box above.</li>
            <li><strong>Pick the party</strong> you prefer. The country takes its colour and logo.</li>
            <li><strong>Share your map</strong> with Copy link, or download it with Save image.</li>
          </ol>
          ${pop.length ? `<h3>Start with</h3><div class="chips">${pop.map(id =>
            `<button type="button" class="chip" data-go="${esc(id)}">${esc(cur.regions[id].name)}${isPicked(id) ? " ✓" : ""}</button>`).join("")}</div>` : ""}
          <p class="hint">${TOUCH ? "Drag to move the map, pinch to zoom." : "Drag to move the map, scroll to zoom. Tab moves between countries."}</p>
        </div>${footHTML()}`;
      return;
    }
    const r = regionOf(selected) || { name: selected, group: selected };
    const kicker = r.group !== selected ? groupName(r.group) : "";
    const list = partiesFor(selected);
    const chosen = findParty(selected, state.choices[selected]);

    const pick = chosen
      ? `<div class="sb-pick"><span class="dot" style="background:${chosen.color}"></span>Your pick: <strong>${esc(chosen.abbr || chosen.name)}</strong><button type="button" id="clear-pick">Clear</button></div>`
      : `<div class="sb-pick">${list.length ? "No pick yet: choose a party below." : ""}</div>`;

    // A radio group: one party per region. The Wikipedia link sits beside the radio, not inside it.
    const focusable = chosen ? chosen.id : list.length && list[0].id;
    // A party with no Wikipedia article links to the country's list of political parties.
    const LISTS = window.PARTY_LISTS || {};
    const wikiOf = p => p.wiki || LISTS[selected] || LISTS[r.group] || LISTS[(p._folder || "").toUpperCase()] || null;
    const body = list.length
      ? `<div class="party-list" role="radiogroup" aria-label="Parties in ${esc(r.name)}">${list.map(p => `
          <div class="party${chosen && chosen.id === p.id ? " selected" : ""}" data-pid="${esc(p.id)}" style="--pc:${p.color}">
            <button type="button" class="pick" role="radio" aria-checked="${chosen && chosen.id === p.id}" tabindex="${p.id === focusable ? 0 : -1}">
              ${logoHTML(p)}
              <span class="ptext"><span class="pname">${esc(p.name)}</span>${p.abbr ? `<span class="pabbr">${esc(p.abbr)}</span>` : ""}</span>
            </button>
            ${wikiOf(p) ? `<a class="wiki" href="${esc(wikiURL(wikiOf(p)))}" target="_blank" rel="noopener" title="${esc(p.name)} on Wikipedia" aria-label="${esc(p.name)} on Wikipedia">W</a>` : ""}
            ${epHTML(p)}
          </div>`).join("")}</div>`
      : `<div class="empty"><p>No parties are listed for <strong>${esc(r.name)}</strong> yet.</p>${LOCAL
          ? `<p>Add them in <code>parties.js</code> under the key <code>"${esc(selected)}"</code>${r.group !== selected ? ` (region) or <code>"${esc(r.group)}"</code> (whole country)` : ""}.</p>` : ""}</div>`;

    // The likeliest picks (the top of the list, and the current pick) get their map logos ready,
    // ahead of the sidebar's own logos in the download queue.
    list.slice(0, 4).concat(chosen ? [chosen] : []).forEach(mapLogoFor);
    sidebar.innerHTML = `<div class="sb-head"><div class="sb-kicker">${esc(kicker)}</div><h2>${esc(r.name)}</h2>${pick}</div>${body}${footHTML()}`;
    if (focusPid) { const b = sidebar.querySelector(`.party[data-pid="${CSS.escape(focusPid)}"] .pick`); if (b) b.focus(); }

    // Logos not in logo-data.js (loose files in the project folder), and the white-logo check
    // when the build hasn't done it, are filled in once found.
    sidebar.querySelectorAll(".party").forEach(btn => {
      const p = findParty(selected, btn.dataset.pid);
      if (!p) return;
      const span = btn.querySelector(".logo");
      if (span.classList.contains("has-img")) {
        if (!LIGHT) isLightLogo(span.querySelector("img").getAttribute("src")).then(light => { if (light) span.classList.add("on-colour"); });
      } else partyLogo(p).then(url => {
        if (!url) return;
        span.className = "logo has-img";
        span.removeAttribute("style");
        span.innerHTML = `<img src="${esc(url)}" alt="">`;
        isLightLogo(url).then(light => { if (light) span.classList.add("on-colour"); });
      });
      btn.querySelectorAll(".ep:not(.has-img)").forEach(epEl => {
        const k = epEl.dataset.ep;
        epLogo(k).then(url => {
          if (!url) return;
          epEl.classList.add("has-img");
          epEl.innerHTML = `<img src="${esc(url)}" alt="${esc(EP[k].short)}">`;
        });
      });
    });
  }

  sidebar.addEventListener("click", e => {
    if (e.target.closest("#clear-pick")) { setChoice(selected, null); return; }
    if (e.target.closest("#next-unpicked")) { nextUnpicked(); return; }
    const go = e.target.closest("[data-go]");
    if (go) { goTo(go.dataset.go); return; }
    if (e.target.closest(".wiki")) return; // opens Wikipedia in a new tab, doesn't pick
    const btn = e.target.closest(".party");
    if (!btn) return;
    const pid = btn.dataset.pid;
    // Clicking your pick again clears it.
    setChoice(selected, state.choices[selected] === pid ? null : pid, e.target.closest(".pick") ? pid : null);
  });
  // Pointing at (or touching, or tabbing to) a party starts loading its map logo, so it's
  // ready to draw the moment the party is picked.
  const warmRow = e => {
    const row = e.target.closest && e.target.closest(".party");
    const p = row && selected && findParty(selected, row.dataset.pid);
    if (p) mapLogoFor(p);
  };
  ["pointerover", "pointerdown", "focusin"].forEach(t => sidebar.addEventListener(t, warmRow));
  // Arrow keys move through the radio group, picking as they go.
  sidebar.addEventListener("keydown", e => {
    const row = e.target.closest(".pick") && e.target.closest(".party");
    if (!row) return;
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const rows = [...sidebar.querySelectorAll(".party")];
    const next = rows[(rows.indexOf(row) + step + rows.length) % rows.length];
    setChoice(selected, next.dataset.pid, next.dataset.pid);
  });

  function setChoice(id, pid, focusPid) {
    if (pid) state.choices[id] = pid; else delete state.choices[id];
    save();
    paint(id);
    renderLegend();
    renderSidebar(focusPid || (!pid && document.activeElement && document.activeElement.id === "clear-pick" ? (partiesFor(id)[0] || {}).id : null));
  }

  function selectRegion(id) {
    if (selected === id) { selected = null; outline("sel"); renderSidebar(); return; } // clicking it again unselects
    selected = id;
    outline("sel", id);
    renderSidebar();
    // Work out where its logo will sit now (slow for detailed coastlines), not when a party is picked.
    const m = cur;
    setTimeout(() => anchorFor(id, m), 30);
  }
  // Moves the view so a region is comfortably on screen (used by search and "next unpicked").
  function showRegion(id) {
    const els = cur.shapes[id];
    if (!els) return;
    let b = null;
    els.forEach(el => {
      try {
        const r = el.getBBox();
        b = b ? { x: Math.min(b.x, r.x), y: Math.min(b.y, r.y), x1: Math.max(b.x1, r.x + r.width), y1: Math.max(b.y1, r.y + r.height) }
          : { x: r.x, y: r.y, x1: r.x + r.width, y1: r.y + r.height };
      } catch (e) {}
    });
    if (!b) return;
    const v = cur.vb, cx = (b.x + b.x1) / 2, cy = (b.y + b.y1) / 2;
    const fits = b.x > v.x && b.y > v.y && b.x1 < v.x + v.w && b.y1 < v.y + v.h && (b.x1 - b.x) > v.w / 40;
    if (fits) return;
    const w = Math.min(cur.home.w, Math.max(700, (b.x1 - b.x) * 2.5, (b.y1 - b.y) * 2.5 * v.w / v.h));
    const h = w * v.h / v.w;
    cur.vb = { x: cx - w / 2, y: cy - h / 2, w, h };
    applyVB();
  }
  // Opens a region from anywhere (search, the "Start with" chips), switching continent if needed.
  async function goTo(id, key) {
    const m = key ? MAPS[key] : cur.regions[id] ? cur :
      CONTINENTS.map(mapFor).find(x => x.regions && x.regions[id]) || mapFor("na");
    if (m !== cur) await setContinent(m.continent);
    if (!cur.regions[id]) return;
    if (selected !== id) selectRegion(id);
    showRegion(id);
  }
  function nextUnpicked() {
    const list = pickable().filter(r => !isPicked(r.id));
    if (!list.length) return;
    const curName = selected && regionOf(selected) ? regionOf(selected).name : "";
    const next = list.find(r => r.name.localeCompare(curName) > 0) || list[0];
    goTo(next.id);
  }

  // ---------- Search ----------
  const search = document.getElementById("search");
  const searchList = document.getElementById("search-list");
  let hits = [], hitIdx = -1;
  function runSearch() {
    const q = fold(search.value.trim());
    hits = [];
    if (q) {
      const seen = new Set();
      [cur, ...CONTINENTS.map(mapFor)].forEach(m => {
        if (!mounted(m)) return;
        Object.values(m.regions).forEach(r => {
          if (seen.has(r.id)) return;
          const name = fold(r.name), grp = r.group !== r.id ? fold(groupName(r.group)) : "";
          const rank = name.startsWith(q) ? 0 : name.includes(q) ? 1 : grp.startsWith(q) ? 2 : -1;
          if (rank < 0) return;
          seen.add(r.id);
          hits.push({ r, rank });
        });
      });
      // Whole countries before their regions, then by name.
      const sub = r => (r.group && r.group !== r.id ? 1 : 0);
      hits.sort((a, b) => a.rank - b.rank || sub(a.r) - sub(b.r) || a.r.name.localeCompare(b.r.name));
      hits = hits.slice(0, 8);
    }
    hitIdx = hits.length ? 0 : -1;
    drawHits();
  }
  function drawHits() {
    const open = !!search.value.trim();
    searchList.hidden = !open;
    search.setAttribute("aria-expanded", String(open));
    searchList.innerHTML = hits.length ? hits.map(({ r }, i) => {
      const sub = [r.group !== r.id ? groupName(r.group) : "", r.map !== cur.key ? MAPS[r.map].title : ""].filter(Boolean).join(" · ");
      return `<li role="option" id="hit-${i}" data-i="${i}" aria-selected="${i === hitIdx}" class="${i === hitIdx ? "on" : ""}">${esc(r.name)}${sub ? ` <small>${esc(sub)}</small>` : ""}${isPicked(r.id) ? ` <span class="ok" aria-label="picked">✓</span>` : ""}</li>`;
    }).join("") : `<li class="none">No matches</li>`;
    if (hitIdx >= 0) search.setAttribute("aria-activedescendant", `hit-${hitIdx}`); else search.removeAttribute("aria-activedescendant");
  }
  function chooseHit(i) {
    const h = hits[i];
    if (!h) return;
    search.value = "";
    hits = [];
    drawHits();
    goTo(h.r.id, h.r.map);
  }
  search.addEventListener("focus", () => {
    Promise.all(CONTINENTS.map(c => loadMap(mapFor(c)))).then(() => { if (search.value) runSearch(); });
  });
  search.addEventListener("input", runSearch);
  search.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!hits.length) return;
      e.preventDefault();
      hitIdx = (hitIdx + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length;
      drawHits();
    } else if (e.key === "Enter") { e.preventDefault(); chooseHit(Math.max(0, hitIdx)); }
    else if (e.key === "Escape") { e.stopPropagation(); search.value = ""; runSearch(); }
  });
  search.addEventListener("blur", () => setTimeout(() => { searchList.hidden = true; search.setAttribute("aria-expanded", "false"); }, 150));
  searchList.addEventListener("mousedown", e => {
    const li = e.target.closest("[data-i]");
    if (li) { e.preventDefault(); chooseHit(+li.dataset.i); }
  });

  // ---------- Tooltip ----------
  const tip = document.getElementById("tip");
  const regionIdOf = el => el.id || el.dataset.for;
  function showTip(id, x, y) {
    const r = regionOf(id);
    const p = findParty(id, state.choices[id]);
    const sub = r && r.group !== id ? ` <small>${esc(groupName(r.group))}</small>` : "";
    tip.innerHTML = `${esc(r ? r.name : id)}${sub}${p ? ` · <strong>${esc(p.abbr || p.name)}</strong>` : ""}`;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
    tip.hidden = false;
  }
  let tipTimer = 0;
  function onHover(e) {
    if (e.pointerType === "touch") return;
    const el = e.target.closest(".region, .micro");
    if (!el || dragging) { tip.hidden = true; return; }
    showTip(regionIdOf(el), e.clientX, e.clientY);
  }

  // ---------- Pan & zoom ----------
  // Each map keeps its own view (m.vb), so switching back returns to where you were.
  // Small-place dots never shrink below a tappable size on screen (bigger on touch screens).
  const coarse = window.matchMedia ? window.matchMedia("(pointer: coarse)") : { matches: false };
  function sizeDots() {
    const r = cur.svg.getBoundingClientRect();
    if (!r.width) return;
    const minR = (coarse.matches ? 9 : 5) * unitsPerPx();
    cur.svg.querySelectorAll("circle.micro, .overlay circle").forEach(c => {
      const base = +(c.dataset.r || 14);
      c.dataset.r = base;
      c.setAttribute("r", Math.round(Math.max(base, minR) * 10) / 10);
    });
  }
  const applyVB = () => { const v = cur.vb; cur.svg.setAttribute("viewBox", `${v.x} ${v.y} ${v.w} ${v.h}`); sizeDots(); };
  window.addEventListener("resize", () => { if (cur && cur.svg) sizeDots(); });

  function unitsPerPx() {
    const r = cur.svg.getBoundingClientRect(), v = cur.vb;
    return Math.max(v.w / r.width, v.h / r.height);
  }
  function toSvg(cx, cy) {
    const r = cur.svg.getBoundingClientRect(), v = cur.vb;
    const s = unitsPerPx();
    const ox = r.left + (r.width - v.w / s) / 2;
    const oy = r.top + (r.height - v.h / s) / 2;
    return { x: v.x + (cx - ox) * s, y: v.y + (cy - oy) * s };
  }
  function zoomAt(f, cx, cy) {
    const p = toSvg(cx, cy), v = cur.vb;
    const nw = Math.min(Math.max(9000, cur.full.w * 1.5), Math.max(200, v.w * f));
    f = nw / v.w;
    cur.vb = { x: p.x - (p.x - v.x) * f, y: p.y - (p.y - v.y) * f, w: v.w * f, h: v.h * f };
    applyVB();
  }
  function zoomCenter(f) {
    const r = cur.svg.getBoundingClientRect();
    zoomAt(f, r.left + r.width / 2, r.top + r.height / 2);
  }

  // One finger or the mouse drags; two fingers pinch to zoom (and move the map with them).
  let drag = null, dragging = false, justDragged = false, pinch = null, lastPointer = "mouse";
  const touches = new Map(); // pointerId -> { x, y }
  const pinchOf = () => {
    const [a, b] = [...touches.values()];
    return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };
  function wireMap(m) {
    const svg = m.svg;
    svg.addEventListener("pointermove", onHover);
    svg.addEventListener("pointerover", e => {
      const el = e.target.closest(".region, .micro");
      if (el) warmLogos(regionIdOf(el));
    });
    svg.addEventListener("pointerleave", () => { tip.hidden = true; });
    svg.addEventListener("wheel", e => {
      e.preventDefault();
      zoomAt(e.deltaY > 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY);
    }, { passive: false });
    svg.addEventListener("pointerdown", e => {
      lastPointer = e.pointerType;
      justDragged = false;
      if (e.pointerType === "touch") touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touches.size === 2) {
        drag = null; pinch = pinchOf(); dragging = true;
        host.classList.add("dragging"); tip.hidden = true;
        return;
      }
      if (e.button !== 0 || touches.size > 2) return;
      drag = { x: e.clientX, y: e.clientY, vx: cur.vb.x, vy: cur.vb.y, s: unitsPerPx() };
      dragging = false;
    });
    svg.addEventListener("click", e => {
      if (justDragged) { justDragged = false; return; }
      const el = e.target.closest(".region, .micro");
      if (!el) return;
      const id = regionIdOf(el);
      selectRegion(id);
      // Touch screens have no hover, so a tap shows the region's name for a moment.
      if (lastPointer === "touch") {
        showTip(id, e.clientX, e.clientY - 40);
        clearTimeout(tipTimer);
        tipTimer = setTimeout(() => { tip.hidden = true; }, 2200);
      }
    });
    svg.addEventListener("keydown", e => {
      const el = e.target.closest && e.target.closest(".region, .micro");
      if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); selectRegion(regionIdOf(el)); }
    });
    svg.addEventListener("focusin", e => {
      const el = e.target.closest && e.target.closest(".region, .micro");
      // Only for keyboard focus: a mouse click also focuses the shape, but shouldn't light it up.
      if (!el || !el.matches(":focus-visible")) return;
      const id = regionIdOf(el);
      outline("focus", id);
      const r = el.getBoundingClientRect();
      showTip(id, r.left + r.width / 2, r.top + r.height / 2);
    });
    svg.addEventListener("focusout", () => { outline("focus"); tip.hidden = true; });
  }
  window.addEventListener("pointermove", e => {
    if (touches.has(e.pointerId)) touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && touches.size >= 2) {
      const p = pinchOf();
      zoomAt(pinch.d / p.d, p.x, p.y);
      const s = unitsPerPx();
      cur.vb.x -= (p.x - pinch.x) * s; cur.vb.y -= (p.y - pinch.y) * s;
      applyVB();
      pinch = p;
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!dragging && Math.hypot(dx, dy) > 4) { dragging = true; host.classList.add("dragging"); tip.hidden = true; }
    if (dragging) { cur.vb.x = drag.vx - dx * drag.s; cur.vb.y = drag.vy - dy * drag.s; applyVB(); }
  });
  function pointerEnd(e) {
    touches.delete(e.pointerId);
    if (pinch) {
      // After a pinch, the finger still down doesn't start a drag, and lifting it isn't a tap.
      if (touches.size < 2) { pinch = null; drag = null; }
      justDragged = true;
      if (!touches.size) { dragging = false; host.classList.remove("dragging"); }
      return;
    }
    justDragged = dragging || justDragged && touches.size > 0;
    drag = null; dragging = false;
    host.classList.remove("dragging");
  }
  window.addEventListener("pointerup", pointerEnd);
  window.addEventListener("pointercancel", pointerEnd);

  document.getElementById("zin").onclick = () => zoomCenter(1 / 1.4);
  document.getElementById("zout").onclick = () => zoomCenter(1.4);
  document.getElementById("zfit").onclick = () => { cur.vb = Object.assign({}, cur.home); applyVB(); };

  // ---------- Continent switch ----------
  const contBtns = document.querySelectorAll("[data-continent]");
  const titleEl = document.getElementById("map-title");
  const resetBtn = document.getElementById("btn-reset");
  async function setContinent(continent) {
    if (!CONTINENTS.includes(continent)) continent = "eu";
    contBtns.forEach(b => b.classList.toggle("on", b.dataset.continent === continent));
    let m = mapFor(continent);
    if (!(await loadMap(m))) {
      notice(`The ${m.title} map${m.countries ? " without regions" : ""} couldn't be loaded. Check your connection and try again.`);
      m = mounted(MAPS[continent]) ? MAPS[continent] : MAPS.eu;
      state.regions = true;
      showRegionsBtn();
      contBtns.forEach(b => b.classList.toggle("on", b.dataset.continent === m.continent));
    }
    if (selected) { selected = null; outline("sel"); }
    // Turning Regions on or off keeps the view where it was.
    if (m.continent === cur.continent && m !== cur) m.vb = Object.assign({}, cur.vb);
    const levelChanged = !!m.countries !== !!cur.countries;
    cur = m;
    state.continent = m.continent;
    // A region code can mean less (Italy without its regions) or more (all of Italy) on the
    // other kind of map, so every colour and logo is worked out again.
    if (levelChanged) paintAll();
    Object.values(MAPS).forEach(m => { if (mounted(m)) m.svg.style.display = m === cur ? "" : "none"; });
    titleEl.textContent = document.title = `${cur.title} Party Map`;
    host.setAttribute("aria-label", `Map of ${cur.title}`);
    resetBtn.textContent = `Reset ${cur.title}`;
    tip.hidden = true;
    applyVB();
    save();
    renderLegend();
    renderSidebar();
  }
  contBtns.forEach(b => b.addEventListener("click", () => setContinent(b.dataset.continent)));

  // ---------- Toolbar ----------
  const segBtns = document.querySelectorAll(".seg [data-mode]");
  function setMode(m) {
    state.mode = m;
    segBtns.forEach(b => b.classList.toggle("on", b.dataset.mode === m));
    save();
    paintAll();
  }
  segBtns.forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));

  const logosBtn = document.getElementById("btn-logos");
  function setShowLogos(on) {
    state.showLogos = on;
    logosBtn.textContent = on ? "Logos: on" : "Logos: off";
    logosBtn.setAttribute("aria-pressed", on);
    save();
    Object.keys(allShapes).forEach(renderMapLogo);
  }
  logosBtn.onclick = () => setShowLogos(!state.showLogos);

  // Regions: on shows regions (Scotland, Bavaria...) as their own areas; off shows whole countries,
  // each listing its regions' parties too.
  const regionsBtn = document.getElementById("btn-regions");
  function showRegionsBtn() {
    const on = state.regions !== false;
    regionsBtn.textContent = on ? "Regions: on" : "Regions: off";
    regionsBtn.setAttribute("aria-pressed", String(on));
  }
  regionsBtn.onclick = async () => {
    state.regions = state.regions === false;
    showRegionsBtn();
    await setContinent(cur.continent);
  };

  // Clears the picks on the map that's on screen.
  resetBtn.onclick = async () => {
    const ids = picksHere();
    if (!ids.length) { toast(`No picks in ${cur.title} to clear.`); return; }
    if (!(await ask(ids.length === 1 ? `Clear your pick in ${cur.title}?` : `Clear all ${ids.length} of your picks in ${cur.title}?`, "Clear picks"))) return;
    ids.forEach(id => delete state.choices[id]);
    save(); paintAll(); renderLegend(); renderSidebar();
  };

  // Copies a link to the website with the picks in it.
  const shareBtn = document.getElementById("btn-share");
  shareBtn.onclick = async () => {
    if (!Object.keys(state.choices).length) { notice("Pick at least one party first, then copy the link to share your map."); return; }
    const link = shareLink(currentHash || location.hash);
    shareBtn.disabled = true;
    try {
      // Safari only lets a page copy during the click itself, so the clipboard is handed the
      // link-to-be; elsewhere copy once the link is ready.
      try {
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": link.then(u => new Blob([u], { type: "text/plain" })) })]);
      } catch (e) {
        await navigator.clipboard.writeText(await link);
      }
      toast("Link copied: anyone who opens it sees your map.");
    } catch (e) {
      notice(`Copy this link to share your map:\n\n${await link}`);
    } finally { shareBtn.disabled = false; }
  };

  // On narrow screens the secondary buttons live in a "⋯" menu.
  const controls = document.querySelector(".controls");
  const moreBtn = document.getElementById("btn-more");
  const setMore = open => { controls.classList.toggle("open", open); moreBtn.setAttribute("aria-expanded", String(open)); };
  moreBtn.onclick = e => { e.stopPropagation(); setMore(!controls.classList.contains("open")); };
  document.getElementById("more-menu").addEventListener("click", () => setMore(false));
  document.addEventListener("click", e => { if (!e.target.closest(".controls")) setMore(false); });

  // Turns any non-embedded logo into a data URL so it survives being drawn as an image.
  // Fails (returns null) for loose files when the page is opened from disk; run update-logos.bat to embed them.
  function toDataURL(src) {
    return new Promise(res => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const c = document.createElement("canvas");
          c.width = img.naturalWidth || 256;
          c.height = img.naturalHeight || 256;
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          res(c.toDataURL("image/png"));
        } catch (e) { res(null); }
      };
      img.onerror = () => res(null);
      img.src = src;
    });
  }

  // ---------- Sidebar show/hide ----------
  const app = document.querySelector(".app");
  const panelBtn = document.getElementById("btn-panel");
  function setPanel(hidden) {
    state.panelHidden = hidden;
    app.classList.toggle("sb-hidden", hidden);
    panelBtn.textContent = hidden ? "Show panel" : "Hide panel";
    panelBtn.setAttribute("aria-expanded", String(!hidden));
    save();
  }
  panelBtn.onclick = () => setPanel(!state.panelHidden);

  // ---------- Save image ----------
  // Always the whole map on screen (Europe or North America), inside a frame with a title and the EP-group tally.
  document.getElementById("btn-png").onclick = async () => {
    const view = cur.full;
    const clone = cur.svg.cloneNode(true);
    clone.style.display = "";
    const W = 2400, H = Math.round(W * view.h / view.w);
    clone.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    clone.setAttribute("width", W);
    clone.setAttribute("height", H);
    clone.querySelectorAll(".overlay").forEach(el => el.remove());
    const bg = document.createElementNS(NS, "rect");
    // Use the page's current theme colours (light or dark) for the sea, land and borders.
    const css = getComputedStyle(document.documentElement);
    const tok = n => css.getPropertyValue(n).trim();
    Object.entries({ x: view.x, y: view.y, width: view.w, height: view.h, fill: tok("--ocean") || "#dfe9f1" }).forEach(([k, v]) => bg.setAttribute(k, v));
    clone.insertBefore(bg, clone.firstChild);
    const st = document.createElementNS(NS, "style");
    st.textContent = `.region,.micro{fill:${tok("--land")};stroke:${tok("--land-border")};stroke-width:1.2}`;
    clone.insertBefore(st, bg.nextSibling);
    // Picked regions keep their colour: it is set inline on each shape, which beats the rule above.

    let missing = 0;
    for (const im of clone.querySelectorAll("image")) {
      const href = im.getAttribute("href");
      if (href.startsWith("data:")) continue;
      const data = await toDataURL(href);
      if (data) im.setAttribute("href", data); else { im.remove(); missing++; }
    }

    // The inset: the same drawing, zoomed to its area and as tall as the map.
    // Only when a region lying wholly inside its area has a pick (a cut-off Hispaniola doesn't count).
    const inside = id => (cur.shapes[id] || []).every(el => {
      const b = el.getBBox(), i = cur.inset;
      return b.x >= i.x && b.y >= i.y && b.x + b.width <= i.x + i.w && b.y + b.height <= i.y + i.h;
    });
    const ins = cur.inset && picksHere().some(id => findParty(id, state.choices[id]) && inside(id)) ? cur.inset : null;
    const IW = ins ? Math.round(H * ins.w / ins.h) : 0, GAP = 60;
    let insetClone = null;
    if (ins) {
      insetClone = clone.cloneNode(true);
      insetClone.setAttribute("viewBox", `${ins.x} ${ins.y} ${ins.w} ${ins.h}`);
      insetClone.setAttribute("width", IW);
      insetClone.setAttribute("height", H);
      Object.entries({ x: ins.x, y: ins.y, width: ins.w, height: ins.h }).forEach(([k, v]) => insetClone.firstChild.setAttribute(k, v));
      insetClone.querySelector("style").textContent = st.textContent.replace("stroke-width:1.2", `stroke-width:${1.5 * ins.h / H}`);
      // Logos are sized to their island, so most stay tiny even enlarged: grow each one towards
      // MIN_R (map units), but only up to just over half the distance to the nearest other logo.
      const MIN_R = 55;
      const boxes = [...cur.svg.querySelectorAll("g.map-logo")].map(el => {
        try { const b = el.getBBox(); return b.width ? { x: b.x + b.width / 2, y: b.y + b.height / 2, r: Math.hypot(b.width, b.height) / 2 } : null; } catch (e) { return null; }
      });
      insetClone.querySelectorAll("g.map-logo").forEach((el, i) => {
        const b = boxes[i];
        if (!b || b.r >= MIN_R) return;
        let near = Infinity;
        boxes.forEach((o, j) => { if (o && j !== i) near = Math.min(near, Math.hypot(o.x - b.x, o.y - b.y)); });
        const s = Math.min(MIN_R, 0.55 * near) / b.r;
        if (s > 1) el.setAttribute("transform", `translate(${b.x} ${b.y}) scale(${s}) translate(${-b.x} ${-b.y})`);
      });
    }
    const toImg = svg => new Promise(res => {
      const i = new Image();
      i.onload = () => res(i);
      i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    });
    const [img, insetImg] = await Promise.all([toImg(clone), insetClone ? toImg(insetClone) : null]);
    {
      // Frame: margin, title above, legend below; the inset (if any) right of the map.
      const M = 60, TOP = 150, BOTTOM = 230;
      const CW = W + (ins ? GAP + IW : 0); // content width
      const c = document.createElement("canvas");
      c.width = CW + 2 * M; c.height = H + TOP + BOTTOM;
      const g = c.getContext("2d");
      const panel = tok("--panel") || "#fff", ink = tok("--ink") || "#16181d", muted = tok("--muted") || "#6b7280", line = tok("--line") || "#e3e6ea";
      const font = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
      g.fillStyle = panel; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, M, TOP, W, H);
      g.strokeStyle = line; g.lineWidth = 4; g.strokeRect(M - 2, TOP - 2, W + 4, H + 4);
      if (ins) {
        const ix = M + W + GAP, k = W / view.w;
        g.drawImage(insetImg, ix, TOP, IW, H);
        g.strokeRect(ix - 2, TOP - 2, IW + 4, H + 4);
        // Outline on the map of the area the inset enlarges.
        g.strokeStyle = muted; g.lineWidth = 3; g.setLineDash([12, 8]);
        g.strokeRect(M + (ins.x - view.x) * k, TOP + (ins.y - view.y) * k, ins.w * k, ins.h * k);
        g.setLineDash([]);
        g.font = `600 36px ${font}`; g.textBaseline = "middle";
        const tw = g.measureText(ins.title).width;
        g.fillStyle = panel; g.fillRect(ix, TOP, tw + 48, 70);
        g.strokeStyle = line; g.lineWidth = 4; g.strokeRect(ix - 2, TOP - 2, tw + 52, 74);
        g.fillStyle = ink; g.fillText(ins.title, ix + 24, TOP + 37);
      }
      g.fillStyle = ink; g.font = `700 64px ${font}`; g.textBaseline = "middle";
      g.fillText(`My ${cur.title} Party Map`, M, TOP / 2 + 4);
      g.fillStyle = muted; g.font = `400 34px ${font}`; g.textAlign = "right";
      g.fillText(state.mode === "ep" ? "Coloured by European Parliament group" : "Coloured by party", M + CW, TOP / 2 + 6);
      g.textAlign = "left";
      // EP-group tally
      const counts = {}; let none = 0;
      picksHere().forEach(id => {
        const p = findParty(id, state.choices[id]);
        if (!p) return;
        if (epsOf(p).length) epsOf(p).forEach(k => { counts[k] = (counts[k] || 0) + 1; }); else none++;
      });
      const items = Object.keys(EP).map(k => [EP[k].short, EP[k].color, counts[k] || 0]).concat([["No group", NO_EP_COLOR, none]]);
      const colW = CW / Math.ceil(items.length / 2);
      g.font = `600 34px ${font}`;
      items.forEach(([label, color, n], i) => {
        const x = M + Math.floor(i / 2) * colW, y = TOP + H + 55 + (i % 2) * 70;
        g.globalAlpha = n ? 1 : 0.4;
        g.fillStyle = color; g.beginPath(); g.roundRect ? g.roundRect(x, y - 16, 32, 32, 6) : g.rect(x, y - 16, 32, 32); g.fill();
        g.fillStyle = ink; g.fillText(`${label}  ${n}`, x + 46, y + 2);
      });
      g.globalAlpha = 1;
      // Where the map lives, bottom right.
      g.fillStyle = muted; g.font = `500 30px ${font}`; g.textAlign = "right";
      g.fillText(SITE_URL, M + CW, c.height - 34);
      g.textAlign = "left";
      c.toBlob(b => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(b);
        a.download = { na: "my-north-america-map.png", as: "my-asia-map.png" }[cur.continent] || "my-europe-map.png";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
      if (missing) notice(`${missing} logo${missing === 1 ? "" : "s"} couldn't be included in the image.` +
        (LOCAL ? " Double-click update-logos.bat in the project folder, refresh, and try again." : " Please try again in a moment."));
    }
  };

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && selected && !dlg.open) { selected = null; outline("sel"); renderSidebar(); }
  });

  // When logo-data.js arrives (just after this file), fill in the logos.
  function logosArrived() {
    logoCache.clear();
    LIGHT = lightSet();
    Object.keys(state.choices).forEach(renderMapLogo);
    renderSidebar();
  }
  const ldScript = document.getElementById("logo-data");
  if (ldScript && !window.LOGO_DATA) ldScript.addEventListener("load", logosArrived);

  window.addEventListener("hashchange", async () => {
    if (await applyHash(await readHash())) { paintAll(); await setContinent(state.continent); }
  });

  // ---------- Init ----------
  (async () => {
    logosBtn.textContent = state.showLogos ? "Logos: on" : "Logos: off";
    showRegionsBtn();
    setPanel(!!state.panelHidden);
    setMode(state.mode === "ep" ? "ep" : "party");
    await setContinent(state.continent || "eu");
    if (await applyHash(await sharedAtStart)) { paintAll(); await setContinent(state.continent); }
  })();
})();
