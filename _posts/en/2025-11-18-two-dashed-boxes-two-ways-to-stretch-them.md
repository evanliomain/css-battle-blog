---
title: "Two dashed boxes, two ways to stretch them: a frame between two halves in 93 characters"
ref: 2025-11-18
permalink: /2025/11/18/two-dashed-boxes-two-ways-to-stretch-them/
description: "How one dashed border, stretched sideways on html and upwards on body, draws the frame and the four bars of the November 18, 2025 CSS Battle target."
target: /assets/targets/2025-11-18.png
target_url: https://cssbattle.dev/play/pRuzd5EoJhxJTnqW2N8n
colors: ["#555fd9", "#f2a842"]
player: emohdaziz
chars: 93
score: 764.86
match: 100
code: |
  <stYle>*{border:32Q dashed#f2a842;scale:2 .667;*{background:#555fd9;margin:-80 102;scale:66%5
---

The November 18 target shows an orange rectangular frame in the center of a blue-violet background. Its two sides are twice as thick as its top and its bottom. On the left and on the right, two horizontal bars are cut by the edges of the canvas, like two more frames that would go on outside. Mohamed Ali gives the same dashed border to html and to body, then stretches html sideways and body upwards. The dashes of html make the bars, and the top and bottom of the frame. The dashes of body make its two sides.

Use **Teaching colors** to tell the dashes of html from those of body, and **Wide view** to see the ones that land outside the canvas.

{% include animations/2025-11-18.html lang=page.lang %}

## The code, spaced out

```css
<stYle>                         /* ends up in head */
* {                             /* html and body */
  border: 32Q dashed#f2a842;    /* 30px, dashes of 60px */
  scale: 2 .667;                /* html: 800 × 200.1px */
  * {                           /* body */
    background: #555fd9;        /* goes to the canvas */
    margin: -80 102;            /* 136 × 400px before any scale */
    scale: 66%5                 /* 0.66 and 5, on top of the scale of html */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. The `<style>` tag ends up in head, and neither of them is displayed. body is empty. Two boxes are left, one inside the other: html and body.

`*` matches both of them. The nested `*` matches what is inside another element, so body but not html. body gets the border of the first rule, and its own `scale` replaces the one of the first rule.

### 2. The dashes of html

html has no margin. The page has no doctype, so it is in quirks mode, and html fills the canvas: 400 × 300px.

`32Q` is 30.24px, and Chrome draws a border of 30px. I measured the dashes without any `scale`. Each one is 60px long, twice the thickness of the border. There is one at each end of a side, and Chrome adjusts the gaps so that everything fits.

On the 400px of the top and of the bottom, that makes five dashes and four gaps of 25px: 5 × 60 + 4 × 25 = 400. The middle dash is exactly in the center, from x = 170 to x = 230.

### 3. body gets the same pattern, upright

Inside the borders of html, 340 × 240px are left. For body:

- the width is 340 − 2 × 102 = 136px;
- in quirks mode, body fills the height of html. The margins are negative, so they add up: 240 + 2 × 80 = 400px.

The sides of body are 400px long, like the top of html. They get the same pattern: five dashes, with the middle one in the center, from y = 120 to y = 180.

### 4. Two scales that multiply

Both boxes have their center at (200, 150), the center of the canvas. Each `scale` works around that point.

html is stretched by 2 in width and by 0.667 in height. body is inside html, so it gets this `scale` too, and then its own. `66%5` is short for `66% 5`, so 0.66 and 5:

- in width, 2 × 0.66 = 1.32;
- in height, 0.667 × 5 = 3.335.

| | before | after | x | y |
| --- | --- | --- | --- | --- |
| html | 400 × 300px | 800 × 200.1px | -200 to 600 | 49.95 to 250.05 |
| body | 136 × 400px | 179.52 × 1334px | 110.24 to 289.76 | -517 to 817 |

The dashes are stretched with the boxes. At the top and at the bottom of html, a dash becomes 120px long and 20.01px thick. On the sides of body, a dash becomes 39.6px wide and 200.1px tall.

### 5. What lands on the canvas

At the top and at the bottom of html, the five dashes now go from x = -200 to -80, -30 to 90, 140 to 260, 310 to 430 and 480 to 600. The first and the last are off the canvas. The second and the fourth are cut by its edges: these are the bars. The middle one is whole. The left and right sides of html are off the canvas too.

On each side of body, only the middle dash touches the canvas. The one above it stops at y = -33.4, and the one below starts at y = 333.4. The top and the bottom of body are even further away.

That middle dash goes from y = 49.95 to y = 250.05, exactly like html. So the sides of the frame start and stop level with the bars.

### 6. The frame closes because body is see-through

Only body has a background. html has none, so the browser gives the one of body to the whole canvas, and body does not paint it in its own box.

Between the two sides of body, the middle dashes of html stay visible. They go from x = 140 to x = 260, and the inside of the frame goes from 150 to 250. They run about 10px under each side of body, in the same orange, and the frame looks like one piece.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| frame | 110 to 290 | 50 to 250 | 180 × 200px |
| inside of the frame | 150 to 250 | 70 to 230 | 100 × 160px |
| top bars | 0 to 90, 310 to 400 | 50 to 70 | 90 × 20px each |
| bottom bars | 0 to 90, 310 to 400 | 230 to 250 | 90 × 20px each |

All the edges are sharp: the target only has two colors.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border, written once, serves both boxes. The two `scale` give it a different thickness on each: about 20px on html and 40px on body.
- With the two rules written side by side, `*{…}* *{…}`, the same picture takes 95 characters.
- The background has to stay in the nested rule. Moved to the first one (93 characters too), html has a background as well, so body paints its own. It hides the middle dashes of html, the frame loses its top and its bottom, and 5,353 pixels change.
- The -80px give body the right number of dashes. With `-60` (93 characters too), body is 360px high. Its sides only have four dashes, with a gap in the center, and 19,515 pixels change.
- With `solid` in place of `dashed` (92 characters), nothing separates the frame from the bars, and 13,515 pixels change.
- `102` sets the width of the frame. With `100` (93 characters too), body is 140px wide, 184.8px after the scales, and 2,957 pixels change.
- Without the `scale` of body (82 characters), body takes the one of the first rule, `2 .667`, on top of the one of html. It becomes 544px wide, and 29,646 pixels change.
- `66%5`: the `%` ends the first number, so no space is needed before the 5. With `.66 5`, the same picture takes 94 characters.
- `.667` has no zero before the point. With `0.667`, the same picture takes 94 characters.
- `32Q` is one character shorter than `30px`, which gives the same picture in 94 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 97 characters.
- No space before the `#` of the border. With it, the same picture takes 94 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 103 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 3,542 pixels differ from the target. They are all along the edges of the shapes, in eight rows and five columns of pixels, where my render mixes the orange and the blue. Everywhere else, the two pictures are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 54,943 pixels change. Adding `px` is not enough: html is only 60px high before the scales, and body too. Then 42,079 pixels change. The CSS Battle judge gives the official code a 100% match.
