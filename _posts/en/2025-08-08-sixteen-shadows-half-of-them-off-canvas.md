---
title: "Sixteen shadows, half of them off canvas: two blocks and six bars in 147 characters"
ref: 2025-08-08
permalink: /2025/08/08/sixteen-shadows-half-of-them-off-canvas/
description: "How html and body share a list of eight shadows, and how each box keeps only its own on the canvas, in the August 8, 2025 CSS Battle target."
target: /assets/targets/2025-08-08.png
target_url: https://cssbattle.dev/play/sgBf5laOGhuIRqqtieFL
colors: ["#3a335a", "#fade8b"]
player: eguiluz
chars: 147
score: 698.53
match: 100
code: |
  <style>*{background:#3a335a;margin:30%190;color:fade8b;box-shadow:5lh 0,138Q 0,180Q 0,-5lh 0,-138Q -1q,-180Q 0,4in 0,502q 0;*{margin:-50 404-50-454
---

The August 8 target shows two tall pale yellow blocks on a dark purple background, with a slit between them. A shorter bar extends each block on the outside, and two small separate bars stand on each side. David Eguiluz gives the same eight shadows to html and to body. Six shadows of html make the bars. Two shadows of body make the blocks. The eight others fall outside the canvas.

Use **Teaching colors** to tell the shadows of html and body apart, and **Wide view** to see where the lost shadows go.

{% include animations/2025-08-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  background: #3a335a;          /* the canvas */
  margin: 30% 190;              /* html: 20 × 60px, in the middle */
  color: fade8b;                /* the color of the shadows */
  box-shadow:
    5lh 0,                      /* html: bar against the right block */
    138Q 0,                     /* html: separate bar */
    180Q 0,                     /* html: separate bar */
    -5lh 0,                     /* html: bar against the left block */
    -138Q -1q,                  /* html: separate bar, 1px higher */
    -180Q 0,                    /* html: separate bar */
    4in 0,                      /* body: left block */
    502q 0;                     /* body: right block */
  * {                           /* body */
    margin: -50 404 -50 -454    /* 70 × 160px, parked on the left */
```

## How it works

### 1. A small box in the middle

The browser adds html, head and body. The `<style>` tag ends up in head, which is not displayed. Two boxes are left: html, and body inside it.

On html, `margin:30%190` leaves 400 − 2 × 190 = 20px on the sides. A margin in percent is computed from the width, even at the top and at the bottom: 30% of 400 is 120px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 120 = 60px.

The box of html has the size of a bar. It has the color of the background, and it sits in the slit between the two blocks: it doesn't show.

### 2. Six copies of html

A shadow with no blur and no spread is a copy of the box. Without a color, it takes the color of the text: `color:fade8b`.

1q is a quarter of a millimeter, about 0.945px. `Q` and `q` are the same unit. 1lh is the height of a line, 18px in my Chrome. The box of html goes from x = 190 to x = 210, and its copies go here:

| shadow | offset | copy of html, x |
| --- | --- | --- |
| `5lh 0` | 90px | 280 to 300 |
| `138Q 0` | 130.39px | 320.39 to 340.39 |
| `180Q 0` | 170.08px | 360.08 to 380.08 |
| `-5lh 0` | -90px | 100 to 120 |
| `-138Q -1q` | -130.39px | 59.61 to 79.61 |
| `-180Q 0` | -170.08px | 19.92 to 39.92 |
| `4in 0` | 384px | 574 to 594, outside |
| `502q 0` | 474.33px | 664.33 to 684.33, outside |

### 3. One bar is 1px higher

On the target, five of the bars go from y = 120 to y = 180. The second one from the left goes from y = 119 to y = 179. The `-1q` is there for that one: it moves the shadow up by 0.94px.

### 4. body is parked on the left

The nested `*` needs a parent, so it leaves html out. It only changes the margins of body.

- On the sides, 20 + 454 − 404 = 70px: the width of a block.
- In quirks mode, body fills the height of html, minus its own margins. They are negative, so they add up: 60 + 2 × 50 = 160px, the height of a block.
- body starts at x = 190 − 454 = -264. It stops at x = -194, outside the canvas.

### 5. Two shadows bring it back

body has the same eight shadows. The first six are too short to reach the canvas, or go the wrong way. The closest one is `180Q`: it stops at x = -264 + 170.08 + 70 = -23.92.

The last two are long enough:

- `4in` puts a copy of body from x = 120 to x = 190;
- `502q` puts another one from x = 210.33 to x = 280.33.

So each box uses the part of the list that the other one sends away. Of the sixteen shadows, eight are on the canvas.

They hardly overlap there. On the left, the bar of html stops at x = 120, right where the block of body starts. On the right, the block covers 0.33px of the bar. body is painted over html, and both have the same color: each bar and its block make a single shape.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| blocks | 120 to 190, 210 to 280 | 70 to 230 |
| bars against the blocks | 100 to 120, 280 to 300 | 120 to 180 |
| separate bars on the left | 20 to 40 | 120 to 180 |
| | 60 to 80 | 119 to 179 |
| separate bars on the right | 320 to 340, 360 to 380 | 120 to 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- A single list serves two boxes. With the last two shadows in a second `box-shadow`, on body only, the same picture takes 158 characters.
- body only brings the two blocks. Without its rule (123 characters), body gets the side margins of `*`, which leave it 0px wide: the blocks disappear, and 22,560 pixels change.
- The `-50` give the blocks their height. With `margin:0 404 0-454` (144 characters), they are only as high as the bars, and 14,100 pixels change.
- The `404` gives them their width. With `0` in its place (145 characters), body is 474px wide, and 30,961 pixels change.
- `30%190` needs no space after the `%`. With `120 190`, the same picture takes 148 characters.
- `5lh` is one character shorter than `90px`. With `90px` and `-90px`, the same picture takes 149 characters.
- `4in` is two characters shorter than `384px`: with `384px`, the same picture takes 149 characters.
- `502q` is one character shorter than `474px`, but the two are not equal: with `474px` (148 characters), 320 pixels change, on the left and right edges of the right block.
- The `-1q` costs two characters more than a `0`. With `0` (145 characters), the bar goes back down, and 42 pixels change, on the rows y = 119 and y = 179.
- The color is written once, in `color`, for all the shadows. Quirks mode accepts it without a `#`. With `#fade8b`, the same picture takes 148 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 159 characters.
- The rule of body is nested. With `}* *{` in place of `;*{`, the same picture takes 149 characters.
- No space before a minus sign after a number. With the two spaces in `404 -50 -454`, the same picture takes 149 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 157 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 840 pixels differ from the target, all of them on the edges of the shapes:

- 320 are on the left and right edges of the right block;
- 480 are on the left and right edges of the four separate bars;
- 40 are on the top and bottom edges of the bar that is 1px higher.

They come from the offsets in `q`, which don't fall on whole pixels. The largest gap is 0.39px. With all eight shadows in pixels, `90px 0,130px 0,170px 0,-90px 0,-130px -1px,-170px 0,384px 0,474px 0`, the code takes 157 characters and no pixel differs from the target.

The page must have no doctype. With one, the margins and the color as they are written are ignored, and the whole canvas is purple: 29,961 pixels change. Adding `px` and `#` is not enough: the canvas is still all purple. The CSS Battle judge gives the official code a 100% match.
