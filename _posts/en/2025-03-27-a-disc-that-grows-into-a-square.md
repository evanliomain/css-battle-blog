---
title: "A disc that grows into a square: a chicken head in 221 characters"
ref: 2025-03-27
permalink: /2025/03/27/a-disc-that-grows-into-a-square/
description: "How four shadows of a 10px disc and one conic gradient draw the chicken head of the March 27, 2025 CSS Battle target."
target: /assets/targets/2025-03-27.png
target_url: https://cssbattle.dev/play/o6LXD89QZyqyC0KRrJUl
colors: ["#282828", "#ffffff", "#f2a73b", "#ea3323"]
player: selenit
chars: 221
score: 648.67
match: 100
code: |
   <style>*{border-radius:50%;background:conic-gradient(from 225deg at 48q,#F2A73B 25%,#282828 0)7cm fixed;margin:77-45-97 40}&{color:EA3323;margin:33 195 257;box-shadow:0 7pc 0 69q#fff,-37q 44q,-11q 44q 0 5q,25px 44q 0 10q
---

The March 27 target shows a chicken head on a very dark gray background: a white square with rounded corners, a small dark oval eye, an orange triangle for the beak, and three red bumps of growing size for the comb. Ilya Streltsyn starts from html, a disc of only 10px. Its four shadows make the head and the comb. The white one grows so much that the disc becomes a square.

Use **Teaching colors** to tell the shapes apart, and **Wide view** to see the background tile that is copied on the left of the canvas.

{% include animations/2025-03-27.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                            /* a line of text in body */
<style>
* {                               /* html and body */
  border-radius: 50%;             /* a disc, and an oval */
  background:
    conic-gradient(
      from 225deg at 48q,         /* starts at the bottom left, tip at 45.4px */
      #F2A73B 25%,                /* a quarter turn of orange */
      #282828 0                   /* dark gray for the rest */
    )
    7cm fixed;                    /* tile of 400 × 300px, moved by 264.6px */
  margin: 77-45-97 40             /* body: 15 × 30px */
}
& {                               /* html */
  color: EA3323;                  /* #ea3323, for the last three shadows */
  margin: 33 195 257;             /* 10 × 10px */
  box-shadow:
    0 7pc 0 69q#fff,              /* the head */
    -37q 44q,                     /* left bump, 10px */
    -11q 44q 0 5q,                /* middle bump, 19.4px */
    25px 44q 0 10q                /* right bump, 28.9px */
```

## How it works

### 1. Two small boxes

The code starts with a no-break space (U+00A0). It counts as text, so it opens body, and the `<style>` tag ends up inside body. head and style are not displayed. Two boxes are left: html, and body inside it.

The page has no doctype, so it is in quirks mode. In this mode, a margin without a unit is in pixels, and html and body fill the height they are given, minus their margins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 195 to 205 | 33 to 43 | 10 × 10px |
| body | 235 to 250 | 110 to 140 | 15 × 30px |

Both rules give a margin to html: the `*` one, then the `&` one. Outside any other rule, `&` matches html, and it weighs as little as `*`. The last one written wins, so html gets `33 195 257`. It keeps the radius and the background of `*`.

The disc of html itself can't be seen: it has the same color as the canvas around it.

### 2. The disc becomes a square

`0 7pc 0 69q#fff` is the first shadow. It moves down by 7pc, or 112px, and has no blur. Its spread, `69q`, makes it 65.2px bigger on each side: 1q is a quarter of a millimeter, 0.945px. So the shadow is 10 + 2 × 65.2 = 140.4px wide, around (200, 150).

To stay a disc, it would need a radius of 70.2px. But when the spread is larger than the radius of the box, the browser does not add all of it to the radius. The idea is to keep almost sharp corners almost sharp. In Chrome 134, from March 2025, the result follows this formula, where 5 is the radius of html and 65.2 the spread:

5 + 65.2 × (1 − (1 − 5 / 65.2)³) = 18.9px

I measured the area of the shadow on a render 4 times bigger, and it gives a radius of 19px. The shadow is a square with rounded corners. On the target, the corners have a radius of 20px.

More recent versions of Chrome make an exception for discs, and the shadow stays round. See the last section.

### 3. Three red shadows

The three other shadows have no color of their own, so they take the `color` of html. It is written once, and without its `#`: quirks mode accepts it.

All three move down by `44q`, 41.6px. Their centers are at y = 79.6, just above the top of the white square.

| | center x | spread | size |
| --- | --- | --- | --- |
| left | 165 | 0 | 10px |
| middle | 189.6 | 4.7px | 19.4px |
| right | 225 | 9.4px | 28.9px |

The first shadow of a list is painted on top. The white one is first, so it hides the lower half of the three bumps.

For the middle bump, the spread is smaller than the radius, so the shadow is a full disc. For the right one it is larger: in Chrome 134, the radius is 13.5px instead of 14.4px, and the bump is a little flat.

### 4. body is the eye

body is inside html, but its margins push it out. On the sides, 10 − 40 + 45 = 15px. For the height, 10 − 77 + 97 = 30px. `50%` turns this box into an oval.

body is painted after html and its shadows, so the eye is on top of the white. Its color comes from the shared background, which is plain dark gray in this place.

The no-break space gives body a line of text. Without it, body is empty, and html is 87px high instead of 10. The eye does not move, but the four shadows of html are stretched too, and 12,035 pixels change.

### 5. The beak is cut by the edge of a tile

The gradient turns around a point at 48q, or 45.4px, from the left, in the middle of the height. It starts at 225deg, toward the bottom left. The first 25% are orange: a quarter turn, up to the top left. The orange opens to the left, with its tip on the right.

With `fixed`, the background is placed on the window and not on the boxes. One tile is 400 × 300px. Its left edge cuts the orange, 45.4px from the tip. What is left is a triangle, 90.7px high.

`7cm` moves the tile by 264.6px:

- the triangle starts at x = 264.6, under the white square, which ends at x = 270.2;
- its tip is at 264.57 + 45.35 = 309.92;
- on the left, the background repeats, and a copy of the tile fills the canvas with dark gray. The triangle of the copy goes from x = -135.4 to x = -90.1, so you never see it.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| white square | 130 to 270 | 80 to 220 | 140 × 140px |
| beak | 270 to 310 | 110 to 190 | 40 × 80px |
| eye | 235 to 250 | 110 to 140 | 15 × 30px |
| left bump | 160 to 170 | 75 to 80 | 10 × 5px |
| middle bump | 180 to 200 | 70 to 80 | 20 × 10px |
| right bump | 210 to 240 | 65 to 80 | 30 × 15px |

## Golf notes

The pixel counts below compare two renders in Chrome 134, the version that draws the square. "The same picture" means that no pixel changes, compared with the official code.

- One radius and one background serve both boxes. With the gradient for html only, and a plain `#282828` in the `*` rule for the eye, the code takes 240 characters, and 27 pixels change on the edge of the eye.
- The margin of body is in the `*` rule, and html replaces it with its own. With a separate `body` rule, the same picture takes 226 characters. With the margin of body in a nested `*`, it takes 223.
- The order of the two rules matters. With `&` first (221 characters too), html gets the margins of body, and 23,966 pixels change.
- `&` is shorter than `html`, which takes 224 characters for the same picture.
- The red is written once. With `#EA3323` in each of the three shadows and no `color`, the same picture takes 229 characters. The missing `#` saves one more: with it, 222.
- The white shadow has to be the first one. Placed last (221 characters too), it goes under the red discs, and 610 pixels change.
- `7cm` puts the edge of the tile under the head. Without it, with the tip placed directly by `at 310px`, the code takes 219 characters, but the orange goes on to the left edge of the canvas and also fills the eye: 50,464 pixels change.
- The repeated tile is useful. With `no-repeat` (231 characters), everything on the left of the tile turns white, and 60,800 pixels change.
- The `0` after `#282828` makes a sharp edge. Without it (219 characters), the orange fades to gray over the rest of the turn, and 99,059 pixels change.
- Short units: `112px` in place of `7pc` gives the same picture in 223 characters, and `45px` in place of `48q` in 222. With `265px` in place of `7cm` (223 characters), 80 pixels change, on the edges of the beak.
- In `77-45-97 40`, a minus sign is enough to start a new number. With spaces, the same picture takes 223 characters. With `px` on the seven margin values, it takes 237.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 230 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the head is not a square: the white shadow stays a full disc, 140.4px wide. More of the comb and of the beak shows around it, and 4,402 pixels differ from the target. I get the same count in Chrome 143, 151 and 160.

In Chrome 134, from March 2025, the same code draws the rounded square of the target. The animation above shows this version. 836 pixels differ, all on the edges of the shapes, less than 1.4px away. 392 of them are along the straight sides of the square: the shadow goes 0.2px past the target on each side.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored: in Chrome 134, 51,228 pixels change. Adding `px` and the `#` is not enough: html has no height, the head is 10px shorter with sharp corners, and 2,380 pixels change. The CSS Battle judge gives the official code a 100% match.
