---
title: "The moon grows, the disc shrinks into waves: a night sea in 109 characters"
ref: 2025-02-24
permalink: /2025/02/24/the-moon-grows-the-disc-shrinks-into-waves/
description: "How a single gradient, cut in two pieces by border-image and shown at two scales, draws the moon and the waves of the February 24, 2025 CSS Battle target."
target: /assets/targets/2025-02-24.png
target_url: https://cssbattle.dev/play/QS8Ke3TYFIpQ0pI1qzqF
colors: ["#d9d9d9", "#343d42", "#328fc1"]
player: selenit
chars: 109
score: 741.54
match: 100
code: |
  <style>&{border-image:radial-gradient(9q at 50%26%,#4443 382%,#343D42 0 176q,#328FC1)50%96 32%/77%0%23%repeat
---

The February 24 target shows a light gray moon in a dark gray sky. At the bottom, there is a blue sea. The sky goes down into it in three round arcs, with two points between them. Ilya Streltsyn draws everything with a single gradient: a small moon inside a big dark disc. `border-image` cuts this image in two pieces. The top piece gets bigger, and gives the moon. The bottom piece gets smaller and repeats, and the bottom of the disc makes the three arcs.

**Teaching colors** show which piece each part of the sky comes from, and **Wide view** shows where the copies of the moon would be.

{% include animations/2025-02-24.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                          /* html */
  border-image:
    radial-gradient(
      9q at 50% 26%,         /* radius 8.5px, center (200, 78) */
      #4443 382%,            /* the moon, up to 32.5px */
      #343D42 0 176q,        /* the sky, up to 166.3px */
      #328FC1                /* the sea, after that */
    )
    50% 96 32% /             /* slice: top 150px, sides 96px, bottom 96px */
    77% 0% 23%               /* widths: top 231px, sides 0, bottom 69px */
    repeat                   /* keep the proportions, and repeat */
```

## How it works

### 1. An image on html

There is only a `<style>` tag, and only one declaration. Outside any other rule, `&` matches html.

html has no border at all. Its border image is painted anyway, because the code gives it its own widths, after the `/`. The page has no doctype, so it is in quirks mode, where html fills the height of the canvas. The image has the size of html: 400 × 300px.

### 2. A moon in a big disc

The gradient starts from a circle with a radius of `9q`. A `q` is a quarter of a millimeter, so that is 8.5px. The center is at 50% of the width and 26% of the height: (200, 78).

- `#4443` goes up to `382%` of the radius: 3.82 × 8.5 = 32.5px. This is the moon.
- `#343D42 0 176q` starts at 0. A color cannot start before the end of the previous one, so it starts at 32.5px, with a sharp edge. It stops at 176q, which is 166.3px.
- `#328FC1` has no position. It starts at 166.3px too, and fills the rest.

`#4443` is a dark gray at 20% opacity. Nothing else is painted under it, only the white of the page. 0.2 × 68 + 0.8 × 255 = 217.6: the moon is light gray. The target has 217, or `#d9d9d9`.

### 3. Two pieces are left

`50%96 32%` cuts the image at 150px from the top, 96px from the sides, and 96px from the bottom. That makes nine pieces.

`77%0%23%` gives the widths of the border: 231px at the top, 0 on the sides, 69px at the bottom. With 0 on the sides, the four corners have no width. And 231 + 69 = 300px: nothing is left in height for the two sides and the center.

Two pieces out of nine remain, both 208px wide: the top edge and the bottom edge.

| | in the image | on the canvas | scale |
| --- | --- | --- | --- |
| top edge | 208 × 150px | 320.3 × 231px | 1.54 |
| bottom edge | 208 × 96px | 149.5 × 69px | 0.72 |

The strip of the image from y = 150 to y = 204 is not used at all.

### 4. The top piece: the moon

The top piece is 150px high, and it has to fill 231px: 1.54 times more. With `repeat`, the width follows the same scale, so the moon stays round. Its radius goes from 32.5 to 50px, and its center from y = 78 to y = 120.

The piece is now 320.3px wide. It is centered, then repeated to fill the 400px. About 40px are missing on each side, and the copies bring only dark sky there. Their moons would be at x = -120 and x = 520, outside the canvas. The joints, at x = 39.8 and x = 360.2, cannot be seen: it is the same color on both sides.

### 5. The bottom piece: the waves

The bottom piece starts at y = 204 in the image. The moon stops at y = 110.5, so it is not in this piece. What is there is the bottom of the big disc, on blue.

This time the scale is 69 ÷ 96 = 0.72. The radius of the disc goes from 166.3 to 119.5px. The piece is 149.5px wide: one copy in the center, one on each side, cut by the edges of the canvas. That makes three arcs, centered at x = 50.5, 200 and 349.5.

The piece is narrower than the disc, so the arc is cut before it goes back up. Two copies meet in a point, at y = 233.7. That is just under the top piece, which stops at y = 231.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| moon | 150 to 250 | 70 to 170 |
| lowest part of the arcs | 50, 200, 350 | 260 |
| points | 125, 275 | 234 |
| arcs, at the edges of the canvas | 0, 400 | 249 |

## Golf notes

The pixel counts below compare each variant with my render of the official code. "Same picture" means 0 pixels.

- `repeat` costs 6 characters and keeps the proportions. Without it (103 characters), each piece is stretched to 400px: the moon is an ellipse, there is only one very wide arc, and 9,328 pixels change.
- `round` (108 characters) adjusts the size to fit whole pieces. The bottom gets three full arcs, the moon is an ellipse again, and 6,842 pixels change. `space` (108 characters) leaves white gaps between the pieces, and 31,531 pixels change.
- The `0%` removes the sides and the corners. Without it, `77%23%` (107 characters), the top and the bottom are both 77%, the sides are back, and 42,743 pixels change.
- Without the last width, `77%0%` (106 characters), the bottom is 77% too. It does not fit, so the browser reduces both to 50%, and 35,745 pixels change.
- The bottom needs its own slice. Without it, `50%96` (105 characters), the bottom piece is 150px high. It has to shrink more to fit in 69px, the arcs get smaller, and 6,726 pixels change.
- `382%` sets the moon precisely without a decimal, thanks to the small radius of `9q`. `34.4q` takes 110 characters and `32.5px` takes 111. With each of them, 8 pixels change, on the edge of the moon.
- `#4443` is short, because the white of the page does the rest. With `#D9D9D9` (111 characters), 4,714 pixels change, by a single level.
- The `0` of `#343D42 0 176q` is the edge of the moon. Without it (107 characters), the gray fades slowly into the sky, and 93,226 pixels change.
- The last color needs no position. With `#328FC1 0`, the same picture takes 111 characters.
- `&` is three characters shorter than `html`, which gives the same picture in 112. `*` is just as short as `&` (109 characters), but body gets the image too, on top of the other one. The moon gets darker, and 9,254 pixels change.
- No space is needed after a `%` or a `)`. With the six spaces I put back in those places, the same picture takes 115 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 118 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 5,152 pixels differ from the target. 4,602 of them differ by a single level, in the moon or on its edge: my Chrome paints it with a mix of 217 and 218. The 550 others are on the edges of the moon and of the arcs, less than 1px away from the curve.

The page must have no doctype. With one, html is only 8px high, and 117,700 pixels change. Adding `;height:100%` brings the same picture back. The CSS Battle judge gives the official code a 100% match.
