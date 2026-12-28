---
title: "One box full, the other hollow: a curved T in 131 characters"
ref: 2024-11-18
permalink: /2024/11/18/one-box-full-the-other-hollow/
description: "How the same 40px inner shadow fills html and turns body into a ring, to draw the curved T of the November 18, 2024 CSS Battle target."
target: /assets/targets/2024-11-18.png
target_url: https://cssbattle.dev/play/3lKAPxi77EBZdEFZURsc
colors: ["#2f5a76", "#f5bb60"]
player: gabriele19
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:63 180;box-shadow:inset 0 0 0 5ch#F5BB60,0 0 0 9in#2F5A76;*{margin:0-89;border-radius:50%;clip-path:inset(0 52q 1in
---

The November 18 target shows a yellow-orange T on a petrol blue background. Its stem is straight. Its bar curves down on both sides, like the head of a pickaxe, and its two ends are cut straight. Gabriele gives the same two shadows to html and to body. The inner one is 40px thick. html is only 40px wide, so it is full: this is the stem. body is an ellipse, much wider, so it stays hollow: the top of this ring is the bar.

Use **Teaching colors** to tell the four shadows apart. In the real colors, most of their edges are invisible.

{% include animations/2024-11-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html, then body */
  margin: 63 180;                /* html: 40 × 174px */
  box-shadow:
    inset 0 0 0 5ch#F5BB60,      /* yellow, 40px inward */
    0 0 0 9in#2F5A76;            /* blue, 864px outward */
  * {                            /* body */
    margin: 0-89;                /* 218 × 174px, wider than html */
    border-radius: 50%;          /* an ellipse */
    clip-path: inset(0 52q 1in   /* cuts the sides, then the bottom */
```

## How it works

### 1. Two boxes of the same height

The first `*` matches every element, html first. The nested `*` only matches elements inside another one. head and style are not displayed, so it is there for body.

The page has no doctype, so it is in quirks mode. A margin without a unit is in pixels. html fills the height of the window minus its margins, and body does the same inside html:

- html: 400 − 2 × 180 = 40px wide, 300 − 2 × 63 = 174px high;
- body: 40 + 2 × 89 = 218px wide, and still 174px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 180 to 220 | 63 to 237 | 40 × 174px |
| body | 91 to 309 | 63 to 237 | 218 × 174px |

Neither box has a background or a border. Everything you see is a shadow.

### 2. html is full

Both shadows have no offset and no blur, only a spread. The first one is `inset`: it starts from the edges and goes inward, over `5ch`. `1ch` is the width of a 0, which is 8px in my Chrome, so `5ch` is 40px.

html is 40px wide. The shadow comes from the left and from the right, and 20px on each side would already be enough. So html is all yellow. This is the stem.

The second shadow goes outward, over 9 × 96 = 864px. It covers the rest of the canvas. This is the blue background.

### 3. body is hollow

`border-radius:50%` takes half of the width and half of the height. body becomes an ellipse, with radii of 109px and 87px.

The same 40px are not enough to fill it. A smaller ellipse stays empty in the middle:

- 218 − 2 × 40 = 138px wide;
- 174 − 2 × 40 = 94px high.

So the inner shadow of body is a ring. html shows through its hole.

The outer shadow of body follows the ellipse too. It paints everything around it in blue.

### 4. The cut keeps the top of the ring

`clip-path` cuts body together with its two shadows. `inset(0 52q 1in` gives three values: the top, the sides, the bottom. The fourth one, for the left side, is the same as the second.

- `52q` is 49.13px. The bar goes from x = 140.13 to x = 259.87.
- `1in` is 96px. body stops at y = 141.

At this height, between the two side cuts, only the hole of the ring is left. So the bottom cut does not show. With `64px` or `110px` instead, no pixel changes in my render.

Below y = 141, nothing of body is left. The stem and the background of html are visible again.

### 5. Two corners to hide

html has square corners, and its top edge is at y = 63. The ellipse touches this line in the middle only. At x = 180, its top is already at y = 64.48. The two corners of html would stick out above the bar.

The blue shadow of body is there, outside the ellipse, and it is painted over html. It covers the two corners. The curve goes from one end of the bar to the other without a step.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| stem | 180 to 220 | down to 237 |
| bar, top edge | 140 to 260 | 63 in the middle, 77 at the ends |
| bar, bottom edge | 140 to 260 | 105 next to the stem, 125 at the ends |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The two shadows are written once, for two boxes. If body only has the inner one, written again in its own rule, the code takes 165 characters. The two corners of the stem stick out, and 119 pixels change: 48 at the top of the stem, and 71 others by a single color level.
- The background is a shadow, because body needs that shadow too. With `&{background:#2F5A76}` for html and only the inner shadow in `*` (135 characters), 119 pixels change too, with the same corners. With `background:#2F5A76` in `*` (133 characters), the hole of the ring is no longer empty: it hides a part of the stem, and 1,610 pixels change.
- The 40px of the inner shadow are for body. With `20px` (132 characters), the stem is the same, but the bar is thinner, and 1,902 pixels change.
- `50%` follows the width and the height of the box. With `9in` (131 characters too), the four corners get the same radius in both directions, 87px. The top edge is flat in the middle, and 921 pixels change. Without a radius (113 characters), it is a T with a straight bar, and 1,503 pixels change.
- Without `1in` (127 characters), the bottom of the ring is back at the foot of the stem, and 3,667 pixels change. Without the clip-path (105 characters), the whole ring is there, and 13,495 pixels change.
- Three values are enough in `inset`. With the fourth, `inset(0 52q 1in 52q`, the same picture takes 135 characters.
- `5ch` is one character shorter than `40px`, and `1in` one shorter than `96px`. Each of these gives the same picture in 132 characters.
- `52q` is one shorter than `49px`, for 0.13px more. With `49px` (132 characters), 128 pixels change.
- `9in` is a big length in three characters. The shadow has to cover 180px on each side. With `180px`, the same picture takes 133 characters. `1in` is as short, but it is only 96px: 50,400 pixels change.
- No space before the minus of `0-89`, nor before the two `#`. With these three spaces, the same picture takes 134 characters.
- The two `#` stay: quirks mode does not accept a color without its `#` in `box-shadow`. With a space in place of each `#` (131 characters too), both shadows are ignored, and the page is white.
- The margins have no unit. With `px`, the same picture takes 137 characters.
- The rules are nested. With `}*>*{` for body, the same picture takes 133 characters. With `}body{`, it takes 134.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 142 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 384 pixels differ from the target, 54 of them by a single color level. The 330 others are all along the two curves or the two cut sides of the bar, less than 1px away. The bar goes a little lower than on the target: in its first column of pixels, the curve ends at y = 126.2, and the target at 125. The stem is identical below the bar. With `49px` in place of `52q`, 264 pixels differ.

`5ch` depends on the font. With `font-family:arial` in `*`, it is 44.49px in my Chrome. The bar gets thicker, and 568 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored. html is a strip 8px high at the top of the canvas, all yellow, the rest is blue, and 13,734 pixels change. Adding `px` is not enough: html and body have no height anymore, the whole canvas is blue, and 10,534 pixels change. The CSS Battle judge gives the official code a 100% match.
