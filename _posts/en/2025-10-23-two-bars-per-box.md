---
title: "Two bars per box: a hash and a square in 113 characters"
ref: 2025-10-23
permalink: /2025/10/23/two-bars-per-box/
description: "How one border on three nested boxes, and a quarter turn at each level, draw the hash of the October 23, 2025 CSS Battle target."
target: /assets/targets/2025-10-23.png
target_url: https://cssbattle.dev/play/Yv1JZLM6PDU5KklqdmEz
colors: ["#fade8b", "#414b81"]
player: levito
chars: 113
score: 736.25
match: 100
code: |
  <p><style>*{margin:70 100;border-block:5ch solid#414B81;rotate:90deg;*{margin:-20 0;background:#FADE8B;*{scale:.5
---

The October 23 target shows a blue-violet hash sign on a pale yellow background. Two vertical bars cross two horizontal ones, and a small square fills part of the hole in the middle. Veit Lehmann puts three boxes one inside the other and gives them all the same border, only at the top and at the bottom. That makes two bars per box. Each box also turns by 90 degrees more than the one around it, so the bars cross.

Use **Teaching colors** to see which box draws which bars.

{% include animations/2025-10-23.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* the third box, empty */
<style>
* {                                 /* html, body and p */
  margin: 70 100;                   /* html: 200 × 160px */
  border-block: 5ch solid#414B81;   /* two bars, 40px thick in my Chrome */
  rotate: 90deg;                    /* on top of the turn of the parent */
  * {                               /* body and p */
    margin: -20 0;                  /* 20px over the bars of the parent */
    background: #FADE8B;            /* the canvas */
    * {                             /* p only */
      scale: .5                     /* half the size */
```

## How it works

### 1. Three levels, three boxes

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The three nested `*` follow the same levels:

- the first `*` matches all three boxes;
- the second one needs a parent, so it matches body and p;
- the third one needs two levels above it, so among the boxes on screen it only matches p.

### 2. Two bars per box

`border-block` draws the top border and the bottom border, and nothing on the sides. `5ch` is five times the width of a 0. In my Chrome, that is 40px.

Here are the sizes before any turn, borders included:

| | size | why |
| --- | --- | --- |
| html | 200 × 160px | 400 − 2 × 100, and 300 − 2 × 70 |
| body | 200 × 120px | the 80px between the bars of html, plus 2 × 20 |
| p | 200 × 80px | nothing inside, only its two borders |

The page has no doctype, so it is in quirks mode: `70 100` is read as pixels, and html fills the height of the window, minus its margins.

The two bars of p touch. They make one solid block.

### 3. One negative margin for two boxes

`-20 0` makes body go 20px over each bar of html. p gets the same margin. There are 40px between the bars of body, and p is 80px high: it goes 20px over each bar too. So the three boxes all have the same center, (200, 150), which is the center of the canvas.

### 4. The turns add up

`rotate` turns a box with everything inside it. Each box turns by 90°, plus all that its parents have turned. They all turn around the same point, so nothing moves sideways.

| | total turn | bars |
| --- | --- | --- |
| html | 90° | vertical |
| body | 180° | horizontal |
| p | 270° | vertical |

`scale:.5` also brings p from 200 × 80px down to 100 × 40px. Once turned, it is 40px wide and 100px high. Its two ends are over the bars of body, in the same color. Only a 40 × 40px square stands out, in the middle.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| vertical bars (html) | 120 to 160, 240 to 280 | 50 to 250 | 40 × 200px each |
| horizontal bars (body) | 100 to 300 | 90 to 130, 170 to 210 | 200 × 40px each |
| square (p) | 180 to 220 | 130 to 170 | 40 × 40px |
| yellow holes | 160 to 180, 220 to 240 | 130 to 170 | 20 × 40px each |

### 5. The background leaves body

The background is on the second level, so html has none. In that case, the browser takes the background of body and paints it on the whole canvas. body itself stays see-through.

That matters between the two horizontal bars. The vertical bars of html go through there, and body comes after them. With the background on the first level, html gives its own to the canvas and body keeps its own. body then hides two pieces of the vertical bars, 40 × 40px each: 3,200 pixels change.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `rotate` for three boxes. Without it (100 characters), all the bars are horizontal, and 12,000 pixels change.
- `border-block` leaves the sides empty. With `border` (107 characters), body and p also get narrower, only one small hole is left in a big rectangle, and 12,000 pixels change.
- `<p>` is only there for the square. Without it (110 characters), the 1,600 pixels of the square turn yellow, and nothing else changes.
- `scale` has a level of its own. Without that level (102 characters), p stays 80px wide and 200px high once turned, and 8,000 pixels change. With `scale:.5` on the second level (111 characters), body shrinks too, and 9,200 pixels change.
- The 0 of `margin:-20 0` is needed. With `margin:-20` (111 characters), body is 240px wide and p gets longer too: 4,000 pixels change.
- `5ch` is one character shorter than `40px` or `10vw`. With either of them, the same picture takes 114 characters.
- The rules are nested. Written side by side, with `* *{` for the second and `p{` for the third, the same picture takes 115 characters.
- The margins have no unit. With `px`, the same picture takes 119 characters.
- No space before the `#` of the border, and no 0 before `.5`. Each of them would bring the same picture to 114 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 124 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the code gives exactly the target: no pixel differs.

The page must have no doctype. With one, the margins without a unit are ignored, and 56,320 pixels change. With `px` added to the margins, the picture is the same again, even with a doctype. The CSS Battle judge gives the official code a 100% match.
