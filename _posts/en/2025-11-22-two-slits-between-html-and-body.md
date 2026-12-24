---
title: "Two slits between html and body: a block and two rings in 134 characters"
ref: 2025-11-22
permalink: /2025/11/22/two-slits-between-html-and-body/
description: "How one border on html, body and two empty images draws the slotted block and the two rings of the November 22, 2025 CSS Battle target."
target: /assets/targets/2025-11-22.png
target_url: https://cssbattle.dev/play/aXis0sSssDhxuDQ6u5q6
colors: ["#328fc1", "#f5d6b4"]
player: koda_pig
chars: 134
score: 711.53
match: 100
code: |
  <img><img><style>*{background:#328FC1;border:32q solid#F5D6B4;margin:70;*{margin:20-330;*{border-radius:6cm;padding:110;margin:-140 60
---

The November 22 target shows two large beige rings on a blue background, cut in half by the left and right edges. A beige block joins them, and two thin horizontal slits run through it. koda_pig gives the same border to html, to body and to two empty images. html and body make the block, and the slits are the gaps between the two. The images make the rings.

Use **Teaching colors** to tell the boxes apart, and **Wide view** to see how far body and the rings go past the canvas.

{% include animations/2025-11-22.html lang=page.lang %}

## The code, spaced out

```css
<img><img>                      /* two images with no picture, glued together */
<style>
* {                             /* html, body and the two img */
  background: #328FC1;          /* the canvas, and the color that hides */
  border: 32q solid#F5D6B4;     /* 30px */
  margin: 70;                   /* html: 260 × 160px */
  * {                           /* body and the two img */
    margin: 20-330;             /* body: 860 × 60px */
    * {                         /* the two img */
      border-radius: 6cm;       /* more than enough for a circle */
      padding: 110;             /* 280px wide and high with the border */
      margin: -140 60           /* 0px high and 400px wide on the line */
```

## How it works

### 1. Four boxes, three levels

The browser adds html, head and body. The two images and the `<style>` tag end up in body. head and style are not displayed, so four boxes are left: html, body and the two img.

Each nested `*` goes one level deeper:

- the first one matches the four boxes;
- the second one needs a parent: it matches body and the images;
- the third one needs a parent and a grandparent: it matches the images.

So each level has its own margin, and all the boxes share the background and the border. `32q` is 30.24px, and Chrome draws it at 30px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 70 to 330 | 70 to 230 | 260 × 160px |
| body | -230 to 630 | 120 to 180 | 860 × 60px |
| first img | -140 to 140 | 10 to 290 | 280 × 280px |
| second img | 260 to 540 | 10 to 290 | 280 × 280px |

### 2. html makes the outside of the block

70px on each side leave 400 − 2 × 70 = 260px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 70 = 160px.

Its top border goes from y = 70 to y = 100, its bottom border from y = 200 to y = 230. Between them, 100px are left.

### 3. body makes the bar in the middle

In quirks mode, body fills the height of html too, minus its own margins: 100 − 2 × 20 = 60px. That is exactly the height of its two borders. They touch, and make a solid bar, from y = 120 to y = 180.

The margins of 20px at the top and at the bottom are the two slits.

On the sides, the margins are negative, so they add up: 200 + 2 × 330 = 860px. The left and right borders of body are far outside the canvas.

### 4. Two images that just fit

The images have no `src`: they have nothing to show, and no size of their own. The padding and the border give them their whole size: 2 × 110 + 2 × 30 = 280px. `6cm` is 226.77px. That is more than half of 280, so the browser reduces it, and each image is a circle. With a 30px border, it is a ring.

With 60px on each side, an image takes 60 + 280 + 60 = 400px on the line. Inside its borders, body has 860 − 60 = 800px: just enough for two. The line starts at x = -200, so the centers are at x = 0 and x = 400, on the two edges of the canvas.

### 5. Rings with no height

The images are 280px high, and they have a margin of -140px at the top and at the bottom: 280 − 2 × 140 = 0. They take no height in body, so body can stay closed. With `margin:0 60`, body is 340px high instead of 60px.

The line is at y = 150, where the two borders of body touch. The rings are centered on it: 140px above, 140px below.

### 6. The images go on top

The images are painted after the borders of html and body. Their blue background hides the bar of body inside the rings. Their size also covers the left and right borders of html entirely: when I color these in green, no pixel changes.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left ring | 0 to 140 | 10 to 290 |
| right ring | 260 to 400 | 10 to 290 |
| inside of the rings | 0 to 110, 290 to 400 | 40 to 260 |
| block | between the rings | 70 to 230 |
| slits | between the rings | 100 to 120, 180 to 200 |

The ends of the slits are curved: they are the outer edges of the rings.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The rules are nested. Side by side, with `&>*{` for body and `img{` for the images, the same picture takes 138 characters.
- The background is written once, for the canvas and for the images. With `;background:0` added for the images, the bar of body and the sides of html appear inside the rings, and 17,721 pixels change.
- `-330` sets the place of the images and the room they have. With `-329` (134 characters too), body is 2px too narrow: the second image goes to the next line, on top of the first one, and 18,269 pixels change. With `-340`, both fit, but they are 10px too far to the left, and 9,298 pixels change.
- The two tags are glued together. With a space between them (135 characters), the images no longer fit on one line, and 17,382 pixels change.
- `padding:110` gives the width and the height at once. With `width:220;height:220`, the code takes 143 characters, and 112 pixels change, all on the inner edge of the rings.
- `32q` is one character shorter than `30px`, which gives the same picture in 135 characters.
- The radius only has to be 140px or more. With `140px`, the same picture takes 136 characters. `3cm` is as short as `6cm`, but it is only 113.39px: the rings are not round any more, and 10,502 pixels change.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, `20px-330px` can no longer be glued together, a space comes back, and the same picture takes 147 characters.
- No space before the minus sign of `-330`, and none before the `#` of the border. Each of them would add one character.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 145 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,641 pixels differ from the target. All of them are on the edges of the rings, less than 1px away from the curve. The straight edges of the block and of the slits are identical.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 67,598 pixels change. Adding `px` is not enough: html is 178px high instead of 160px, the rings are 14px lower, and 24,158 pixels change. The CSS Battle judge gives the official code a 100% match.
