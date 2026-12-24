---
title: "html goes left, body goes right: a block between eight bands in 133 characters"
ref: 2025-11-23
permalink: /2025/11/23/html-goes-left-body-goes-right/
description: "How five shadows on a box with no width, turned once for html and twice for body, draw the striped block of the November 23, 2025 CSS Battle target."
target: /assets/targets/2025-11-23.png
target_url: https://cssbattle.dev/play/KKdp5P9272zuL65tBbCD
colors: ["#51a499", "#eeee88", "#000000"]
player: h_blierzt
chars: 133
score: 712.6
match: 100
code: |
  <stylE>*{background:#51A499;margin:30%50%;box-shadow:0 0 0 63q#EE8,37q 0 0 48q,69q 0 0 37q#EE8,95px 0 0 26q,132q 0 0 5vh#EE8;scale:-1
---

The November 23 target shows a big pale yellow block on a blue-green background. Four bands stick out on each side, black and yellow in turn. They get shorter towards the outside. H_Bliertz gives the same box, with no width, and the same five shadows to html and to body. A half turn sends the bands of html to the left. body makes one more half turn, and its bands are on the right.

Use **Teaching colors** to tell the shadows of html from the ones of body.

{% include animations/2025-11-23.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                         /* html and body */
  background: #51A499;      /* the canvas */
  margin: 30% 50%;          /* html: 0 × 60px, in the middle */
  box-shadow:               /* the first one is on top */
    0 0 0 63q #EE8,         /* center block */
    37q 0 0 48q,            /* no color: black */
    69q 0 0 37q #EE8,
    95px 0 0 26q,           /* black again */
    132q 0 0 5vh #EE8;      /* the outer band */
  scale: -1                 /* half a turn */
```

## How it works

### 1. A box with no width

There is no tag other than `<stylE>`: tag names can mix capitals and small letters. The browser adds html, head and body. The style tag ends up in head, and neither is displayed. Two boxes are left, html and body.

Margins in % are always counted from the width, even at the top and at the bottom. For html, 30% of 400px is 120px, and 50% is 200px. On the sides, 400 − 2 × 200 = 0: html has no width at all. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window minus its margins: 300 − 2 × 120 = 60px.

body gets the same margins, but counted from the width of html. 30% and 50% of 0 are 0. In quirks mode, body fills the height of html too. So the two boxes are in the same place: 0 × 60px, at x = 200, from y = 120 to y = 180.

### 2. Five shadows with a spread

The four values of each shadow are the horizontal offset, the vertical offset, the blur and the spread. The spread adds the same length on all four sides. From a box of 0 × 60px, a spread of `63q` gives 2 × 59.53 = 119.06px in width, and 60 + 119.06 = 179.06px in height. One `q` is a quarter of a millimeter, 0.945px.

| shadow | offset | spread | size |
| --- | --- | --- | --- |
| `0 0 0 63q` | 0 | 59.53px | 119.06 × 179.06px |
| `37q 0 0 48q` | 34.96px | 45.35px | 90.71 × 150.71px |
| `69q 0 0 37q` | 65.20px | 34.96px | 69.92 × 129.92px |
| `95px 0 0 26q` | 95px | 24.57px | 49.13 × 109.13px |
| `132q 0 0 5vh` | 124.72px | 15px | 30 × 90px |

`5vh` is 5% of the 300px of height. None of the shadows moves up or down, so they are all centered on y = 150.

### 3. Each one covers most of the next

The first shadow of the list is painted on top, and the last one at the bottom. Each shadow goes further to the right than the one before it, but it starts underneath. Only its right end sticks out: 20.79px, then 19.84px, 19.41px and 20.16px. These are the four bands.

Two shadows have no color in the code. They take the text color, black by default.

### 4. One half turn, then two

The offsets are all positive, so the bands are all on the right of the block. `scale:-1` flips a box from left to right and from top to bottom. That is the same as half a turn around its center, here (200, 150). The bands of html go to the left.

body is inside html, so it turns with it. But it has its own `scale:-1`. The two half turns make a full one, and the bands of body are back on the right. I checked it with a red text color: with red on body only, the two dark bands on the right turn red, and the ones on the left stay black.

body is painted after html. Its center block covers the one of html. Its other shadows start at x = 189.61, under that block, so they hide nothing on the left.

The background of html goes to the whole canvas. The one of body has a box with no width: when I turn it red, no pixel changes.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| center block | 140 to 260 | 60 to 240 | 120 × 180px |
| black bands, inside | 120 to 140, 260 to 280 | 75 to 225 | 20 × 150px each |
| yellow bands, inside | 100 to 120, 280 to 300 | 85 to 215 | 20 × 130px each |
| black bands, outside | 80 to 100, 300 to 320 | 95 to 205 | 20 × 110px each |
| yellow bands, outside | 60 to 80, 320 to 340 | 105 to 195 | 20 × 90px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Five shadows are written, for nine shapes. With the nine shadows written out, four of them with a negative offset, and no `scale`, the code takes 186 characters. 986 pixels change, all on the edges of the shapes.
- `scale:-1` is in the same rule as the rest, so it is applied twice to body, and that is what separates the two sides. Without it (124 characters), all the bands are on the right, and 10,398 pixels change. With `*{scale:-1` in its place, for body only, the code takes 135 characters, and 320 pixels change, all on the edges.
- `rotate:180deg` gives the same picture in 138 characters.
- The margins in % are worth 0 on body, so one rule is enough for both boxes. With `margin:120 200` (134 characters), body gets the 200px too and leaves the center: 34,450 pixels change. With `*{margin:0` added at the end, the same picture takes 145 characters.
- The `50%` is needed to get a box with no width. With `margin:30%` (130 characters), html is 160px wide, and 30,505 pixels change.
- Black is not written. With `#000` in two shadows, the same picture takes 141 characters.
- The order of the list matters. With the list reversed (133 characters too), the small shadows go over the big ones, and 17,256 pixels change.
- `q` saves one character on seven values. With `60px`, `35px`, `45px`, `65px`, `35px`, `25px` and `125px`, and `15px` in place of `5vh`, the code takes 141 characters. 1,788 pixels change, all on the edges.
- `5vh` is one character shorter than `15px`. With `15px`, the same picture takes 134 characters.
- The third value of each shadow, the blur, has to be there. Without it (123 characters), the spread becomes a blur, and 40,964 pixels change.
- No space is needed after a `%` or before a `#`. With a space in the margin, the same picture takes 134 characters. With one before the `#` of the three shadow colors, it takes 136.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 142 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 31,076 pixels differ from the target. 29,288 of them are inside the yellow shapes, by a single level out of 255: `#EE8` is `#eeee88`, and the target has `#eded87`. The 1,788 others are on the edges of the shapes. In `q`, these edges fall between two pixels, less than half a pixel away from those of the target. With the lengths in whole pixels, those 1,788 pixels match, to within that single level.

The page must have no doctype. With one, html and body have no height, the shapes are 60px shorter, and 17,128 pixels change. With `height:60px` added, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
