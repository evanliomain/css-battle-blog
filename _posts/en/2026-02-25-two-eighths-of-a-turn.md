---
title: "Two eighths of a turn: a down arrow in 108 characters"
ref: 2026-02-25
permalink: /2026/02/25/two-eighths-of-a-turn/
description: "How a square on its corner, a bar that turns twice and one list of shadows draw an arrow and two triangles in the February 25, 2026 CSS Battle target."
target: /assets/targets/2026-02-25.png
target_url: https://cssbattle.dev/play/0jKs4xrQSoqpJzvkCpqr
colors: ["#bde4c1", "#9f6766"]
player: emohdaziz
chars: 108
score: 742.9
match: 100
code: |
  <style>*{box-shadow:inset 2in 0#bde4c1,0 0 0 21em#9f6766;rotate:45deg;margin:25%150;*{margin:20-100;font:1q"
---

The February 25 target shows a wide pale green arrow on an old rose canvas. It comes down from the top edge, and its tip is at y = 220. A small green triangle sits on each side, pointing outwards. Mohamed Ali draws all of it with html and body. The same rule turns both by 45°: html is a square on its corner, and body, inside it, ends up standing. The same two shadows color both, but an `em` is not the same size on html and on body.

With **Teaching colors**, each of the four shadows gets its own color.

{% include animations/2026-02-25.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html, and body too */
  box-shadow:
    inset 2in 0 #bde4c1,         /* green, 192px from the left side */
    0 0 0 21em #9f6766;          /* old rose, all around */
  rotate: 45deg;                 /* adds up: body is at 90° */
  margin: 25% 150;               /* html only: body gets another one */
  * {                            /* what is inside html: body */
    margin: 20 -100;
    font: 1q "                   /* 1em is now 0.945px */
```

## How it works

### 1. A 100px square

There is no doctype, so the page is in quirks mode. A bare `150` is read in px, and html fills the height of the canvas, minus its margins.

`25%` is taken from the width, 400px, even for the top and the bottom. So html is 400 - 2 × 150 = 100px wide and 300 - 2 × 100 = 100px tall. It is in the center of the canvas.

### 2. Two shadows, inside and outside

- **`inset 2in 0#bde4c1`**: the shadow comes in from the left side and moves by 2in, or 192px. The box is only 100px wide, so the shadow fills it with green.
- **`0 0 0 21em#9f6766`**: no offset, no blur, only a spread. On html, 1em is 16px, so this shadow goes 21 × 16 = 336px past the box on every side. It is the background.

An outer shadow is never painted under its own box. The green and the old rose don't overlap.

### 3. The first eighth of a turn

`rotate:45deg` turns html around its center, (200, 150). The square now stands on its corner: it goes from x = 129.3 to 270.7 and from y = 79.3 to 220.7. The bottom corner will be the tip of the arrow.

The outer shadow turns too. Its sides are 50 + 336 = 386px away from the center, and the corners of the canvas are 250px away. So it still covers everything.

### 4. The second eighth of a turn

The nested `*` gives body its own margins, `20-100`. body is 100 + 2 × 100 = 300px wide and 100 - 2 × 20 = 60px tall, with the same center as html.

It has `rotate:45deg` too, and it is inside html. The two turns add up to 90°. On the canvas, body is 60px wide and 300px tall: from x = 170 to 230, and from the top edge to the bottom edge.

### 5. The bar and the tip

After a quarter turn, the left side of body is at the top. Its inset shadow fills 192px out of 300, from y = 0 to y = 192. That is the bar.

The last 108px of body are transparent, so html shows through: first the bottom corner of the green square, then its old rose shadow. At the sides of the bar, x = 170 and x = 230, the square ends at y = 190.7. The bar goes just past that point, so the two greens join.

### 6. A tiny em for the triangles

On body, `font:1q"` sets the font size to a quarter of a millimeter, or 0.945px. The same `21em` is now only 19.84px. body is painted after html, so this shadow hides a band of the green square on each side of the bar, from x = 150.16 to 170 and from x = 230 to 249.84.

Only the left and right corners of the square are left. They are the two triangles.

### 7. A quote that nobody closes

`font` needs a size and a font family. The `"` opens a string, the code ends, and CSS closes the string itself. The family is an empty string, and that is enough for a valid declaration.

`head` and `style` match `*` too, but they are not displayed.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One list of shadows for two boxes. With a second list on body instead of the font, `box-shadow:inset 2in 0#bde4c1,0 0 0 21q#9f6766`, the same picture takes 146 characters.
- The small font is what keeps the triangles. Without `;font:1q"` (99 characters), the shadow of body is 336px wide too. The triangles are gone, and 924 pixels change.
- A fixed size can't do both jobs. With `20px` instead of `21em` (108 characters), the bands are right, but html no longer covers the canvas, and 89,370 pixels change.
- The quote is needed. Without it (107 characters), the font is not valid any more, and the same 924 pixels change.
- `font:1q"` is shorter than `font-size:1q`, which gives the same picture in 112 characters.
- `21em` is the closest whole number. With `20em`, the bands are 18.9px wide, and 172 pixels change. With `22em`, they are 20.8px wide, and 164 pixels change.
- The inset shadow stops, a background doesn't. With `background:#bde4c1` instead of the inset shadow (108 characters too), body is green down to the bottom edge. The tip is gone, and 5,668 pixels change.
- `2in` is shorter than `192px` (110 characters) and `12pc` (109), for the same picture. `1in` is too short: it leaves a strip of html empty and a notch on each side of the bar, and 492 pixels change. `3in` is too long: the bar goes down to y = 288, and 4,948 pixels change.
- One `rotate` for both boxes. Without it (95 characters), 17,230 pixels change.
- `25%150` needs no space, because the `%` ends the number. `100 150` gives the same picture in 109 characters.
- `20-100` needs no space either: the minus sign starts a new number. With `20-99`, the code is down to 107 characters, but body is 2px too short. An old rose line shows at the top of the bar, and 64 pixels change.
- The margins have no unit, thanks to quirks mode. With `150px`, `20px` and `-100px`, the code takes 115 characters.
- A `#` starts a new value: no space is needed after `0` or after `21em`. A space in either place makes it 109 characters.
- Nothing is closed at the end. With `"}}</style>`, the same picture takes 119 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target, in the same places. The target image is a JPEG, and its colors vary a little around the shapes. 1,075 pixels differ from it by more than 8 in one channel, all of them within 8px of an edge. 23 of them differ by more than 60. 21 are on the upper left side of the left triangle, where the green of the target goes one pixel further. The last 2 are at y = 191, at both sides of the bar, which goes a little lower than the square.

My Chrome also counts a page 330px tall, more than the canvas. If your browser shows a scroll bar that takes some width, the picture is distorted: with a 15px bar, html is 85 × 108px, and the triangles are no longer at the same height. The CSS Battle judge gives the official code a 100% match.
