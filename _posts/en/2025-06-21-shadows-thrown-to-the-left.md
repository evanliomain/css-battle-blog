---
title: "Shadows thrown to the left: a fish with a white eye in 133 characters"
ref: 2025-06-21
permalink: /2025/06/21/shadows-thrown-to-the-left/
description: "How html, body and one shared list of two shadows draw the fish of the June 21, 2025 CSS Battle target."
target: /assets/targets/2025-06-21.png
target_url: https://cssbattle.dev/play/S9P3lP0F98oHl7y6Iq2U
colors: ["#6592cf", "#f7cb71", "#ffffff"]
player: selenit
chars: 133
score: 712.6
match: 100
code: |
  .<style>*{margin:-3 210 223 70;background:#6592CF;box-shadow:150q 150q 0-45q#fff,3cm 3cm#F7CB71;*{margin:96-207-130 214;rotate:135deg
---

The June 21 target shows an orange-yellow fish on a blue background. It faces left. Its body is a diamond, its tail has a V-shaped notch, and its eye is a small white diamond. Ilya Streltsyn gives the same two shadows to html and to body. The shadow of html is the tail. body turns by 135°, and this throws its own shadows to the left: they become the body of the fish and its eye.

**Wide view** shows where the shadows of body fall before the rotation. With **Teaching colors**, you can tell the two boxes and their shadows apart.

{% include animations/2025-06-21.html lang=page.lang %}

## The code, spaced out

```css
.                               /* a text in body: html stays 80px high */
<style>
* {
  margin: -3 210 223 70;        /* html: 120 × 80px */
  background: #6592CF;          /* the canvas, and the color that hides */
  box-shadow:
    150q 150q 0 -45q #fff,      /* the eye, from body only */
    3cm 3cm #F7CB71;            /* the tail, then the body of the fish */
  * {                           /* body */
    margin: 96 -207 -130 214;   /* 113 × 114px */
    rotate: 135deg              /* turns the shadows too */
```

## How it works

### 1. Two boxes

The dot is a text, so the browser opens body to hold it, and `<style>` ends up in body too. head and style are not displayed. Two boxes are left: html, and body inside it.

`*` matches every element. The nested `*` reads as `* *`: an element inside another one. So it matches body, but not html. body gets its own margins and the rotation. It keeps the background and the shadows of the first rule.

The page has no doctype, so it is in quirks mode. There, margins need no unit, and html and body fill the height they are given, minus their margins:

- html is 400 − 70 − 210 = 120px wide and 300 + 3 − 223 = 80px high. It starts at (70, -3).
- body is 120 − 214 + 207 = 113px wide and 80 − 96 + 130 = 114px high. It is almost a square. It starts at (284, 93), so its center is at (340.5, 150).

### 2. html gives the tail

`3cm` is 113.39px. The yellow shadow of html is a 120 × 80px copy of its box, moved by that much to the right and down. It goes from x = 183.39 to 303.39 and from y = 110.39 to 190.39.

The box of html itself is blue on blue, at the top of the canvas.

### 3. The same white shadow, there or not

The fourth length of a shadow is its spread. With `-45q`, the shadow loses 42.52px on each side, so 85.04px in each direction.

- For html, 80 − 85.04 is below 0: there is nothing left to paint. Without the shadows of body, I count no white pixel in the render.
- For body, 113 − 85.04 = 27.96px and 114 − 85.04 = 28.96px. A small white square is left.

So one list gives one shadow to html and two to body.

### 4. The rotation throws the shadows

A rotation turns the whole drawing of a box, shadows included. Before it, the shadows of body fall at the bottom right: the white one is entirely off the canvas, and only a thin strip of the yellow one is on it.

Moving by the same distance to the right and down is moving along a diagonal, at 45°. With 135° more, that makes 180°: straight to the left. The distances are the ones of the diagonal:

- 113.39 × √2 = 160.35px for the yellow shadow. Its center goes to x = 180.15.
- 141.73 × √2 = 200.44px for the white one. Its center goes to x = 140.06.

Both centers are at y = 150, like the one of body. And 135° also stands the squares on a corner: they become diamonds.

html doesn't turn, so the tail stays straight.

### 5. body notches the tail

body is painted after html, so it covers the shadow of html. After the rotation, body is a diamond too, from x = 260.24 to 420.76. It has the color of the canvas. Its left tip cuts a V in the end of the tail.

body also hides the last 3px of the tail, so the two points of the tail end near x = 300. On the other side, the yellow shadow of body covers the start of the tail, in the same yellow.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| body of the fish | 100 to 260 | 70 to 230 |
| tail | up to 300 | 110 to 190 |
| tip of the notch | 260 | 150 |
| eye | 120 to 160 | 130 to 170 |

### 6. What the dot does

The dot gives body some content. Without it, html is 176px high instead of 80px in my Chrome: 96px more, as much as the top margin of body. The tail then goes down to y = 286.

The dot is black, but it doesn't show. It is at the top left of body, and the rotation takes this corner to the right, past the canvas. The box of the text starts at x = 405.2.

## Golf notes

Below, a pixel counts as changed as soon as it differs from my render of the official code.

- The dot costs one character. Without it (132 characters), the tail is too high, and 11,392 pixels change.
- The shadows are written once for two boxes. The inner `*` is nested, so it needs no `* *` and no closing brace before it. With two rules side by side, `}* *{`, the same picture takes 135 characters.
- The spread sorts the shadows. Without `0-45q` (127 characters), html gets a white shadow too, the eye covers most of the fish, and 17,243 pixels change.
- The first shadow of a list is on top, so the white one comes first. The other way round (133 characters too), the yellow one hides the eye, and 879 pixels change.
- `45deg` is one character shorter than `135deg`, but the shadows then go straight down, and 13,867 pixels change.
- The first margin is `-3`, not `0`. With `0` (132 characters), html and body lose 3px in height, and 2,068 pixels change.
- The negative margins of body give it its size. With `0` on the right (131 characters), it is 0px wide, and 10,728 pixels change. With `0` at the bottom (131 characters), it is only 18px high, and 13,425 pixels change.
- `3cm` is 2 characters shorter than `113px`, and not quite the same length. With `113px 113px` (137 characters), 898 pixels change, along the edges.
- A minus sign is enough to end a number, and `#` to end a length. With a space in `0 -45q`, the same picture takes 134 characters.
- `#fff` is 3 characters shorter than `#ffffff`. With the long form, the same picture takes 136 characters.
- In quirks mode, the margins need no unit. With `px` everywhere, the same picture takes 151 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 143 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are in the right place, but the edges are not smoothed exactly like the target. 744 pixels differ by more than 8 in one channel. All of them are less than one pixel away from an edge. The white of the eye is `#ffffff` in my render and `#fefeff` on the target.

The page must not have a doctype. With one, the margins without a unit are ignored, and 18,081 pixels change. Adding `px` is not enough: html is 0px high, body is 18px high, and 15,926 pixels change. The CSS Battle judge gives the official code a 100% match.
