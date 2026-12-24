---
title: "A piece of a giant 4, cut by a circle: a blue mushroom in 89 characters"
ref: 2025-04-27
permalink: /2025/04/27/a-piece-of-a-giant-4/
description: "How a single character of text, 1432px in size and cut by a circle, draws the blue mushroom of the April 27, 2025 CSS Battle target."
target: /assets/targets/2025-04-27.png
target_url: https://cssbattle.dev/play/NEox2to6GLSfP1DKBJpm
colors: ["#c9ebe4", "#5aa4b7"]
player: jrojko
chars: 89
score: 771.26
match: 100
code: |
  4<style>&{background:#7CB6;*{margin:-950-306;color:#1799;font:8950%a;clip-path:Circle(95q
---

The April 27 target shows a blue mushroom on a pale green background. The cap is the top half of a disc. The stem is narrower, and its bottom follows the same circle. Juraj Rojko draws it with one character of text: a giant 4. The place where its bar crosses its stem has the right straight edges, and a `clip-path` cuts the circle.

Use **Wide view** to see the whole 4, and **Canvas only** to see the cut up close.

{% include animations/2025-04-27.html lang=page.lang %}

## The code, spaced out

```css
4                               /* the text: this is the drawing */
<style>
& {                             /* html */
  background: #7CB6;            /* aqua green, 40% opacity */
  * {                           /* body */
    margin: -950-306;           /* 1012 × 2200px, same center as the canvas */
    color: #1799;               /* blue, 60% opacity */
    font: 8950%a;               /* 1432px */
    clip-path: Circle(95q       /* radius 89.76px, centered on body */
```

## How it works

### 1. The shape to draw

On the target, I measure:

| | x | y |
| --- | --- | --- |
| cap | 110 to 290 | 60 to 150 |
| stem | 140 to 260 | 150 to 240 |

All the round edges are on one circle, with a radius of 90px, centered on (200, 150). So the mushroom is a disc with two pieces missing at the bottom, one on each side of the stem. What is needed inside the circle is a horizontal edge at y = 150 and two vertical ones. A 4 has them: the underside of its bar and the two sides of its stem.

### 2. Only body is left

The `4` comes first, so the browser opens body to hold it. The `<style>` tag comes after some text, so it stays in body too, but it is not displayed. Neither is head.

`&` matches html. The `*` nested in it matches everything inside html: head, body and style. Only body shows, so the second rule is for body.

### 3. The margins do two jobs

The page has no doctype, so it is in quirks mode: numbers without a unit are read as pixels, and body fills the height of html. With negative margins, it grows:

- width: 400 + 2 × 306 = 1012px;
- height: 300 + 2 × 950 = 2200px.

The first job is to place the 4. The text starts at the top left corner of body, now at (-306, -950).

The second job is to keep the center. The margins are the same on opposite sides, so the center of body stays at (200, 150), the center of the canvas. If I change -306 to -300, the 4 moves 6px to the right, and the circle does not move.

### 4. The giant 4

The font size is a percentage of the parent's. html has the default 16px, so 8950% is 89.5 × 16 = 1432px.

`a` is the name of the font. `font` needs one, and there is no font named `a` on my computer. The browser then picks another one, and the drawing depends on it. My Chrome uses Times, and its 4 is not in the right place. With Liberation Serif, a free font, I get the shape of the target. That is the 4 I draw in the animation. I measure:

| | 4 in Liberation Serif | target |
| --- | --- | --- |
| left side of the stem | x = 140.1 | x = 140 |
| right side of the stem | x = 260.4 | x = 260 |
| underside of the bar | y = 149.75 | y = 150 |

The whole 4 is 666px wide and 943px high. Most of it is off canvas. Its bar is thick enough to fill the cap: it starts at y = 50, above the circle.

### 5. The circle

`95q` is 95 quarter millimeters, or 89.76px. When a `circle()` has no position, its center is the middle of the box. This is why the center of body had to stay in place.

The clip is on body, so it cuts the 4 and not the background. On html, it would cut the background too: outside the circle, the canvas would be white.

`Circle` has a capital letter. CSS does not care about the case of its function names, and `circle` gives the same picture with the same length.

### 6. Two see-through colors

`#7CB6` and `#1799` have four digits: red, green, blue, then opacity. Each digit is doubled.

| | color | opacity | over | seen |
| --- | --- | --- | --- | --- |
| `#7CB6` | `#77ccbb` | 40% | the white of the page | `#c9ebe4` |
| `#1799` | `#117799` | 60% | the pale green | `#5aa4b7` |

The white is the canvas itself, under the background of html. On the target, I read `#caebe4` and `#59a4b7`, at most 1 away on each channel. The target is a JPEG image, so its colors are not exact.

## Golf notes

Unless I say otherwise, I made these renders with the name `a` given to Liberation Serif, since this font puts the 4 in the right place. "The same picture" means that no pixel changes.

- `font:8950%a` sets the size in a few characters. `1432px` needs a space before the `a`: the same picture takes 91 characters. After a `%`, no space is needed. With one, the same picture takes 90 characters.
- `font-size:8950%` does not need a name, but it is longer: 93 characters. The 4 then keeps the default font. That is Times in my Chrome, as with `a`, and the picture is the same as the official code's.
- The four-digit colors are short. With the opaque colors of the target, `#CAEBE4` and `#59A4B7`, the code takes 93 characters. No channel moves by more than 2.
- `*` is three characters shorter than `body`, which gives the same picture in 92 characters.
- `-950-306` needs no space, because the minus sign starts a new number. With a space, the same picture takes 90 characters. With `px`, the space is needed, and the same picture takes 94 characters.
- `95q` is one character shorter than `90px`. It is also a slightly smaller circle: with `90px` (90 characters), 584 pixels change, all on the edge.
- The circle takes its center from the box. With `at 50%` written out, the same picture takes 96 characters.
- Without the margins (73 characters), body is 1647px high. Its center, and the circle with it, go below the canvas. All the blue disappears, and 22,853 pixels change.
- Without the `clip-path` (68 characters), nothing cuts the bar and the stem, and 41,049 pixels change.
- The `4` comes before the style. After it, the `</style>` tag is needed, and the same picture takes 97 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 100 characters.

## If you try it at home

The picture depends on the font your browser uses in place of `a`. In my Chrome (version 159 when this was written), on a Mac, it is Times: with `Times` in place of `a`, no pixel changes. The underside of the bar is then at y = 100, and the stem goes from x = 113 to x = 224. It does not look like a mushroom anymore.

The target is a JPEG image, so I only count a pixel as different when a channel is more than 20 away. With Times, 7,590 pixels differ. With Liberation Serif, 431 pixels differ: 427 are less than 2px away from the edges of the shape, and the 4 others less than 4px away.

The page must have no doctype. With one, the margins without a unit are ignored, and the blue disappears. Adding `px` is not enough: body no longer fills the height of the page, its center goes above the canvas, and so does the circle. The CSS Battle judge gives the official code a 100% match.
