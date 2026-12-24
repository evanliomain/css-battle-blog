// One small drawing per CSS property, for the search page (explore.js).
// Classes (style.css, .prop-art): a = accent fill, l = accent line, m = muted fill, k = muted line, g = dashed box.
// A property without a drawing takes the one of its family (border-right-color -> border-right -> border), then "{ }".
(() => {
  const box = '<rect class="g" x="14" y="6" width="36" height="28"/>';
  const text = (s, c = "a", size = 24, y = 28) => `<text class="${c}" x="32" y="${y}" font-size="${size}">${s}</text>`;
  const frame = (x, y, w, h, X, Y, W, H) => `<path class="a" fill-rule="evenodd" d="M${x} ${y}h${w}v${h}h${-w}zM${X} ${Y}v${H}h${W}v${-H}z"/>`;
  const side = { top: "M14 6h36v7H14z", bottom: "M14 27h36v7H14z", left: "M14 6h7v28h-7z", right: "M43 6h7v28h-7z" };
  const sides = (...s) => box + s.map((k) => `<path class="a" d="${side[k]}"/>`).join("");
  const art = {
    "--*": text("--x", "a", 20, 27),
    unicode: text("U+", "a", 22, 28),
    "-webkit-box-reflect": '<path class="a" d="M8 32 28 8v24z"/><path class="a" opacity=".4" d="M56 32 36 8v24z"/><path class="k d" d="M32 4v32"/>',
    "-webkit-text-stroke": text("A", "l t", 30, 31),
    background: '<rect class="a" x="12" y="6" width="40" height="28" rx="2"/><path class="m" d="M12 34V22l12-8 12 10 6-4 10 8v6z"/>',
    border: frame(14, 6, 36, 28, 20, 12, 24, 16),
    "border-block": sides("top", "bottom"), "border-inline": sides("left", "right"),
    "border-top": sides("top"), "border-bottom": sides("bottom"), "border-left": sides("left"), "border-right": sides("right"),
    "border-color": '<path class="a" d="M14 6h36l-7 7H21z"/><path fill="#4aa8ff" d="M50 6v28l-7-7V13z"/><path fill="#ff6b6b" d="M50 34H14l7-7h22z"/><path fill="#43c59e" d="M14 34V6l7 7v14z"/>',
    "border-left-color": '<path class="m" fill-rule="evenodd" d="M14 6h36v28H14zM20 12v16h24V12z"/><path class="a" d="m14 6 6 6v16l-6 6z"/>',
    "border-image": '<rect class="l" x="16" y="8" width="32" height="24" stroke-width="5" stroke-dasharray="4 4"/>',
    "border-radius": '<path class="g" d="M14 6h36v28H14z"/><rect class="a" x="14" y="6" width="36" height="28" rx="12"/>',
    "border-shape": '<path class="l" d="m32 5 5 10 12 1-9 8 3 11-11-6-11 6 3-11-9-8 12-1z"/>',
    "border-style": '<path class="l" d="M12 10h40"/><path class="l" d="M12 20h40" stroke-dasharray="8 5"/><path class="l" d="M12 30h40" stroke-dasharray="0 6.6" stroke-linecap="round" stroke-width="4"/>',
    "border-width": frame(14, 6, 36, 28, 27, 9, 20, 17),
    "box-shadow": '<rect class="a" x="22" y="12" width="32" height="22"/><rect class="m" x="12" y="5" width="32" height="22"/>',
    "clip-path": `${box}<path class="a" d="M32 6 50 34H14z"/>`,
    color: `${text("A", "a", 24, 25)}<path class="a" d="M20 30h24v4H20z"/>`,
    "corner-shape": '<path class="a" d="M22 6h20a8 8 0 0 0 8 8v12a8 8 0 0 0-8 8H22a8 8 0 0 0-8-8V14a8 8 0 0 0 8-8z"/>',
    float: '<rect class="a" x="10" y="6" width="18" height="16"/><path class="k" d="M33 8h21M33 14h21M33 20h21M10 27h44M10 33h32"/>',
    font: text("Aa"),
    height: '<rect class="m" x="12" y="6" width="26" height="28"/><path class="l" d="M48 8v24m-5-19 5-6 5 6M43 27l5 6 5-6"/>',
    width: '<rect class="m" x="14" y="5" width="36" height="16"/><path class="l" d="M16 30h32m-27-5-6 5 6 5M43 25l6 5-6 5"/>',
    "letter-spacing": '<text class="m" x="13" y="24" font-size="22">A</text><text class="m" x="51" y="24" font-size="22">B</text><path class="l" d="M24 31h16m-12-4-5 4 5 4m8-8 5 4-5 4"/>',
    margin: '<path class="a" opacity=".45" fill-rule="evenodd" d="M8 3h48v34H8zM20 12v16h24V12z"/><rect class="g" x="8" y="3" width="48" height="34"/><rect class="m" x="20" y="12" width="24" height="16"/>',
    padding: '<rect class="k" x="8" y="3" width="48" height="34"/><path class="a" opacity=".45" d="M10 5h44v30H10z"/><rect class="m" x="20" y="12" width="24" height="16"/>',
    mask: '<circle class="k d" cx="32" cy="20" r="15"/><path class="a" d="M32 5a15 15 0 0 0 0 30z"/><path class="a" opacity=".5" d="M32 5a15 15 0 0 1 8 2.3v25.4A15 15 0 0 1 32 35z"/>',
    offset: '<path class="k d" d="M6 32C18 2 42 2 58 30"/><rect class="a" x="-6" y="-6" width="12" height="12" transform="translate(45 14.5) rotate(40)"/>',
    opacity: '<rect class="m" x="12" y="5" width="24" height="22"/><rect class="a" opacity=".5" x="26" y="13" width="26" height="22"/>',
    outline: '<rect class="m" x="16" y="9" width="32" height="22"/><rect class="l" x="14" y="7" width="36" height="26" stroke-width="4"/>',
    "outline-offset": '<rect class="m" x="22" y="13" width="20" height="14"/><rect class="l" x="12" y="5" width="40" height="30"/>',
    position: '<rect class="k" x="8" y="4" width="48" height="32"/><path class="l d" d="M9 24h21M38 5v12"/><rect class="a" x="30" y="17" width="16" height="14"/>',
    rotate: '<rect class="g" x="18" y="12" width="28" height="16"/><rect class="a" x="18" y="12" width="28" height="16" transform="rotate(-35 32 20)"/>',
    scale: '<rect class="g" x="10" y="4" width="44" height="32"/><rect class="a" x="10" y="20" width="22" height="16"/><path class="l" d="M36 18 48 9m-8-1h9v8"/>',
    transform: '<rect class="g" x="16" y="8" width="32" height="24"/><path class="a" d="M22 8h32L42 32H10z"/>',
    translate: '<rect class="g" x="7" y="12" width="16" height="16"/><path class="l" d="M26 20h11m-5-5 6 5-6 5"/><rect class="a" x="42" y="12" width="16" height="16"/>',
    zoom: '<circle class="l" cx="29" cy="17" r="12"/><path class="l" d="m38 26 11 10M29 11v12M23 17h12"/>',
  };
  window.propArt = (p) => {
    let k = p;
    while (!art[k] && k.includes("-", 1)) k = k.slice(0, k.lastIndexOf("-"));
    return `<svg class="prop-art" viewBox="0 0 64 40" aria-hidden="true">${art[k] || text("{ }", "m", 20, 27)}</svg>`;
  };
})();
