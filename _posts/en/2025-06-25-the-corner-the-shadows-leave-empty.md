---
title: "The corner the shadows leave empty: a quarter disc in a square in 135 characters"
ref: 2025-06-25
permalink: /2025/06/25/the-corner-the-shadows-leave-empty/
description: "How two shadows on html paint around a quarter disc, and how body adds a small square, in the June 25, 2025 CSS Battle target."
target: /assets/targets/2025-06-25.png
target_url: https://cssbattle.dev/play/xAWKZ9Br5dl280jldTfe
colors: ["#5e2bb7", "#9382e4", "#b6ebe7"]
player: h_blierzt
chars: 135
score: 710.47
match: 100
code: |
  <stylE>*{background:#5E2BB7;margin:0 0 75%120}&{margin:70 120;border-radius:0 0 0 5pc;box-shadow:inset -5pc 5pc#9382E4,0 0 0 6in#B6EBE7
---

The June 25 target shows a light purple square on a pale turquoise background. Its bottom left corner is round, and a dark purple quarter disc fills that corner. A small dark purple square sits in the opposite corner. H_Bliertz paints the whole canvas dark purple, then covers most of it with two shadows of html. The quarter disc is the part that no shadow covers. body makes the small square.

Use **Teaching colors** to see that the two dark purple shapes come from two different boxes, and **Wide view** to see the hole of the inset shadow leave the canvas.

{% include animations/2025-06-25.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                            /* html, and body inside it */
  background: #5E2BB7;         /* dark purple */
  margin: 0 0 75%120           /* for body: 120px at the bottom and on the left */
}
& {                            /* html */
  margin: 70 120;              /* 160 × 160px, in the center */
  border-radius: 0 0 0 5pc;    /* bottom left corner: 80px */
  box-shadow:
    inset -5pc 5pc#9382E4,     /* light purple, inside html */
    0 0 0 6in#B6EBE7           /* turquoise, 576px all around html */
```

## How it works

### 1. Two rules, two margins

`*` matches html and body. `&`, outside any other rule, matches html only. Both have the same specificity, zero, so the last rule wins: html takes `70 120`, and body keeps `0 0 75%120`.

There is no doctype, so the page is in quirks mode. There, a margin without a unit is read in px, and html fills the height of the window, minus its margins:

- width: 400 − 2 × 120 = 160px;
- height: 300 − 2 × 70 = 160px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 120 to 280 | 70 to 230 | 160 × 160px |
| body | 240 to 280 | 70 to 110 | 40 × 40px |

### 2. The background goes to the canvas

The background of html does not stay in its box: it fills the whole canvas, in dark purple. Without the second shadow, that is what shows around the shapes, and 95,856 pixels change.

### 3. The inset shadow has a hole

An inset shadow paints the inside of the box, except for a hole. With no blur and no spread, the hole has the shape of the box, round corner included. Without an offset, it fills the box, and nothing is painted.

`-5pc 5pc` moves the hole. A `pc` is 16px, so it goes 80px to the left and 80px down. It now covers x = 40 to 200 and y = 150 to 310. The shadow paints the rest of html in light purple: 80px at the top and 80px on the right.

### 4. The hole becomes a quarter disc

Inside html, what is left of the hole is a square of 80 × 80px, at the bottom left. The round corner of the hole itself is outside html, so it plays no part.

The one that counts is the round corner of html. Its radius is 80px, the same as the side of that square. It cuts the square into a quarter disc, with its center at (200, 150). The dark purple you see there is the canvas. I checked by giving html a red background: only the quarter disc turns red, and the small square stays dark purple.

### 5. The turquoise covers the rest

`0 0 0 6in#B6EBE7` has no offset and no blur, only a spread of 6 × 96 = 576px. It covers the whole canvas around html. An outer shadow is never painted under its own box, so the quarter disc stays visible. The shadow also follows the round corner: the turquoise fills the part of the corner that is cut off.

### 6. body makes the small square

In quirks mode, body fills html too, minus its own margins. A margin in % is a share of the width of the parent, even at the bottom: 75% of 160px is 120px. With 120px on the left as well, 160 − 120 = 40px are left in each direction. body ends up in the top right corner of html, over the light purple.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| light purple square | 120 to 280 | 70 to 230 | 160 × 160px |
| quarter disc | 120 to 200 | 150 to 230 | 80 × 80px |
| small square | 240 to 280 | 70 to 110 | 40 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule on `*` gives the background to both boxes. With two rules and the background written in each, `&{background:#5E2BB7;…;*{background:#5E2BB7;margin:0 0 75%120`, the same picture takes 154 characters.
- The margin of body is in the `*` rule too, and html replaces it. With a nested rule for it, `*{margin:0 0 75%120` at the end of `&{…`, the same picture takes 137 characters.
- The order of the two rules matters. With `&{…}` first (135 characters too), html takes the margins meant for body, and 54,913 pixels change.
- `75%120` needs no space after the `%`. With `120 120`, the same picture takes 136 characters.
- Without the whole margin of body (117 characters), the browser's default 8px apply, and body covers most of html: 15,676 pixels change.
- `5pc` is one character shorter than `80px`, and it is there three times. With `80px` each time, the same picture takes 138 characters.
- `border-radius:0 0 0 5pc` is shorter than naming the corner. With `border-end-start-radius:5pc`, the same picture takes 139 characters. With no radius at all (111 characters), the quarter disc is a square, and 1,456 pixels change.
- The spread only has to be large enough. `1in`, 96px, leaves dark purple at the edges of the canvas, and 18,224 pixels change. With `576px` in place of `6in`, the same picture takes 137 characters.
- No space before a `#`. With a space before the two in the shadows, the same picture takes 137 characters.
- The margins have no unit. With `px`, the same picture takes 141 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 144 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is `#b7ebe7`, not `#b6ebe7`. To compare, I give each pixel to the closest of the three colors. In my Chrome (version 159 when this was written), 43 pixels then differ from the target. All of them are on the round corner, less than 0.4px away from the curve. The straight edges are at the same place.

The page must have no doctype. With one, the margins without a unit are ignored, and 27,480 pixels change. Adding `px` is not enough: html is only 120px high, body is 0px high, and 8,144 pixels change. The CSS Battle judge gives the official code a 100% match.
