---
title: "Empty boxes, thick borders: a bar and four leaves in 152 characters"
ref: 2026-02-10
permalink: /2026/02/10/empty-boxes-thick-borders/
description: "How three empty boxes and two shadows draw a green rectangle and its four leaves in the February 10, 2026 CSS Battle target."
target: /assets/targets/2026-02-10.png
target_url: https://cssbattle.dev/play/V1lvuRyEGgnmtGjnfZ5v
colors: ["#f6e49c", "#2f5c24"]
player: levito
chars: 152
score: 693.95
match: 100
code: |
  <p><p><style>*{margin:55 45;*{border:5ch solid;color:2F5C24;background:#EC48;*{margin:40 180-280;border-radius:0 1in;box-shadow:-75vw -40vw;+*{scale:1-1
---

The February 10 target shows a dark green rectangle on a pale yellow background, with a green leaf at each of its four corners. Veit Lehmann draws it with three empty boxes. The rectangle is the border of body. The two leaves on the right are the borders of two empty p, and their shadows are the two leaves on the left.

With **Teaching colors**, each box and each shadow gets its own color. **Wide view** shows a shadow that starts above the canvas.

{% include animations/2026-02-10.html lang=page.lang %}

## The code, spaced out

```css
<p><p>
<style>
* {                          /* every element */
  margin: 55 45;             /* used by html and body */
  * {                        /* body and the two p */
    border: 5ch solid;       /* 40px */
    color: 2F5C24;           /* also the border and shadow color */
    background: #EC48;       /* see-through yellow, for the canvas */
    * {                      /* the two p */
      margin: 40 180 -280;   /* top, sides, bottom */
      border-radius: 0 1in;  /* two round corners */
      box-shadow: -75vw -40vw; /* 300px left, 160px up */
      + * {                  /* the second p */
        scale: 1 -1          /* upside down */
```

## How it works

### 1. A margin counted twice

The first `*` matches every element, so html and body both get `margin:55 45`. CSS Battle pages have no doctype, so they are in quirks mode: a number without a unit is in px, and html and body fill the height they are given.

- html is 400 - 2 × 45 = 310px wide and 300 - 2 × 55 = 190px tall.
- body is inside html, with the same margins. It is 310 - 90 = 220px wide and 190 - 110 = 80px tall.

body goes from (90, 110) to (310, 190). That is exactly the rectangle of the target.

### 2. body is all border

The second `*` is nested, so it matches everything inside html. It adds a border of `5ch`. In my Chrome, `1ch` is 8px here, so the border is 40px thick.

body is 80px tall. The top border and the bottom border take 40px each, and nothing is left between them. Its content is 140px wide and 0px tall. All you see of body is its border.

The border has no color of its own, so it takes the one from `color`. In quirks mode, `color` accepts `2F5C24` without the `#`.

### 3. The yellow goes to the canvas

html has no background. In that case, the browser takes the one from body and paints the whole canvas with it.

`#EC48` is short for `#EECC4488`: a yellow with an opacity of 53%. Over the white page, it gives the pale yellow of the target, `#f6e49c`.

The two p have this background too, but their borders cover all of it. Without it, not a single pixel changes on my render.

### 4. An empty p turns into a leaf

The third `*` matches the elements inside body: the two p, and `<style>`, which isn't displayed.

The content of body starts at (130, 150). With 180px on the left and 40px on top, the first p starts at (310, 190). That is the bottom right corner of body.

The side margins add up to 360px, more than the 140px of body. So the p has a width of 0. It is empty, so it has a height of 0 too. Only its borders are left: 40px on each side, a square of 80 × 80px.

`border-radius:0 1in` rounds the top right and bottom left corners. `1in` is 96px, too big for a square of 80px, so the browser reduces it to 80px. Each curve goes from one end of the square to the other, and the two square corners become the tips of the leaf.

### 5. The second p moves up

The first p ends at y = 270. Between the two p, the bottom margin of the first one (-280px) and the top margin of the second one (40px) combine: -280 + 40 = -240px. So the second p starts at 270 - 240 = 30, above the first one.

Without the -280px, the second p would start at y = 310, below the canvas. body would also grow to hold the two p: it would be 360px tall.

### 6. One shadow per leaf

A shadow has the shape of its box, round corners included. `-75vw` is 300px to the left, and `-40vw` is 160px up. With no color given, it takes the one from `color`.

- The shadow of the first p lands at (10, 30). That is the top left leaf.
- The shadow of the second p lands at (10, -130), above the canvas.

### 7. The second p is flipped

For now, the second p has the same shape as the first one, but the top right leaf must lean the other way. `+*` matches an element that comes right after another one. Here, that is only the second p. It gets `scale:1-1`, which means `1` for the width and `-1` for the height: it is turned upside down, around its center, at y = 70.

The shadow is part of the box, so it is flipped too. It was 160px above, and now it is 160px below, at (10, 190). That is the bottom left leaf.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One margin for html and body. With `*{*{margin:110 90;` at the start, body gets all of it, and the same picture takes 153 characters.
- `color` gives the green to the border and to the shadows. With `border:5ch solid#2F5C24` and `box-shadow:-75vw -40vw#2F5C24`, the same picture takes 153 characters. With the green on the border only (146 characters), the shadows are black, and 7,472 pixels change.
- `color` works without the `#`. With it, the same picture takes 153 characters.
- `#EC48` is two characters shorter than `#F6E49C`. With the long color, the same picture takes 154 characters.
- `5ch` is one character shorter than `40px`. With `40px`, the same picture takes 153 characters.
- `1in` doesn't have to be exact, because the browser reduces it. With `80px`, the same picture takes 153 characters.
- The 180px on the right is not needed, but one value for both sides is shorter. With `40 0-280 180`, the same picture takes 154 characters.
- `-75vw` is one character shorter than `-300px`, and `-40vw` one shorter than `-160px`. With both in px, the same picture takes 154 characters.
- A minus sign needs no space before it in `180-280` and `1-1`. Each space would add one character.
- `+*{scale:1-1` costs 12 characters. Without it (140 characters), the second p points the wrong way, its shadow stays above the canvas, and 7,237 pixels change.
- In quirks mode, the margins need no unit. With `px` on the five values, the same picture takes 163 characters.
- Nothing is closed at the end. With `}}}}</style>`, the same picture takes 164 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 936 pixels differ from the target, with the same rule as in the golf notes. All of them are less than 1px from the curved edge of a leaf, where the green and the yellow mix.

The rectangle is exact. The background is `#f6e49b` on my render and `#f6e49c` in the target, one step apart in blue. The CSS Battle judge gives the official code a 100% match.
