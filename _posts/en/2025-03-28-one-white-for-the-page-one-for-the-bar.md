---
title: "One white for the page, one for the bar: a framed square in 99 characters"
ref: 2025-03-28
permalink: /2025/03/28/one-white-for-the-page-one-for-the-bar/
description: "How two margins and two shadows without any offset draw the framed square and the bar of the March 28, 2025 CSS Battle target."
target: /assets/targets/2025-03-28.png
target_url: https://cssbattle.dev/play/BzBanlpDbbOvAqL43zQg
colors: ["#fff", "#1a353c", "#00b0c8"]
player: levito
chars: 99
score: 755.69
match: 100
code: |
  <style>*{margin:40-100;background:#FFF}&{margin:25%150;box-shadow:0 0 0 5vw#1A353C,0 0 0 2in#00B0C8
---

The March 28 target shows a white square with a very dark blue frame, on a turquoise background. A thin white bar crosses it and sticks out on both sides. Everything is centered. Veit Lehmann uses no element besides html and body. Two shadows of html paint the frame and the turquoise, all around an empty square. body is the bar.

Use **Teaching colors** to tell the two whites apart, and **Wide view** to see how far the second shadow goes.

{% include animations/2025-03-28.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 40-100;               /* only stays on body: 300 × 20px */
  background: #FFF              /* the page, and the bar */
}
& {                             /* html */
  margin: 25%150;               /* 100 × 100px, in the center */
  box-shadow:
    0 0 0 5vw#1A353C,           /* the frame, 20px */
    0 0 0 2in#00B0C8            /* the turquoise, 192px */
```

## How it works

### 1. Two boxes, two margins

The browser adds html, head and body. The `<style>` tag goes in head, which is not displayed. Two boxes are left: html, and body inside it.

`*` gives the same margin to both. Then `&`, outside any other rule, matches html and gives it another margin. Both selectors have the same weight, zero, so the last one wins. With the two rules swapped, `*` takes html back.

| | x | y | size |
| --- | --- | --- | --- |
| html | 150 to 250 | 100 to 200 | 100 × 100px |
| body | 50 to 350 | 140 to 160 | 300 × 20px |

### 2. html is a square in the center

A margin in % is a share of the width, even at the top and at the bottom. `25%` is 25% of 400: 100px. With 150px on each side, 400 − 2 × 150 = 100px are left for the width.

For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 100 = 100px.

### 3. body is the bar

On the sides, the margin is negative, so body gets wider than html: 100 + 2 × 100 = 300px. In quirks mode, body also fills the height of html, minus its own margins: 100 − 2 × 40 = 20px.

The margins of html never merge with those of its children. The top of html stays at y = 100, with or without the 40px of body.

### 4. Two shadows, no offset

The three zeros of each shadow are the horizontal offset, the vertical offset and the blur. The fourth length is the spread: the shadow grows by that much on every side.

- `5vw` is 5% of the 400px width: 20px. This is the frame, from x = 130 to 270 and from y = 80 to 220.
- `2in` is 2 × 96 = 192px. The edges of the canvas are 150px away on the sides, and 100px away at the top and at the bottom. The turquoise covers everything.

The first shadow of the list is painted on top. The dark one has to come first, or the turquoise would hide it.

### 5. One white for the page, one for the bar

The background of html goes to the whole page, not just to its box. A shadow is not painted under its own box. So the two shadows leave a hole of 100 × 100px, and the page shows through it: this is the white square. If I paint html red, the square turns red, except where the bar crosses it.

body is painted after the shadows of html. The bar passes over the frame and over the turquoise. Inside the square, it is white on white.

body only keeps its background because html has one too. Without it, the background of body would go to the page, and the bar would disappear. I checked it with a red background on body only: the square turns red, and there is no bar.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| square | 150 to 250 | 100 to 200 | 100 × 100px |
| frame, outer edge | 130 to 270 | 80 to 220 | 140 × 140px |
| bar | 50 to 350 | 140 to 160 | 300 × 20px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `*` gives the background to html and body at once. With `&>*` in its place (101 characters), only body gets it. It goes to the page, the bar disappears, and 4,000 pixels change.
- The margin of html replaces the one of `*`, so body needs no rule of its own. With its margin in a nested `*{margin:40-100`, the same picture takes 101 characters.
- `&` comes last. With the two rules swapped (99 characters too), html gets the margin of body and becomes wider than the canvas. 90,000 pixels change.
- `25%150` needs no space after the `%`. `100 150` gives the same picture in 100 characters.
- `40-100` needs no space before the minus sign. With it, the same picture takes 100 characters.
- Without the -100px, `margin:40` (95 characters), body is only 20px wide. It is lost in the white square, and 4,000 pixels change.
- The frame is a shadow, not a border. With `border:5vw solid#1A353C`, html gets bigger and needs `margin:80 130`. The same picture takes 106 characters.
- An outline doesn't work here: it is painted over body. With `outline:5vw solid#1A353C` (107 characters), the frame cuts the bar, and 800 pixels change.
- `5vw` is one character shorter than `20px`.
- `2in` is more than needed, but it is short. `150px` gives the same picture in 101 characters. With `149px`, a white line of 1px shows on the left and on the right: 600 pixels change. `1in` is too small: 34,576 pixels change.
- The order of the shadows matters. Swapped (99 characters too), the turquoise hides the frame, and 8,800 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, a space has to come back before the minus sign, and the same picture takes 106 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 108 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs.

The page must have no doctype. With one, the margins without a unit are ignored, and 71,200 pixels change. Adding `px` is not enough: html is only 40px high, body has no height left, and 14,400 pixels change. The CSS Battle judge gives the official code a 100% match.
