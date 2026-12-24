---
title: "The second image lands on the left: two pills and two blocks in 154 characters"
ref: 2025-08-21
permalink: /2025/08/21/the-second-image-lands-on-the-left/
description: "How one pair of side borders on html, body and two empty images draws the two mirrored shapes of the August 21, 2025 CSS Battle target."
target: /assets/targets/2025-08-21.png
target_url: https://cssbattle.dev/play/JVSLmW0FRnZGZgGxMo8o
colors: ["#526766", "#b9c99f"]
player: ludvig
chars: 154
score: 692.17
match: 100
code: |
  <img><img><STYLE>*{background:#526766;border-inline:133q solid#B9C99F;margin:0-75 100;*{margin:150 0 0;*{margin:-100-700 0 50;padding:25;border-radius:1in
---

The August 21 target shows two light green shapes on a dark gray-green background, one the mirror of the other. On each side there is a pill at the top, with its round end toward the center, and a wide block at the bottom. The block is joined to a light band along the edge of the canvas. Next to the pill, a dark square cuts this band. Ludvig gives the same two side borders to html, body and two empty images. html makes the bands, body makes the blocks, and each image makes a pill and a dark square.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see how far they go past the canvas.

{% include animations/2025-08-21.html lang=page.lang %}

## The code, spaced out

```css
<img><img>                           /* two empty images, in body */
<STYLE>
* {
  background: #526766;               /* the canvas, and the color that hides */
  border-inline: 133q solid#B9C99F;  /* 125px on the left and on the right */
  margin: 0-75 100;                  /* html: 550 × 200px */
  * {
    margin: 150 0 0;                 /* body: 300 × 50px */
    * {                              /* the images */
      margin: -100-700 0 50;         /* up, and the second one to the left */
      padding: 25;                   /* a 50px square between the borders */
      border-radius: 1in             /* round ends */
```

## How it works

### 1. One rule, four boxes

The browser adds html, head and body. The two images and the `<STYLE>` tag end up in body. head and style are not displayed, so four boxes are left: html, body and the two images.

`*` matches all of them. The nested `*` matches what is inside html, and the third one what is inside body. The three levels share the background and the borders, and each level gets its own margins.

`133q` is 133 quarters of a millimeter, 125.67px. My Chrome rounds this border down to 125px. `border-inline` only sets the left and right borders. The boxes have nothing at the top or at the bottom.

| | x | y | size |
| --- | --- | --- | --- |
| html | -75 to 475 | 0 to 200 | 550 × 200px |
| body | 50 to 350 | 150 to 200 | 300 × 50px |
| first image | 225 to 525 | 50 to 100 | 300 × 50px |
| second image | -125 to 175 | 50 to 100 | 300 × 50px |

### 2. html makes the bands

`margin:0-75 100` reads as three values: 0 at the top, -75px on the sides, 100px at the bottom. The minus sign is enough to separate the first two.

With -75px on each side, html is 400 + 2 × 75 = 550px wide. Each border is 125px wide, and 75px of it are outside the canvas. 50px stay visible on each side.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 100 = 200px. The bands stop at y = 200.

### 3. body makes the blocks

Between the borders of html, 550 − 2 × 125 = 300px are left. body takes them all. In quirks mode it also fills the height of html, minus its own margin: 200 − 150 = 50px.

Its two borders take 125px each. They are the two blocks, and they touch the bands of html. The 50px left in the middle are the gap between the blocks.

### 4. An empty image becomes a pill

An image with no source has no content: in my Chrome, its content box is 0 × 0px. `padding:25` makes it a 50 × 50px square. With the two borders, the box is 125 + 50 + 125 = 300px wide and 50px high.

`1in` is 96px, far too much for a height of 50px. The browser shrinks the radius to half the height, 25px. Each end of the box is a half circle.

The top margin of -100px lifts the images from y = 150 to y = 50. The left margin of 50px puts the first one at x = 175 + 50 = 225. Its left border is the right pill of the target. Its right border is outside the canvas.

### 5. The second image lands on the left

Images sit side by side on a line. Each one takes its left margin, its width and its right margin: 50 + 300 − 700 = -350px. The line goes backwards, and the second image lands 350px to the left of the first, at x = 225 − 350 = -125.

It goes from x = -125 to x = 175. This time, the left border is outside the canvas, and the right border is the left pill. Both images have the same rule, and each one shows its other end.

### 6. The background cuts the bands

The background of html goes to the whole canvas. The background of the images hides something. The center of the first image goes from x = 350 to x = 400, and the center of the second one from x = 0 to x = 50. That is exactly where the bands of html are.

These two 50 × 50px squares hide the bands from y = 50 to y = 100. With see-through images, those 5,000 pixels turn light green.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top squares | 0 to 50, 350 to 400 | 0 to 50 |
| pills | 50 to 175, 225 to 350 | 50 to 100 |
| bands under the pills | 0 to 50, 350 to 400 | 100 to 200 |
| blocks | 50 to 175, 225 to 350 | 150 to 200 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `133q` is one character shorter than `125px`, which gives the same picture in 155 characters. `132q` and `134q` do not work: the borders are 1px too thin or too thick, and 1,533 or 1,633 pixels change.
- `border-inline` sets both sides at once. With `border:solid#B9C99F;border-width:0 133q`, the same picture takes 162 characters.
- One `padding` value gives the image its width and its height. With `height:50;width:50` instead (162 characters), my Chrome also draws a thin gray frame around the empty images, and 392 pixels change.
- `1in` only has to be 25px or more. With `25px`, the same picture takes 155 characters.
- The two images share one rule. With a single `<img>` (149 characters), the left pill and its dark square are missing, and 8,515 pixels change.
- Without the -700px, `margin:-100 0 0 50` (152 characters), the second image lands exactly on the first one, and 8,607 pixels change.
- No space between the two `<img>` tags. A space there (155 characters) puts text on the line: the images go down to y = 114, the second one moves 4px to the right, and 30,684 pixels change.
- The minus signs replace spaces in `0-75` and `-100-700`. With `px` units, `-100px -700px` needs its space, and the same picture takes 169 characters.
- The rules are nested. Written side by side, with `* *{` and `img{`, the same picture takes 158 characters.
- No space before the `#` of the border. With it, the same picture takes 155 characters.
- Nothing is closed at the end. With `}}}</STYLE>` added, the same picture takes 165 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 186 pixels differ from the target. All of them are on the round ends of the two pills, less than 1px away from the curve. The straight edges are identical.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 47,043 pixels change. Adding `px` is not enough: body is only 18px high, the images go down to y = 114, and 42,025 pixels change. The CSS Battle judge gives the official code a 100% match.
