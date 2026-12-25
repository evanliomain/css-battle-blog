---
title: "145° looks just like -35°: a turquoise X in 102 characters"
ref: 2025-01-16
permalink: /2025/01/16/145-degrees-looks-like-minus-35/
description: "How html and body, two boxes with no width, become two thick bars and cross thanks to two turns that add up, for the January 16, 2025 CSS Battle target."
target: /assets/targets/2025-01-16.png
target_url: https://cssbattle.dev/play/jW7bfQ21VqOIGtnnkcfH
colors: ["#8f77da", "#a1e6e4"]
player: levito
chars: 102
score: 751.31
match: 100
code: |
  <style>*{rotate:35deg;margin:-9.8%50%19.8%;outline:38q solid#A1E6E4;*{rotate:110deg;background:#8F77DA
---

The January 16 target shows a big light turquoise X on a purple background. The top of the canvas cuts its two upper ends. Veit Lehmann shrinks html and body to two lines with no width, exactly one on the other. An outline makes a thick bar out of each. html turns by 35°, and body by 145° in all. For a bar, 145° looks just like -35°: the X is symmetric.

Use **Teaching colors** to tell the two bars apart, and **Wide view** to see the ends that the canvas cuts.

{% include animations/2025-01-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  rotate: 35deg;                /* html only: body has its own, below */
  margin: -9.8%50%19.8%;        /* html: -39px, 200px, 79px; body: 0 */
  outline: 38q solid#A1E6E4;    /* 35px on each side of a line */
  * {                           /* body only */
    rotate: 110deg;             /* on top of the 35deg of html */
    background: #8F77DA         /* goes to the whole canvas */
```

## How it works

### 1. A box with no width

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left. The outer `*` matches both. The nested `*` only matches what is inside html, so body.

`margin:-9.8%50%19.8%` has three values: the top, the sides, the bottom. A margin in percent counts on the width of the parent, even at the top and at the bottom. For html, that is the 400px of the canvas:

- on the sides, 50% is 200px, and 400 − 2 × 200 = 0px are left;
- at the top, -9.8% is -39.2px: html sticks out of the canvas;
- at the bottom, 19.8% is 79.2px.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 + 39.2 − 79.2 = 260px.

So html is a line, 0px wide and 260px high. Its middle is at the point (200, 91), rounded to the pixel.

### 2. body lands on the same line

body gets the same percentages, but its parent is html, which is 0px wide. A percentage of 0 is 0: in my Chrome, the three margins of body measure 0px. body fills html, and has the same size and the same place.

These zeros are useful. By default, body has a margin of 8px. When I keep the percentages for html only, body starts 8px further right and 8px lower, it is only 244px high, and 1,872 pixels change.

### 3. The outline gives the width

An outline is painted around the box, and takes no room. Around a line, the left side and the right side touch. There is no hole, only a full bar.

`38q` is 35.9px. My Chrome drops the decimals and paints 35px. The bar is 2 × 35 = 70px wide and 260 + 2 × 35 = 330px high. The corners are square, because the boxes have no `border-radius`.

At this point, html and body draw the same bar at the same place.

### 4. 35 + 110 = 145

`rotate:35deg` turns html around its middle. body is inside html, so it turns along. Then it adds its own turn, `rotate:110deg`, around the same point: 35 + 110 = 145°.

A bar that makes a half turn lands on itself. So I can take 180° away: 145 − 180 = -35°. One bar leans by 35° to the right, the other one by 35° to the left, and they cross in their middle.

`rotate:-70deg` says it more directly: 35 − 70 = -35°. It has the same length, and gives the same picture.

The outline of body is painted over the one of html. They have the same color, so it doesn't show.

### 5. The canvas cuts the top

The whole X goes from y = -64 to y = 246. Its upper ends are entirely above the canvas: their lowest corners are at y = -24. The lower ends are whole.

These are the points I compute from the boxes, and the ones I read on the target:

| | computed | on the target |
| --- | --- | --- |
| left arm, along the top edge | x = 93.7 to 179.1 | x = 94 to 180 |
| right arm, along the top edge | x = 220.9 to 306.3 | x = 221 to 306 |
| upper notch | y = 29.8 | y = 30 |
| lower notch | y = 151.8 | y = 152 |
| left and right notches | x = 157.3 and 242.7 | x = 157 and 243 |
| outer corners, at the bottom | (76.7, 205.9) and (323.3, 205.9) | (77, 206) and (323, 206) |
| lowest corners | (134, 246) and (266, 246) | (134, 246) and (266, 246) |

### 6. The purple is on body

html has no background. In that case, the one of body goes to the whole canvas. body has no width, so it has no surface to paint anyway. To check, I gave html a white background: everything around the X turns white, and no purple is left.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The percentages are there for body. In pixels, `margin:-39 200 79` is three characters shorter (99 characters), but body gets these margins too. It is 200px further, only 220px high, and 25,460 pixels change. With `;margin:0` at the end to cancel them, the same picture takes 108 characters.
- `50%` has to take the whole width. With `49%` (102 characters too), html is 8px wide. Its bar is thicker, with a slit in the middle, and 5,210 pixels change. With `51%`, there is still no width left, but the X moves 4px to the right, and 4,246 pixels change.
- The last value moves the X up. With `margin:-9.8%50%` (97 characters), the bottom gets -39.2px as well: the bars are longer, the X is in the middle of the canvas, and 37,248 pixels change.
- The decimals choose the pixel. With `-9.7%50%19.7%`, I get the same picture. With `-9.9%50%19.9%`, the X is 1px higher, and 1,878 pixels change. Both take 102 characters.
- An outline takes no room. With `border` (101 characters), html is 70px wide, body starts at the inner edge of its border and is only 190px high. The bars no longer cross in their middle, and 28,184 pixels change.
- `38q` is one character shorter than `35px`, for the same picture. With `37q`, the outline is 34px thick, and 2,286 pixels change. With `39q`, it is 36px thick, and 2,276 pixels change.
- The nested turn has to be 110deg or -70deg. `70deg` is one character shorter (101 characters), but body is then at 105°, almost lying down, and 26,247 pixels change. Without any turn of its own (88 characters), it takes the 35deg of `*` a second time, which makes 70°, and 28,198 pixels change.
- `rotate` is a property of its own. With `transform:rotate(…)` twice, the same picture takes 124 characters.
- The second rule is nested in the first. With `}* *{` in place of `;*{`, the same picture takes 104 characters.
- No space after a `%`, nor before the `#` of the outline. Each one would add a character, for the same picture.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 112 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,278 pixels differ from the target. All of them are less than 1px away from the slanted edges of the X. For 506 of them, the difference is at most 8 levels out of 255.

The page must have no doctype. With one, html no longer fills the height: both boxes are 0 × 0px. Only the tips of two small squares are left at the top of the canvas, and 34,254 pixels change. With `height:260px` in the first rule as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
