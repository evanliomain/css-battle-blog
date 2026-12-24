---
title: "A shadow 9 inches down fills the box: a wide cross and two blocks in 107 characters"
ref: 2025-07-06
permalink: /2025/07/06/a-shadow-9-inches-down-fills-the-box/
description: "How html and body, with one list of three shadows, draw the wide cross and the two edge blocks of the July 6, 2025 CSS Battle target."
target: /assets/targets/2025-07-06.png
target_url: https://cssbattle.dev/play/3KjaoKMq6bMg4yOmz6YJ
colors: ["#556d7f", "#fade8b"]
player: 7R9WlalkmnObnjX3U0aolPmO0vO2
chars: 107
score: 744.26
match: 100
code: |
  <style>*{background:#556D7F;margin:80 125;color:FADE8B;box-shadow:inset 0 9in,-75vw 0,75vw 0;*{margin:45-65
---

The July 6 target shows a wide pale yellow cross on a slate blue background, with a small block of the same yellow against the left edge and another against the right edge. VerenaBerg draws it with html and body only. Both get the same three shadows. The first one is inside the box, shifted so far that it fills it. The two others are copies on the left and on the right, and only those of body reach the canvas.

Use **Wide view** to see the copies that stay off the canvas, and **Teaching colors** to tell html, body and their shadows apart.

{% include animations/2025-07-06.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html and body */
  background: #556D7F;      /* the canvas */
  margin: 80 125;           /* html: 150 × 140px */
  color: FADE8B;            /* the color of the shadows */
  box-shadow:
    inset 0 9in,            /* 864px down: fills the box */
    -75vw 0,                /* a copy 300px to the left */
    75vw 0;                 /* a copy 300px to the right */
  * {                       /* body */
    margin: 45-65           /* 280 × 50px, wider than html */
```

## How it works

### 1. Two boxes that cross

The browser adds html, head and body. head and style are not displayed, so two boxes are left. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins, and body fills html, minus its own margins.

`*` gives a margin of `80 125` to every element. The nested `*` only matches the elements inside another one: body gets `45-65` instead, that is 45px at the top and bottom and -65px on the sides.

- html: 400 − 2 × 125 = 150px wide, 300 − 2 × 80 = 140px high;
- body: 150 + 2 × 65 = 280px wide, 140 − 2 × 45 = 50px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 125 to 275 | 80 to 220 | 150 × 140px |
| body | 60 to 340 | 125 to 175 | 280 × 50px |

html is the tall block of the cross, and body is its horizontal bar.

### 2. A shadow that fills the box

An `inset` shadow is painted inside the box, around a hole. With no offset, no blur and no spread, the hole has the size of the box, so nothing shows. The offset moves the hole.

`0 9in` moves it down by 9 × 96 = 864px. html, the taller box, is only 140px high: the hole is completely out of both boxes. All that is left inside is shadow, so html and body are filled with it.

The shadows have no color of their own. They take the one of the text, set by `color:FADE8B`.

### 3. Two copies on the sides

`75vw` is 75% of the 400px of the canvas: 300px. Each box gets a copy 300px to the left and another 300px to the right.

| copies of | left, x | right, x | visible |
| --- | --- | --- | --- |
| body | -240 to 40 | 360 to 640 | 40px on each side |
| html | -175 to -25 | 425 to 575 | nothing |

body is 280px wide, so a copy moved by 300px leaves a 20px gap. The end that gets into the canvas is 40 × 50px: this is the block on each edge.

html is narrower. Its copies stop 25px before the canvas. When I take these two shadows away from html, no pixel changes. When I take them away from body, the two blocks disappear: 4,000 pixels change.

### 4. The slate only shows on the canvas

`*` gives the slate background to html and body, but the boxes are yellow. There are two reasons:

- the background of html goes to the whole canvas, not only to its box;
- the background of body stays in its box, but an inner shadow is painted above the background. The shadow fills the box, so it hides all of it.

I checked with red. A red background on body changes no pixel. On html, it turns the whole slate area red, 88,500 pixels, and the cross stays yellow. And without the inner shadow on body, the slate shows: a 280 × 50px bar cuts html in two, and 14,000 pixels change.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| tall block | 125 to 275 | 80 to 220 | 150 × 140px |
| arms of the cross | 60 to 125, 275 to 340 | 125 to 175 | 65 × 50px each |
| edge blocks | 0 to 40, 360 to 400 | 125 to 175 | 40 × 50px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows for both boxes. The two copies of html are useless, but they cost nothing: they stay out of the canvas.
- The yellow is written once, in `color`. Without `color` and with `#FADE8B` in each of the three shadows, the same picture takes 115 characters.
- `color:FADE8B` has no `#`: quirks mode accepts it there. With the `#`, the same picture takes 108 characters. `background` does need its `#`. Without it (106 characters), the declaration is ignored, the canvas is white, and 88,500 pixels change.
- `9in` is a big length in three characters. With `150px`, the same picture takes 109 characters. `1in` is as short as `9in`, but it is only 96px: the bottom 44px of html stay empty, and 6,600 pixels change.
- A shadow needs a unit, even in quirks mode. With a plain `150` (107 characters too), the whole `box-shadow` is ignored, and the 31,500 yellow pixels disappear.
- `75vw` is one character shorter than `300px`, and it is there twice. With `300px`, the same picture takes 109 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 116 characters.
- No space in `45-65`: the minus sign is enough to separate the two values. With a space, the same picture takes 108 characters.
- The rule of body is nested. Written after the first one, as `}* *{`, the same picture takes 109 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 117 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored. html is a black strip, 8px high, at the top of the canvas, and 34,700 pixels change. Adding `px` and the `#` is not enough: html is only 45px high, body has no height, and 24,750 pixels change. The CSS Battle judge gives the official code a 100% match.
