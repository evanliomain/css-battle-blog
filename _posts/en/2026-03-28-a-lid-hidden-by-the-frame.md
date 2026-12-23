---
title: "A lid hidden by the frame: a framed U in 105 characters"
ref: 2026-03-28
permalink: /2026/03/28/a-lid-hidden-by-the-frame/
description: "How one outline shared by html and body draws the March 28, 2026 CSS Battle target, a light blue U hanging in a frame of the same color."
target: /assets/targets/2026-03-28.png
target_url: https://cssbattle.dev/play/EdA0j1sNi61zNATEYiZe
colors: ["#70ccdb", "#129"]
player: levito
chars: 105
score: 747.04
match: 100
code: |
  <style>*{margin:60 80;outline:32q solid#70CCDB;*{margin:0 90 40;border-radius:0 0 1in 1in;background:#129
---

The March 28 target is a light blue U hanging in a rectangular frame of the same color, on a navy background. Veit Lehmann draws it with one outline, given to html and to body. The outline of html is the frame. The outline of body is a closed shape with a round bottom. Its top side sits exactly under the frame, so only a U is left to see.

Use **Teaching colors** to see the two outlines, and the side that the frame hides.

{% include animations/2026-03-28.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  margin: 60 80;                 /* html: a 240 × 180 box */
  outline: 32q solid #70CCDB;    /* 30px around each box */
  * {                            /* body only */
    margin: 0 90 40;             /* a 60 × 140 box, at the top of html */
    border-radius: 0 0 1in 1in;  /* a round bottom */
    background: #129;            /* goes to the whole canvas */
```

## How it works

### 1. A rule inside a rule

The first `*` matches html and body. The second one is nested in it: it matches the elements that are inside another one. html is not inside anything, so of the two boxes, only body gets the second rule.

Both rules set a margin on body. They have the same specificity, so the later one wins: body has `margin:0 90 40`. But the second rule says nothing about the outline, so body keeps the shared one.

### 2. Two boxes, sized by their margins

CSS Battle pages have no doctype, so they are in quirks mode. There, a length without a unit is in px, and html and body both fill the height they have, minus their margins.

- html has 60px above and below, and 80px on each side. In a page of 400 × 300, that leaves a box of 240 × 180, at (80, 60).
- body has 0 above, 90px on each side and 40px below. Inside html, that leaves a box of 60 × 140, at (170, 60).

So the two boxes have the same top edge, at y = 60.

### 3. The frame

An outline is drawn outside its box, and it takes no room in the layout. `q` is a quarter of a millimeter, 0.945px, so 32q is 30.24px. My Chrome rounds that down to 30px.

Around html, this gives a frame of 300 × 240, from (50, 30) to (350, 270). It is 30px thick.

### 4. A round bottom

`border-radius:0 0 1in 1in` rounds the two bottom corners of body. `1in` is 96px, but two corners of 96px need 192px, and body is only 60px wide. The browser scales the radii down until they fit: 96 × 60 / 192 = 30px. The two corners meet in the middle, and the bottom is a half circle.

### 5. The outline follows the corners

The outline goes around the rounded box. Its inner edge is the edge of the box, with a radius of 30px. Its outer edge is 30px further, with a radius of 60px. The top corners have a radius of 0, and there the outline stays square.

The outline of body is a closed shape: two arms, a round bottom, and a straight side at the top. It goes from y = 30 to y = 230. The frame starts again at y = 240, which leaves 10px of navy under the U.

### 6. The hidden lid

The top side of this outline goes from y = 30 to y = 60, between x = 140 and x = 260. The top bar of the frame is also between y = 30 and y = 60, because the two boxes have the same top edge and the same outline. The lid is entirely inside the bar.

I colored the outline of html red and the outline of body lime to see which one is on top. It is the one of html: the whole frame is red, and lime only shows below y = 60. In the real code both have the same color, so the arms of the U and the frame are one shape.

### 7. The navy background

`background:#129` is only on body, a small box. But html has no background, so the one of body is painted on the whole canvas. I checked with a red background on html: the canvas turns red, and navy is left only inside the U, in the box of body.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One outline is written, two are drawn. If it moves into the second rule (105 characters too), only body has it: the frame is gone, and 25,200 pixels change.
- Nesting is short. `body{` after a closed first rule gives the same picture in 108 characters, and `* *{` in 107.
- `margin:0 90 40` has three values: top, sides, bottom. Without the `40` (102 characters), body goes down to the bottom of html, the U runs into the bottom bar, and 4,394 pixels change.
- Without any margin of its own (90 characters), body takes `60 80` from the first rule. The outline of body becomes a small bowl away from the frame, its lid shows, and 9,260 pixels change.
- Lengths without a unit work in quirks mode. With `px` in the two margins, the same picture takes 113 characters.
- `1in` is short, and it only has to be big enough. `30px` twice gives the same picture in 107 characters, and `9in` twice gives it in 105.
- The two zeros keep the top corners square. With `border-radius:1in` (97 characters), the four corners of body are round, the arms bend where they meet the frame, and 615 pixels change.
- A radius in % is a share of each side. `0 0 50%50%` is one character shorter (104 in total), but it means 30px across and 70px down: the bottom of the U is a long half ellipse, and 1,897 pixels change.
- `32q` is one character shorter than `30px`, which gives the same picture in 106.
- No space is needed between `solid` and `#`. With one, the same picture takes 106 characters.
- `#129` is short for `#112299`, which gives the same picture in 108 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 115 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target. 259 pixels differ from the target by more than 8 in one channel, all of them on the curved edges of the U. The navy of the target image is also one level away from `#129` in each channel, which the eye can't see. The CSS Battle judge gives the official code a 100% match.
