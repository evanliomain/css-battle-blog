---
title: "A body with no room inside: three blocks and two discs in 115 characters"
ref: 2025-12-23
permalink: /2025/12/23/a-body-with-no-room-inside/
description: "How a 20px wide body made only of dashed borders, stretched by 4 and 5, becomes the column of the December 23, 2025 CSS Battle target."
target: /assets/targets/2025-12-23.png
target_url: https://cssbattle.dev/play/CWggCCsKLlttsJS55Fl6
colors: ["#2d3464", "#d95362", "#dacfa3"]
player: emohdaziz
chars: 115
score: 733.67
match: 100
code: |
  <stYle>&{*{margin:118 190;scale:4 5;border:11Q dashed#2d3464}background:0/50%radial-gradient(1Q,#d95362,5ch,#dacfa3
---

The December 23 target shows a dark blue column cut into three blocks, between two red discs, on a sand background. Mohamed Ali makes body so narrow that its borders take the whole width. Their dashes are the three blocks, once stretched by 4 and 5. A single gradient, in two tiles side by side, draws the discs.

Use **Teaching colors** to see which border draws what, and where the background repeats.

{% include animations/2025-12-23.html lang=page.lang %}

## The code, spaced out

```css
<stYle>
& {                              /* html */
  * {                            /* body */
    margin: 118 190;             /* leaves a box of 20 × 64px */
    scale: 4 5;                  /* 4 times wider, 5 times taller */
    border: 11Q dashed #2d3464;  /* drawn 10px thick */
  }
  background:
    0 / 50%                      /* tiles half as wide as the canvas */
    radial-gradient(
      1Q,                        /* a circle with a radius of 0.945px */
      #d95362,                   /* red */
      5ch,                       /* a color hint, past the end of the radius */
      #dacfa3                    /* sand */
```

## How it works

### 1. Two elements

At the top level of the style sheet, `&` matches the root element, html. The nested `*` matches everything inside html. Of these elements, only body is displayed: head and style are not.

So body gets the border, and html gets the background. This background is written after the nested rule, but it still belongs to `&`.

`<stYle>` works like `<style>`: HTML ignores the case of tag names.

### 2. A box of 20 × 64px

The page has no doctype, so it is in quirks mode. There, margins need no unit, and body fills the height of the window minus its margins.

- Width: 400 − 2 × 190 = 20px.
- Height: 300 − 2 × 118 = 64px.

The box goes from (190, 118) to (210, 182). Its center is the center of the canvas.

### 3. Borders with nothing between them

`11Q` is 10.39px, and Chrome rounds this border down to 10px. The left and right borders take 10 + 10 = 20px: the whole box. The content of body is 0px wide.

The two borders touch, so their dashes look like a single column. The top and bottom borders only fill a triangle at each end, inside the first and last dashes.

### 4. Three dashes

In my render, each dash is 20px long, twice the thickness. A side starts and ends with a full dash, and the gaps share what is left. On 64px, that gives 20 + 2 + 20 + 2 + 20.

body has no background, so the gaps show the one of html.

### 5. The stretch

`scale:4 5` makes body 4 times wider and 5 times taller, around its center (200, 150). The box becomes 80 × 320px, from (160, −10) to (240, 310).

| | before | after | visible |
| --- | --- | --- | --- |
| first dash | y = 118 to 138 | y = −10 to 90 | 0 to 90 |
| second dash | y = 140 to 160 | y = 100 to 200 | 100 to 200 |
| third dash | y = 162 to 182 | y = 210 to 310 | 210 to 300 |

The gaps grow from 2px to 10px. The first and last blocks each lose 10px outside the canvas.

### 6. Two tiles

The background of html covers the whole canvas, under body. In `0/50%`, the `0` is the position and `50%` the size: a tile is 200px wide. The height is not given, so the gradient takes the full 300px.

The tile starts at x = 0 and repeats, so there are two of them, with their centers at (100, 150) and (300, 150).

### 7. The 5ch between two commas

`1Q` is the radius of the circle, 0.945px. By default, the colors would go from red to sand inside this radius.

A length alone between two colors is a color hint. It tells where the middle of the blend goes. Here it is `5ch`, 40px in my render. The sand should be at 0.945px, but a position can't come before the previous one, so it moves to 40px too. Before the hint, the first color fills everything. After it, there is only sand. The edge is sharp.

On the target, the column goes from x = 160 to 240. The gaps are at y = 90 to 100 and y = 200 to 210. The discs are 80px wide, from x = 60 to 140 and from x = 260 to 340, centered at y = 150.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One word makes the three blocks. With `solid` instead of `dashed` (114 characters), the column is a single bar, and 1,600 pixels change: the two gaps.
- The scale has two values because the blocks are not square. With `scale:5` (113 characters), the column is 100px wide, and 5,600 pixels change. With `scale:4` (113 characters), the blocks are 80px tall, and 6,400 pixels change.
- Without a scale, `margin:-10 160;border:40px dashed#2d3464` puts body directly at its final size, in 106 characters. But the dashes are then 80px long and the gaps 40px: 4,800 pixels change.
- `11Q` relies on the rounding of borders. With `10px`, the same picture takes 116 characters. With `10q` (115 characters), the border is 9px thick: the gaps grow, a slit opens in the middle of the column, and 3,840 pixels change.
- The hint makes a sharp edge with one length. `#d95362 5ch,#dacfa3` is the more common way to write it: it gives the same picture, for the same 115 characters.
- Without the hint (111 characters), the discs are gone, and 10,048 pixels change.
- `5ch` is one character shorter than `40px`, with which the same picture takes 116 characters.
- `1Q` makes the gradient a circle. Without it (112 characters), it is an ellipse that reaches the corners of the tile. The colors blend all the way, and 97,594 pixels change. With `0` instead (114 characters), the discs disappear, and 10,048 pixels change.
- `1Q` is one character shorter than `1px`, with which the same picture takes 116 characters.
- `0/50%` draws two discs with one gradient. Without it (110 characters), there is only one disc, hidden behind the column, and 10,048 pixels change.
- The `0` is needed before the slash, and it is also the right position. With `50%/50%` (117 characters), the tiles move by 100px, the discs are cut by the edges of the canvas, and 15,072 pixels change.
- The nested `*` is shorter than two separate rules. With `body{…}html{…`, the same picture takes 121 characters. With `*+*{…}&{…`, it takes 117.
- The background comes last, so its parenthesis stays open. With the background first, the same picture takes 116 characters.
- No unit in the margin. With `118px 190px`, the same picture takes 119 characters.
- No space before the `#` of the border color. With one, the same picture takes 116 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 125 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the edges of the blocks are exactly the ones of the target. The target is a JPEG, so its colors vary a little. 400 pixels differ from it by more than 20 levels on a channel, all less than 6px away from the outline of a disc.

The stretched body goes down to y = 310, so the page can be scrolled by 10px. My render hides the scrollbar. With a scrollbar of 15px, the window is only 385px wide. The tiles get narrower, and the discs move to the left: they start at x = 56 and x = 249. The column stays in place.

The page must have no doctype. With one, the margin without a unit is ignored, and 56,732 pixels change. With `118px 190px` as well, body is only 20px high. There is a single block, and 22,960 pixels change. The CSS Battle judge gives the official code a 100% match.
