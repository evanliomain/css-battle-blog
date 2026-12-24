---
title: "Each box shows one of its two shadows: pink bands and a black pill in 91 characters"
ref: 2025-08-22
permalink: /2025/08/22/each-box-shows-one-of-its-two-shadows/
description: "How html and body share two shadows, and how each of them shows only one, to draw the August 22, 2025 CSS Battle target."
target: /assets/targets/2025-08-22.png
target_url: https://cssbattle.dev/play/meqzxoysSSjCTt6NVx5H
colors: ["#f78888", "#000000", "#ffffff"]
player: selenit
chars: 91
score: 768.03
match: 100
code: |
  <style>*{margin:0 130;box-shadow:0 0 0 53q#e007,0-3in;*{margin:413-80-163;border-radius:1in
---

The August 22 target shows two pink vertical bands on a white background. They run from the top of the canvas to the bottom. In the middle, a big black horizontal pill goes over both of them. Ilya Streltsyn gives the same two shadows to html and to body, one pink and one black. Then they place the boxes so that each one shows a single shadow: html the pink one, body the black one.

Use **Wide view** to see the two other shadows, above and below the canvas, and **Teaching colors** to tell the four of them apart.

{% include animations/2025-08-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html, and body too */
  margin: 0 130;            /* html: a 140px column in the center */
  box-shadow:
    0 0 0 53q#e007,         /* pink, 50.08px larger on each side */
    0-3in;                  /* black, 288px higher */
  * {                       /* body */
    margin: 413-80-163;     /* 300 × 50px, below the canvas */
    border-radius: 1in      /* round ends */
```

## How it works

### 1. Two boxes that do not show

`*` matches every element, and the nested `*` matches every element inside another one. body gets both rules. The shadows come from the first one, and the margins of the second one replace those of the first. head and style match too, but they are not displayed.

No box has a background. Everything you see is a shadow.

The side margins leave html 400 − 2 × 130 = 140px, from x = 130 to x = 270. The page has no doctype, so it is in quirks mode, and html fills at least the height of the window.

### 2. The pink shadow makes two bands

In `0 0 0 53q`, the two offsets and the blur are 0. Only the spread is left. 1q is a quarter of a millimeter, so `53q` is 50.08px. The shadow goes past html by that much on each side.

A shadow is not painted under its own box, even when the box has no background. The column of html stays white. The top and the bottom of the shadow are outside the canvas. Two bands are left, one on each side of html.

### 3. A pink made of red

`#e007` has four digits: red, green, blue and opacity. `#e00` is a bright red, and the last `7` means 7/15, a bit less than half. Over the white of the canvas:

- red: 238 × 7/15 + 255 × 8/15 = 247;
- green and blue: 0 × 7/15 + 255 × 8/15 = 136.

In my render, the bands are `#f78888`. That is exactly this color.

### 4. The black shadow of html stays hidden

`3in` is 3 × 96 = 288px. The second shadow has no blur and no spread. It has the size of its box and sits 288px higher. It has no color either, so it takes the color of the text, black by default.

For html, it starts at y = -288, above the canvas. It is as wide as html and right above it, so the part that comes down into the canvas is under html, and is not painted.

### 5. body goes down, its black shadow comes up

body is inside html. With -80px on each side, it is 140 + 2 × 80 = 300px wide, from x = 50 to x = 350. In my Chrome, its height is what its margins leave of the 300px of the window: 300 − 413 + 163 = 50px.

The top margin puts it at y = 413, below the canvas. Its two shadows go to different places:

- the black one is 288px higher: 413 − 288 = 125. It lands in the middle of the canvas, from y = 125 to y = 175;
- the pink one stays around body. It starts at 413 − 50.08 = 362.92, and the canvas stops at 300. It never shows.

`1in` is 96px, much more than the 25px a box 50px high can use. The browser reduces the radius, and the ends are half circles. The shadow has the same shape as the box.

### 6. Black over pink

body is painted after html, so its shadows go over the ones of html. The black one is opaque, and the bands stop at the edge of the pill.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| left band | 80 to 130 | 0 to 300 | 50 × 300px |
| right band | 270 to 320 | 0 to 300 | 50 × 300px |
| pill | 50 to 350 | 125 to 175 | 300 × 50px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The black shadow draws the pill from far away, so nothing has to remove the pink shadow of body. With body in the middle of the canvas, `margin:125-80`, it needs its own `box-shadow:inset 0 1in`, which fills it with black and replaces the pink shadow. The same picture then takes 104 characters.
- The black shadow has no color. With `#000`, the same picture takes 95 characters.
- The shadow goes up, not down. `0-3in` needs no space, because the minus sign starts a new value. With a shadow that goes down, `0 3in`, and body above the canvas, `margin:-163-80 413`, the same picture takes 92 characters.
- `3in` moves body far enough. With `0-2in` and `margin:317-80-67` (90 characters), the pill stays in place, but the pink shadow of body starts at y = 266.92. It comes into the canvas, and 11,484 pixels change.
- `3in` is two characters shorter than `288px`: with it, the same picture takes 93 characters.
- `#e007` is two characters shorter than the opaque `#f78888`. The same picture takes 93 characters with it. The three-digit `#f88` (90 characters) is another pink, and all 25,000 pixels of the bands change.
- `53q` is one character shorter than `50px`. The two values are not equal: with `50px` (92 characters), 500 pixels change, in the columns x = 79 and x = 320.
- `1in` is one character shorter than `25px`. The same picture takes 92 characters with it. Without the radius (73 characters), the pill has square corners, and 652 pixels change.
- The third margin gives body its height. With `413-80` (87 characters), body has a height of 0. The pill disappears, and 14,532 pixels change.
- `413-80-163` has no space. With spaces, the same picture takes 93 characters.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 93 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the minus signs need a space again, and the same picture takes 101 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 101 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 25,686 pixels differ from the target:

- 25,000 are the visible pixels of the two bands. They are `#f78888` in my render and `#f88889` in the target image, one level apart in red and in blue;
- 500 are in the columns x = 79 and x = 320, next to the bands. `53q` is a bit more than 50px, and these columns are a very light pink, `#fff6f6`. They are white in the target;
- 186 are on the edges of the round ends of the pill, less than 1px away from the curve.

The page must have no doctype. With one, the margins without a unit are ignored, and 56,814 pixels change. Adding `px` is not enough: body has a height of 0, the pill disappears, html stops at y = 250, and 21,532 pixels change. The CSS Battle judge gives the official code a 100% match.
