---
title: "A window pushed out of sight: a film strip and a square in 148 characters"
ref: 2026-02-27
permalink: /2026/02/27/a-window-pushed-out-of-sight/
description: "How one conic gradient, given to html and body, draws a film strip with pink windows on one and a plain blue square on the other, in the February 27, 2026 CSS Battle target."
target: /assets/targets/2026-02-27.png
target_url: https://cssbattle.dev/play/Nb1gqRH1J6nX4A3kTDLQ
colors: ["#db5ead", "#112299"]
player: h_blierzt
chars: 148
score: 697.6
match: 100
code: |
   <style>*{margin:5%70;outline:solid 89q#DB5EAD;background:conic-gradient(at 33%5ch,#DB5EAD,25%,#129 0)0-50%/23.1%60px;*{margin:50%-700%0 50%;zoom:.6
---

The February 27 target shows a dark blue film strip on pink, bent into an L along the top and the left, with seven square pink windows. A solid blue square sits at the bottom right. H_Bliertz draws both with the same tiled gradient. On html, the tile is small, and its pink quarters are the windows. body is 1950px wide, so its tile is wide too: the pink part starts past the right edge of the picture, and only plain blue is left to see.

With **Wide view**, you can see body's own pink windows, to the right of the canvas. With **Teaching colors**, each background and each outline gets its own color.

{% include animations/2026-02-27.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<style>                      /* a real no-break space: 1 character */
* {                                /* html, head, body, style */
  margin: 5% 70;                   /* html: 260 × 260px at (70, 20) */
  outline: solid 89q #DB5EAD;      /* html: 84px, body: 50px */
  background:
    conic-gradient(
      at 33% 5ch,                  /* the center, in the tile */
      #DB5EAD, 25%,                /* pink for the first quarter turn */
      #129 0                       /* then dark blue, with a sharp edge */
    )
    0 -50%                         /* position */
    / 23.1% 60px;                  /* tile: 60.06 × 60px on html */
  * {                              /* head, body, style */
    margin: 50% -700% 0 50%;       /* body: 1950 × 130px at (200, 150) */
    zoom: .6                       /* body: the px, q and ch shrink, not the % */
```

## How it works

### 1. A square and a very long strip

There is no doctype, so the page is in quirks mode. A bare `70` in a margin is read in px, and html and body stretch to the height of the window.

`margin:5%70` is 5% of the 400px width at the top and the bottom, so 20px, and 70px on the sides. html is 260 × 260px, at (70, 20). It is the box around the whole drawing.

The nested `*` gives body another margin. Its percentages are all taken from html's width, 260px:

- **Top and left**, `50%`: 130px. body starts at (200, 150), the corner of the solid square.
- **Right**, `-700%`: -1820px. body is 260 - 130 + 1820 = 1950px wide. It leaves the canvas and ends at x = 2150.
- **Bottom**, `0`: body fills the rest of html, 260 - 130 = 130px.

head and style get the same rules, but they are not displayed.

### 2. What the no-break space does

A no-break space is not white space for the HTML parser. It opens body and stays there as text, and the `<style>` lands in body too.

Without it, the `<style>` goes in head and body is empty. body keeps the same box, but html grows by body's top margin: it is 260 + 130 = 390px tall. With a top margin of `20%`, it is 260 + 52 = 312px. html's tiles are placed from its height, so they move.

One no-break space is enough: html is 260px tall again, and nothing shows.

### 3. One tile, one pink quarter

On html, `23.1%60px` is a tile of 60.06 × 60px. The gradient turns around a point at `33%5ch`. 33% of 60.06 is 19.82px. 1ch is 8px in the default font, so 5ch is 40px.

A conic gradient starts at the top and turns clockwise. Here, it reads like this:

- `#DB5EAD` starts at 0.
- `25%` alone, between two colors, is a hint. It sets where the middle of the blend is.
- `#129 0` can't go back before the hint, so it moves to 25%.

There is no room left for a blend after the hint. The pink stops sharply at 25%, a quarter turn, and the rest is blue. `#DB5EAD 25%,#129 0` gives the same picture with the same length.

The pink quarter goes from the center to the top right corner of the tile: 40.24 × 40px. That is one window, with 20px of blue on its left and below it.

### 4. The rows and columns

The tile repeats in both directions. html's background is painted over the whole canvas, but its tiles are placed from html's box.

Across, the position is `0`: a tile starts at x = 70. The windows start at x = 89.82, and then every 60.06px.

Down, the position is `-50%` of the space left, 260 - 60 = 200px. So it is -100px, and a tile starts at y = 20 - 100 = -80. The next ones are at -20, 40, 100, 160 and 220. The windows are at the top of their tiles. Above the first full row, the 20px that show in html are the blue bottom of a tile.

At this point, html is a full grid of 4 × 4 windows.

### 5. The same tile, too wide

body has the same background. `zoom:.6` shrinks its lengths, but not its percentages:

- `60px` gives 36px, and `5ch` gives 24px.
- `23.1%` is taken from body's width: 0.231 × 1950 = 450.45px.
- `33%` of this tile is 148.65px.

So body's tile starts with 148.65px of plain blue. Its first pink window starts at x = 200 + 148.65 = 348.65, and the square of the target ends at x = 330. The windows are there, 18.65px too far to the right to be seen.

body is painted over html, so its blue also hides the html windows below it.

### 6. Two outlines finish the picture

An outline is drawn outside its box, and outlines are painted after the backgrounds. `89q` is 89 quarter-millimeters, or 84.09px. Chrome draws it at 84px.

**html's outline** goes from x = -14 to 414 and from y = -64 to 364. It covers everything on the canvas outside html's box. It also passes over body, and cuts it at x = 330. That leaves a square of 130 × 130px.

**body's outline** is shrunk by the zoom: 0.6 × 84.09 = 50.46px, drawn at 50px. It covers the canvas from x = 150 and from y = 100, all around body's box. It hides the html windows there, and it makes the pink gap between the strip and the square.

What is left of html is the L: 80px high at the top, 80px wide on the left. Four windows are left in the row, and three more in the column.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One background for two shapes. The `%` in the center and in the tile make it work. With `at 20px 5ch` (150 characters), body's pink starts 12px from its left edge, and 10,030 pixels change. With `60px 60px` for the tile (148 characters), windows show up in the square too, and 7,530 pixels change.
- `-700%` only has to be big enough. With `-600%`, body is 1690px wide, its blue part is 128.83px, and 170 pixels change on the right edge of the square. Without the big margin, `margin:50%0 0 50%` (145 characters) gives body tiles of 30px: windows fill the square, and 7,310 pixels change.
- One outline for two widths. Without `;zoom:.6` (140 characters), body's outline is 84px too. The strip gets only 46px thick, and 9,840 pixels change.
- `89q` is the whole number of `q` that fits. `88q` gives 49px on body, and 120 pixels change. `90q` gives 51px, and 361 pixels change. `84px` gives the same picture in 149 characters.
- The no-break space costs one character. Without it (147 characters), the rows move up by 5px, and 4,580 pixels change. A plain space (148 characters) is dropped by the parser, and the same 4,580 pixels change. A letter `a` keeps html at 260px, but it shows: 18 pixels change.
- `0-50%` is 5 characters. With `0 20px`, the same picture takes 149. With `0` alone (144 characters), the vertical position is 50%, the rows are 20px off, and 15,120 pixels change.
- The decimal in `23.1%` is needed. With `23%` (146 characters), the tile is 59.8px wide, and 680 pixels change.
- `5ch` is shorter than `40px`, and `5%70` is shorter than `20 70`. Each of these takes 149 characters for the same picture.
- `#129` is `#112299`. The long form takes 151 characters.
- A `%` ends a number, and a `#` starts a new value: no space is needed in `5%70` or in `89q#DB5EAD`. One space in either place makes it 149 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 158 characters.

## If you try it at home

In my Chrome, my render of the official code differs from the target on 560 pixels, with the same rule as in the golf notes. They are all in eight columns, 1px wide each, along the vertical edges of html's pink windows. The last column is at x = 329, next to a window hidden by html's outline. The tile is 60.06px wide and its center is at 19.82px, so these edges fall between two pixels, and Chrome mixes the two colors there. With a center at 20px, a tile of exactly 60px and a plain `#129` on body, no pixel is off anymore. The CSS Battle judge gives the official code a 100% match.
