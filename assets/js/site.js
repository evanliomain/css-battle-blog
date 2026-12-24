// Site behaviours: theme switch, quick search (/ or Ctrl+K), ←/→ between days, copy the solution,
// and the current section in the jump bar (calendar, players), and the player cards. Every page works without it.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;

  // Sticky bars sit under the header, whose height changes when the menu wraps.
  const header = $("header.site");
  const setH = () => document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
  if (header) { setH(); addEventListener("resize", setH); }

  // Theme: dark by default, remembered per browser.
  $(".theme-toggle")?.addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Copy the solution.
  for (const b of document.querySelectorAll(".solution .copy")) {
    b.addEventListener("click", async () => {
      const code = b.closest(".solution").querySelector("code").textContent;
      try { await navigator.clipboard.writeText(code); } catch (e) { return; }
      const label = b.textContent;
      b.textContent = b.dataset.done;
      setTimeout(() => (b.textContent = label), 1500);
    });
  }

  // ←/→ on a post: previous / next day.
  addEventListener("keydown", (e) => {
    if (typing(e) || e.metaKey || e.ctrlKey || e.altKey || $("dialog[open]")) return;
    if (e.target.closest?.(".anim")) return;
    const a = e.key === "ArrowLeft" ? $('.pager a[rel="prev"]') : e.key === "ArrowRight" ? $('.pager a[rel="next"]') : null;
    if (a) location.href = a.href;
  });

  // Players: a link to a folded year opens it.
  const unfold = () => { const d = document.getElementById(location.hash.slice(1)); if (d?.matches("details")) d.open = true; };
  addEventListener("hashchange", unfold);
  $(".month-jump")?.addEventListener("click", (e) => { if (e.target.closest("a")?.hash === location.hash) unfold(); });
  unfold();

  // Players: a card with the player's numbers, on mouse hover and keyboard focus. It is a visual extra (aria-hidden):
  // the same numbers are in the full ranking. Touch goes straight to the player page. Escape closes it.
  const cards = $("#player-cards");
  if (cards) {
    const data = JSON.parse(cards.textContent), d = cards.dataset;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const el = document.createElement("div");
    el.className = "pcard"; el.setAttribute("aria-hidden", "true"); el.hidden = true;
    el.innerHTML = '<div class="pcard-in"><img alt="" width="80" height="80"><div class="pcard-txt"><b></b><i></i><dl></dl></div></div>';
    document.body.append(el);
    const box = el.firstChild;
    let on = null, timer = 0;
    const place = () => {
      if (!on) return;
      const r = (on.querySelector("img") || on).getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
      const top = header.getBoundingClientRect().bottom, under = on.getBoundingClientRect().bottom + 14, vw = document.documentElement.clientWidth;
      if (r.bottom < 0 || r.top > innerHeight) return hide();
      const above = r.top - h - 14, y = above >= top + 4 || under + h > innerHeight ? above : under;
      el.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, vw - w - 8)) + "px";
      el.style.top = Math.max(8, Math.min(y, innerHeight - h - 8)) + "px";
    };
    const hide = () => { clearTimeout(timer); on = null; el.hidden = true; };
    const later = () => { clearTimeout(timer); timer = setTimeout(hide, 140); };
    const tilt = (x = 0, y = 0) => { box.style.setProperty("--x", x.toFixed(3)); box.style.setProperty("--y", y.toFixed(3)); };
    const show = (a) => {
      clearTimeout(timer);
      if (a === on) return;
      const p = data[a.dataset.player];
      if (!p) return;
      on = a;
      $("img", el).src = p.a; $("b", el).textContent = p.n; $("i", el).textContent = "@" + a.dataset.player;
      $("dl", el).replaceChildren(...[["#" + p.r, d.rank], [p.c, p.c > 1 ? d.wins : d.win], [p.b, d.best]].map(([v, k]) => {
        const row = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
        dt.textContent = k; dd.textContent = v; row.append(dt, dd);
        return row;
      }));
      tilt(); el.hidden = false; place();
    };
    const link = (e) => e.target.closest?.("a[data-player]");
    document.addEventListener("pointerover", (e) => {
      if (e.pointerType !== "mouse") return;
      const a = link(e);
      if (a) show(a); else if (el.contains(e.target)) clearTimeout(timer); else if (on && !on.matches(":focus-visible")) later();
    });
    document.documentElement.addEventListener("pointerleave", () => { if (on && !on.matches(":focus-visible")) later(); });
    document.addEventListener("pointermove", (e) => {
      if (!on || still.matches || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect(), c = (v) => Math.max(-1, Math.min(1, v));
      tilt(c((e.clientX - r.left - r.width / 2) / (r.width / 2)), c((e.clientY - r.top - r.height / 2) / (r.height / 2)));
    }, { passive: true });
    document.addEventListener("focusin", (e) => { const a = link(e); if (a?.matches(":focus-visible")) show(a); });
    document.addEventListener("focusout", (e) => { if (link(e) === on) hide(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && on) hide(); });
    addEventListener("scroll", place, { passive: true });
    addEventListener("resize", place);
  }

  // Calendar and players: highlight the section on screen in the jump bar.
  const jump = $(".month-jump");
  if (jump && "IntersectionObserver" in window) {
    // Calendar: only the year on screen shows its months (all of them without JavaScript).
    const years = [...jump.querySelectorAll("[data-year]")];
    const setYear = (y) => years.forEach((el) => {
      if (el.matches("a")) { el.classList.toggle("on", el.dataset.year === y); el.setAttribute("aria-current", el.dataset.year === y); }
      else el.hidden = el.dataset.year !== y;
    });
    if (years.length) {
      const y = location.hash.slice(1, 5);
      setYear(years.some((el) => el.dataset.year === y) ? y : years[0].dataset.year);
    }
    const links = new Map([...jump.querySelectorAll("a:not([data-year])")].map((a) => [a.hash.slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) if (en.isIntersecting) {
        links.forEach((a) => a.classList.remove("cur"));
        const a = links.get(en.target.id);
        if (a && years.length) { a.classList.add("cur"); setYear(en.target.id.slice(0, 4)); }
        else if (a) { a.classList.add("cur"); a.scrollIntoView({ block: "nearest", inline: "nearest" }); }
      }
    }, { rootMargin: "-40% 0px -50% 0px" });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Quick search.
  const dlg = $("dialog.search");
  if (!dlg) return;
  const input = $("input", dlg), list = $(".search-results", dlg);
  let index = null, items = [], sel = 0;
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  async function load() {
    if (index) return index;
    const r = await fetch(dlg.dataset.index);
    index = (await r.json()).map((x) => ({ ...x, h: norm([x.t, x.n, x.p, x.l, x.d, x.c, x.k].filter(Boolean).join(" ")) }));
    return index;
  }

  // Words must all match; "<130", ">200" or "120-140" filter on length; a lone number also matches a length.
  function match(q) {
    const words = norm(q).trim().split(/\s+/).filter(Boolean);
    return index.filter((x) => words.every((w) => {
      let m;
      if ((m = w.match(/^<(\d+)$/))) return x.c && x.c < +m[1];
      if ((m = w.match(/^>(\d+)$/))) return x.c && x.c > +m[1];
      if ((m = w.match(/^(\d+)-(\d+)$/))) return x.c && x.c >= +m[1] && x.c <= +m[2];
      if (/^\d+$/.test(w) && x.c === +w) return true;
      return x.h.includes(w);
    }));
  }

  function render() {
    const q = input.value;
    items = (q.trim() ? match(q) : index).slice(0, 40);
    sel = Math.min(sel, Math.max(items.length - 1, 0));
    if (!items.length) { list.innerHTML = `<li class="empty">${esc(dlg.dataset.empty)}</li>`; return; }
    list.innerHTML = items.map((x, i) => `<li role="option" aria-selected="${i === sel}" id="sr-${i}"><a href="${esc(x.u)}" tabindex="-1">
      <img src="${esc(x.i)}" alt="" width="64" height="48" loading="lazy">
      <span><span class="t">${esc(x.t)}</span><span class="m">${esc(x.l)}${x.n ? " · " + esc(x.n) : ""}${x.k ? " · " + esc(x.k) : ""}</span></span>
      ${x.c ? `<span class="chars">${x.c}</span>` : ""}</a></li>`).join("");
    input.setAttribute("aria-activedescendant", `sr-${sel}`);
  }

  function move(d) {
    if (!items.length) return;
    sel = (sel + d + items.length) % items.length;
    list.querySelectorAll("li").forEach((li, i) => li.setAttribute("aria-selected", i === sel));
    list.children[sel]?.scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", `sr-${sel}`);
  }

  // "More filters" keeps the words already typed.
  $(".search-more", dlg)?.addEventListener("click", (e) => {
    const q = input.value.trim();
    if (q) { e.preventDefault(); location.href = `${e.currentTarget.href}?q=${encodeURIComponent(q)}`; }
  });

  async function open() {
    if (dlg.open) return;
    dlg.showModal();
    input.select();
    try { await load(); render(); } catch (e) { list.innerHTML = ""; }
  }

  $(".search-open")?.addEventListener("click", open);
  addEventListener("keydown", (e) => {
    if ((e.key === "/" && !typing(e)) || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); open(); }
  });
  input.addEventListener("input", () => { sel = 0; if (index) render(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter" && items[sel]) { e.preventDefault(); location.href = items[sel].u; }
    else if (e.key === "Escape") { e.preventDefault(); dlg.close(); }
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
})();
