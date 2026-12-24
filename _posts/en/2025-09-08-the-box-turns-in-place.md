---
title: "The box turns in place, its shadows change sides: two staircases in 111 characters"
ref: 2025-09-08
permalink: /2025/09/08/the-box-turns-in-place/
description: "How html and body, in the same place, share three shadows, and how a half turn makes the two teal staircases of the September 8, 2025 CSS Battle target."
target: /assets/targets/2025-09-08.png
target_url: https://cssbattle.dev/play/Eec4Lu4jHQeMKhlkhhTK
colors: ["#fae29e", "#4a9a86"]
player: velmurugan
chars: 111
score: 738.87
match: 100
code: |
  <style>*{background:#FAE29E;margin:25%185;color:4A9A86;box-shadow:69q 0,95px -32q,132q -63q;*{margin:0;scale:-1
---

The September 8 target shows two teal staircases on a pale yellow background. The left one sits lower than the right one, and both go up to the right. Velmurugan Sivaprakasam puts html and body in the same place, in the middle of the canvas, with the same three shadows. The shadows of html make the right staircase. A half turn sends the shadows of body to the left.

Use **Teaching colors** to tell the shadows of html from those of body.

{% include animations/2025-09-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                      /* html and body */
  background: #FAE29E;   /* pale yellow */
  margin: 25%185;        /* html: 30 × 100px, in the center */
  color: 4A9A86;         /* teal, without the #; the shadows take it */
  box-shadow:
    69q 0,               /* right */
    95px -32q,           /* further right, one step up */
    132q -63q;           /* further still, two steps up */
  * {                    /* body, inside html */
    margin: 0;           /* the same box as html */
    scale: -1            /* a half turn */
```

## How it works

### 1. One box in the center

`margin:25%185` gives 25% at the top and at the bottom, and 185px on the left and on the right. A margin in % is counted on the width, even at the top and at the bottom. The canvas is 400px wide, so `25%` is 100px, not 75.

On the sides, 400 − 2 × 185 = 30px are left. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 100 = 100px. The box of html goes from x = 185 to x = 215, and from y = 100 to y = 200.

### 2. Three shadows make a staircase

Each shadow is a copy of the box, 30 × 100px, with no blur. No color is written in `box-shadow`, so the shadows take the text color, set by `color`. `1q` is a quarter of a millimeter, 0.945px.

| | To the right | Up |
| --- | --- | --- |
| `69q 0` | 65.2px | 0 |
| `95px -32q` | 95px | 30.2px |
| `132q -63q` | 124.7px | 59.5px |

From one shadow to the next, there are about 30px to the right, the width of the box. So the three columns stand side by side. There are also about 30px up: these are the steps, at the top and at the bottom.

The exact values overlap a little. The first shadow ends at x = 280.2 and the second one starts at x = 280. The second one ends at x = 310 and the third one starts at x = 309.7. No yellow line shows between them.

### 3. body, in the same place

Inside the first rule, `*{…}` matches everything inside html. Of these elements, only body is displayed. With `margin:0`, it fills html: I measure the same box, 30 × 100px, from (185, 100).

The outer `*` matches body too, so body has the same three shadows. Without `scale`, they would cover those of html, and there would be a single staircase.

### 4. The half turn

`scale:-1` flips body horizontally and vertically. This is the same as a half turn around its center, here (200, 150), the center of the canvas. The box lands exactly on its own place. Its shadows turn with it: they go to the left instead of the right, and down instead of up.

A staircase that goes up to the right still does after a half turn. This is why both shapes lean the same way.

In px, the shadows end up here:

| | x | y | target edges |
| --- | --- | --- | --- |
| html, first | 250.2 to 280.2 | 100 to 200 | 250 to 280, 100 to 200 |
| html, second | 280 to 310 | 69.8 to 169.8 | 280 to 310, 70 to 170 |
| html, third | 309.7 to 339.7 | 40.5 to 140.5 | 310 to 340, 40 to 140 |
| body, first | 119.8 to 149.8 | 100 to 200 | 120 to 150, 100 to 200 |
| body, second | 90 to 120 | 130.2 to 230.2 | 90 to 120, 130 to 230 |
| body, third | 60.3 to 90.3 | 159.5 to 259.5 | 60 to 90, 160 to 260 |

### 5. The boxes don't show

The background of html goes to the whole canvas: this is the pale yellow. body has the same background, so its box can't be seen. With a red background on body, 3,000 pixels turn red: a rectangle of 30 × 100px, between the two staircases. It covers no shadow. The closest ones start 35px away.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows is used twice. Without the rule for body (91 characters), only the right staircase is left, and 9,119 pixels change. With the six shadows on html, adding `,-69q 0,-95px 32q,-132q 63q`, the code takes 118 characters.
- `scale:-1` is the short way to a half turn. With `rotate:180deg` or `rotate:.5turn`, the same picture takes 116 characters.
- `margin:0` is needed. Without it (102 characters), body also has 185px on each side, in a html that is only 30px wide. It ends up 0px wide, its shadows are gone, and 9,119 pixels change.
- `25%` needs no space before the next value. With `25% 185`, or with `100 185`, the same picture takes 112 characters.
- Both values of the margin count. With `margin:185` (108 characters), html is 0px high and both staircases are gone. With `margin:25%` (108 characters), html is 200px wide, and 40,526 pixels change.
- The color is written once, in `color`. With `#4A9A86` in each of the three shadows instead, the same picture takes 119 characters.
- `color` accepts a color without its `#` here, because the page is in quirks mode. With the `#`, the same picture takes 112 characters. `background` doesn't accept it: with `background:FAE29E` (110 characters), the declaration is dropped and the canvas is white.
- `69q`, `-32q`, `132q` and `-63q` each save one character over `65px`, `-30px`, `125px` and `-60px`. With the four values in px, the code takes 115 characters.
- The rule for body is nested. With two rules side by side, `*{…}*>*{…`, the same picture takes 113 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 121 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: the background is `#fae19e` instead of `#fae29e`. So in my Chrome (version 159 when this was written), no pixel is strictly identical, but most of them are only one level out of 255 away. 1,057 pixels are more than 10 levels away.

Some of that comes from the edges in `q`, which don't fall on whole pixels. With `65px 0,95px -30px,125px -60px`, 346 pixels are still more than 10 levels away.

The page must have no doctype. With one, the margin and the color are ignored, html is 0px high, and there are no staircases. Adding the `px` and the `#` is not enough: html is still 0px high. The CSS Battle judge gives the official code a 100% match.
