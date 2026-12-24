---
title: "The same 5ch is 40, 60, then 50px: nine cream bars in 157 characters"
ref: 2025-12-31
permalink: /2025/12/31/the-same-5ch-is-40-60-then-50px/
description: "How one border, read at three font sizes, draws the nine cream bars of the December 31, 2025 CSS Battle target."
target: /assets/targets/2025-12-31.png
target_url: https://cssbattle.dev/play/AguzBG5gcFu0H7E5zHvN
colors: ["#9d92c8", "#f9ddc6"]
player: pindaros
chars: 157
score: 689.58
match: 100
code: |
  <p><p><style>*{background:#9D92C8;border-block:5ch solid#F9DDC6;margin:60 40;*{margin:-100 220-100 60;font:6vw'';*{height:100;margin:90-160-490 160;font:5vw'
---

The December 31 target shows nine cream bars on a lavender background. Three are in a row at the top, three in a row at the bottom. Two vertical bars touch the edges of the canvas on the left, and one stands on the right. They only touch at their corners. Pindaros writes a single border for html, body and two paragraphs. Its thickness is in `ch`, so it changes with the font size of each element.

Use **Teaching colors** to see which element each bar comes from, and **Wide view** to see the borders that fall above and below the canvas.

{% include animations/2025-12-31.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                              /* two empty boxes */
<style>
* {                                 /* html, body and both p */
  background: #9D92C8;              /* lavender */
  border-block: 5ch solid #F9DDC6;  /* cream, at the top and at the bottom */
  margin: 60 40;                    /* for html */
  * {                               /* body and both p */
    margin: -100 220 -100 60;       /* for body */
    font: 6vw '';                   /* 24px: 5ch = 60px */
    * {                             /* both p */
      height: 100;
      margin: 90 -160 -490 160;
      font: 5vw '                   /* 20px: 5ch = 50px */
```

## How it works

### 1. Four boxes, three levels

The second `<p>` closes the first one: they are side by side in body. The `<style>` tag is inside the second p, but it is not displayed. The four visible boxes are html, body and the two p.

The outer `*` matches all of them. The nested `*` needs one element around it: it matches body and the p. The third one needs two: it matches the p only. All these rules have the same weight, so the last one that matches wins. The background and the border are written only once, and every box has them. I measure:

| | x | y | border |
| --- | --- | --- | --- |
| html | 40 to 360 | 60 to 240 | 40px |
| body | 100 to 140 | 0 to 300 | 60px |
| first p | 260 to 300 | 150 to 350 | 50px |
| second p | 260 to 300 | -50 to 150 | 50px |

### 2. One 5ch, three thicknesses

A `ch` is the width of the digit 0 in the font of the element. In my Chrome, the default font is Times, where a 0 is half as wide as the font size.

- html keeps the default size, 16px: `5ch` is 5 × 8 = 40px.
- body has `6vw`, or 24px: `5ch` is 5 × 12 = 60px.
- The p have `5vw`, or 20px: `5ch` is 5 × 10 = 50px.

`font` needs a font name. Here it is an empty string, which matches no font, so Chrome falls back to its default one. If I write `Times` instead, no pixel changes.

### 3. Heights that come from quirks mode

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, margins included: 300 - 2 × 60 = 180px. Its two borders take 80px, and 100px are left inside.

body fills those 100px in the same way. Its margins of -100 add 200px: it is 300px high, from the top edge of the canvas to the bottom edge. Its width is what the side margins leave: 320 - 60 - 220 = 40px.

### 4. Lavender that cuts the long bars

The background of html covers the whole canvas. Its borders draw two bars, 320px long and 40px high.

body is painted over html. Between its two borders, from y = 60 to y = 240, its lavender background hides a 40px square of each long bar. Its borders draw the two vertical bars on the left, 60px high.

### 5. A second p that climbs above the first

Each p is 200px high: 100px of height, and two borders of 50px. The first one starts 90px below the top border of body, at y = 150, and ends at y = 350.

Between the two p, the bottom margin of the first one, -490, meets the top margin of the second one, 90. They collapse into a single margin of -400. The second p therefore starts at y = -50, and ends at y = 150, right where the first one starts.

The bottom border of the second p and the top border of the first one touch. Together they are the bar on the right, 100px high. The two other borders are outside the canvas.

The side margins, 160 and -160, only move the p: they stay 40px wide, like the inside of body, but 160px further right. Their backgrounds hide one more square of each long bar. Each one is now in three pieces, 60, 120 and 60px long.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once, and the font does the rest. With `border-width:60 0` and `border-width:50 0` instead of the two fonts, the same picture takes 172 characters.
- `5ch` follows the font. With `40px` (158 characters), the three borders are 40px thick, and 7,200 pixels change.
- `font` is shorter than `font-size`, even with a font name. With `font-size:6vw` and `font-size:5vw`, the same picture takes 164 characters. With `font:6vw` and `font:5vw` alone (154 characters), both declarations are ignored, and 7,200 pixels change.
- `6vw` and `5vw` are one character shorter than `24px` and `20px`. With the pixels, the same picture takes 159 characters.
- `border-block` leaves the sides alone. With `border` (151 characters), each box also has cream sides, which push the boxes inside it. 61,600 pixels change. With `border:solid#F9DDC6;border-width:5ch 0`, the same picture takes 166 characters.
- There are two p because each one draws half of the bar. With a single `<p>` (154 characters), the upper half is missing, and the long bar at the top keeps its last square. 3,600 pixels change.
- The margin of -490 brings the second p back up. With 0 instead (155 characters), the second p starts at y = 440, and html grows to 580px. 15,600 pixels change.
- `height:100` keeps lavender between the borders of the p. Without it (146 characters), each p is only two borders, 100px high in all. 5,600 pixels change.
- No space before a minus sign, in `220-100` and `90-160-490`. With the spaces, the same picture takes 160 characters. With a space before `#F9DDC6`, it takes 158.
- No unit in the margins and the height: quirks mode reads them as pixels. With the `px`, the same picture takes 182 characters.
- The rules are nested. With `}body{` and `}p{` instead of `;*{`, the same picture takes 160 characters.
- Nothing is closed at the end, not even the string. With the second quote, the same picture takes 158 characters. With `'}}}</style>` added, it takes 169.

## If you try it at home

In my Chrome (version 159 when this was written), the nine bars have the same edges as in the target. The target image is a JPEG file: its colors are slightly shifted. All its pixels differ from my render, but only 184 of them by more than 10 levels.

The page is taller than the window. My render hides the scrollbars. With a scrollbar of 15px on the right, html is only 305px wide, and 11,400 pixels change.

The page must have no doctype. With one, the margins and the height are ignored, and 78,048 pixels change. With the `px` added, 24,800 pixels still change, because html and body no longer fill the height of the window. With `height:100px` for html and `height:180px` for body as well, the picture is the same as mine again. The CSS Battle judge gives the official code a 100% match.
