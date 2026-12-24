---
title: "Every dark part is a border: a portico in 123 characters"
ref: 2025-11-05
permalink: /2025/11/05/every-dark-part-is-a-border/
description: "How the borders of html, body and p cover a light blue canvas and leave the portico of the November 5, 2025 CSS Battle target."
target: /assets/targets/2025-11-05.png
target_url: https://cssbattle.dev/play/MEhbimBcvGGOQUbgS7tB
colors: ["#0b2429", "#a7c2f8"]
player: selenit
chars: 123
score: 723.86
match: 100
code: |
  <p><style>*{border:solid 5vw;color:0B2429;+*{background:#26E6;border:dashed 40vw;margin:40-350-140;scale:81%1;padding:0 271
---

The November 5 target shows a light blue portico on a very dark green background: a bar at the top, two legs, and a short foot across the bottom of each leg. Ilya Streltsyn does it the other way around. The whole canvas is light blue, and three dark borders cover it: the one of html, the one of body and the one of an empty p. The portico is what they leave uncovered.

Use **Teaching colors** to tell the three borders apart, and **Wide view** to see how far body goes past the canvas.

{% include animations/2025-11-05.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty */
<style>
* {                             /* html, body and p */
  border: solid 5vw;            /* 20px, in the color of the text */
  color: 0B2429;                /* the dark color */
  + * {                         /* body only */
    background: #26E6;          /* goes to the canvas */
    border: dashed 40vw;        /* 160px, with gaps */
    margin: 40 -350 -140;       /* 1060 × 360px */
    scale: 81% 1;               /* narrower, same height */
    padding: 0 271              /* the width of p */
```

## How it works

### 1. One rule for all, one for body

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

`*` matches all of them. The nested `+*` matches an element that comes right after another one. body comes after head. html has nothing before it, and p is the first child of body. So only body gets the second rule.

The borders have no color of their own. They take the one of the text, `#0b2429`.

### 2. The light blue is the canvas

body is the only one with a background. As html has none, the background of body goes to the whole canvas. `#26E6` is the short form of `#2266EE66`, a blue with an opacity of 40%. Over white, it gives `#a7c2f8` in my render.

body does not paint it a second time in its own box. All the light parts have the same color.

### 3. html makes the frame

The page has no doctype, so it is in quirks mode. There, html fills the window: 400 × 300px. Its border of `5vw` is 20px thick. The inside goes from x = 20 to x = 380, and from y = 20 to y = 280.

### 4. The size of body

In quirks mode, body fills the inside of html, minus its margins:

- width: 360 + 2 × 350 = 1060px;
- height: 260 − 40 + 140 = 360px, from y = 60 to y = 420.

The top margin leaves 40px between the border of html and the one of body. That is the bar of the portico, from y = 20 to y = 60.

### 5. Dashes almost as wide as the canvas

The border of body is 160px thick. In my Chrome, its dashes are 320px long, twice the thickness. The top border is 1060px long: it holds three dashes and two gaps of 50px. The bottom border is cut the same way.

The gaps are the legs. The left and right borders are off the canvas.

The height that is left inside body is 360 − 2 × 160 = 40px, from y = 220 to y = 260. That is the row of the feet.

### 6. p separates the feet

p is empty. Its border on the top and its border on the bottom, 20px each, are enough to make a dark block, 40px high. It fills the row of the feet.

Its width comes from the padding of body: 1060 − 2 × 160 − 2 × 271 = 198px. Without the padding, p would be 740px wide and hide both feet.

### 7. The scale puts the edges in place

`scale:81%1` holds two numbers: 81% for the width, 1 for the height. body shrinks around its center, at x = 200, and p shrinks with it.

| | before | after | target |
| --- | --- | --- | --- |
| left leg | -10 to 40 | 29.9 to 70.4 | 30 to 70 |
| right leg | 360 to 410 | 329.6 to 370.1 | 330 to 370 |
| p | 101 to 299 | 119.81 to 280.19 | 120 to 280 |

The border of html is not scaled. It cuts the feet at x = 20 and x = 380, and the legs at y = 280.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Without `#`, `color:0B2429` works in quirks mode. With the `#`, the same picture takes 124 characters. Inside `border`, the `#` is needed: with `solid 5vw 0B2429` and `dashed 40vw 0B2429`, both borders are lost, and 83,280 pixels change.
- The color is written once, for two different borders. With `border:solid 5vw#0B2429` and `border:dashed 40vw#0B2429`, and no more `color`, the same picture takes 124 characters.
- `+*` is two characters shorter than `body`. With `body{`, the same picture takes 125 characters. With `*{` alone (122 characters), p gets the second rule too, and 15,120 pixels change.
- `#26E6` is two characters shorter than `#A7C2F8`. With the longer one (125 characters), the light parts keep the same color. Only 620 pixels on the edges change, by one level at most.
- The background has to be in the second rule. In the first one (123 characters too), html and p have it as well. body then paints its own over the canvas, and 26,400 pixels change.
- `81%1` needs no space: the `%` ends the first number. With `.81 1`, the same picture takes 124 characters. With `81%` alone (122 characters), the heights shrink too, the bar gets thicker, and 11,200 pixels change.
- Without the scale (112 characters), only 20px of each leg are visible, and 16,360 pixels change.
- The minus signs separate the margins. With spaces, the same picture takes 125 characters.
- The third margin, -140, keeps html at the height of the canvas. Without it (119 characters), html is 480px high, its bottom border leaves the canvas, and the legs go down to the edge: 1,680 pixels change.
- Without the padding (109 characters), the feet disappear, and 8,000 pixels change.
- `<p>` is only there for the block between the feet. Without it (120 characters), the feet join, and 6,480 pixels change.
- `5vw` and `40vw` are each one character shorter than `20px` and `160px`. Each of these gives the same picture in 124 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 133 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are those of the target, with two small differences:

- the light blue is `#a7c2f8` in my render and `#a7c2fa` in the target image;
- the vertical edges of the legs and of p fall between two pixels, less than half a pixel away from the target. This gives columns of blended pixels at x = 29, 70, 119, 280, 329 and 370.

body goes past the window, so scrollbars can appear. With visible scrollbars, 15px wide, html is only 385px wide, and 18,310 pixels change.

The page must have no doctype. With one, the color, the margins and the padding are ignored, and 100,560 pixels change. Adding the `#` and the `px` is not enough: body no longer fills the height, it is 392px high because p keeps its margins, and 10,624 pixels change. With `height:40px` on body and `margin:0` on p as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
