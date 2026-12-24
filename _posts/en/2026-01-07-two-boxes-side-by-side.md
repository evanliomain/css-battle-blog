---
title: "Two boxes side by side, three shadows each: a stepped band in 114 characters"
ref: 2026-01-07
permalink: /2026/01/07/two-boxes-side-by-side/
description: "How html and body, 160px apart, draw the stepped orange band of the January 7, 2026 CSS Battle target with one list of three shadows."
target: /assets/targets/2026-01-07.png
target_url: https://cssbattle.dev/play/uDLV0PMB1y2pcpTCka6f
colors: ["#2f434e", "#cf6939"]
player: cubachatou
chars: 114
score: 734.95
match: 100
code: |
  <style>*{background:#2F434E;color:CF6939;box-shadow:5vh 90q,65px 122q,122q 153q;width:110;height:70;*{margin:0 160
---

The January 7 target shows an orange band on a dark blue-gray background. Its edges go down to the right in steps, with one notch at the top and one at the bottom. Vegy draws it with six rectangles of the same size. html and body sit side by side, invisible, and each one casts the same three shadows.

Use **Teaching colors** to tell the six shadows apart.

{% include animations/2026-01-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                        /* html and body */
  background: #2F434E;     /* the canvas, and both boxes */
  color: CF6939;           /* the orange of the shadows */
  box-shadow:
    5vh 90q,               /* 15px right, 85.04px down */
    65px 122q,             /* 65px right, 115.28px down */
    122q 153q;             /* 115.28px right, 144.57px down */
  width: 110;
  height: 70;
  * {                      /* body */
    margin: 0 160          /* 160px to the right of html */
```

## How it works

### 1. Two boxes of 110 × 70px

The `<style>` tag goes in head, and head is not displayed. Only html and body are. The outer `*` matches both, so they get the same size, the same colors and the same shadows.

The page has no doctype, so it is in quirks mode. There, `110` and `70` need no unit.

### 2. 160px between them

The nested `*` needs an element inside another one: it matches body, but not html. For body, `margin:0 160` replaces the default margin of 8px. html keeps no margin. I measure:

| | x | y |
| --- | --- | --- |
| html | 0 to 110 | 0 to 70 |
| body | 160 to 270 | 0 to 70 |

The margin on the right changes nothing here, because body has a fixed width.

### 3. Boxes you can't see

The background of html goes to the whole canvas. body paints the same color in its own box, so it doesn't show. The two boxes end at y = 70, and the band starts at y = 85: neither box hides any part of it.

### 4. A color that comes from the text

The shadows have no color of their own. In that case, they take the text color of the element. `color:CF6939` has no `#`: quirks mode accepts this for `color`.

### 5. Three shadows, twice

Each shadow has two lengths only: how far right, and how far down. There is no blur and no spread, so each one is a sharp rectangle of 110 × 70px, like its box. On the target, the six rectangles are here:

| | x, from html | x, from body | y |
| --- | --- | --- | --- |
| first shadow | 15 to 125 | 175 to 285 | 85 to 155 |
| second shadow | 65 to 175 | 225 to 335 | 115 to 185 |
| third shadow | 115 to 225 | 275 to 385 | 145 to 215 |

Each one is 50px to the right of the one before, and 30px lower. The shadows of body are those of html, 160px further right.

### 6. One band, two notches

The six rectangles overlap or touch, and they have the same color. Together, they make a single shape, 370px wide and 130px high.

In each list, the first shadow is on top. body is painted after html: its first shadow covers a strip of 50 × 10px of the third shadow of html. In one color, none of this shows.

Between the first shadows of html and body, 50px are left empty: this is the notch at the top. Between the third ones, 50px are left too: this is the notch at the bottom. Both notches are 30px high.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list serves for two boxes. With the six shadows on html alone (`&{…}`, and `175px 90q,225px 122q,275px 153q` added to the list), the code takes 131 characters. 241 pixels change, by 44 levels at most.
- The nested rule keeps html on the left. With `margin:0 160` for both boxes, html moves too, and body goes to x = 320. The offsets must then be `-145px`, `-95px` and `-45px`: this takes 117 characters, and 161 pixels change, by 44 levels at most.
- Without the nested rule (99 characters), body keeps its default margin and sits at (8, 8). 20,264 pixels change.
- The rule is nested. With `}*>*{` instead of `;*{`, the same picture takes 116 characters.
- `margin:0 160` has two values. With `margin:0 0 0 160`, the same picture takes 118 characters. With `margin:160` (112 characters), body goes down to y = 160 too, and 28,925 pixels change. With `margin-left:160` (117 characters), body keeps 8px at the top, and 3,695 pixels change.
- The color is written once, in `color`. With `#CF6939` in each shadow instead, the same picture takes 122 characters.
- No `#` in `color`. With it, the same picture takes 115 characters. In `background`, the `#` is needed: without it (113 characters), the background is white, and 84,498 pixels change.
- `5vh` is one character shorter than `15px`, for the same picture.
- `90q`, `122q` and `153q` are one character shorter than `85px`, `115px` and `145px`. They fall 0.04px, 0.28px and 0.43px away from these values. With px in the whole list, the code takes 119 characters.
- No unit in the sizes and the margin. With `px`, the same picture takes 120 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 124 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shape is the same as in the target, but some edges are blended. `90q`, `122q` and `153q` are not whole numbers of pixels, so the rows and the columns at these edges mix orange and background. 1,186 pixels differ from the target, and 288 of them by a single level: those are inside the band. With `15px 85px,65px 115px,115px 145px` as the list, no pixel differs.

The page must have no doctype. With one, `width`, `height`, the margin and `color` are ignored, and 38,596 pixels change. With `px` and the `#` added, the picture is the same as mine again. The CSS Battle judge gives the official code a 100% match.
