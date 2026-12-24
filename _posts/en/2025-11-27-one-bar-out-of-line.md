---
title: "One bar out of line: a cross between four bars in 156 characters"
ref: 2025-11-27
permalink: /2025/11/27/one-bar-out-of-line/
description: "How one list of four shadows, painted by four boxes a quarter turn apart, draws the cross and the four bars of the November 27, 2025 CSS Battle target, and how a font size of 0 shifts a single bar."
target: /assets/targets/2025-11-27.png
target_url: https://cssbattle.dev/play/rMqWQMFMSfq1MNPY4dgG
colors: ["#3f4869", "#70b7a5"]
player: emohdaziz
chars: 156
score: 690.43
match: 100
code: |
  <dl><p><stYle>*{background:#3f4869;margin:37.5%50%;color:70B7A5;box-shadow:52Q 0 0 26Q,69Q 0 0 26Q,239Q 0 0 1in#3f4869,50vw.6ch 0 95q;rotate:90deg;*{font:0"
---

The November 27 target shows a green cross on a slate blue background. It is made of four blocks around an empty square. A green bar runs along each side. The bottom bar is not centered: it sits 5px further left than the top one. Mohamed Ali draws one block and one bar with four shadows. Four nested boxes get the same shadows, each one a quarter turn further than its parent. A `ch` that is worth 0 everywhere but on html shifts the bottom bar, and only that one.

Use **Teaching colors** to see which box paints what, and **Wide view** to see the shadows in the color of the background, which go past the canvas.

{% include animations/2025-11-27.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                   /* html > body > dl > p: four nested boxes */
<stYle>
* {
  background: #3f4869;    /* the canvas */
  margin: 37.5% 50%;      /* html is a 0 × 0 point in the center */
  color: 70B7A5;          /* the color of the shadows that name none */
  box-shadow:
    52Q 0 0 26Q,          /* a square of 49.13px */
    69Q 0 0 26Q,          /* the same, a bit further: one block */
    239Q 0 0 1in#3f4869,  /* a cover, in the color of the background */
    50vw .6ch 0 95q;      /* a big square, mostly covered: a bar */
  rotate: 90deg;          /* added to the turn of the parent */
  * {                     /* everything inside html */
    font: 0"              /* .6ch is worth 0 there */
```

## How it works

### 1. Four points in the same place

The `<style>` tag ends up inside p. head and style are not displayed, so four boxes are left, one inside the other: html, body, dl and p.

A margin in % is a share of the width of the parent, even at the top and at the bottom. For html, that is the 400px of the canvas: 50% makes 200px and 37.5% makes 150px. Nothing is left for html, neither in width nor in height. It is a 0 × 0 point at (200, 150), the center of the canvas.

For body, the parent is html, 0px wide. 50% of 0 is 0, so body has no margin. The same goes for dl and p. I measured the four boxes: all are 0 × 0, at (200, 150).

### 2. Two squares make a block

On a 0 × 0 box, a shadow with a spread is a square, twice as wide as the spread. `Q` is a quarter of a millimeter: 0.945px. A unit can be written in upper or lower case.

The first two shadows have a spread of `26Q`, 24.57px. They are squares of 49.13px. One is centered 52Q to the right of the box, the other one 69Q. They overlap, and together they go from 24.57px to 89.76px: a block of 65.20 × 49.13px.

The block starts 26Q from the center, and it is also 26Q high on each side of the axis. That is why the four blocks touch at their corners once they are turned, and leave a square hole between them.

### 3. A big square and a cover make a bar

The last shadow is centered `50vw`, 200px, to the right. With a spread of `95q`, it is a square of 179.53px. It starts 110.24px from the center.

The third shadow, `239Q 0 0 1in#3f4869`, has the color of the background. Its spread is 96px and it starts 129.83px from the center. In a list of shadows, the first one is on top. The cover comes before the big square, so it hides it. Only a bar of 19.59px is left.

The cover is a bit wider than the big square, 192px against 179.53px. It hides the square completely past the bar, even when the square is shifted by 4.8px.

### 4. The turns add up

`rotate:90deg` applies to each box, and a box also turns with its parent. So html is turned by 90°, body by 180°, dl by 270°, and p by 360°, a full turn. All four turn around the same point, and their shadows turn with them:

| | turn | side |
| --- | --- | --- |
| html | 90° | bottom |
| body | 180° | left |
| dl | 270° | top |
| p | 360° | right |

I gave one color to each box to check this. The cover of one box never touches the block or the bar of another one.

### 5. One bar out of line

The big square also has a vertical offset: `.6ch`. `ch` is the width of a 0 in the font of the box. On html, in my Chrome, the font is 16px and `.6ch` is 4.8px. Before the turn, that is a shift down. After a quarter turn, down becomes left. The bottom bar moves to the left.

`*{font:0"` is nested in the first rule, so it matches everything inside html, but not html. In body, dl and p, the font size is 0, `.6ch` is worth 0, and the bars stay centered.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top bar | 110 to 290 | 20 to 40 | 180 × 20px |
| bottom bar | 105 to 285 | 260 to 280 | 180 × 20px |
| left bar | 70 to 90 | 60 to 240 | 20 × 180px |
| right bar | 310 to 330 | 60 to 240 | 20 × 180px |
| top and bottom blocks | 175 to 225 | 60 to 125, 175 to 240 | 50 × 65px each |
| left and right blocks | 110 to 175, 225 to 290 | 125 to 175 | 65 × 50px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `<dl><p>` adds two nested boxes in 7 characters. With `<p>` alone (152 characters), there are three boxes, the right block and the right bar are missing, and 6,912 pixels change. With `<p><p>` (155 characters), the second p closes the first one. They are side by side in body, both at 270°, and the right side is still missing.
- One `rotate:90deg` is enough for four directions. Without it (143 characters), the four copies pile up on the right, and 21,285 pixels change.
- The margins are in %, so they drop to 0 inside html. With `margin:150 200` (155 characters), each box gets them again, and 33,161 pixels change. With `margin:0` added to the nested rule, the same picture takes 164 characters.
- The nested rule only serves to shift one bar. Without it (146 characters), all four bars slip by 4.8px, and 720 pixels change. With `0` in place of `.6ch` and no nested rule (144 characters), none of them moves, and 240 pixels change.
- `font:0"` needs a font name to be valid. The quote opens an empty name, and the end of the file closes it. With `font:0 a`, the same picture takes 157 characters. With a variable, `var(--a,.6ch)0` in the list and `--a:0` in the nested rule, it takes 163.
- The order of the shadows matters. With the cover at the end of the list (156 characters too), it hides nothing, and 33,120 pixels change.
- `1in` is one character shorter than `96px`, and `50vw` one shorter than `200px`. Each of these gives the same picture in 157 characters.
- With `95q` for the spread of the cover (156 characters too), the bars get thicker and part of the bottom square shows under its bar. 6,182 pixels change.
- The green is written once, in `color`. With `#70B7A5` in the three shadows and no `color`, the same picture takes 164 characters.
- `color:70B7A5` has no `#`. The page has no doctype, so it is in quirks mode, which accepts that for `color`. It does not work everywhere: with `background:3f4869` (155 characters), the background is ignored, the canvas is white, and 59,624 pixels change.
- No space in `50vw.6ch`, in `37.5%50%` or in `1in#3f4869`. Each space gives the same picture in 157 characters.
- Nothing is closed at the end. With `"}}</style>` added, the same picture takes 167 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,732 pixels differ from the target. 2,500 of them touch the edge of a shape. There, my render has half-tones: the edges fall between two pixels, less than half a pixel away from those of the target. For example, the right block starts at x = 224.57, and at 225 on the target. The 232 others differ by a single level out of 255.

The page must have no doctype. With one, `color:70B7A5` is ignored and the shapes turn black: 27,596 pixels change. With the `#` added, the picture is the same with a doctype. The CSS Battle judge gives the official code a 100% match.
