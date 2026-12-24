---
title: "One ring every 220px: an X with two round feet in 166 characters"
ref: 2026-02-18
permalink: /2026/02/18/one-ring-every-220px/
description: "How one repeated ring, a cream frame and two dotted borders draw a red X with round feet, in the February 18, 2026 CSS Battle target."
target: /assets/targets/2026-02-18.png
target_url: https://cssbattle.dev/play/BKCI8FncJUntrcTWRTzF
colors: ["#fef6e2", "#a82828"]
player: jrojko
chars: 166
score: 682.21
match: 100
code: |
   <style>&{border:solid 5ch#FEF6E2;*{background:radial-gradient(1q,#FB22 5em,#A82828 0 130px,#FB22)0 110px;margin:194 30 0;border-inline:dotted 53q#A82828;rotate:.5deg
---

The February 18 target shows a thick red X on a cream background. It is made of two arcs: the top one opens upward and has flat ends, the bottom one opens downward and has round ends. Juraj Rojko draws a single ring, in a background tile that repeats every 220px. A cream frame hides half of each ring, and two dots make the round feet.

With **Wide view**, you can see the rings go on outside the canvas. With **Teaching colors**, the frame, the two tiles and body each have their own color.

{% include animations/2026-02-18.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<style>                       /* a real no-break space: 1 character */
& {                                 /* html */
  border: solid 5ch#FEF6E2;         /* a 40px cream frame */
  * {                               /* head, body, style */
    background:
      radial-gradient(
        1q,                         /* a circle, so the ring is round */
        #FB22 5em,                  /* cream up to 80px */
        #A82828 0 130px,            /* red from 80 to 130px */
        #FB22                       /* then cream again */
      )
      0 110px;                      /* half a tile down */
    margin: 194 30 0;               /* body: 260 × 26px */
    border-inline: dotted 53q#A82828; /* one 50px dot on each side */
    rotate: .5deg                   /* the right foot is lower */
```

## How it works

### 1. A cream frame

`&`, at the top level, is html. `5ch` is 40px in the default font. In quirks mode, html fills the height of the page, so its border runs along the four edges of the canvas. Inside, there are 400 - 2 × 40 = 320px across and 300 - 2 × 40 = 220px down, from (40, 40) to (360, 260).

### 2. A ring in each tile

html has no background, so the background of body goes to the canvas. It is not painted in body's own box. Its tiles are placed from html's box, inside the border: one tile is 320 × 220px.

The gradient is a circle around the center of the tile:

- `#FB22 5em` is cream up to 80px.
- `#A82828 0 130px` is red. Its `0` can't go back before 80px, so the red starts sharply at 80px. It stops at 130px.
- The last `#FB22` has no position, so it is at 100% of the radius. The radius is `1q`, less than 1px. That is before 130px, so this stop moves to 130px too, and the edge is sharp again.

The ring is 50px thick and 260px across. The tile is only 220px tall, so the ring is cut flat at the top and at the bottom.

### 3. Half a tile down

`0 110px` moves the tiles down by half their height. One ring now has its center at y = 40 + 110 + 110 = 260. Backgrounds repeat, so the ring above has its center at y = 260 - 220 = 40.

The two rings are cut flat where they meet, at y = 150. Both cuts are 138.6px wide there, so they fit together: that is the middle of the X.

### 4. The frame hides the rest

html's border is painted over the background of the canvas. It covers the top ring above y = 40 and the bottom ring below y = 260: half of each ring is left. The tiles also repeat to the left and to the right. Their rings come 10px into the canvas on each side, and the frame hides them too.

`#FB22` is an orange with an opacity of 2 out of 15. Over the white of the page, it gives `#fff6e2` in my Chrome, to within 1 per channel. The frame is `#FEF6E2`, so the edge between them does not show.

### 5. What the no-break space does

`margin:194 30 0` puts body at the bottom of the frame. It is 320 - 2 × 30 = 260px wide and 220 - 194 = 26px tall, from (70, 234) to (330, 260).

A no-break space is not white space for the HTML parser. It opens body and stays there as a line of text. You can't see it, but body is not empty anymore.

Without it, body keeps its place and its size, but html grows by body's top margin: 300 + 194 = 494px tall. The tiles then grow to 414px, and the lower ring has its center at y = 357. The X is gone.

### 6. One dot per side

`53q` is 50.08px, and Chrome draws the border 50px wide. The dots of a dotted border are as wide as the border, so they are 50px too. Each side of body is only 26px tall. Chrome puts one dot there, and draws it in full: it starts at the top of body, at y = 234, and ends at y = 284, 24px below body.

body is painted over html's border, so the dots show on the frame. Their upper part is red on the red ring. Their lower part rounds the two feet.

### 7. Half a degree

The target is not quite symmetrical: the left foot ends at y = 283, and the right one at y = 285. `rotate:.5deg` turns body around its center, (200, 247). The centers of the dots are 105px away on each side, and 105 × sin(0.5°) = 0.9px. The left dot goes up by 0.9px, and the right dot goes down by 0.9px.

The background is on the canvas, so it does not turn with body.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One gradient for two arcs. With `no-repeat` after `0 110px` (176 characters), only the bottom arc is left, and 35,200 pixels change.
- The position makes the X. Without `0 110px` (159 characters), one ring is in the middle of the canvas, and 33,883 pixels change.
- `1q` is a very short way to ask for a circle. Without `1q,` (163 characters), the gradient is an ellipse, and 38,186 pixels change. With `circle,` (170 characters), the radius is 194px: the red fades slowly from 130 to 194px, and 21,034 pixels change.
- The `0` in `#A82828 0 130px` makes the sharp inner edge. Without it (164 characters), the cream fades into the red, and 26,184 pixels change. With two separate stops, `#A82828 0,#A82828 130px`, the same picture takes 174 characters.
- `#FB22` is 2 characters shorter than `#FEF6E2`, and it is there twice. With the opaque color, it is 170 characters, and the picture is the same to within 1 per channel.
- The no-break space costs one character. Without it (165 characters), 40,953 pixels change. A plain space (166 characters) is dropped by the parser, and the same 40,953 pixels change. A letter `a` keeps html at 300px, but it shows: 45 pixels change.
- The dots are needed for the feet. Without `border-inline:dotted 53q#A82828;` (134 characters), the X has flat ends at the bottom, and 1,921 pixels change.
- `border-inline` sets the two sides at once. With `border:dotted#A82828;border-width:0 53q`, the same picture takes 174 characters.
- `53q` is one character shorter than `50px`. `52q` gives a 49px border, and 261 pixels change. `54q` gives 51px, and 286 pixels change.
- The rotation costs 13 characters for 2px. Without `;rotate:.5deg` (153 characters), the two feet end at the same height, and 236 pixels change. With `1deg` (165 characters), they are too far apart, and 226 pixels change.
- `5ch` is one character shorter than `40px`, and `5em` one shorter than `80px`. Each of these takes 167 characters for the same picture.
- In quirks mode, margins need no unit. With `194px 30px 0`, the same picture takes 170 characters.
- `*` is 3 characters shorter than `body`. With `}body{` instead of `;*{`, the same picture takes 169 characters.
- No space is needed before a `#` or after a `)`. With the three spaces, the same picture takes 169 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 176 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are in the right place, but 681 pixels differ from the target, with the same rule as in the golf notes. They are all less than 1px from a curved edge. On my render, the edges of the rings go straight from cream to red, while the target has mixed colors along them. The straight edges at the top are the same. The CSS Battle judge gives the official code a 100% match.
