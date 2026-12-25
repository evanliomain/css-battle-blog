---
title: "Fourteen times the same square: five orange pieces in 147 characters"
ref: 2025-03-31
permalink: /2025/03/31/fourteen-times-the-same-square/
description: "How html and body, in the same place, draw the five pieces of the March 31, 2025 CSS Battle target with one list of seven shadows and scale:-1."
target: /assets/targets/2025-03-31.png
target_url: https://cssbattle.dev/play/nkcT6TW01L46qKmGOZ8r
colors: ["#436f9b", "#e38f66"]
player: ludvig
chars: 147
score: 698.53
match: 100
code: |
  <STYLE>*{margin:135 185;background:#436F9B;color:E38F66;box-shadow:inset 0 5ch,0-26q,0-79q,30px -79q,63q -79q,74q -79q,74q -26q;*{margin:0;scale:-1
---

The March 31 target shows five orange pieces on a steel blue background: a vertical bar in the center, a horizontal bar and a small square at the top right, and the same two pieces at the bottom left. Turn the picture by half a turn, and it is the same. Ludvig starts from a box of 30 × 30px and gives it seven shadows, so seven orange squares. body gets the same list, and `scale:-1` turns it over.

Use **Teaching colors** to see which squares come from html and which from body.

{% include animations/2025-03-31.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {                      /* html, and body too */
  margin: 135 185;       /* html: 30 × 30px, in the center */
  background: #436F9B;   /* the canvas */
  color: E38F66;         /* the color of the shadows */
  box-shadow:
    inset 0 5ch,         /* fills the box */
    0 -26q,              /* top of the vertical bar */
    0 -79q,              /* horizontal bar, 1st square */
    30px -79q,           /* 2nd square */
    63q -79q,            /* 3rd square */
    74q -79q,            /* 4th square */
    74q -26q;            /* small square on the right */
  * {                    /* body */
    margin: 0;           /* the same box as html */
    scale: -1            /* half a turn, with its shadows */
```

## How it works

### 1. Two boxes in the same place

The first `*` matches every element: html, head, body and the `<STYLE>` tag. The nested `*` only matches what is inside another element, so not html. head and `<STYLE>` are not displayed. Two boxes are left, html and body.

185px on each side of html leave 400 − 2 × 185 = 30px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 135 = 30px.

body gets `margin:0`. In quirks mode it fills html too, so it is the same square: from x = 185 to 215, and from y = 135 to 165. Its center is the center of the canvas, (200, 150).

### 2. An inset shadow paints the box

The box must be orange, but its background is blue. `inset 0 5ch` is a shadow inside the box, moved down by five times the width of a 0. In my Chrome, that is 40px, more than the 30px of the box. The shadow covers all of it.

No shadow has a color. They all take the text color, `color:E38F66`.

### 3. Six more squares around it

The six other shadows have no blur and no spread: each one is a copy of the box, 30 × 30px, moved. 1q is a quarter of a millimeter, about 0.945px.

| shadow | moved by | x | y | piece |
| --- | --- | --- | --- | --- |
| `0-26q` | 0, -24.57px | 185 to 215 | 110.43 to 140.43 | vertical bar |
| `0-79q` | 0, -74.65px | 185 to 215 | 60.35 to 90.35 | horizontal bar |
| `30px -79q` | 30px, -74.65px | 215 to 245 | 60.35 to 90.35 | horizontal bar |
| `63q -79q` | 59.53px, -74.65px | 244.53 to 274.53 | 60.35 to 90.35 | horizontal bar |
| `74q -79q` | 69.92px, -74.65px | 254.92 to 284.92 | 60.35 to 90.35 | horizontal bar |
| `74q -26q` | 69.92px, -24.57px | 254.92 to 284.92 | 110.43 to 140.43 | small square |

An outer shadow is not painted under its own box. The first one stops at y = 135, where the box starts, and the inset shadow goes on from there in the same color.

The horizontal bar is 100px long. Three squares of 30px are not enough, so there are four, and the last two overlap by almost 20px.

### 4. Half a turn for body

`scale:-1` flips body in both directions, left to right and top to bottom. That is the same as half a turn around its center. The box lands on itself, but its shadows go to the other side: what was above goes below, and what was on the right goes to the left.

So body draws the bottom of the vertical bar, the small square on the left and the horizontal bar at the bottom. The vertical bar is now complete, from y = 110.43 to y = 189.57.

### 5. What is on top

The background of html goes to the whole canvas. body is painted over html, and its box covers the one of html. The orange in the center is the one of body: without its inset shadow, its blue background shows, and 900 pixels change, the 30 × 30px of the box.

Fourteen squares are painted, seven per box, and thirteen of them can be seen.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top bar | 185 to 285 | 60 to 90 | 100 × 30px |
| right square | 255 to 285 | 110 to 140 | 30 × 30px |
| vertical bar | 185 to 215 | 110 to 190 | 30 × 80px |
| left square | 115 to 145 | 160 to 190 | 30 × 30px |
| bottom bar | 115 to 215 | 210 to 240 | 100 × 30px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The list of shadows is written once and used twice. Without `scale:-1` (138 characters), body stays on top of html, the lower left half is missing, and 5,190 pixels change.
- `scale:-1` is shorter than `rotate:.5turn`, which gives the same picture in 152 characters.
- `inset 0 5ch` saves a second color. Without it, and with `background:#E38F66` on body, the same picture takes 154 characters.
- `5ch` only has to be at least as long as the box. With `30px`, the same picture takes 148 characters.
- `color:E38F66` has no `#`: quirks mode accepts it for `color`. With the `#`, the same picture takes 148 characters.
- The `#` of the background has to stay. Quirks mode does not accept `background:436F9B`: the canvas turns white. `background-color:436F9B` works, but the same picture takes 152 characters.
- The offsets in `q` are not whole pixels, but they are short. With `25px`, `75px`, `60px` and `70px` in their place, the code takes 156 characters, and its render is identical to the target.
- The third square closes the horizontal bar. Without `63q -79q` (138 characters), a gap of almost 10px opens in each horizontal bar, and 762 pixels change.
- `0-26q` and `0-79q` need no space before the minus sign. With one, the same picture takes 149 characters. In `30px -79q`, the space has to stay: without it (146 characters), the whole list is invalid and nothing orange is left.
- `margin:0` puts body back on html. Without it (138 characters), body has the margins of html, html is 15 × 135px, body is 0 × 0px, and 13,299 pixels change.
- The rule of body is nested. With `}*>*{` in place of `;*{`, the same picture takes 149 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 151 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 157 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 816 pixels differ from the target. They come from the offsets in `q`: with whole pixels, none differs. The edges of the pieces are less than half a pixel away from those of the target:

- the horizontal bars are 0.35px too close to the center;
- the small squares and the ends of the vertical bar are 0.43px too close to the center, vertically;
- on the outer sides, the horizontal bars and the small squares are 0.08px too close to the center.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and nothing orange is left. Adding `px` and the `#` is not enough: html and body are then 0px high, and their shadows too. The CSS Battle judge gives the official code a 100% match.
