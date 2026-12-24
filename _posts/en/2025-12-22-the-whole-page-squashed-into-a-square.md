---
title: "The whole page, squashed into a square: two bitten squares in 115 characters"
ref: 2025-12-22
permalink: /2025/12/22/the-whole-page-squashed-into-a-square/
description: "How the page itself, squashed into a square, its two shadows and an enlarged body become the two bitten squares of the December 22, 2025 CSS Battle target."
target: /assets/targets/2025-12-22.png
target_url: https://cssbattle.dev/play/L7GbFcLzQxnefKaDh4zJ
colors: ["#fef6e2", "#ed736e"]
player: emohdaziz
chars: 115
score: 733.67
match: 100
code: |
  <stYle>*{background:#fef6e2}&{color:ED736E;scale:.3.4;box-shadow:26lh 9lh,-26lh -9lh;*{border-radius:50%;scale:1.74
---

The December 22 target shows two coral squares on a cream background, one against the left edge and one against the right edge. A large disc in the middle, in the color of the background, bites a corner of each. Mohamed Ali uses no tag for the shapes. The page itself is squashed into a square, its two shadows are the coral squares, and body is the disc.

Use **Teaching colors** to see the disc: in the real colors, only its two bites show.

{% include animations/2025-12-22.html lang=page.lang %}

## The code, spaced out

```css
<stYle>
* {                          /* html and body */
  background: #fef6e2;
}
& {                          /* html */
  color: ED736E;             /* the color of the shadows */
  scale: .3 .4;              /* 400 × 300 becomes 120 × 120 */
  box-shadow:
    26lh 9lh,                /* the square on the right */
    -26lh -9lh;              /* the square on the left */
  * {                        /* body */
    border-radius: 50%;      /* an ellipse */
    scale: 1.74;             /* larger than html */
```

## How it works

### 1. Two boxes

Only html and body are displayed. The style tag is in the head, which stays hidden.

The page has no doctype, so it is in quirks mode, and both boxes fill the height of the window. html measures 400 × 300px. body has a default margin of 8px on every side, so it measures 384 × 284px. Both have their center at (200, 150), the middle of the canvas.

The background of html covers the whole canvas. Its scale does not reduce it: when I give html a green background, the green goes up to all four edges.

### 2. A square page

An `&` outside of any other rule matches the root of the page, html. `scale:.3.4` holds two numbers, .3 for the width and .4 for the height. The second dot is enough to separate them.

html shrinks around its center: 400 × 0.3 = 120, and 300 × 0.4 = 120. The rectangle of the window becomes a square of 120px, from (140, 90) to (260, 210).

### 3. Two copies of the square

A shadow with no blur and no spread is a copy of the box. In my Chrome, `1lh`, the height of a line, is 18px here. So `26lh 9lh` is 468px to the right and 162px down.

The scale of html also applies to its shadows and to their offsets. The copies are squares of 120px too, and they are closer:

| | before the scale | after |
| --- | --- | --- |
| `26lh` | 468px | 140.4px |
| `9lh` | 162px | 64.8px |

I get these two squares:

| shadow | x | y |
| --- | --- | --- |
| `-26lh -9lh` | -0.4 to 119.6 | 25.2 to 145.2 |
| `26lh 9lh` | 280.4 to 400.4 | 154.8 to 274.8 |

On the target, the left square stops at x = 120 and goes from y = 25 to 145. The right one starts at x = 280 and goes from y = 155 to 275.

The shadows name no color. They take the color of the text, `ED736E`.

### 4. An ellipse that becomes a disc

`border-radius:50%` makes body an ellipse, as wide and as high as its box. Then two scales apply to it, its own and the one of html:

- width: 384 × 1.74 × 0.3 = 200.45px
- height: 284 × 1.74 × 0.4 = 197.66px

It is almost a circle. The small difference comes from the margin of 8px: it takes the same length off the width and off the height, so body does not have quite the same proportions as html. On the target, the bites fit a circle with a radius of 100px, centered on the canvas.

### 5. The bites

body is inside html, so it is painted over the shadows of html. It has the color of the background. Where it covers a square, it seems to cut it.

The disc is wider than the square of html, and hides it completely. The bite on the left goes from (119.6, 91) to (99.9, 145.2). The one on the right is the same after a half turn.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One scale does three jobs: it makes the page square, it brings the shadows into the canvas, and it makes body almost round. Without it (104 characters), the shadows and the edge of body are all outside the canvas, and nothing but cream is left.
- `.3.4` needs no space. With one, the same picture takes 116 characters.
- `lh` gives short lengths. With `468px 162px,-468px -162px`, the same picture takes 121 characters. With `117vw 54vh,-117vw -54vh`, it takes 119.
- The coral is written once, in `color`. With `#ED736E` at the end of each shadow instead, the same picture takes 116 characters.
- `ED736E` has no `#`: quirks mode accepts it in `color`. With the `#`, the same picture takes 116 characters.
- `*` gives the background to html and to body. With the background on html only (113 characters), body is transparent, the bites disappear, and 1,586 pixels change.
- `50%` follows the shape of the box. `9in` is as short, but it gives the same radius in both directions. The ellipse becomes a box with round ends, and 494 pixels change.
- `1.74` needs its two decimals. With `1.7` (114 characters), the disc measures 195.84 × 193.12px, and 496 pixels change. With `1.8` (114 characters), 717 pixels change.
- `&` is three characters shorter than `html`: with `html`, the same picture takes 118 characters.
- The rules are nested. With `}*>*{` for body, the same picture takes 117 characters. With `}body{`, it takes 118.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 125 characters.

## If you try it at home

The cream of the target is `rgb(254 246 227)`, one level away from the one of the code, `rgb(254 246 226)`. So in my Chrome (version 159 when this was written), 95,151 pixels differ from the target, and 90,517 of them by a single level. 705 pixels differ by more than 20 levels, 89 at most. 682 of these are less than 1px away from the edge of a shape.

The page must have no doctype. With one, html is only 8px high, and the color is ignored: all that is left of the squares is one thin black line, and 28,175 pixels change. The CSS Battle judge gives the official code a 100% match.
