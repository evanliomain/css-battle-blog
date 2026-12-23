---
title: "An empty square between four shadows: a green cross in 145 characters"
ref: 2026-04-02
permalink: /2026/04/02/an-empty-square-between-four-shadows/
description: "How four shadows of html and one dotted border on body draw a cross and three discs in the April 2, 2026 CSS Battle target."
target: /assets/targets/2026-04-02.png
target_url: https://cssbattle.dev/play/caVkKjk5lOmqZCqr57cR
colors: ["#f1eba7", "#73ab7c", "#ee7766"]
player: emohdaziz
chars: 145
score: 700.43
match: 100
code: |
  <style>&{background:#dc26;color:73AB7C;margin:110 160;box-shadow:5pc 0,-5pc 0,0 5pc,0-5pc;*{border-top:64Q dotted#e76;margin:10-103;rotate:-45deg
---

The April 2 target is a cross of four green squares around an empty one, on a pale yellow canvas, with three coral discs on a diagonal. Mohamed Ali uses no extra tag. html is the empty square, and its four shadows are the green ones. body has a dotted border with exactly three dots, and turns by 45 degrees.

With **Teaching colors**, html, its shadows, body and its border each get their own color, so you can see the two boxes that leave no trace in the result.

{% include animations/2026-04-02.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                                /* html */
  background: #dc26;               /* the canvas: a yellow at 40% */
  color: 73AB7C;                   /* the color of the shadows */
  margin: 110 160;                 /* html: 80 × 80, in the center */
  box-shadow:
    5pc 0,                         /* right */
    -5pc 0,                        /* left */
    0 5pc,                         /* below */
    0 -5pc;                        /* above */
  * {                              /* body */
    border-top: 64Q dotted #e76;   /* three dots */
    margin: 10 -103;               /* 286 × 60 */
    rotate: -45deg
    /* the end of the code closes the rest */
```

## How it works

### 1. A translucent yellow

`#dc26` has four digits: three for the color, `#dc2`, and one for the opacity. `6` stands for `66`, and 102 / 255 = 40%.

The background of html goes to the whole canvas. There is only white behind it, so the bright yellow becomes a pale one: `#f1eba7` in my Chrome.

### 2. html is an empty square

Outside any other rule, `&` means the root of the page: html.

CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px in `margin`. The margins `110 160` leave html 400 − 2 × 160 = 80px in width. In quirks mode, html also fills the height of the page: 300 − 2 × 110 = 80px.

Its background went to the canvas, so html paints nothing of its own in its square. You only see the canvas there.

### 3. Four shadows make the cross

A shadow has the size of its box. `5pc` is 5 × 16 = 80px, exactly the side of html. Each of the four shadows moves by one full square: right, left, down, up. They touch html without covering it, and the middle stays empty.

### 4. A color without a #

The shadows have no color of their own, so they take the text color. `color` is written once for all four.

`73AB7C` has no `#`. In quirks mode, some properties accept a color written this way, and `color` is one of them.

### 5. body is wider than its parent

`*`, nested in the html rule, matches everything inside html. Only body is displayed: `<head>` and `<style>` are not.

body gets margins of `10 -103`. A negative margin makes it wider: 80 + 2 × 103 = 286px. In quirks mode, body fills the height of html: 80 − 2 × 10 = 60px. It goes from x = 57 to 343 and from y = 120 to 180.

### 6. One border, three dots

1Q is a quarter of a millimeter, about 0.945px. `64Q` is 60.47px, and Chrome draws a top border of 60px. It takes the whole height of body.

A dotted border draws dots as wide as the border is thick. Chrome puts one at each end, and spreads the others evenly. Here there is room for three dots of 60px, with 53px between them. Their centers are (286 − 60) / 2 = 113px apart.

### 7. An eighth of a turn

`rotate: -45deg` turns body around its center, which is also the center of the canvas. The middle dot stays there. The two others go to the bottom left and the top right.

On a diagonal, 113px is 113 / √2 = 79.9px in each direction. The squares are 80px apart, so each disc lands in the middle of its place in the grid, to within 0.1px. That is where the 103 comes from.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- `color` saves the most. With `#73AB7C` written in each of the four shadows, the code has 160 characters and the same picture.
- The missing `#` saves one character. With `#73AB7C`, the code has 146 characters and the same picture. It doesn't work everywhere: with `background:F1EBA7` (146 characters), the background is invalid, the canvas turns white, and 86,203 pixels change.
- The opacity saves two characters. `#f1eba7`, the color you see, gives the same picture in 147 characters. With `#dc2` (144 characters), the canvas is bright yellow, and 86,223 pixels change.
- `&` is three characters shorter than `html`, and `*` three shorter than `body`. Each longer spelling gives 148 characters and the same picture.
- The nesting keeps html out of the second rule. With `}*{` instead of `;*{` (145 characters), html gets the border, the new margins and the rotation too, and 65,224 pixels change. With `}body{`, the code has 148 characters and the same picture.
- `5pc` is one character shorter than `80px`, four times: with `80px`, the code has 149 characters and the same picture. The unit is needed: with a plain `80` (141 characters), the shadows disappear, and 25,600 pixels change. That is the area of the four squares.
- `64Q` is one character shorter than `60px`, which gives the same picture in 146 characters. With a plain `60` (144 characters), the border is invalid: there are no discs, and 8,645 pixels change.
- `-103` sets the distance between the dots. With `-99` (144 characters), body is 278px wide, the dots are 109px apart, and 1,272 pixels change. Without it (`margin:10`, 141 characters), body is 60px wide, there is only one dot, and 5,758 pixels change.
- The `10` centers the dots. With `0-103` (144 characters), body is 80px high, but the border still takes its first 60px. The dots are no longer on the center of the rotation: all three move 7px left and 7px up, and 4,033 pixels change.
- `-top` is needed. With `border` (141 characters), body has dots on its four sides and is 120px high, html grows to 140px, and 27,909 pixels change.
- The minus sign of `-45deg` picks the diagonal. With `45deg` (144 characters), the discs go to the top left and the bottom right, and 11,515 pixels change.
- The minus sign and the `#` separate values. With a space in `0 -5pc`, `dotted #e76` and `10 -103`, the code has 148 characters and the same picture.
- The end of the code closes everything. With `}}</style>` (155 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target, in the same places. The target image is a JPEG, and its colors vary a little around the shapes. 3,332 pixels differ from it by more than 8 in one channel, none of them more than 8.2px from an edge. The 234 that differ by more than 32 are all on the edges of the discs, less than 1px away from the circles. The CSS Battle judge gives the official code a 100% match.
