---
title: "Dashes standing, dashes lying: four cream Ls in 99 characters"
ref: 2025-05-20
permalink: /2025/05/20/dashes-standing-dashes-lying/
description: "How one dashed border and one quarter turn, shared by html and body, draw the four cream L shapes of the May 20, 2025 CSS Battle target."
target: /assets/targets/2025-05-20.png
target_url: https://cssbattle.dev/play/J5omtqoNWuS9G47zqiWE
colors: ["#282828", "#f9ddc6"]
player: tsaeko
chars: 99
score: 755.69
match: 100
code: |
  <style>*{border-block:5ch dashed#F9DDC6;margin:-40 0;rotate:90deg}&{margin:70 80;background:#282828
---

The May 20 target shows four cream L shapes on a dark gray background. They form a square, and the corner of each L points to the center. Tsaeko gives the same dashed border and the same quarter turn to html and to body. body is inside html, so it turns twice. The dashes of html stand up, the ones of body lie down, and together they make the four Ls.

Use **Teaching colors** to see which box draws which part of each L.

{% include animations/2025-05-20.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                  /* html and body */
  border-block: 5ch dashed#F9DDC6;   /* top and bottom only, 40px in my Chrome */
  margin: -40 0;                     /* for body: over the borders of html */
  rotate: 90deg                      /* html: 90deg, body: 90 + 90 = 180deg */
}
& {                                  /* html */
  margin: 70 80;                     /* 240 × 160px, replaces -40 0 */
  background: #282828                /* the canvas */
```

## How it works

### 1. Two boxes with the same size

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left: html, and body inside it.

html has margins of 70px and 80px. On the sides, 400 − 2 × 80 = 240px are left. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 70 = 160px.

The borders of html take 40px at the top and 40px at the bottom. That leaves 160 − 2 × 40 = 80px for body. In quirks mode, body fills that height too, minus its own margins. They are negative, so they add up: 80 + 2 × 40 = 160px. body is now 240 × 160px, exactly over html.

### 2. Two dashes on each side

`border-block` sets the top and bottom borders, not the left and right ones. `5ch` is five times the width of a 0. In my Chrome, that is 40px.

Each side is 240px long. There, my Chrome paints two dashes of 80px, one at each end, with a gap of 80px between them. So each box has four dashes of 80 × 40px. Without any rotation, the ones of body cover the ones of html exactly.

### 3. One rotation, added twice

`rotate:90deg` turns each box around its center. Both boxes have the same center, (200, 150), which is also the center of the canvas.

- html makes a quarter turn. Its 240 × 160px box now takes 160 × 240px on screen. Its top border goes to the right, its bottom border to the left. The four dashes stand up.
- body turns with html, then makes its own quarter turn: 180° in total. Its top border goes to the bottom, its bottom border to the top. The four dashes lie flat.

| | x | y | size |
| --- | --- | --- | --- |
| dashes of html | 120 to 160, 240 to 280 | 30 to 110, 190 to 270 | 40 × 80px each |
| dashes of body | 80 to 160, 240 to 320 | 70 to 110, 190 to 230 | 80 × 40px each |

### 4. A bar of each makes an L

Each bar of html meets a bar of body, and they share a square of 40 × 40px. That square is the corner of the L. The rest of each bar sticks out by 40px: the one of html goes up or down, the one of body goes to the left or to the right.

An L covers 3,200 + 3,200 − 1,600 = 4,800 pixels. On the target, the four Ls take these places:

| | x | y |
| --- | --- | --- |
| left Ls | 80 to 160 | 30 to 110, 190 to 270 |
| right Ls | 240 to 320 | 30 to 110, 190 to 270 |

### 5. `&` comes last

`*` also matches html, so html gets two margins: `-40 0` and `70 80`. Outside any other rule, `&` matches html, but it weighs no more than `*`. The order decides, and the last one wins. That is why `&{…}` is at the end.

With `&{…}` first, the code has 99 characters too, but html takes the margin `-40 0`. It is then 400px wide and 380px high, and 36,960 pixels change.

The background is only on html, and it goes to the whole canvas. body has none, so the dashes of html stay visible under it.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule draws both boxes. With the border written once for html and once for body, and the rotation on body only, the same picture takes 130 characters.
- The two rotations are different on screen, but written once. Without `rotate:90deg` (86 characters), the dashes of body stay on the ones of html. Four flat bars are left, and 6,400 pixels change.
- `margin:-40 0` makes body as big as html. Without it (86 characters), body keeps the default margin of the browser, 8px in my Chrome, and 21,760 pixels change. With `margin:0` (95 characters), body is only as high as its two borders, and 19,200 pixels change.
- `dashed` takes one more character than `solid`, but it opens the gaps. With `solid` (98 characters), 12,800 pixels change.
- `border-block` removes two sides in one word. With `border` and `border-inline:0`, the same picture takes 109 characters. With `border` alone (93 characters), 25,600 pixels change.
- `&` takes three characters less than `html`, which gives the same picture in 102 characters.
- `5ch` takes one character less than `40px`, which gives the same picture in 100 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 105 characters.
- No space before the `#` of the border. With it, the same picture takes 100 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 108 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: its cream is mostly `#f9ddc7` instead of `#f9ddc6`. In my Chrome (version 159 when this was written), 21,440 pixels differ, but none by more than 9 levels out of 255. When I give each pixel of the target the closest of the two colors, no pixel differs: all the edges are at the same place.

The page must have no doctype. With one, the margins without a unit are ignored, and 35,696 pixels change. Adding `px` is not enough: html and body no longer fill the height, and 31,200 pixels change. The CSS Battle judge gives the official code a 100% match.
