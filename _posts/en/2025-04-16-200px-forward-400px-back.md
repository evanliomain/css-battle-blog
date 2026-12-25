---
title: "200px forward, 400px back: a frame crossed by two bars in 130 characters"
ref: 2025-04-16
permalink: /2025/04/16/200px-forward-400px-back/
description: "How body and two empty images, with one shared border and a negative right margin, draw the frame and the two bars of the April 16, 2025 CSS Battle target."
target: /assets/targets/2025-04-16.png
target_url: https://cssbattle.dev/play/5kFsFTUvk89nukHlfneb
colors: ["#4fc1ad", "#4c455b"]
player: underdude
chars: 130
score: 715.87
match: 100
code: |
  <img><img><style>* *{background:#4FC1AD;border:5ch solid#4C455B;margin:50 20;*{border-width:120 0;padding:20;margin:-160-400 0 200
---

The April 16 target shows a thick dark purple frame on a turquoise background. Two dark vertical bars start at the top edge of the canvas and go down to the bottom of the frame. Where each bar crosses the top of the frame, there is a turquoise square. Janne Ala-Äijälä draws the frame with body, and each bar with an empty image, square included. The two images have the same margins. A right margin of -400px takes the line back to the left, and the second image lands in the right place.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to follow the line outside the canvas.

{% include animations/2025-04-16.html lang=page.lang %}

## The code, spaced out

```css
<img><img>                      /* two images without src, in body */
<style>
* * {                           /* body, img, but not html */
  background: #4FC1AD;          /* the canvas and the squares */
  border: 5ch solid#4C455B;     /* 40px in my Chrome */
  margin: 50 20;                /* body: 360 × 200px */
  * {                           /* img */
    border-width: 120 0;        /* nothing on the sides */
    padding: 20;                /* a 40 × 40px square */
    margin: -160-400 0 200      /* top, right, bottom, left */
```

## How it works

### 1. Three boxes, two rules

The browser adds html, head and body. The two images and the `<style>` tag end up side by side in body. head and style are not displayed, so three boxes are drawn: body and the two images. html is there too, but it has no style of its own.

- `* *` matches an element inside another one. That is body and the images, but not html.
- The nested `*` matches an element inside one of those. That is the images, but not body.

So the images get both rules. The nested one comes last, so its `border-width` and its `margin` win. The background, the style and the color of the border stay.

| | background | border | padding | margin |
| --- | --- | --- | --- | --- |
| body | `#4FC1AD` | `5ch` on every side | | `50 20` |
| each img | `#4FC1AD` | `120 0` | `20` | `-160-400 0 200` |

### 2. body makes the frame

20px on each side leave 400 − 2 × 20 = 360px. The page has no doctype, so it is in quirks mode. There, body fills the height of the window, minus its margins: 300 − 2 × 50 = 200px. A margin without a unit is in pixels.

`5ch` is five times the width of a 0. In my Chrome, that is 40px. Inside the borders, 280 × 120px are left, from x = 60 to x = 340 and from y = 90 to y = 210.

html has no background, so the one of body goes to the whole canvas.

### 3. An empty image becomes a bar

An image without `src` measures 0 × 0 in my Chrome. Only its padding and its borders give it a size:

- `padding:20` makes a 40 × 40px square, filled by the background;
- `border-width:120 0` adds 120px at the top and at the bottom, and nothing on the sides.

Each image is a bar of 40 × 280px: 120px dark, 40px turquoise, 120px dark. The square is not a hole. It is painted over the border of body.

### 4. A bar that only counts for 120px

The images are inline, like letters: they sit on a line. This line starts at the top of the inside of body, at y = 90. With its margin of -160px, an image only takes 280 − 160 = 120px of height, so the line is 120px high. That is exactly the height that body has inside, so the frame does not stretch.

The bottom of the images is on the baseline, at y = 210. They stick out at the top, up to y = -70:

| | y | |
| --- | --- | --- |
| top border | -70 to 50 | the canvas cuts the first 70px |
| square | 50 to 90 | right on the top side of the frame |
| bottom border | 90 to 210 | stops where the bottom side starts |

The bottom of the bar and the bottom side of the frame have the same color, so they join.

### 5. Forward, then back

On the line, each image starts where the previous one ends, margins included.

- The line starts at x = 60. The left margin adds 200px, so the first image goes from x = 260 to x = 300.
- Its right margin is -400px. The line goes on from 300 − 400 = -100.
- The second image adds its own 200px. It goes from x = 100 to x = 140.

In all, each image moves the line by 200 + 40 − 400 = -160px. The second image is to the left of the first one.

This also keeps both images on one line. To place them from left to right, 160px apart, `-160 80 0 40` would do: each image would take 40 + 40 + 80 = 160px. But two of them need 320px, and body only has 280px inside. The second image goes to a second line. With a negative total, the line never gets too long.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| frame | 20 to 380 | 50 to 250 | 360 × 200px |
| inside of the frame | 60 to 340 | 90 to 210 | 280 × 120px |
| left bar | 100 to 140 | 0 to 210 | 40 × 210px |
| right bar | 260 to 300 | 0 to 210 | 40 × 210px |
| square in each bar | the same | 50 to 90 | 40 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `* *` leaves html out for two characters. With a single `*` (128 characters), html becomes the frame, body becomes a bar, and 42,400 pixels change.
- One background and one border are enough for the three boxes. With `body` in place of `* *`, they have to be written again for the images, and the same picture takes 170 characters.
- `border-width:120 0` keeps the color and the style of the border. `border-inline:0` is three characters shorter, but the borders at the top and at the bottom stay at 40px: the bars are too short, and 13,600 pixels change.
- The top border goes 70px past the canvas, which costs nothing. With `50 0 120` and a top margin of -90px, nothing sticks out, and the same picture takes 132 characters.
- With `-160 80 0 40` (128 characters), the second image goes to a second line, and 27,200 pixels change. With `white-space:pre` on body as well, both images stay on one line, and the same picture takes 144 characters.
- Without the -160px, `0-400 0 200` (127 characters), the frame stretches down to y = 410, and 26,400 pixels change.
- No space between the two images. With one (131 characters), the second image moves by 4px to the right, the frame is 4px taller, and 4,240 pixels change.
- The rules are nested. Written side by side, with `img{` for the second one, the same picture takes 132 characters.
- `5ch` is one character shorter than `40px` or `10vw`: with either of them, the same picture takes 131 characters.
- The margins, the padding and the border widths have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 145 characters.
- No space before the `#` of the border, nor before the minus sign of `-400`. With either of them, the same picture takes 131 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 140 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target.

The page must have no doctype. With one, the values without a unit are ignored, and 56,944 pixels change. Adding `px` is not enough: the line is then 124px high instead of 120px, the frame stops at y = 254, and 2,560 pixels change. The CSS Battle judge gives the official code a 100% match.
