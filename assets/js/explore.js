// Search page: filters over search.json (words, length, player, CSS properties, top 10 gap), kept in the address.
(async () => {
  const form = document.getElementById("explore");
  if (!form) return;
  const f = form.elements, D = form.dataset;
  const out = document.getElementById("explore-results"), more = document.getElementById("explore-more");
  const count = form.querySelector(".f-count"), reset = form.querySelector(".f-reset");
  const props = form.querySelector(".prop-list"), open = document.getElementById("player-open");
  const picker = document.getElementById("player-picker"), find = picker.querySelector("input"), grid = picker.querySelector(".picker-grid"), none = picker.querySelector(".picker-none");
  const PAGE = 48, FIELDS = ["q", "player", "min", "max", "gmin", "gmax"];
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  let posts;
  try {
    const r = await fetch(D.index);
    if (!r.ok) throw new Error(r.status);
    posts = (await r.json()).map((x) => ({ ...x, h: norm([x.t, x.n, x.p, x.l, x.d, x.c, x.k].filter(Boolean).join(" ")) }));
  } catch { count.textContent = D.error; return; }

  const tally = (values) => [...values.reduce((m, v) => m.set(v, (m.get(v) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  const label = (p) => ({ "--*": D.variables, unicode: D.unicode })[p] || p;
  // Players, most top 1 solutions first. The first tile is "all players".
  const who = new Map(posts.filter((x) => x.p).map((x) => [x.p, { n: x.n, a: x.a }]));
  const face = (id, size) => (id ? `<img src="${esc(who.get(id).a)}" alt="" width="${size}" height="${size}" loading="lazy">`
    : `<svg class="face-all" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7.5 0a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6ZM2.5 19c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5Zm14.6 0h4.4c0-2.8-2.2-4.8-5-4.8-.6 0-1.1.1-1.6.3 1.4 1.1 2.2 2.7 2.2 4.5Z"/></svg>`);
  const nameOf = (id) => (id ? who.get(id).n : D.any);
  grid.innerHTML = ["", ...tally(posts.filter((x) => x.p).map((x) => x.p)).map(([id]) => id)]
    .map((id) => `<button class="pick" type="button" value="${esc(id)}">${face(id, 72)}<span class="pick-name">${esc(nameOf(id))}</span><span class="pick-n"></span></button>`).join("");
  const picks = [...grid.children];
  const all = [...new Set(posts.flatMap((x) => x.o || []))].sort((a, b) =>
    label(a).replace(/^-+/, "").localeCompare(label(b).replace(/^-+/, ""), document.documentElement.lang));
  props.innerHTML = all.map((p) => `<label class="prop"${p === "unicode" ? ` title="${esc(D.unicodeHint)}"` : ""}><input type="checkbox" name="prop" value="${esc(p)}">${propArt(p)}<span class="prop-name">${esc(label(p))}</span><b></b></label>`).join("");
  const boxes = [...props.querySelectorAll("input")];
  const lens = posts.filter((x) => x.c).map((x) => x.c), gaps = posts.filter((x) => x.g != null).map((x) => x.g);
  [f.min.placeholder, f.max.placeholder] = [Math.min(...lens), Math.max(...lens)];
  [f.gmin.placeholder, f.gmax.placeholder] = [Math.min(...gaps), Math.max(...gaps)];

  const SORT = {
    new: () => 0, // the index is newest first
    old: (a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0),
    short: (a, b) => (a.c ?? Infinity) - (b.c ?? Infinity) || 0,
    long: (a, b) => (b.c ?? -1) - (a.c ?? -1),
    wide: (a, b) => (b.g ?? -1) - (a.g ?? -1),
    tight: (a, b) => (a.g ?? Infinity) - (b.g ?? Infinity) || 0,
  };

  function fromUrl() {
    const u = new URLSearchParams(location.search), picked = (u.get("prop") || "").split(",");
    for (const k of FIELDS) f[k].value = u.get(k) || "";
    if (!who.has(f.player.value)) f.player.value = "";
    f.sort.value = Object.hasOwn(SORT, u.get("sort")) ? u.get("sort") : "new";
    for (const b of boxes) b.checked = picked.includes(b.value);
  }
  function toUrl(picked) {
    const u = new URLSearchParams();
    for (const k of FIELDS) if (f[k].value.trim()) u.set(k, f[k].value.trim());
    if (picked.length) u.set("prop", picked.join(","));
    if (f.sort.value !== "new") u.set("sort", f.sort.value);
    const s = u.toString().replace(/%2C/g, ",");
    history.replaceState(history.state, "", location.pathname + (s ? "?" + s : "") + location.hash);
  }

  let found = [], shown = 0;
  const card = (x) => `<article class="card">
    <div class="card-img"><img src="${esc(x.i)}" alt="" width="400" height="300" loading="lazy"></div>
    <div class="card-body">
      <p class="meta"><time datetime="${esc(x.d)}">${esc(x.l)}</time>${x.c ? `<span class="chars" title="${esc(D.title)}">${x.c}</span>` : `<span class="tag">${esc(x.k)}</span>`}</p>
      <h3><a href="${esc(x.u)}">${esc(x.t)}</a></h3>
      ${x.o ? `<p class="x-props">${x.o.map((p) => esc(label(p))).join(" · ")}</p>` : ""}
      <div class="card-foot">${x.p ? `<a class="by" href="${esc(D.players + x.p)}/">${esc(x.n)}</a>` : ""}${x.g != null ? `<span class="x-gap">${esc(D.gap)} <b>${x.g}</b></span>` : ""}</div>
    </div></article>`;
  function next() {
    out.insertAdjacentHTML("beforeend", found.slice(shown, shown + PAGE).map(card).join(""));
    shown = Math.min(shown + PAGE, found.length);
    more.hidden = shown >= found.length;
  }

  function apply() {
    const words = norm(f.q.value).trim().split(/\s+/).filter(Boolean);
    const picked = boxes.filter((b) => b.checked).map((b) => b.value);
    const num = (k) => (f[k].value === "" ? null : +f[k].value);
    const [min, max, gmin, gmax] = ["min", "max", "gmin", "gmax"].map(num);
    const within = (v, lo, hi) => (lo == null && hi == null) || (v != null && (lo == null || v >= lo) && (hi == null || v <= hi));
    const others = posts.filter((x) => words.every((w) => x.h.includes(w))
      && within(x.c, min, max) && within(x.g, gmin, gmax) && picked.every((p) => x.o?.includes(p)));
    found = others.filter((x) => !f.player.value || x.p === f.player.value).sort(SORT[f.sort.value]);
    // Under each player: how many results the other filters leave.
    const perPlayer = new Map(tally(others.map((x) => x.p)));
    for (const b of picks) {
      const n = b.value ? perPlayer.get(b.value) || 0 : others.length;
      b.lastElementChild.textContent = `${n} ${n === 1 ? D.one : D.many}`;
      b.setAttribute("aria-pressed", b.value === f.player.value);
      b.disabled = !n && b.value !== f.player.value && b.value !== "";
    }
    open.innerHTML = `${face(f.player.value, 28)}<span class="who">${esc(nameOf(f.player.value))}</span>`;
    // Next to each property: how many results it would leave.
    const left = new Map(tally(found.flatMap((x) => x.o || [])));
    for (const b of boxes) {
      const n = left.get(b.value) || 0;
      b.closest(".prop").querySelector("b").textContent = n;
      b.disabled = !n && !b.checked;
    }
    count.textContent = `${found.length} ${found.length === 1 ? D.one : D.many}`;
    reset.hidden = !picked.length && FIELDS.every((k) => !f[k].value);
    out.innerHTML = found.length ? "" : `<p class="x-empty">${esc(D.empty)}</p>`;
    shown = 0;
    next();
    toUrl(picked);
  }

  function search() {
    const w = norm(find.value).trim();
    let n = 0;
    for (const b of picks) {
      b.hidden = Boolean(w) && !(b.value && norm(`${nameOf(b.value)} ${b.value}`).includes(w));
      n += !b.hidden;
    }
    none.hidden = n > 0;
  }
  const close = () => picker.close();
  open.addEventListener("click", () => {
    find.value = "";
    search();
    picker.showModal();
    grid.scrollTop = 0;
    find.focus();
  });
  find.addEventListener("input", search);
  find.addEventListener("keydown", (e) => { // Enter takes the first player found
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (find.value.trim()) picks.find((b) => !b.hidden && !b.disabled)?.click();
  });
  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".pick");
    if (!b) return;
    f.player.value = b.value;
    close();
    apply();
  });
  picker.querySelector(".picker-close").addEventListener("click", close);
  picker.addEventListener("click", (e) => { if (e.target === picker) close(); }); // the backdrop
  more.addEventListener("click", () => { const i = shown; next(); out.children[i]?.querySelector("h3 a").focus({ preventScroll: true }); });
  form.addEventListener("input", apply);
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("reset", (e) => {
    e.preventDefault(); // keep the sort order
    for (const k of FIELDS) f[k].value = "";
    for (const b of boxes) b.checked = false;
    apply();
    f.q.focus();
  });
  fromUrl();
  apply();
})();
