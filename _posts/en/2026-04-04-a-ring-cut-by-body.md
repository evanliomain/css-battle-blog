---
title: "A ring cut by body, three stretched images: a trident in 157 characters"
ref: 2026-04-04
permalink: /2026/04/04/a-ring-cut-by-body/
description: "How the border of html, a body in the canvas color and three empty images draw a yellow trident in the April 4, 2026 CSS Battle target."
target: /assets/targets/2026-04-04.png
target_url: https://cssbattle.dev/play/cDHiqYdfqsqEKrOOYqcD
colors: ["#1b1d36", "#f0cd48"]
player: emohdaziz
chars: 157
score: 689.58
match: 100
code: |
  <img><img><img><style>*{background:#1b1d36}&{border-radius:2in;margin:5%60 150}&,img{border:5ch solid#f0cd48;*{margin:-76%40;*{margin:312-220-8 80;scale:.5 3
---

The April 4 target looks like a yellow trident on a dark blue canvas: two half rings at the top, and three columns that go off the bottom. Mohamed Ali draws the rings with the border of html, then hides its middle behind body. The columns are three empty images: only their borders show, squeezed in width and stretched in height.

Use **Wide view** to see body and the columns go past the canvas. With **Teaching colors**, body becomes visible and each image gets its own color.

{% include animations/2026-04-04.html lang=page.lang %}

## The code, spaced out

```css
<img><img><img>
<style>
* { background: #1b1d36 }        /* the canvas, and body in the same color */
& {                              /* html */
  border-radius: 2in;            /* round ends */
  margin: 5% 60 150;             /* 280px wide, 20px from the top */
}
&, img {
  border: 5ch solid #f0cd48;     /* 40px of yellow */
  * {                            /* body */
    margin: -76% 40;             /* 152px past html, above and below */
    * {                          /* the three images */
      margin: 312 -220 -8 80;    /* from right to left, 60px apart */
      scale: .5 3                /* half as wide, three times taller */
      /* the end of the code closes the rest */
```

## How it works

### 1. Who gets which rule

`&` is html here, because the rule is not inside another one. The border goes to html and to the three images. Then come two nested `*`.

An image has no children, so only html counts for these two `*`. The first `*` matches everything inside html, and the second one everything inside that. I read the styles back in Chrome: body gets `-76% 40`, and the images get `312 -220 -8 80`. The images match both rules, and the last one wins. `<head>` and `<style>` get margins too, but they are not displayed.

### 2. html is a ring

CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px. The side margins of `60` leave 400 − 2 × 60 = 280px. The top margin is 5% of 400px: 20px. `5ch` is five times the width of a zero: 40px in my Chrome.

The box of html is 280 × 160. A radius of `2in` is 192px, but two of them do not fit in 160px. The browser reduces the radius to 80px. The ends become half circles, with a radius of 80px outside and 40px inside.

### 3. body hides the middle

body has the same background as the canvas. Its side margins of `40` leave 120px of the 200px inside html: from x = 140 to 260. Its height goes from y = −92 to 292. In that band, it covers the border of html, at the top and at the bottom. Two half rings are left.

### 4. Three images, from right to left

An `<img>` without a source has no content here: 0 × 0. With a 40px border on each side, it is a full yellow square of 80 × 80.

On the line, an image takes its left margin, its width and its right margin: 80 + 80 − 220 = −60px. So each image starts 60px to the left of the one before: x = 220, 160 and 100. The first image in the code is the one on the right.

### 5. The images set the height of html

The line is 312 + 80 − 8 = 384px high, and so is body. A percentage in a margin is computed on the width, even at the top and the bottom. `-76%` is 76% of the 200px inside html: −152px.

These two negative margins are taken off the height: 384 − 2 × 152 = 80px inside html. With the two borders, that is the 160px of the ring. The margin also moves body up: it starts at 60 − 152 = −92, and the images at −92 + 312 = 220.

### 6. The scale turns squares into columns

`scale:.5 3` works around the center of each image and moves nothing else. The width goes from 80 to 40px: the columns go from x = 120 to 160, 180 to 220, and 240 to 280.

The height goes from 80 to 240px, around y = 260: from y = 140 to 380. The borders are stretched with the box: 20px on the left and right, 120px at the top and bottom. The columns start exactly at the inner edge of the ring. The two outer ones cover the ends that body cut at x = 140 and x = 260.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One border for two shapes. `,img` costs four characters. Without it (153 characters), the images have no border and disappear, html is only 130px high, and 25,384 pixels change.
- The nesting avoids repeating the selectors. With separate rules, `* *{…}` for body and `img{…}` for the images, the code has 161 characters and the picture is the same.
- `*` is two characters shorter than `img`, and three shorter than `body`. With `img` for the last rule, the code has 159 characters. With `body` for the one before, it has 160. The picture is the same.
- `*{background:…}` colors the canvas and body together. With the background moved into the rule of html (155 characters), body is transparent: the ring is whole again, and 6,400 pixels change.
- The scale is worth its 11 characters. Without `;scale:.5 3` (146 characters), the three squares make one block 200px wide, and 14,456 pixels change. With `.5` alone (155 characters), they are three squares of 40 × 40, and 12,856 pixels change.
- The `%` of `-76%` is also the separator. With `-152 40` (158 characters), the picture is the same.
- `5%` works the same way: `20 60 150` gives 158 characters and the same picture.
- The minus signs separate too. `312-220-8 80` needs only one space.
- The `-8` makes the line shorter and does not move the images. With `0` in its place (157 characters), html is 8px taller, and 2,072 pixels change.
- The bottom margin stops html from filling the page. In quirks mode, html is at least as high as the page minus its margins: here 300 − 20 − 150 = 130px, less than the 160px it needs. Without the `150` (153 characters), html is 260px high, and 16,413 pixels change. With `99` (156 characters), it is 181px high, and 4,247 pixels change. `120` has the same length and gives the same picture.
- `2in` is one character shorter than `99px`. With `99px` (158 characters), the picture is the same: any radius of 80px or more is reduced to 80.
- `5ch` is one character shorter than `40px`. The longer spelling gives 158 characters and the same picture.
- `&` is three characters shorter than `html`. With `html` in both places (163 characters), the picture is the same.
- The end of the code closes everything. With `}}}</style>` (168 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code puts every straight edge where the target has it. Only the smoothing of the curves is different: 664 pixels differ from the target by more than 8 in one channel, all of them less than 1px away from the circles of the rings. The CSS Battle judge gives the official code a 100% match.
