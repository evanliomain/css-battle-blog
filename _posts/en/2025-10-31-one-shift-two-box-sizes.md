---
title: "One shift, two box sizes: two rings on a cross in 140 characters"
ref: 2025-10-31
permalink: /2025/10/31/one-shift-two-box-sizes/
description: "How html and body, with the same border and the same shifted gradient, draw the cross and the two rings of the October 31, 2025 CSS Battle target."
target: /assets/targets/2025-10-31.png
target_url: https://cssbattle.dev/play/YEQNjn1SCZNiEFG89TBU
colors: ["#37a76f", "#000"]
player: h_blierzt
chars: 140
score: 705.33
match: 100
code: |
  <stylE>*{background:radial-gradient(#37A76F,32q,#000 0 74q,#37A76F 0)5cm 5cm;margin:-92%45%130-318;border:solid 5ch;*{margin:458-378-378 458
---

The October 31 target shows a black cross on a green background. A thick black ring sits against it at the top left, and another one at the bottom right. H_Bliertz gives html and body the same border and the same gradient. Each box puts one corner on the canvas, and the two corners make the cross. The gradient draws a ring in each box, and a single shift of 5cm brings both rings next to the cross.

Use **Wide view** to see the two boxes, which are much bigger than what the canvas shows, and **Teaching colors** to tell them apart.

{% include animations/2025-10-31.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html and body */
  background: radial-gradient(
    #37A76F, 32q,               /* green up to 30.24px */
    #000 0 74q,                 /* black up to 69.92px */
    #37A76F 0                   /* green again */
  ) 5cm 5cm;                    /* 189px to the right, 189px down */
  margin: -92% 45% 130 -318;    /* html: 538 × 538px */
  border: solid 5ch;            /* 40px in my Chrome, black */
  * {                           /* body */
    margin: 458 -378 -378 458   /* 378 × 378px */
```

## How it works

### 1. html is a big square

A margin in % is computed from the width, even for the top. The canvas is 400px wide, so `-92%` is -368px and `45%` is 180px.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. A negative margin adds up:

- width: 400 − 180 + 318 = 538px;
- height: 300 + 368 − 130 = 538px.

The bottom right corner of html is at (220, 170). The rest goes far past the canvas, at the top and on the left.

### 2. Two corners make the cross

`5ch` is five times the width of a 0. In my Chrome, that is 40px. The border has no color, so it takes the one of the text: black.

Inside its borders, html goes from (-278, -328) to (180, 130). body starts 458px further on each axis, at (180, 130). That is where the right border and the bottom border of html meet. The -378px margins then make body 458 − 458 + 378 = 378px wide, and just as high.

| | x | y | inside the borders |
| --- | --- | --- | --- |
| html | -318 to 220 | -368 to 170 | 458 × 458px |
| body | 180 to 558 | 130 to 508 | 298 × 298px |

The canvas only sees the right and bottom borders of html, and the top and left borders of body. The two corners overlap on a 40 × 40px square, in the center of the canvas. That makes the four arms of the cross.

### 3. A ring in the gradient

1q is a quarter of a millimeter, 0.945px. The gradient has three flat zones:

- green up to `32q`, 30.24px;
- black up to `74q`, 69.92px;
- green after that.

The zones do not fade into each other. A position of `0` is smaller than the one before it, so the browser raises it to that one. The color changes at once.

The first `32q` stands alone between two commas. It is a color hint: it says where the middle of the blend between green and black should be. Here it is at the very end of the blend, so the green stays flat up to 30.24px.

### 4. Two squares, two circles

Without any keyword, a radial gradient is an ellipse with the proportions of its box. The lengths in `q` only set the horizontal radius. So the boxes have to be square to give circles, and they are: 458 × 458px and 298 × 298px.

If I leave out the last margin of body, it becomes 1,214px wide for the same height, and its ring is squashed.

### 5. One shift for two places

Without a position, each ring sits at the center of its box: (-49, -99) for html and (369, 319) for body. `5cm 5cm` moves both by 188.98px on each axis.

- **html**: the ring lands on (140, 90), 40px before the inner edge of the borders.
- **body**: the ring lands on (558, 508), out of the canvas. But a background repeats, here every 298px. There is a copy 298px earlier, at (260, 210), 40px after the inner edge of the borders.

So the same shift brings one ring to the end of its box, and the other one to the start. The background of html covers the whole canvas, but its next copies are 458px away: none of them is visible.

The borders are painted over the backgrounds. They cover the part of each ring that touches the cross.

On the target, I measure:

| | center | hole | outer edge |
| --- | --- | --- | --- |
| top left ring | (140, 90) | 60px wide | 70px from the center |
| bottom right ring | (260, 210) | 60px wide | 70px from the center |

The vertical bar goes from x = 180 to x = 220, and the horizontal one from y = 130 to y = 170.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Everything is on `*`. body only needs its own margin. Without that rule (115 characters), body goes off the canvas, and 20,361 pixels change: half of the cross and the bottom right ring are gone.
- `*{…;*{` reaches body without naming it. With `}body{`, the same picture takes 143 characters, and with `}&>*{` it takes 142.
- `5cm 5cm` places both rings. Without it (133 characters), 19,741 pixels change. With `4cm 4cm` (140 characters too), 21,534 pixels change.
- The repetition matters. With `no-repeat` added, the bottom right ring disappears, and so does the green on a strip at the right of the canvas: 16,691 pixels change.
- `5cm` is two characters shorter than `189px`. The two are not quite equal: with `189px 189px` (144 characters), 817 pixels change, all on the edges of the rings.
- `#000 0 74q` gives two positions to one color. With `#000 0,#000 74q`, the same picture takes 145 characters.
- The `0` positions repeat the one before. With `#000 32q 74q`, or with `#37A76F 74q` at the end, the same picture takes 142 characters.
- `32q` and `74q` are one character shorter than `30px` and `70px`. With those (142 characters), 344 pixels change on the edges of the rings.
- `-92%45%` needs no space after a `%`. With `-368 180 `, the same picture takes 142 characters.
- No space is needed before a minus sign either. With one before each of the three other negative margins, the same picture takes 143 characters.
- The `130` keeps html square. With `0` (138 characters), html is 668px high, the rings become ovals, and 34,366 pixels change.
- The last `458` keeps body square. Without it (136 characters), 15,408 pixels change.
- `5ch` is one character shorter than `40px` or `10vw`. Each of these gives the same picture in 141 characters.
- The border does not name its color. With `solid 5ch#000`, the same picture takes 144 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 155 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 150 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 839 pixels differ from the target. All of them are less than 1.2px away from the edge of a ring. The straight edges of the cross are identical. With `189px` in place of `5cm`, 424 pixels differ.

The page must have no doctype. With one, the margins without a unit are ignored, and 63,518 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 240px high, and 35,002 pixels change. The CSS Battle judge gives the official code a 100% match.
