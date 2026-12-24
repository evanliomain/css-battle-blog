---
title: "The diagonal has a font size of 0: a ring and three bars in 168 characters"
ref: 2025-07-27
permalink: /2025/07/27/the-diagonal-has-a-font-size-of-0/
description: "How one radial gradient, read with three different fonts, draws the ring and the three bars of the July 27, 2025 CSS Battle target."
target: /assets/targets/2025-07-27.png
target_url: https://cssbattle.dev/play/mgu74kr9zqCQqtm5ChaX
colors: ["#dc9da6", "#6e3c3c"]
player: h_blierzt
chars: 168
score: 680.66
match: 100
code: |
  <dl><p><stylE>&>*{margin:35%100}*{rotate:90deg;background:radial-gradient(1q,#DC9DA6,2.5ch,#6E3C3C 0 2.78lh,#DC9DA6);*{font:1em/3'';height:20;p{rotate:45deg;font:0/3pc'
---

The July 27 target shows a brown ring on a powder pink background. Four strokes stick out of it, at the top, bottom, left and right. A longer diagonal bar crosses the ring and its hole, from the bottom left to the top right. H_Bliertz writes a single radial gradient for four nested boxes. Its sizes depend on the font: html gets a ring, body and dl get a bar with a hole, and p, with a font size of 0, gets a bar with no hole.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see the box of html turn past the canvas.

{% include animations/2025-07-27.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                         /* body > dl > p: three bars */
<stylE>
& > * { margin: 35%100 }        /* body: 140px and 100px */
* {                             /* html, body, dl and p */
  rotate: 90deg;                /* each one turns inside its parent */
  background: radial-gradient(1q,
    #DC9DA6, 2.5ch,             /* pink up to 2.5ch */
    #6E3C3C 0 2.78lh,           /* brown up to 2.78lh */
    #DC9DA6);                   /* pink after that */
  * {                           /* body, dl and p, not html */
    font: 1em/3'';              /* a line is 48px */
    height: 20;
    p {
      rotate: 45deg;            /* instead of 90deg */
      font: 0/3pc'              /* 1ch is 0, a line is still 48px */
```

## How it works

### 1. Four nested boxes

The browser adds html, head and body. The `<stylE>` tag ends up inside p. head and style are not displayed, so four boxes are left, one inside the other: html, body, dl and p.

- `&>*`, outside any other rule, matches the children of html, so body;
- `*` matches all four boxes;
- the `*` inside `*{…}` matches everything that has an ancestor, so body, dl and p;
- `p` matches p only.

The percentage of a margin is taken from the width, even at the top: 35% of 400px is 140px. body is 400 − 2 × 100 = 200px wide, and `height:20` makes it 20px high. It is centered: it starts at (100, 140).

dl has a default margin of 16px at the top. It collapses with the 140px of body, so it moves nothing. p has a margin of 0. Before the turns, body, dl and p are three boxes of 200 × 20px, in the same place.

### 2. A gradient with hard edges

`1q` makes the gradient a circle with a radius of 0.945px. All the other sizes go past it. The last color has no position, so it would go at 100%, at 0.945px. A position can't be lower than the one before it, so it moves to `2.78lh`: the brown stops there at once.

The `2.5ch` stands alone between two commas. It is not a color but a hint: it says where the middle of the blend between pink and brown goes. The brown is at 0, so it is moved up to the hint, `2.5ch`. There is no room left to blend. The pink stays plain up to `2.5ch`, and the brown starts there.

### 3. The same gradient, three fonts

`ch` is the width of a 0, and `lh` is the height of a line. Both depend on the font of each box. In my Chrome:

| | font size | line | 2.5ch | 2.78lh |
| --- | --- | --- | --- | --- |
| html | 16px | 18px | 20px | 50.04px |
| body, dl | 16px | 48px | 20px | 133.44px |
| p | 0 | 48px | 0 | 133.44px |

- On html, the brown goes from 20px to 50.04px: it is the ring.
- On body and dl, the brown goes up to 133.44px. The corners of the box are only about 100.5px away from the center. So the box cuts the gradient: it is a brown bar, with a pink hole in the middle.
- On p, the hole has a radius of 0. The bar is brown from end to end.

### 4. The turns add up

Each box turns around its center, and carries its descendants along. All the centers are at (200, 150).

| | own turn | total | what it draws |
| --- | --- | --- | --- |
| html | 90° | 90° | the ring |
| body | 90° | 180° | the horizontal bar |
| dl | 90° | 270° | the vertical bar |
| p | 45° | 315° | the diagonal |

The turn of html doesn't change the ring, which is round.

### 5. The holes line up

body is painted over html, dl over body, and p over dl. The holes of body and dl have the same radius as the one of the ring, and the same center. So the first two bars leave the hole open: only four strokes of 50px stick out of the ring. p comes last and crosses the hole. Two pink pieces are left inside the ring, one on each side of the diagonal.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| horizontal bar | 100 to 300 | 140 to 160 |
| vertical bar | 190 to 210 | 50 to 250 |
| hole of the ring | 180 to 220 | 130 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `2.78lh` is longer than `50px`, but it changes from box to box. With `50px` (166 characters), the three bars stop at 50px from the center, like the ring. No stroke sticks out, and 6,181 pixels change.
- `2.5ch` works the same way. With `20px` (167 characters), the diagonal gets a hole too, and 786 pixels change. They are the same pixels as without the font of p (156 characters).
- In the font of p, the line height needs its own unit. With `font:0/3em'` (168 characters too), a line is 3 × 0 = 0. p is pink except at its very center, it cuts the ring, and 4,193 pixels change.
- The hint is what opens the hole. Without `2.5ch,` (162 characters), the ring is a full disc, and 526 pixels change.
- `3pc` is 3 × 16 = 48px. With `48px`, the same picture takes 169 characters.
- `font:1em/3''` is one character shorter than `line-height:3`, which gives the same picture in 169 characters. The font name can be an empty string.
- The `3` can't go down to 2 (168 characters too): `2.78lh` is then 88.96px. The horizontal and vertical bars are too short, with round ends, and 888 pixels change.
- The `0` before `2.78lh` stands for the position of the hint. With `2.5ch` written again, the same picture takes 172 characters. Without the 0 (166 characters), the pink blends slowly into the brown, and 9,940 pixels change.
- The `1q` makes the last color start right after the brown. Without it (165 characters), the brown fades to pink all the way to the corners of the canvas, and 107,761 pixels change.
- dl has no padding. With `<ul>` (168 characters too), a default padding of 40px makes p shorter and off center, and 3,688 pixels change.
- dl also carries a turn. Without it (164 characters), the vertical bar is gone, the diagonal goes the other way, and 7,112 pixels change.
- The rules are nested. With `*{`, `* *{` and `p{` written side by side, the same picture takes 170 characters.
- `&>*` is one character shorter than `body`, which gives the same picture in 169 characters.
- `35%` is one character shorter than `140` and its space: a `%` needs no space after it. With `140 100`, the same picture takes 169 characters.
- The `100` and the `20` have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 172 characters.
- The last font name opens with a quote that is never closed. The end of the file closes it, and the rules too. With `'}}}</style>` added, the same picture takes 180 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: the brown is `#6e3c3d` instead of `#6e3c3c`. In my Chrome (version 159 when this was written), 17,612 pixels differ, but only 1,195 of them by more than 10 levels out of 255. 221 pixels are more than 40 levels away, all of them less than 0.5px away from the edge of a shape.

The page must have no doctype. With one, the sizes without a unit are ignored: two vertical bands replace the drawing, and 21,964 pixels change. With `px` added to the `100` and the `20`, the doctype no longer changes anything. The CSS Battle judge gives the official code a 100% match.
