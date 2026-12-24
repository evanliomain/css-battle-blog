---
title: "html shrinks, its disc does not: a square between two discs in 82 characters"
ref: 2025-05-08
permalink: /2025/05/08/html-shrinks-its-disc-does-not/
description: "How one rule on html and body, with one gradient and one scale, draws the two discs and the square of the May 8, 2025 CSS Battle target."
target: /assets/targets/2025-05-08.png
target_url: https://cssbattle.dev/play/DkfnsM2SjWG44C6vCnvy
colors: ["#5a9f48", "#0a4756"]
player: gunnar
chars: 82
score: 783.08
match: 100
code: |
  <style>*{scale:.645;margin:3 28;background:radial-gradient(1q,#5A9F48 30vw,#0A4756
---

The May 8, 2025 target shows a large green disc on a petrol blue background. In its center, there is a square of the background color, and a smaller green disc inside it. Gunnar Bittersmann writes a single rule for html and body: the same margins, the same disc, the same scale. The scale does not touch the large disc, and it shrinks body twice.

Use **Teaching colors** to tell the two discs apart, and **Wide view** to see the background of html repeat outside the canvas.

{% include animations/2025-05-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                      /* html and body */
  scale: .645;           /* counts once for html, twice for body */
  margin: 3 28;          /* html: 344 × 294px, body: 288 × 288px */
  background:
    radial-gradient(
      1q,                /* a tiny circle, just under 1px */
      #5A9F48 30vw,      /* green up to 120px */
      #0A4756            /* then blue, with a hard edge */
```

## How it works

### 1. One rule, two boxes

The browser adds html, head and body around the `<style>` tag. head and style are not displayed. `*` matches everything, so what is left to see is html, and body inside it.

The page has no doctype, so it is in quirks mode. A margin without a unit is read in pixels, and both boxes fill the height they are given. Before the scale:

| | width | height |
| --- | --- | --- |
| html | 400 − 2 × 28 = 344px | 300 − 2 × 3 = 294px |
| body | 344 − 2 × 28 = 288px | 294 − 2 × 3 = 288px |

The canvas is 100px wider than it is high. The side margins take 4 × 28 = 112px, the others 4 × 3 = 12px. The difference is 100px too, so body is a square.

### 2. A gradient with a hard edge

`1q` is a quarter of a millimeter, 0.945px. A single length makes the gradient a circle with that radius.

The green has a position: `30vw`, 30% of the 400px of the canvas, so 120px. The blue has none. As the last color, it goes to the end of the gradient, at 0.945px. But a color stop cannot come before the previous one, so the browser moves it to 120px. Green and blue meet at the same point: the edge is sharp, and the blue goes on to the edges of the box.

The result is a disc with a radius of 120px, in the center of the box.

### 3. The large disc ignores the scale

The background of html goes to the whole canvas. In my Chrome, `scale` shrinks the box of html, from 344 × 294px to 221.9 × 189.6px, but not this background. Without `scale`, not a single pixel changes outside the square.

The background still takes its size and its place from the box of html before the scale. It is a 344 × 294px tile that repeats. The discs above and below are 294px away, so they stop 24px before the canvas. The ones on the sides stop 24px before it too.

### 4. body shrinks twice

body has its own `scale`, and it is inside html, which is scaled too. The two are multiplied: 0.645 × 0.645 = 0.416025. Both boxes are centered on (200, 150), so nothing moves.

Its background is not the one of the canvas, so it shrinks with the box:

- the square goes from 288 to 119.8px;
- the radius of the disc goes from 120 to 49.9px.

The blue corners of body cover the middle of the large disc. That is the square.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| large disc | 80 to 320 | 30 to 270 | 240px |
| square | 140 to 260 | 90 to 210 | 120px |
| small disc | 150 to 250 | 100 to 200 | 100px |

The two discs give the scale: 100 / 240 is about 0.417, and 0.645 is close to its square root. Then the square gives the size of body: 120 / 0.417 is about 288px.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `scale` in the `*` rule does all the work. A scale for body only, with `*{*{scale:.416}margin:3 28;` and the same background, takes 84 characters, and 284 pixels change around the square and the small disc.
- Without `scale:.645;` (71 characters), body covers the large disc with an identical one. The square and the small disc are gone, and 6,564 pixels change.
- The third decimal counts. With `.64` or `.65` (81 characters), the square is 118 or 121.7px wide, and 1,176 or 1,196 pixels change.
- `margin` needs its two values. With `margin:3` (79 characters), body is 388px wide before the scale, the square becomes a rectangle, and 5,280 pixels change. With `margin:28` (80 characters), html is only 244px high: the discs above and below enter the canvas, and 9,408 pixels change.
- The margins have no unit. With `px`, the same picture takes 86 characters.
- `1q` is the size that makes the hard edge possible. Without it (79 characters), the gradient is an ellipse that goes to the corners of the box, the green fades slowly to blue, and 87,548 pixels change.
- With `circle` and a `0` after the blue, the edge is sharp again, but the same picture takes 88 characters.
- `1q` is one character shorter than `1px`, and `30vw` one shorter than `120px`. Each of these gives the same picture in 83 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 92 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,034 pixels differ from the target. 558 of them are on the edges of the two discs, less than 1px away from the circle. The 476 others are the outline of the square: it is 119.8px wide instead of 120, so its outer pixels are very slightly mixed with green. With `.6455`, the square is 120px wide to within 0.01px, and those 476 pixels match.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, body has no height, and 33,320 pixels change: the large disc becomes a vertical band. Adding `px` to the margins is not enough, and the same number of pixels change. The CSS Battle judge gives the official code a 100% match.
