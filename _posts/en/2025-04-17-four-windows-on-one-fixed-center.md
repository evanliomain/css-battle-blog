---
title: "Four windows on one fixed center: a spiral shell in 132 characters"
ref: 2025-04-17
permalink: /2025/04/17/four-windows-on-one-fixed-center/
description: "How one fixed gradient on four nested boxes, two zooms and a heading draw the four quarter discs of the April 17, 2025 CSS Battle target."
target: /assets/targets/2025-04-17.png
target_url: https://cssbattle.dev/play/8nL6bpEcztISCcFo0hnL
colors: ["#d96c7b", "#ffffff"]
player: selenit
chars: 132
score: 713.68
match: 100
code: |
  <dt><h2><style>*{background:radial-gradient(1q,#fff 2.5ch,#D96C7B)fixed;+*{margin:3 0 3 100;&,dt{zoom:2;*{height:36;margin:0 25 0-18
---

The April 17 target shows four white quarter discs on a pink background. They turn around the same point, the center of the canvas. The largest is at the top left. Clockwise, they get smaller and smaller, like the shell of a snail. Ilya Streltsyn paints the same gradient on four nested boxes, html, body, dt and h2, and always at the same place in the window. Two zooms and a larger font make the disc grow from one box to the next, and each box only shows a part of its own.

Use **Teaching colors** to tell the four boxes apart.

{% include animations/2025-04-17.html lang=page.lang %}

## The code, spaced out

```css
<dt><h2>                        /* body > dt > h2 */
<style>
* {                             /* the four boxes */
  background:
    radial-gradient(
      1q,                       /* a tiny circle */
      #fff 2.5ch,               /* white up to 2.5 times the width of a 0 */
      #D96C7B                   /* pink everywhere else */
    )
    fixed;                      /* placed in the window, not in the box */
  + * {                         /* body */
    margin: 3 0 3 100;          /* doubled by the zoom: 6 0 6 200 */
    &, dt {                     /* body and dt */
      zoom: 2;
      * {                       /* dt and h2 */
        height: 36;             /* 144px at zoom 4 */
        margin: 0 25 0-18       /* 100px on the right, -72px on the left */
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html, head and body. The `<style>` tag ends up inside h2. head and style are not displayed, so four boxes are left: html, body, dt and h2.

The rules are nested, and each level narrows the choice:

- `*` matches everything: the four boxes have the background;
- `+*` inside it means `*+*`, an element that comes right after another one. Among the four boxes, only body does: it follows head;
- `&,dt` matches body itself, and dt inside body;
- the last `*` matches what is inside body or dt, so dt and h2.

| | background | zoom | height | margin |
| --- | --- | --- | --- | --- |
| html | yes | | | |
| body | yes | `2` | | `3 0 3 100` |
| dt | yes | `2` | `36` | `0 25 0-18` |
| h2 | yes | | `36` | `0 25 0-18` |

No box gets two values for the same property. These margins only replace the default ones, of body and of h2.

### 2. A gradient with a sharp edge

`1q` is the size of the gradient: a circle with a radius of 0.945px. White goes much further, up to `2.5ch`. The pink has no position, so it would start at the end of the circle. But a color can't start before the previous one, so the pink starts at `2.5ch` too. White stops and pink starts at the same place: the edge is sharp.

### 3. The same center for everyone

Without `fixed`, each gradient would be centered in its own box. With `fixed`, it is laid out in the window, which is 400 × 300px. The center is then (200, 150) for the four boxes, whatever their size and their place.

Each box is like a window onto a large picture: it shows the part of its disc that falls inside it, and pink around it. The gradient of html goes to the whole canvas.

### 4. Radii that double, then a heading

`ch` is the width of a 0 in the font of the box. In my Chrome, it is 8px on html, so the disc has a radius of 2.5 × 8 = 20px. Then:

- body has a zoom of 2, which makes its font twice as large on the screen;
- dt has a zoom of 2 as well, inside body. Zooms multiply: 4 in all;
- h2 has no zoom of its own. It keeps the 4 of dt, but by default, the font of an h2 is 1.5 times larger.

| | zoom, in all | font on the screen | radius |
| --- | --- | --- | --- |
| html | 1 | 16px | 20px |
| body | 2 | 32px | 40px |
| dt | 4 | 64px | 80px |
| h2 | 4 | 96px | 120px |

### 5. Margins that cut in the right place

The zoom also enlarges the margins and the height.

- body: its margins are 6px at the top and at the bottom, and 200px on the left. The page has no doctype, so it is in quirks mode, where body fills the height of the window: 300 − 2 × 6 = 288px.
- dt: `36` gives 4 × 36 = 144px. It starts at y = 6, so it stops at y = 150, at the level of the center. On the right, 4 × 25 = 100px. On the left, 4 × -18 = -72px: it goes past body.
- h2: the same margins again, but inside dt. It stops at 300 − 100 = 200px, right on the center, and starts at 128 − 72 = 56px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 200 to 400 | 6 to 294 | 200 × 288px |
| dt | 128 to 300 | 6 to 150 | 172 × 144px |
| h2 | 56 to 200 | 6 to 150 | 144 × 144px |

### 6. One quarter of each disc

Each box is painted over its parent, and its background is opaque.

- h2 shows the top left quarter of its disc: the center is its bottom right corner. It hides the left part of dt.
- dt stops at y = 150, so it has no bottom half. Its top right quarter is left.
- body starts at x = 200, so it only has a right half. dt hides the top of it, and the bottom right quarter is left.
- html has a whole disc. The three others cover everything but its bottom left quarter.

On the target, I measure:

| | x | y | radius |
| --- | --- | --- | --- |
| top left (h2) | 80 to 200 | 30 to 150 | 120px |
| top right (dt) | 200 to 280 | 70 to 150 | 80px |
| bottom right (body) | 200 to 240 | 150 to 190 | 40px |
| bottom left (html) | 180 to 200 | 150 to 170 | 20px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `fixed` puts the four discs on the same center. Without it (127 characters), each disc is centered in its own box, and 21,742 pixels change.
- `2.5ch` follows the font. `20px` is one character shorter, but in my Chrome, the zoom does not enlarge it in a `fixed` gradient. The four discs then have a radius of 20px, only one small disc is left at the center, and 16,646 pixels change.
- `1.25em` follows the font too. It gives the same picture in 133 characters.
- h2 gives a fourth radius without a third zoom. With a p in its place (131 characters), its disc has a radius of 80px, like the one of dt, and 6,284 pixels change.
- `&,dt` writes the zoom only once. With `zoom:2` on body, then a separate `dt{zoom:2}`, the same picture takes 137 characters. Without the zoom of dt (127 characters), dt and h2 stop at y = 78, above their discs, and 14,766 pixels change.
- The rules are nested. Written side by side, with `body,dt{` and then `dt,h2{`, the same picture takes 136 characters.
- `+*` is two characters shorter than `body`, which gives the same picture in 134 characters.
- dt and h2 share one height and one set of margins. The -18 has to be large enough for two: with -9 (131 characters), h2 only starts at x = 128, its disc is cut on the left, and 3,221 pixels change.
- Without the 25 on the right, `0 0 0-18` (131 characters), h2 goes up to x = 400 and hides dt. 6,284 pixels change.
- The 3px of body avoid a decimal. With `margin:0 0 0 100` (132 characters too), dt and h2 stop at y = 144, and 842 pixels change. They need `height:37.5` to give the same picture, in 134 characters.
- `1q` sets a circle and a tiny radius at the same time. Without it (129 characters), the gradient is a large ellipse that fades, and 106,380 pixels change. With `circle`, the pink needs a `0`, and the same picture takes 138 characters.
- `1q` is one character shorter than `1px`: the same picture in 133 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 144 characters.
- No space before the minus sign of `0-18`. With it, the same picture takes 133 characters.
- Nothing is closed at the end. With `}}}}</style>` added, the same picture takes 144 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is mostly `#d86c7b`, not `#d96c7b`. To compare, I give each pixel the closest of the two colors. In my Chrome (version 159 when this was written), 97 pixels then differ from the target. All of them are on the curves, less than 0.5px away from the four circles. The straight cuts are identical.

The page must have no doctype. With one, the margins and the height without a unit are ignored, only the small disc of html is left, and 16,646 pixels change. Adding `px` is not enough: body no longer fills the height, it stops at y = 150, its quarter is lost, and 940 pixels change. With `height:100%` in the first rule as well, no pixel changes. The CSS Battle judge gives the official code a 100% match.
