---
title: "What leaves on the right comes back on the left: a notched arrow in 144 characters"
ref: 2025-05-14
permalink: /2025/05/14/what-leaves-on-the-right-comes-back-on-the-left/
description: "How one radial gradient, moved by half a box and repeated, cuts the two notches of the arrow in the May 14, 2025 CSS Battle target."
target: /assets/targets/2025-05-14.png
target_url: https://cssbattle.dev/play/SvJUAVrPpdOCGKiTdbeX
colors: ["#243d83", "#5aa4b7"]
player: selenit
chars: 144
score: 701.39
match: 100
code: |
  <style>*{margin:15 60;background:radial-gradient(1q,#243D83 50em,#5AA4B7)5pc;*{font:5%a;border-radius:1in;clip-path:polygon(50%0,590%9in,-70%2in
---

The May 14 target shows a blue-green arrow on a navy background. It points up. Its bottom is round, and a round notch cuts each side. Ilya Streltsyn writes a single radial gradient. On body, it draws a navy disc, then moves it halfway out of the right edge. The background repeats, so the other half comes back on the left: these are the two notches. Round corners and a triangle do the rest.

Use **Teaching colors** to tell the disc from its copy, and **Wide view** to see the triangle go past the canvas.

{% include animations/2025-05-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 15 60;                /* html: 280 × 270px, body: 160 × 240px */
  background: radial-gradient(
    1q,                         /* less than 1px: no room for a fade */
    #243D83 50em,               /* 800px on html, 40px on body */
    #5AA4B7
  ) 5pc;                        /* 80px to the right */
  * {                           /* body */
    font: 5%a;                  /* 1em = 0.8px */
    border-radius: 1in;         /* 96px, reduced to 80px */
    clip-path: polygon(         /* a huge triangle */
      50%0,
      590%9in,
      -70%2in
```

## How it works

### 1. The same margins, twice

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left: html, and body inside it. Both match `*`, so both get the margins, 15px at the top and bottom and 60px on the sides.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window and body fills html, minus their margins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 60 to 340 | 15 to 285 | 280 × 270px |
| body | 120 to 280 | 30 to 270 | 160 × 240px |

body has the outer size of the arrow: on the target, it goes from x = 120 to x = 280 and from y = 30 to y = 270.

### 2. One gradient, 800px or 40px

Both boxes also get the same gradient: navy up to `50em`, then blue-green. The em follows the font size.

- On html, `1em` is 16px, so the navy goes up to 800px. The blue-green is too far to be seen. The background of html goes to the whole canvas, which is all navy.
- On body, `font:5%a` sets the size to 5% of 16px, so 0.8px. The navy stops at 50 × 0.8 = 40px. It is a disc, and the rest of body is blue-green.

The nested `*` matches what is inside html, but not html itself. That is why only body gets the small font. The `a` is a font name: `font` needs one.

The size of the gradient, `1q`, is 0.945px. The blue-green has no position, so it should be at 100%, at 0.945px. That is before the navy stop, so the browser moves it to the same place. The edge of the disc is sharp.

### 3. Half on the right, half on the left

`5pc` is the horizontal position of the background. 1pc is 16px, so it moves by 80px, half the width of body. The center of the disc goes from x = 200 to x = 280, right on the edge. Only its left half is left in the box.

A background repeats by default. One tile is as big as body, 160px wide. So there is another one 160px further left, with its disc centered at x = 120, on the left edge. Its right half is in the box.

Nothing moves vertically: the two discs are centered at y = 150. On the target, the notches go from y = 110 to y = 190, and 80px are left between them.

The background of html moves by 80px too. It is all navy, so it does not show.

### 4. A round bottom

`1in` is 96px. Two corners of 96px do not fit in 160px, so the browser reduces them all to 80px. The bottom of body becomes a half disc, from y = 190 to y = 270. It starts right where the notches end.

The top becomes a half disc too, from y = 30 to y = 110.

### 5. A triangle for the tip

`clip-path` keeps what is inside a triangle. The percentages use the size of body, 160 × 240px. These are the three points, on the canvas:

| | in body | on the canvas |
| --- | --- | --- |
| `50%0` | 80px, 0 | (200, 30) |
| `590%9in` | 944px, 864px | (1064, 894) |
| `-70%2in` | -112px, 192px | (8, 222) |

From the tip, the second point is 864px to the right and 864px down. The third is 192px to the left and 192px down. So the two sides go down at exactly 45°. They meet the edges of body at y = 110, right where the notches start.

The third side of the triangle passes under body, so it cuts nothing: at x = 120 it is at y = 293, and it goes down to the right. The bottom stays round.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One background paints the canvas and the arrow. With `background:#243D83` on `*`, and the gradient on body with `40px` and no more `font`, the same picture takes 154 characters.
- Without `font:5%a;` (135 characters), body is all navy too. The arrow disappears, and 24,425 pixels change.
- `font` is shorter than `font-size`, even with the font name. With `font-size:5%`, the same picture takes 148 characters.
- The margins are on `*`, so they add up. With `margin:30 120` on body only, the same picture takes 145 characters.
- Without `5pc` (141 characters), the disc stays in the center: the arrow has a hole and no notches, and 10,124 pixels change. `50%` gives this picture too: the tile is as wide as the box, so a percentage does not move it.
- `5pc` is one character shorter than `80px`, which gives the same picture in 145 characters.
- `1q,` is what makes the edge sharp. Without it (141 characters), the navy fades to blue-green, and 24,424 pixels change. The last color needs no position either: with `#5AA4B7 0`, the same picture takes 146 characters.
- `1in` is one character shorter than `80px`, which gives the same picture in 145 characters. Without the radius (126 characters), the bottom is square, and 2,911 pixels change.
- The points of the triangle are far away because only the direction of the sides matters, and this choice is short. With the points at the height of the bottom of body, `200%100%` and `-100%100%`, the same picture takes 147 characters.
- Without `clip-path` (105 characters), the top is round, and 3,851 pixels change.
- `clip-path` comes last, so its parenthesis can stay open. Placed first in the rule of body, the same picture takes 145 characters.
- No space after a `%` or a parenthesis. With one in the five places (after `)`, in `5% a` and in the three points), the same picture takes 149 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 148 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 155 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 559 pixels differ from the target. All of them are less than 1px away from the edges of the arrow: the two slanted sides, the notches and the round bottom.

The page must have no doctype. With one, the margins without a unit are ignored, and body has a height of 0. The arrow disappears, and 24,425 pixels change. Adding `px` is not enough: body still has a height of 0. The CSS Battle judge gives the official code a 100% match.
