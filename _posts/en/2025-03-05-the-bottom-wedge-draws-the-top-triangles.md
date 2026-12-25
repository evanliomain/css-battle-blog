---
title: "The bottom wedge draws the top triangles: four cut triangles in 124 characters"
ref: 2025-03-05
permalink: /2025/03/05/the-bottom-wedge-draws-the-top-triangles/
description: "How one repeating conic gradient, cut into four overlapping corners by a border-image on html, draws the four pink triangles of the March 5, 2025 CSS Battle target."
target: /assets/targets/2025-03-05.png
target_url: https://cssbattle.dev/play/ivBVMKbIl0Mg7FgXFt3D
colors: ["#6255aa", "#d96e9f"]
player: h_blierzt
chars: 124
score: 722.68
match: 100
code: |
  <stylE>&{background:#6255AA;border-image:repeating-conic-gradient(from 36deg,#0000,30%,#D96E9F 0 50%)70%60%/445q 180q/75vw 0
---

The March 5 target shows four pink triangles on a purple background, separated by a cross in the background color. Near the vertical arm of the cross, one corner of each triangle is cut straight. H_Bliertz draws a single image, with one pink wedge at the bottom and one at the top. A `border-image` then cuts it into four corners that overlap, and squeezes each one. The bottom wedge ends up in the two top triangles, and the top wedge in the two bottom ones.

Use **Teaching colors** to follow each wedge, and **Wide view** to see the whole image, three times as tall as the canvas.

{% include animations/2025-03-05.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
& {                             /* html */
  background: #6255AA;          /* the canvas, so the cross too */
  border-image:
    repeating-conic-gradient(
      from 36deg,
      #0000, 30%,               /* transparent for 30% of the turn */
      #D96E9F 0 50%)            /* pink up to 50%, then it starts again */
    70% 60%                     /* slice: top and bottom, then sides */
    / 445q 180q                 /* width: 420.5px, then 170.1px */
    / 75vw 0                    /* outset: 300px, then 0 */
```

## How it works

### 1. One box, no border

The code is a single style tag. The capital E changes nothing: tag names ignore case. The browser adds html, head and body, and puts the tag in head. body is there, but it is empty and has no style of its own.

Outside any other rule, `&` matches html. The page has no doctype, so it is in quirks mode, where html fills the height of the window: 400 × 300px. Its background goes to the whole canvas.

html has no border: its style is `none` and its width is 0. The border image is painted anyway, because `border-image` gives its own widths, `445q 180q`.

### 2. An image three times as tall as the canvas

The last part, `75vw 0`, is the outset. It extends the area of the image by 300px at the top and at the bottom, and by 0 on the sides. The area is 400 × 900px, from y = -300 to y = 600.

The gradient is drawn at that size. Its center is the center of the canvas, (200, 150).

### 3. Two wedges in one turn

`from 36deg` sets the start of the turn. `30%` alone, between two commas, is not a color stop. It is a hint: it moves the place where one color turns into the next. The pink has the position `0`, lower than 30%, so it is pushed to 30% as well. No room is left for a transition: the image stays transparent up to 30%, then turns pink at once.

The pattern stops at 50%, so it fits twice in a turn:

| | angles |
| --- | --- |
| transparent | 36° to 144° |
| pink, bottom wedge | 144° to 216° |
| transparent | 216° to 324° |
| pink, top wedge | 324° to 36° |

Each wedge is 72° wide, with its tip in the center.

### 4. Four corners that overlap

`70%60%` cuts the image at 70% of its height and 60% of its width. Each corner takes 240 × 630px. That is more than half in both directions, so the four corners overlap, and each one holds the center of the gradient.

As the cuts cross each other, nothing is left for the sides. The middle is not painted either.

### 5. The squeeze leaves a cross

Each corner is painted in 180q by 445q: 170.1 × 420.5px. Two of them take 841px of the height and 340.2px of the width, so they fit in the area, and Chrome doesn't reduce them. Between them, 59.8px are left in one direction and 59.1px in the other. In my Chrome, both arms are painted 60px wide, from x = 170 to 230 and from y = 120 to 180. The background shows there: this is the cross.

The width of each piece is multiplied by 0.709, and its height by 0.667. The center of the gradient is at 200 of the 240px of the top left corner, and at 450 of its 630px. After the squeeze, it is at (141.7, 0.3), almost on the top edge of the canvas. By symmetry, the three others are at (258.3, 0.3), (141.7, 299.7) and (258.3, 299.7).

In the top pieces, the top wedge is above the canvas and never shows. Only the bottom wedge is left, and it makes the two top triangles. In the bottom pieces, it is the other way round.

### 6. Two kinds of edges

The slanted sides come from the gradient. In the image, they are 36° away from the vertical. As the width shrinks less than the height, they end up at 37.6°.

The straight sides are the edges of the pieces. The horizontal one gives the base of the triangle. The vertical one is at x = 170, only 28.3px after the tip, and it cuts the corner. In the image, this comes from the 60%: the piece goes on for 40px after the center, no more.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left triangles | 49 to 170 | 0 to 120, 180 to 300 |
| right triangles | 230 to 351 | 0 to 120, 180 to 300 |
| cross | 170 to 230 | 120 to 180 |

The vertical cuts start 36px away from the top or the bottom of the canvas.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The comma before `30%` matters. A repeating gradient repeats what is between its first and its last stop. With `#0000 30%` (124 characters too), the first stop is at 30%, only the pink part repeats, the four pieces are all pink, and 47,846 pixels change.
- `repeating-` saves the second half of the turn. With `conic-gradient(from 36deg,#0000 30%,#D96E9F 0 50%,#0000 0 80%,#D96E9F 0)`, the same picture takes 136 characters.
- Without the `0` after the pink (122 characters), the pink comes in little by little, and 80,816 pixels change. With `30%` in place of `0`, the same picture takes 126 characters.
- `#0000` lets the background through. With `#6255AA`, the same picture takes 126 characters.
- The two slices are different. With `50%` alone (121 characters), each piece is a plain quarter of the image, with the tip of the wedges in its inner corner, and 26,132 pixels change. With `60%`, 21,162 pixels change, and with `70%`, 10,436.
- The outset gives room to the pieces. Without it (117 characters), they no longer fit in 300px. Chrome shrinks all four to 60.7 × 150px, and 44,874 pixels change.
- The `0` keeps the pieces on the canvas. With `75vw` alone (122 characters), the area also grows by 300px on each side, the pieces end up outside, and all the pink is gone.
- html needs no real border. Without the widths, `70%60%//75vw 0` (115 characters), the border image takes the width of the border, 0, and nothing pink is painted.
- `445q` and `180q` are each one character shorter than `420px` and `170px`, and `75vw` one shorter than `300px`. Each of these gives the same picture in 125 characters.
- With `*` in place of `&` (124 characters too), body covers the image of html with its own, 8px smaller on each side, and 12,764 pixels change. With `html`, the same picture takes 127 characters.
- No space between `70%` and `60%`, nor after the `)`. With either one, the same picture takes 125 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 482 pixels differ from the target. All of them are on the slanted sides of the triangles, at most 1.3px away. My render only has the two colors of the code, while the slanted sides of the target are smoothed. The cross is identical.

The page must have no doctype. With one, html is only 8px high, the pieces no longer have enough room, and 52,061 pixels change. With `height:100vh` added to html, the same picture comes back. The CSS Battle judge gives the official code a 100% match.
