---
title: "Half a page, painted twice: four half-discs in 100 characters"
lang: en
ref: 2026-12-22
permalink: /2026/12/22/half-a-page-painted-twice/
description: "How one border-image that paints only the bottom half of its box, and scale:-1 on html and the body, draw the December 22, 2026 CSS Battle target: four slate half-discs, up and down along a line."
target: /assets/targets/2026-12-22.png
target_url: https://cssbattle.dev/play/9NDyNWvPuXKy8G4LgbGb
colors: ["#355070", "#c4b365"]
player: evanliomain
chars: 100
score: 754.22
match: 100
code: |
  <style>*{margin:0;scale:-1;border-image:round 50%94/0 0 50%20%radial-gradient(#355070 40pt,#c4b365 0
---

The December 22 target is a wave on a khaki background: four slate half-discs of radius 40 along the middle line, two above it and two below, in turn. I draw it with one rule and no added tag. A `border-image` paints the bottom half of the page: khaki, with two half-discs. `html` and the `body` both get it, and `scale:-1` turns `html` over: its half goes to the top, and the `body`'s half stays at the bottom.

**Teaching colors** show which half comes from which box: in real colors, nothing separates them.

{% include animations/2026-12-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and the body */
  margin: 0;                 /* the body gets the same box as html */
  scale: -1;                 /* a half turn: html once, the body twice */
  border-image:
    round                    /* a whole number of copies */
    50% 94                   /* slice: half the height, 94px from the sides */
    / 0 0 50% 20%            /* widths: top 0, right 0, bottom 150, left 80 */
    radial-gradient(         /* an ellipse, 4 to 3 like the box */
      #355070 40pt,          /* slate up to 53.33px across, 40px down */
      #c4b365 0);            /* khaki right after */
}
```

## How it works

### 1. The picture: an ellipse, 4 to 3

The page has no doctype, so it runs in quirks mode: `html` fills the window, and the `body` fills `html` minus its margins. With `margin:0`, I measured both at (0, 0), 400 × 300.

The source of the `border-image` is a gradient. It has no size of its own, so it takes the size of the box, 400 × 300. With no shape given, a radial gradient is an ellipse with the proportions of that box when it is centered: 4 to 3.

The stop is a length, `40pt`. 1pt is 4/3 of a px, so that is 53.33px, and it is measured across. Down, the ellipse is 3/4 of that: exactly 40. I painted the picture alone to check, with `fill 0/0`: the ellipse goes from x 147 to 253 and from y 110 to 190.

The `0` after the khaki puts its stop before the slate's. A stop cannot come before the previous one, so it moves up to 40pt: a hard edge.

### 2. The slice: 50% 94

`50%94` is the slice: 50% from the top and bottom, 94px from the left and right. The top and bottom cuts meet at y = 150, right through the center of the ellipse. The side cuts are at x = 94 and x = 306.

At the bottom, the left corner is 94 × 150. The ellipse starts at x = 146.67, so this corner is plain khaki. The bottom slice is 212 × 150, with half an ellipse hanging from its top edge.

### 3. The widths: only the bottom band

There is no border here: the widths after the slash give the size of each area. `0 0 50%20%` reads top, right, bottom, left.

- Top and right are 0: nothing is painted there.
- The bottom is 50% of 300: 150px.
- The left is 20% of 400: 80px.

The left side, above the corner, stays empty too: the two 50% cuts leave it no picture. And without `fill`, the middle is not painted. So the box paints its bottom half and nothing else. I rendered the code without `scale:-1`: the top half stays white.

The left corner takes 80px of the band. 320px are left for the bottom slice.

### 4. round: two half-discs

With `round`, the slice is repeated a whole number of times, and resized to fit. 320 / 212 = 1.51, which rounds to 2: two copies of 160.

Each copy is squeezed from 212 to 160 across, and keeps its height. The half ellipse goes from 53.33 to 53.33 × 160 / 212 = 40.25 across, and stays at 40 down. That is a half-disc of radius 40, within 0.25px.

The copies run from 80 to 240 and from 240 to 400. Their centers are at x = 160 and x = 320, on the line y = 150: the two lower half-discs of the target.

### 5. scale:-1: the other half

`scale:-1` multiplies both directions by −1, around the center of the box: left and right swap, top and bottom swap. It is a half turn.

`html` is turned over once. Its band goes to the top half, its half-discs bulge upward, and their centers go from 160 and 320 to 400 − 160 = 240 and 400 − 320 = 80. These are the two upper half-discs.

The `body` gets the same rule, and it sits inside `html`. It is turned over twice, and −1 × −1 = 1: it is the right way round, with its band at the bottom. I turned off the `border-image` on one box, then on the other: `html` alone paints the top half, the `body` alone the bottom half.

### 6. Why the corner matters

A half turn around the middle sends x to 400 − x. If the half-discs were placed evenly over the whole width, the turned ones would land right above the others.

I tried a left width of 0: the two copies are 200 wide, with their centers at 100 and 300. Once turned, they are at 300 and 100, the same places. The picture shows two full ellipses instead of a wave.

The 80px corner pushes the copies to the right on the `body`, and to the left on `html`. The two rows end up 80px apart, and the wave appears.

## Golf notes

- The khaki belongs to the gradient, so each box paints its half with its ground. There is no `background`.
- `html` and the `body` always exist: no tag to add.
- `scale:-1` is written once, and gives two different results because the boxes are nested.
- `margin:0` is needed. Without it, the `body` keeps its 8px margin: white shows at the edges and the lower half-discs move.
- `40pt` gives 53.33px in 4 characters: just what makes the half-discs exactly 40 high.
- In `border-image`, `round` can come first. The gradient ends the code: the parenthesis and the rule are not closed.
