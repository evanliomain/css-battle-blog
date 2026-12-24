---
title: "50% of nothing: a slanted band on a black square in 105 characters"
ref: 2025-10-06
permalink: /2025/10/06/50-percent-of-nothing/
description: "How html and body, two boxes of 0 × 0px, draw a black square and a slanted white band with one outline, for the October 6, 2025 CSS Battle target."
target: /assets/targets/2025-10-06.png
target_url: https://cssbattle.dev/play/abNemelD1dcMFPGh7PeU
colors: ["#588a95", "#222", "#fff"]
player: selenit
chars: 105
score: 747.04
match: 100
code: |
  <style>*{background:#588A95;color:#222;outline:solid 75q;margin:37.5%50%;*{color:fff;transform:skew(45deg
---

The October 6 target shows a wide white band that leans across a black square, on a blue-green background. The black only shows in two corners, at the top right and at the bottom left. Ilya Streltsyn shrinks html and body to two empty boxes, at the same point. Each one gets the same thick outline, which makes a square. The one of body is white, and a skew turns it into the band.

Use **Teaching colors** to tell the two outlines apart: at one point, they are exactly one over the other.

{% include animations/2025-10-06.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                       /* html and body */
  background: #588A95;    /* the canvas */
  color: #222;            /* the color of html's outline */
  outline: solid 75q;     /* 70px on each side of a point */
  margin: 37.5%50%;       /* html: 150px and 200px, body: 0px */
  * {                     /* body only */
    color: fff;           /* the color of body's outline */
    transform: skew(45deg /* tilts it, and puts it on top */
```

## How it works

### 1. Margins that leave nothing

The code has no element of its own. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

`margin:37.5%50%` gives 37.5% to the top and bottom, and 50% to the sides. A margin in percent always counts on the width of the parent, even at the top and at the bottom. For html, that is the 400px of the canvas:

- on the sides, 50% is 200px, and 400 − 2 × 200 = 0px are left;
- at the top and at the bottom, 37.5% is 150px, and 300 − 2 × 150 = 0px are left.

html is a box of 0 × 0px, at the point (200, 150): the center of the canvas.

### 2. 50% of nothing

body gets the same margins, but its parent is html, which is 0px wide. 50% of 0 is 0, and so is 37.5% of 0. In my Chrome, the margins of body measure 0px. body is also a box of 0 × 0px, at the same point as html.

### 3. An outline around a point

An outline is painted around a box, and takes no room. Around a box of 0 × 0px, there is no hole in the middle: the four sides touch, and make a full square.

`75q` is 70.87px. My Chrome drops the decimals and paints 70px. So each square is 2 × 70 = 140px wide and high.

The outline is written without a color. It then takes the value of `color`: `#222` on html, `fff` on body.

### 4. The transform does two jobs

The second `*` is inside the first one. It matches the elements that have a parent, so body, but not html.

The two squares are at the same place. Without the transform, the outline of html is painted over the one of body, and I only see a black square. With `skew(0)`, I only see a white one: the transform makes body come after the outline of html. So the transform also puts the band on top.

Then `skew(45deg)` tilts it. Each line slides sideways, by its distance to the center times the tangent of 45°, which is 1. The box is a point, so the center of the transform is that same point. The top edge is 70px above it and goes 70px to the left. The bottom edge is 70px below it and goes 70px to the right. The height does not change.

### 5. Two corners are left

The black square stays in place. The band leaves two of its corners uncovered, two triangles with sides of 70px. On the target, I measure:

| | x | y |
| --- | --- | --- |
| black square | 130 to 270 | 80 to 220 |
| top edge of the band | 60 to 200 | 80 |
| bottom edge of the band | 200 to 340 | 220 |

The background of the two boxes has nothing to fill. But the one of html goes to the whole canvas, and that makes the blue-green.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The outline is written once, and only `color` changes. With the colors in the outline, `outline:solid 75q#222` then `outline-color:#fff`, the same picture takes 107 characters.
- `fff` has no `#`. The page has no doctype, so it is in quirks mode, and there `color` accepts a hex color without it. With `#fff`, the same picture takes 106 characters.
- `#222` keeps its `#`. With `color:222` (104 characters), Chrome reads a number and adds zeros in front: the color becomes `#000222`, a very dark blue, and 4,970 pixels change. `222222` works, but the same picture then takes 107 characters.
- `background` keeps its `#` too. It does not accept the short form: with `background:588A95` (104 characters), the canvas turns white, and 95,570 pixels change. `background-color:588A95` works, in 110 characters.
- The percentages are there for body. `margin:150 200` is one character shorter (104 characters), but body gets the same 150px and 200px, and its box goes to the bottom right corner of the canvas. 38,270 pixels change. With `margin:0` added for body, the same picture takes 113 characters.
- Both values are needed. With `margin:37.5%` (102 characters), html is 100px wide, and 29,996 pixels change.
- An outline takes no room. With `border` (104 characters), html grows to 140 × 280px, everything moves to the right and down, and 41,215 pixels change.
- `75q` is one character shorter than `70px`. With `70px`, the same picture takes 106 characters.
- `skew` with one value only slides the lines sideways, like `skewX`. With `skewX`, the same picture takes 106 characters.
- The second rule is nested in the first. With the two rules side by side, `*{` and `* *{`, the same picture takes 107 characters.
- No space after the first `%`. With it, the same picture takes 106 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 116 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 560 pixels differ from the target. All of them are along the two slanted edges of the band. There, the band of the target is slightly wider, by less than 1px on each side. The horizontal and vertical edges are identical.

The page must have no doctype. With one, `color:fff` is ignored, the band takes the black of html, and 19,740 pixels change. With `#fff`, the doctype changes nothing. The CSS Battle judge gives the official code a 100% match.
