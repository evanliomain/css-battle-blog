---
title: "First an 8, then a 3: two squeezed rings in 107 characters"
ref: 2025-01-11
permalink: /2025/01/11/first-an-8-then-a-3/
description: "How one border image draws an 8 on html, then erases its left side on body, to make the 3 of the January 11, 2025 CSS Battle target."
target: /assets/targets/2025-01-11.png
target_url: https://cssbattle.dev/play/mpFTxV4JWOWt011Jova8
colors: ["#2f5a76", "#7ea6dd"]
player: selenit
chars: 107
score: 744.26
match: 100
code: |
  <style>*{*{margin:90 50%90-400}border-image:75%8/50%26%radial-gradient(#2F5A76 64q,#7EA6DD 0 30vw,#2F5A76 0
---

The January 11 target shows a large light blue 3 on a slate blue background. It is made of two rings, one above the other, with their left part missing in the middle. Ilya Streltsyn gives the same `border-image` to html and to body. On html, it cuts a flattened ring twice and squeezes it into two round rings: an 8. On body, the part that shows is plain slate blue. It hides the left of the 8, and a 3 is left.

Use **Teaching colors** to tell the two pieces of html from body, and **Wide view** to see where the rings of body go.

{% include animations/2025-01-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  * {                           /* body only */
    margin: 90 50% 90 -400      /* 600 × 120px, sticks out on the left */
  }
  border-image:
    75% 8                       /* slices: 225px top and bottom, 8px on the sides */
    /50% 26%                    /* widths: 150px top and bottom, 104px on the sides */
    radial-gradient(            /* on html, an ellipse in 4:3 */
      #2F5A76 64q,              /* the hole, up to 60.5px */
      #7EA6DD 0 30vw,           /* the ring, up to 120px */
      #2F5A76 0                 /* the background */
```

## How it works

### 1. Two boxes

There is only a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left. The outer `*` matches both, so both get the border image. The nested `*` only matches what is inside html, so only body gets the margins.

The page has no doctype, so it is in quirks mode, where html and body fill the height they are given, minus their margins. html has no margin: it is the whole canvas.

body has 90px of margin at the top and at the bottom, 50% on the right, so 200px, and -400px on the left. A negative margin makes the box wider: 400 − 200 + 400 = 600px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | -400 to 200 | 90 to 210 | 600 × 120px |

### 2. A flattened ring

A gradient has no size of its own, so it takes the one of the box. This one has no shape either. It is then an ellipse with the proportions of the box: 4:3 on html.

The lengths are measured on the horizontal axis. Vertically, they are multiplied by 3/4:

| | written | horizontal radius | vertical radius |
| --- | --- | --- | --- |
| hole | `64q` | 60.5px | 45.4px |
| outside of the ring | `30vw` | 120px | 90px |

A `q` is a quarter of a millimeter, and `30vw` is 30% of the width of the window. The two `0` come before the previous color stop, so they are moved to it: the edges are sharp.

### 3. Three quarters, twice

`75%8` says where to cut the image: 225px from the top and from the bottom, 8px from the left and from the right. 225 + 225 is more than 300, so the two pieces overlap. The top one holds the image from y = 0 to 225, the bottom one from y = 75 to 300.

The ring goes from y = 60 to y = 240. Each piece cuts 15px off it, but holds its center and its whole hole.

### 4. The ellipse becomes a circle

`50%26%` gives the sizes on the page: half the height at the top and at the bottom, so 150px, and 26% of the width on the sides, so 104px.

- In height, each piece goes from 225px to 150px: × 2/3.
- In width, 400 − 2 × 8 = 384px of image go into 400 − 2 × 104 = 192px: × 1/2.

The ellipse was 3/4 as high as it is wide. 3/4 × 2/3 is 1/2, the same as the width. So the ring becomes round:

| | in width | in height |
| --- | --- | --- |
| hole | 60.5 × 1/2 = 30.2px | 45.4 × 2/3 = 30.2px |
| outside | 120 × 1/2 = 60px | 90 × 2/3 = 60px |

The 8px on each side are plain slate blue. They are stretched to 104px, and they make the background on the left and on the right.

### 5. Two rings make an 8

The center of the image is at y = 150. In the top piece, it lands at 150 × 2/3 = 100. In the bottom piece, which counts from the other end, it lands at 300 − 100 = 200.

The rings have a radius of 60px, but their centers are only 100px apart. Each one is cut at y = 150, where the two pieces meet. This is the notch on the right of the 3.

The top and the bottom take 50% of the height each, so they fill html. Nothing is left for the middle, and the canvas needs no `background`. No border is needed either: the computed border width of html is 0px.

### 6. The same image on body

body gets the same border image, at its own size. Its proportions are 5:1, so its ring is much flatter. After the squeeze, body has two flat rings, about 118px wide and 32px high.

They are in the middle of body, so around x = -100. When I move body to the right to see them, I measure them from x = -159 to x = -41. They stay outside the canvas.

What is left inside the canvas is a plain slate blue rectangle, from x = 0 to 200 and from y = 90 to 210. When I give body a red background, no red shows: its image covers it all.

### 7. The 8 becomes a 3

body is painted over html. It hides the left half of the 8 between y = 90 and y = 210. When I hide body, the 8 comes back, and 4,366 pixels change.

On the target, I measure:

| | value |
| --- | --- |
| top and bottom of the 3 | y = 40 and 260 |
| right side of each ring | x = 260 |
| holes | y = 70 to 130, and 170 to 230 |
| ends of the 3 | cut at y = 90 and 210 |
| flat side in the middle | x = 200, from y = 130 to 170 |
| notch | x = 233.9, at y = 150 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border image does two jobs. With `&` in place of the outer `*`, same length, body has no image. It hides nothing, the 8 stays whole, and 4,366 pixels change.
- `-400` sends the rings of body away. With `-310`, same length, their tip enters the canvas on the left, and 96 pixels change. With `0` (105 characters), body is 200px wide, its ring covers the left of the 3, and 16,860 pixels change.
- `50%` is one character shorter than `200 ` with its space: `90 200 90-400` gives the same picture in 108 characters.
- `75%` is also one character shorter than `225 `, for the same picture. With `74%`, 496 pixels change, and with `76%`, 478.
- The `8` gives the sides something to stretch. With `0`, same length, the sides are not painted. Two white columns appear, body no longer hides the left of the 8, and 62,078 pixels change.
- Without the `8` (106 characters), the sides take 75% of the width too. The rings are cut and spread to the left and right, and 65,902 pixels change.
- `26%` makes the ring round. With `25%`, 790 pixels change, and with `27%`, 802.
- Without `26%` (104 characters), the sides take 50% as well. There is no room left for the center, and the whole 3 disappears: 11,590 pixels change.
- Without the widths (101 characters), the border image takes the width of the border, 0, and the canvas stays white.
- The gradient needs no shape. With a true circle, `radial-gradient(1q,` (110 characters), the rings come out too high, and 5,572 pixels change.
- `64q` is one character shorter than `60px`, which changes 66 pixels. With `63q`, 124 pixels change, and with `65q`, 150.
- `30vw` is one character shorter than `120px`, for the same picture.
- Without the first `0` (105 characters), the blue fades in from the edge of the hole, and 11,540 pixels change. Without the last one (105 characters), it fades out over the whole canvas, and 104,673 pixels change.
- The nested rule comes first, so the gradient is last and its parenthesis stays open. With the rule at the end, `0);*{margin:…`, the same picture takes 108 characters. With the gradient before `75%8`, 108 as well.
- No space after a `%` or before a minus sign: in `50%90-400`, in `75%8/50%26%radial-gradient`. Each one would add a character, for the same picture.
- The margins have no unit: quirks mode reads them as pixels. With `px`, `90px 50%90px -400px`, the same picture takes 114 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 117 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is mostly `#2e5a75`, and its light blue `#7ea6dc`. To compare, I give each pixel the closer of the two colors. In my Chrome (version 159 when this was written), 193 pixels then differ from the target. All of them are on the curves, less than 1px away from the edge. The straight edges are identical.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 117,288 pixels change. Adding `px` is not enough: html is 90px high, body is 0px high, and 89,048 pixels change. With heights of 300px and 120px as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
