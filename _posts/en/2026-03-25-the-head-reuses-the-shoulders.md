---
title: "The head reuses the shoulders: a person in 170 characters"
ref: 2026-03-25
permalink: /2026/03/25/the-head-reuses-the-shoulders/
description: "How a single background rule, shared by html and body, draws the March 25, 2026 CSS Battle target, a yellow person on purple."
target: /assets/targets/2026-03-25.png
target_url: https://cssbattle.dev/play/F5lhes5XQHEhVUqB5Qsi
colors: ["#7a60a1", "#f5db78"]
player: arraven
chars: 170
score: 679.14
match: 100
code: |
  <style>*{background:conic-gradient(at 5vw,#0000 75%,#7A60A1 0)25vw 70vh/45vw,radial-gradient(1q at bottom,#F5DB78 35vw,#7A60A1)0-5ch;*{margin:40 155 190;border-radius:1in
---

The March 25 target shows a yellow person on a purple canvas: a rounded head, and a big half disc for the shoulders, with two small purple slits at the bottom. Arraven gives the same backgrounds to html and to body. On html, they draw the shoulders and the slits. On body, a small box with round corners, they only show yellow: this is the head.

Use **Wide view** to see the tiles of the backgrounds go past the canvas, and **Teaching colors** to tell the layers apart.

{% include animations/2026-03-25.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                         /* html and body */
  background:
    conic-gradient(at 5vw,                  /* on top: the slits */
      #0000 75%, #7A60A1 0)
      25vw 70vh / 45vw,                     /* position / tile width */
    radial-gradient(1q at bottom,           /* below: the half disc */
      #F5DB78 35vw, #7A60A1)
      0 -5ch;                               /* 40px higher */
  * {                                       /* body, not html */
    margin: 40 155 190;                     /* top, sides, bottom */
    border-radius: 1in
```

## How it works

### 1. One rule, two boxes

The first `*` matches every element. Only two of them have a box on the page: html and body. Both get the same two backgrounds.

The second `*` is nested in the first, so it means "any element inside another one". html is inside nothing: it gets no margin and no round corners. It stays a 400 × 300px box, as big as the canvas.

When html has a background, that background paints the whole canvas, and body keeps its own one inside its own box. So the same rule is painted twice, in two boxes of different sizes.

### 2. The half disc

In `radial-gradient(1q at bottom,…)`, the circle is centered at the middle of the bottom edge, and its radius is 1q: 0.945px.

- The yellow has a stop at `35vw`, which is 140px. A stop can go far past the radius.
- The purple has no position. As the last color, it should sit at 100% of the radius, at 0.945px. But a stop can't come before the previous one, so it is pushed to 140px too.

Both colors meet at the same place, so the edge is sharp. After the last stop, the last color goes on: everything else is purple. On html, the tile is 400 × 300px, and the circle is cut by its bottom edge. That leaves a half disc 280px wide.

### 3. 40px higher

`0-5ch` is two values, because the minus sign starts a new number: 0 on the x axis, −5ch on the y axis. In the default font of my Chrome, 1ch is 8px, so the layer moves up by 40px. The half disc goes from y = 120 to 260.

The background repeats, so a second copy starts at y = 260. Its half disc only begins 160px lower, out of the canvas. The 40px at the bottom are the purple of this copy. I checked with `no-repeat`: they become white.

### 4. The two slits

The conic gradient is the first in the list, so it is painted on top. Its tile is `45vw` wide, 180px. The height is not given, so it is the height of the box: 300px on html.

`at 5vw` puts its center 20px from the left. The other axis isn't given, so it is the middle: 150px. The colors turn clockwise from the top. `#0000 75%` leaves three quarters transparent. The last quarter, at the top left, is purple: a corner 20px wide and 150px tall.

The position `25vw 70vh` puts a tile at x = 100, y = 210. The next one is 180px further, at x = 280. This gives two purple bars, from x = 100 to 120 and from x = 280 to 300. They start at y = 210 and end below the canvas, but only the part over the yellow shows: 50px, down to y = 260.

The row of tiles above has the same purple corners, from y = −90 to 60. Around them, the radial layer is purple too, so they don't show.

### 5. The head

CSS Battle pages have no doctype, so they are in quirks mode. There, a margin without a unit is in px, and an empty body stretches to fill the height of the page. The margins leave a box 400 − 2 × 155 = 90px wide and 300 − 40 − 190 = 70px tall, at (155, 40).

The backgrounds start again in this box, with their own tiles:

- The radial tile is now 90 × 70px, but the yellow still goes up to 140px from the center. The furthest corner of a tile is 83px away. So every tile is all yellow, and the shift of 40px changes nothing.
- The conic tile is still 180px wide, and starts 100px from the left of body. The purple corners go from 100 to 120px, and from −80 to −60px. The box goes from 0 to 90px, so none of them is painted. I checked by coloring the two parts of the gradient: only the transparent one is in the box.

### 6. The round corners

`1in` is 96px. Two radii of 96px need 192px on each side, and the box is 90 × 70px. The browser shrinks all the radii by the same factor until they fit. The height decides: 70 / 192, which gives 35px. The left and right sides become half circles, with 20px of flat edge between them at the top and at the bottom.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One rule for two boxes: the head needs no color and no background of its own. If only html has the backgrounds, with `html{` in place of the first `*{` (173 characters), the head is gone, and 5,318 pixels change.
- The nested `*{` is shorter than a rule for body. With `}body{` in place of `;*{`, the same picture takes 173 characters.
- `1q` does two jobs. It makes a circle, and it is so small that the last purple needs no position. With `circle` and a ` 0` after the purple, the same picture takes 176 characters. With neither the `1q` nor the ` 0` (167 characters), the gradient is a big ellipse with a soft fade, and 79,792 pixels change.
- In the conic gradient, the ` 0` is needed. Without it (168 characters), the purple fades in, and 640 pixels change.
- `45vw` keeps the same width in both boxes. `45%` is one character shorter (169), and it is also 180px on html. But on body it is 40.5px: two purple bars cross the top half of the head, and 1,344 pixels change.
- Without `/45vw` (165 characters), the tile is as wide as the box. The right slit is gone, a purple bar shows on the head, and 1,626 pixels change.
- `25vw` can't be `25%` either (169 characters). In a position, a percentage applies to the space left by the tile: 25% of 400 − 180 is 55px. The slits move to x = 55 and x = 235, and 3,598 pixels change.
- The order of the layers matters. With the radial gradient first, the length is the same, but it hides the slits, and 2,000 pixels change.
- `5vw`, `25vw`, `45vw`, `35vw`, `70vh` and `-5ch` are each one character shorter than their value in px. With `20px`, `100px`, `180px`, `140px`, `210px` or `-40px`, the same picture takes 171 characters each time.
- `1in` is shorter than `35px`, which gives the same picture in 171. `50%` is as short as `1in`, but it makes an ellipse, and 505 pixels change.
- `#0000` is transparent in 5 characters. With `transparent`, the same picture takes 176.
- No space is needed after `)` or before a minus sign. With `) 25vw` or `0 -5ch`, the same picture takes 171 characters each time.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 180 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target, with the same flat colors, and the slits are in the same place. 392 pixels differ from the target by more than 8 in one channel, up to 123, and all of them are within 0.56px of the edge of the head or of the round edge of the shoulders. The CSS Battle judge gives the official code a 100% match.
