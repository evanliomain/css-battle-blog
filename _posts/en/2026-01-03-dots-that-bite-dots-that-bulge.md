---
title: "Dots that bite, dots that bulge: a disc with two lobes in 132 characters"
ref: 2026-01-03
permalink: /2026/01/03/dots-that-bite-dots-that-bulge/
description: "How one dotted border in two colors cuts and extends the light gray disc of the January 3, 2026 CSS Battle target."
target: /assets/targets/2026-01-03.png
target_url: https://cssbattle.dev/play/U35WGq61Y1n9CJR5WgZm
colors: ["#84b9c7", "#ecebeb", "#edebeb"]
player: h_blierzt
chars: 132
score: 713.68
match: 100
code: |
  <stylE>*{border-block:dotted 25vw;color:84B9C7;*{background:radial-gradient(1q,#7662,25vw,#84B9C7)fixed;color:ECEBEB;margin:0 50-200
---

The January 3 target shows a large light gray disc on a blue-gray background. It has a round cut at the top and one at the bottom, and a round lobe on the left and on the right. H_Bliertz draws the disc with a gradient. The cuts and the lobes are dots of the same dotted border, set on html and on body: in the background color they bite the disc, in the light color they extend it.

Use **Teaching colors** to see the dots that are hidden in the background, and **Wide view** to see the ones that fall below the canvas.

{% include animations/2026-01-03.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html and body */
  border-block: dotted 25vw;    /* 100px, at the top and at the bottom */
  color: 84B9C7;                /* the color of the dots of html */
  * {                           /* body */
    background:
      radial-gradient(
        1q,                     /* a circle */
        #7662,                  /* light gray, once over white */
        25vw,                   /* 100px: the radius of the disc */
        #84B9C7                 /* the background */
      ) fixed;                  /* centered in the window */
    color: ECEBEB;              /* the color of the dots of body */
    margin: 0 50 -200           /* top, sides, bottom */
```

## How it works

### 1. Two boxes, two borders each

The `<stylE>` tag goes in head, and head is not displayed. Only html and body are. The outer `*` matches both, so both get the same border. `border-block` sets the top and the bottom borders only. `25vw` is a quarter of the width of the window: 100px.

The nested `*` needs an element inside another one: it matches body, but not html. body gets its own text color, a background and a margin. I measure:

| | x | y |
| --- | --- | --- |
| html | 0 to 400 | 0 to 300 |
| body | 50 to 350 | 100 to 400 |

body starts at y = 100, just below the top border of html. The margin of 50 on each side makes it 300px wide.

### 2. A height that comes from quirks mode

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, and body fills the height of html. html is 300px high, and its two borders take 200px: 100px are left for body. The bottom margin of -200 adds 200px to them, so body is 300px high.

The bottom border of body therefore goes from y = 300 to y = 400, outside the canvas. Only its top border shows.

### 3. A sharp disc from a gradient

`1q` is the radius of the gradient, 0.945px. A radius alone makes it a circle. The first color, `#7662`, starts at the center. `25vw`, alone between two commas, is a color hint: it says where the middle of the transition is. The last color should sit at the end of the gradient, at 0.945px, but a position can't go back before the previous one. It is pushed to 100px too.

The whole transition then takes place at the same point. The first color goes up to 100px, and the second one starts there. With `9q` instead of `1q`, no pixel changes.

### 4. The gradient goes to the canvas

html has no background, so the one of body covers the whole canvas instead of its own box. With `fixed`, the gradient is placed from the window: its center is at (200, 150). The disc goes from x = 100 to x = 300, and from y = 50 to y = 250.

`#7662` is short for `#77666622`: a translucent brownish gray, at 13%. Over the white of the page, it gives a light gray. Most pixels of the disc are `#edebeb` in my render, and the others are one level away at most. The dots of body are `#ecebeb`.

### 5. Three dots for html, two for body

A dotted border as thick as 100px gives discs 100px wide. Chrome puts one at each end of the side, and shares the space that is left. I measure:

| | dots, center in x | center in y |
| --- | --- | --- |
| html | 50, 200, 350 | 50 and 250 |
| body | 100, 300 | 150 (and 350, off canvas) |

On the 400px of html, there are three dots, 50px apart. On the 300px of body, there are two, 100px apart.

### 6. The same border, two colors

The border has no color of its own, so it takes the text color of the element.

- For html, this is `84B9C7`, the background color. The two dots in the middle cover the top and the bottom of the disc: these are the cuts. The four others are blue-gray on blue-gray, and don't show.
- For body, this is `ECEBEB`, the light color. The two dots at the top stick out of the disc by 50px, on the left and on the right: these are the lobes.

The borders are painted over the canvas, so the dots of html really cover the disc. The dots of html and those of body never overlap.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once, and only the text color changes. With the colors in the borders, `border-block:dotted 25vw#84B9C7` then `border-color:#ECEBEB`, the same picture takes 134 characters.
- `border-block` leaves the sides alone. With `border` (126 characters), html also gets a border on the left: body starts 100px further right, and the left lobe disappears. 19,341 pixels change. With `border:dotted;border-width:25vw 0`, the same picture takes 141 characters.
- `1q` makes the gradient a circle. With `circle,#7662 25vw,#84B9C7 0`, the same picture takes 138 characters.
- `#7662` is 2 characters shorter than `#ECEBEB`. With `#ECEBEB` (134 characters), 17,414 pixels change, by a single level.
- `fixed` centers the disc in the window. Without it (127 characters), the gradient is placed in the 100px between the two borders of html, and repeats up and down. 20,594 pixels change.
- The margin of -200 does two things. Without it (128 characters), body is 200px high and html 400px. The bottom dots of body show in the canvas, and those of html leave it. 19,905 pixels change.
- No space before the minus sign, in `50-200`. With a space, the same picture takes 133 characters. With `50px -200px`, it takes 137.
- `25vw` is one character shorter than `100px`, twice. With `100px`, the same picture takes 134 characters.
- No `#` in `color`: quirks mode accepts it. With both, the same picture takes 134 characters. In the gradient, the `#` is needed: without it (131 characters), the background is lost, and 58,697 pixels change.
- The rule of body is nested. With `}*>*{` instead of `;*{`, the same picture takes 134 characters. With `}body{`, it takes 135.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 142 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shape is the same as in the target. The target image is a JPEG file: its light gray is `#ebebeb`, and its pixels vary around the edges. 37,830 pixels differ from my render, but only 1,754 of them by more than 10 levels.

The page must have no doctype. With one, both `color` declarations and the margin are ignored, and 80,094 pixels change. With `px` and the `#` added, 29,113 pixels still change, because html and body no longer fill the height of the window. With `height:100px` for both as well, the picture is the same as mine again. The CSS Battle judge gives the official code a 100% match.
