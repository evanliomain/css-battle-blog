---
title: "An L plus a dot, four times: a red cross in 114 characters"
ref: 2024-10-18
permalink: /2024/10/18/an-l-plus-a-dot-four-times/
description: "How the dashed outline of html and the dotted border of body share one square, and leave the red cross of the October 18, 2024 CSS Battle target."
target: /assets/targets/2024-10-18.png
target_url: https://cssbattle.dev/play/qeByv0DqHlPT7fUKDkOW
colors: ["#84271c", "#191210"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 114
score: 734.95
match: 100
code: |
  <style>*{background:#84271C;color:191210;outline:dashed 5ch;margin:70 120;*{border:dotted 5pc;margin:-40;font:60q'
---

The October 18 target shows a dark red cross on an almost black background. Its four arms end square, but the four inner corners are hollowed out in a quarter circle. James Whitehead never draws the cross. The page is red, and only the dark parts are painted. Next to each inner corner, the dark part is an L plus a dot: the L comes from the dashed outline of html, the dot from the dotted border of body.

Use **Teaching colors** to tell the two outlines and the border apart, and **Wide view** to see how far the outline of body goes.

{% include animations/2024-10-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html and body */
  background: #84271C;      /* the canvas: this is the cross */
  color: 191210;            /* the outlines and the border take it */
  outline: dashed 5ch;      /* 40px on html, 141px on body */
  margin: 70 120;           /* html: 160 × 160px */
  * {                       /* body */
    border: dotted 5pc;     /* 80px: a dot in each corner */
    margin: -40;            /* 240 × 240px */
    font: 60q '             /* bigger text, so a thicker outline */
```

## How it works

### 1. Two boxes, 40px apart

The browser adds html, head and body. head is not displayed, so two boxes are left. `*` matches both of them. The nested `*` only matches what is inside html, so its rule goes to body.

| | x | y | size |
| --- | --- | --- | --- |
| html | 120 to 280 | 70 to 230 | 160 × 160px |
| body | 80 to 320 | 30 to 270 | 240 × 240px |

The page has no doctype, so it is in quirks mode. html fills the height of the window, minus its margins: 300 − 2 × 70 = 160px. Its width is 400 − 2 × 120 = 160px. body fills html, and its margin of -40px makes it stick out by 40px on each side: 160 + 2 × 40 = 240px.

The background of html goes to the whole canvas. body has the same red background, on top of the same red.

### 2. The outline of html: four Ls

`5ch` is five times the width of a 0. On html, in my Chrome, that is 40px. An outline goes outward: this one starts at the edge of html and covers a ring of 240 × 240px, from (80, 30) to (320, 270).

In my Chrome, a dash is twice as long as the outline is thick: 80px. On each side of the ring, there is one dash at each end, and 240 − 2 × 80 = 80px are left for the gap in the middle. At each corner, the dash of one side meets the dash of the other. Together, they make an L with two arms of 80px, 40px thick.

### 3. The border of body: four dots

A border goes inward. body covers 240 × 240px, from (80, 30) to (320, 270): the same square as the ring of html. Its border takes the room from there toward the center.

`5pc` is 80px: 1pc is 16px. The dots are round, and as wide as the border is thick. On each side, there is a dot, a gap of 80px and a dot. The corners are shared, so there are four dots. Their centers are at (120, 70), (280, 70), (120, 230) and (280, 230): the four corners of html.

### 4. An L plus a dot

Take the top left corner. The L fills a square of 80px, except for its bottom right quarter, a hole of 40 × 40px. The dot is in the same square of 80px. With a radius of 40px, it puts a quarter disc in this hole.

When I give each layer its own color, the outline of html is on top. It hides the rest of the dot, and only this quarter disc shows. Both have the same color, so what I see is a square with one round corner, turned toward the center.

The gaps do the rest. The one of the outline and the one of the border are both 80px long, at the same place. They leave the four arms of the cross, 80px wide.

### 5. The outline of body: everything around

body has the outline of the first rule too, `dashed 5ch`. But `font:60q'` gives it a text size of 56.7px (1q is a quarter of a millimeter, about 0.945px). There, `5ch` is 141px in my Chrome.

This outline starts at the edge of body, so just outside the square of 240px. It goes from x = -61 to x = 461, and from y = -111 to y = 411. It covers all the canvas around the square: 62,400 pixels.

It is dashed, but no gap shows. At this thickness, a dash would be 2 × 141 = 282px long. Two of them need 564px, and a side is 240 + 2 × 141 = 522px. In my render, it is a full ring.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| upright arm | 160 to 240 | 30 to 270 | 80 × 240px |
| lying arm | 80 to 320 | 110 to 190 | 240 × 80px |

The four hollow corners follow circles with a radius of 40px, centered on the corners of html.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `outline` serves two boxes with two thicknesses, because `ch` follows the size of the text. With `outline-width:2in` on body in place of the font, the same picture takes 122 characters. With `40px` in place of `5ch` (115 characters), body gets 40px too. Its outline then has gaps, and 35,200 pixels change.
- `60q` leaves some room. With `51q` (114 characters too), the outline of body is 120px thick and the picture is the same. With `50q`, it is 118px thick. A gap of 95px opens in the middle of each side, and 21,120 pixels change.
- `font` needs a font name. The quote starts one, and the end of the code closes it: the name is empty, and that is enough. Without the quote (113 characters), the declaration is not valid, and 35,200 pixels change. With a letter as the name, `font:60q a`, the same picture takes 115 characters. With `font-size:60q`, it takes 118.
- The outline and the border have no color, so they take the one of the text. With `#191210` written in both of them and no `color`, the same picture takes 115 characters.
- `color:191210` has no `#`: quirks mode accepts it. With the `#`, the same picture takes 115 characters.
- With `solid` in place of `dashed` (113 characters), the gaps of html close. The four arms are cut off, and 12,800 pixels change.
- Without the border (96 characters), the inner corners become square steps, and 5,137 pixels change.
- With `dashed` for the border too (114 characters), there is no gap either: two dashes would need 320px, and a side is 240px. Only a red square of 80px is left in the middle, and 27,142 pixels change.
- `5pc` is one character shorter than `80px`, which gives the same picture in 115 characters.
- The rule of body is nested. Written after the other one, as `}* *{`, it gives the same picture in 116 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 120 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 125 characters.

## If you try it at home

The code must stop right after the quote. With a line break after it, the string is not valid, the font is ignored, and 35,200 pixels change. Some editors add this line break when they save the file.

In my Chrome (version 159 when this was written), all the straight edges are exactly the ones of the target. The target is a JPEG, so its colors vary a little. If I give each pixel the nearer of the two colors, 48 pixels differ from the target. All of them are on the round corners, less than 0.5px away from the circle.

The default font matters, since `ch` depends on it. Mine is Times. With Arial everywhere, the outline of html is 44px thick, and 1,280 pixels change.

The page must have no doctype. With one, the color without `#` and the margins without a unit are ignored, and 101,240 pixels change. Adding the `#` and `px` is not enough: html no longer fills the height, it is only 80px high, and 20,742 pixels change. The CSS Battle judge gives the official code a 100% match.
