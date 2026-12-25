---
title: "Each ray carries the next: a rising sun in 154 characters"
ref: 2025-01-30
permalink: /2025/01/30/each-ray-carries-the-next/
description: "How one radial gradient and one offset, repeated in nested boxes, draw the disc and the five rays of the January 30, 2025 CSS Battle target."
target: /assets/targets/2025-01-30.png
target_url: https://cssbattle.dev/play/uUo13cMDS9qDCdCycKSd
colors: ["#4b4d88", "#5aed9c"]
player: 7R9WlalkmnObnjX3U0aolPmO0vO2
chars: 154
score: 692.17
match: 100
code: |
  <dl><dl><dl><p><style>*{background:radial-gradient(1q,#4B4D88,53q,#5AED9C);*{width:60;height:30;margin:135 266;border-radius:2in;*{offset:3%-176%ray(45deg
---

The January 30 target shows an indigo disc on a mint green background. Five indigo pills stand around its upper half, like the rays of a rising sun. VerenaBerg nests the five pills in one another. Each one is placed and turned from the one that holds it, and all of them go around the center of the disc. A single gradient colors everything.

Use **Teaching colors** to tell the five pills apart.

{% include animations/2025-01-30.html lang=page.lang %}

## The code, spaced out

```css
<dl><dl><dl><p>                /* four boxes, one inside the other */
<style>
* {                            /* html and everything inside */
  background:
    radial-gradient(
      1q,                      /* a tiny circle */
      #4B4D88,                 /* indigo from the center */
      53q,                     /* a hint: up to 50.1px */
      #5AED9C                  /* mint green beyond */
    );
  * {                          /* body, the three dl and p */
    width: 60;
    height: 30;
    margin: 135 266;           /* places body, the first pill */
    border-radius: 2in;        /* round ends */
    * {                        /* the three dl and p, not body */
      offset:
        3%-176%                /* a point above the parent */
        ray(45deg              /* and an eighth of a turn */
```

## How it works

### 1. Six boxes in a chain

The browser adds html, head and body. A dl can hold another dl, so the three dl go one inside the other. The p goes into the last dl, and the `<style>` tag into the p. head and style are not displayed. Six boxes are left: html › body › dl › dl › dl › p.

The three `*` are nested, and each one starts one level lower:

- the first one matches everything, html too: the background;
- the second one needs a parent: body and everything below get the size, the margins and the round corners;
- the third one needs two levels above: the three dl and p get the `offset`.

So html makes the disc, and the five other boxes make the five pills.

### 2. The disc

`53q` stands alone between two commas. This is a color hint: it tells where the middle of the mix between two colors falls. The mint green has no position, so it goes to 100%, the end of the circle of `1q`. That is less than 1px, so it moves up to the hint. The middle of the mix is then at its very end. Nothing is mixed: the indigo stays flat up to 53q, or 50.1px, then the mint green starts.

html is 400 × 300px, the whole canvas, and the gradient is centered in it. The center of the disc is at (200, 150).

### 3. The same disc, cut to a pill

The page has no doctype, so it is in quirks mode, and `60`, `30` and `135 266` are read as pixels. body goes from x = 266 to 326 and from y = 135 to 165. Its center is at (296, 150), level with the center of the disc.

body has the same gradient, so the same disc of 50.1px around its own center. But its corners are only √(30² + 15²) = 33.5px from there. The mint green starts outside the box: body is indigo all over. The same goes for the four boxes below.

`2in` is 192px, far too much for a box 30px high. The browser brings it down to 15px, and the ends are half circles.

### 4. A point, then a direction

In `3%-176%ray(45deg`, there are two things.

`3%-176%` is the `offset-position`, the point where the ray starts. It is counted from the top left corner of the parent. The parent is 60 × 30px, so it is 1.8px to the right and 52.8px above. The center of the box goes to this point. For the first dl, that is (266 + 1.8, 135 − 52.8) = (267.8, 82.2).

`ray(45deg)` is a direction, counted clockwise from straight up. It points up and to the right. By default, a box lines up with its path. An unturned box points to the right, which is 90°. So it turns by 45° − 90° = -45°, an eighth of a turn to the left.

There is no distance, so it is 0: the box stays at the start of the ray.

### 5. The pivot

The center of body is 96px to the right of the center of the disc. After its turn, the first dl points up and to the right. Going 96px back along its axis means 67.9px to the left and 67.9px down:

(267.8 − 67.9, 82.2 + 67.9) = (199.9, 150.1)

This is the center of the disc again. So moving the box and turning it amounts to a single rotation, around the disc.

By my calculation, the exact values would be 3.14% and -176.27%. With 3% and -176%, the pivot is at (200.06, 150.14).

### 6. The turns add up

The second dl is placed from the first one, which is already turned. "Above" now means above and to the left. The same line of code makes the same step, 45° further around the disc. Here is what I measure:

| box | center | total turn | pill |
| --- | --- | --- | --- |
| body | (296, 150) | 0° | right |
| first dl | (267.80, 82.20) | -45° | upper right |
| second dl | (199.92, 54.20) | -90° | top |
| third dl | (132.12, 82.40) | -135° | upper left |
| p | (104.12, 150.28) | -180° | left |

The small error on the pivot grows with each box: 0.12, 0.22, 0.28, then 0.30px away from the perfect circle.

### 7. Margins that no longer matter

The three dl and p have `margin:135 266` too. The top margins merge with the one of body, so they don't push it down. The `offset` starts from the parent, wherever the margins put the box. With `margin:0 9` on these four boxes, no pixel changes.

### 8. Against the target

| | computed | on the target |
| --- | --- | --- |
| disc | x = 149.9 to 250.1 | x = 150 to 250 |
| right pill | x = 266 to 326 | x = 266 to 326 |
| top pill | x = 184.9 to 214.9 | x = 185 to 215 |
| top pill | y = 24.2 to 84.2 | y = 24 to 84 |
| left pill | x = 74.1 to 134.1 | x = 74 to 134 |
| left pill | y = 135.3 to 165.3 | y = 135 to 165 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `offset` does the moving and the turning. With `margin:0;rotate:-45deg;transform-origin:-66px` instead, the pivot is exactly on the center of the disc, but the code takes 176 characters. 773 pixels change, all on the edges.
- `3%-176%` needs no space, neither in the middle nor at the end. With the two spaces, the same picture takes 156 characters. In pixels, `1.8px -52.8px ray(45deg` gives the same picture in 161 characters.
- The 3% counts. With `0-176%` (153 characters), the pivot moves, and 2,280 pixels change.
- Without the position (147 characters), all the boxes go to the center of body, and 8,015 pixels change.
- Without the third `*{` (152 characters), body gets the `offset` too. All the pills leave the canvas, and 8,425 pixels change.
- dl is short, and it can hold itself. With `<p><p><p><p>` (151 characters), each p closes the previous one. The four boxes follow each other in body, they all land on the upper right pill, and 5,250 pixels change.
- p comes last, because its tag is one letter shorter. With a fourth dl instead, the same picture takes 155 characters.
- `ul` is as short as `dl`, but it comes with a padding of 40px on the left. The boxes are 100px wide, and 11,524 pixels change.
- The gradient is shared. With a plain `background:#4B4D88` added for the pills, the code takes 173 characters. 707 pixels change, by 2 levels out of 255 at most.
- `1q` is shorter than `circle`, and the last color needs no position. With `circle,#4B4D88 53q,#5AED9C 0`, the same picture takes 160 characters.
- The hint saves nothing: `#4B4D88 53q` has the same length, and gives the same picture.
- `53q` is one character shorter than `50px`. With `50px`, 16 pixels change on the edge of the disc.
- `2in` is one character shorter than `15px`, for the same picture. With `50%` (154 characters too), the pills are ellipses, and 1,809 pixels change.
- The rules are nested. With `*{`, `* *{` and `* * *{` side by side, the same picture takes 160 characters.
- The sizes and the margins have no unit. With `px`, the same picture takes 162 characters.
- Nothing is closed at the end. With `)}}}</style>` added, the same picture takes 166 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,000 pixels differ from the target. All of them are on the edges of the shapes, less than 1px away. Part of it comes from the pivot: the left pill is 0.28px too low, and its top and bottom edges are a little blurred. The rest is on the curves and the slopes.

The page must have no doctype. With one, the sizes and the margins without a unit are ignored, and 26,763 pixels change. With `px` added too, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
