---
title: "The same two shadows, eight times smaller: two blocks and their stripes in 121 characters"
ref: 2026-01-11
permalink: /2026/01/11/the-same-two-shadows-eight-times-smaller/
description: "How two shadows written once in ch, on html and on body, draw the January 11, 2026 CSS Battle target."
target: /assets/targets/2026-01-11.png
target_url: https://cssbattle.dev/play/9hxdHn3366ofYtrDhBUX
colors: ["#5aa4b7", "#4c455b", "#f9eaf1"]
player: emohdaziz
chars: 121
score: 726.24
match: 100
code: |
  <style>*{background:#5aa4b7;margin:125 180;box-shadow:-5ch 5ch 0 5ch#4c455b,5ch -5ch 0 5ch#f9eaf1;*{margin:20 0;font:2px"
---

The January 11 target shows two blocks that cross on a blue-green background: a very pale pink one at the top right, and a dark purple one at the bottom left. Where they cross, there are five thin horizontal stripes. Mohamed Ali draws the two blocks with two shadows of html. The same two shadows, on body, draw the stripes. They are written only once, in `ch`, and the text of body is eight times smaller.

**Teaching colors** separate the shadows of html from the shadows of body. A magnifier shows the stripes in the last steps.

{% include animations/2026-01-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                           /* html and body */
  background: #5aa4b7;        /* blue-green */
  margin: 125 180;            /* html: 40 × 50px, in the center */
  box-shadow:
    -5ch 5ch 0 5ch #4c455b,   /* dark purple, bottom left */
    5ch -5ch 0 5ch #f9eaf1;   /* pale pink, top right */
  * {                         /* body */
    margin: 20 0;             /* 40 × 10px, in the middle of html */
    font: 2px "               /* 1ch goes from 8px to 1px */
```

## How it works

### 1. Two boxes in the center

`*` matches every element. Only html and body are displayed: head and style are not. The nested `*` matches the elements inside another one, so body, but not html. It comes later, so its margin wins on body.

The page has no doctype, so it is in quirks mode. There, the margins need no unit, and html fills the height of the window minus its margins. body fills html in the same way. I measure:

| | x | y | width | height |
| --- | --- | --- | --- | --- |
| html | 180 | 125 | 40px | 50px |
| body | 180 | 145 | 40px | 10px |

The background of html covers the whole canvas. This gives the blue-green.

### 2. Two shadows for two blocks

`ch` is the width of the character 0. html has the default text size, 16px, and I measure 1ch = 8px. So `5ch` is 40px.

Each shadow has a spread of `5ch`: it goes 40px past the box on each side. It is therefore 120 × 130px. Then the offset moves it by 40px on both axes:

- the dark purple one goes left and down. It starts at (100, 125);
- the pale pink one goes right and up. It starts at (180, 45).

### 3. They cross exactly on html

The offset is equal to the spread. So the first shadow keeps the right edge and the top edge of html, and the second one keeps the left edge and the bottom edge. Their overlap is the box of html itself: from x = 180 to 220, and from y = 125 to 175.

A shadow is never painted under its own box. And the background of html went to the canvas. So the overlap stays blue-green. Without body, I see a plain rectangle of 40 × 50px there.

### 4. The same shadows, eight times smaller

body matches the first `*` too, so it has the same two shadows. But `5ch` is not computed once for all: each element uses its own font. The nested rule gives body 2px text. I measure 1ch = 1px there, so `5ch` is 5px.

The box of body is 40 × 10px. Each of its shadows is 50 × 20px, and moves by 5px. The offset is still equal to the spread, so these two shadows cross exactly on the box of body.

### 5. Five stripes

body is painted over html. From top to bottom, between x = 180 and 220:

| y | what shows | color |
| --- | --- | --- |
| 125 to 135 | the canvas | blue-green |
| 135 to 145 | the second shadow of body | pale pink |
| 145 to 155 | the background of body | blue-green |
| 155 to 165 | the first shadow of body | dark purple |
| 165 to 175 | the canvas | blue-green |

The shadows of body are wider than html. The dark one goes 10px past it on the left, and the pink one 10px past it on the right. Each one falls on the block of its own color, so it doesn't show.

### 6. A quote that opens and never closes

`font` needs a size and a font family. Here, the family is just `"`, the start of a string. The end of the file closes this string. The family is an empty string, and Chrome accepts it: it reads the declaration as `font: 2px ""`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows for two sizes. With the shadows of body written again in px, and no `font`, the same picture takes 166 characters.
- `5ch` is short, and gives whole pixels in both sizes. With `2.5em`, the same picture takes 133 characters.
- The final `"` is needed. Without it (120 characters), the `font` declaration is dropped and body keeps 16px text. Its shadows then cover html, only the stripe in the middle is left, and 800 pixels change.
- `"` is the shortest family. With `font:2px a`, the same picture takes 122 characters. With `font-size:2px`, it takes 125.
- `2q` would save one more character, but it is 1.89px. The shadows of body no longer end on whole pixels, and 136 pixels change.
- `*` nested in `*` matches body. With `body` in its place, nested or not, the same picture takes 124 characters.
- The `0` in `margin:20 0` is needed. With `margin:20` (119 characters), body has no width left. Its shadows are only 10px wide, and 800 pixels change.
- The `0` in the shadows is the blur. Without it (117 characters), the last `5ch` becomes a blur, the shadows no longer grow, and 30,536 pixels change.
- No unit in the margins. With `125px 180px` and `20px 0`, the same picture takes 127 characters.
- No space before the `#` of the two shadow colors. With one before each, the same picture takes 123 characters.
- Nothing is closed at the end. With `"}}</style>` added, the same picture takes 132 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target, pixel for pixel.

The page must have no doctype. With one, and with units in the margins, html is only 20px high and body has no height. The blocks are 100px high instead of 130, and 6,800 pixels change. The CSS Battle judge gives the official code a 100% match.
