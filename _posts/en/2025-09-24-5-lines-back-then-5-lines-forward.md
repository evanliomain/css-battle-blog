---
title: "5 lines back, then 5 lines forward: twelve purple blocks in 160 characters"
ref: 2025-09-24
permalink: /2025/09/24/5-lines-back-then-5-lines-forward/
description: "How one sliced border image, a ray and an x attribute draw the twelve purple blocks of the September 24, 2025 CSS Battle target."
target: /assets/targets/2025-09-24.png
target_url: https://cssbattle.dev/play/WiYLuR5Ml0BikzqL5B5S
colors: ["#7dddeb", "#9a5dcb"]
player: beo
chars: 160
score: 687.05
match: 100
code: |
  <dl x=5><p><style>*{width:70;height:70;background:#7DDDEB;margin:40%210;border-image:conic-gradient(#9A5DCB)9 3 1 64/44%space;*{offset:ray(180deg)attr(x lh,-5lh
---

The September 24 target shows twelve purple blocks on a sky blue background. They make four groups of 70 × 70px, each with two small squares and one bar. From one group to the next, the drawing makes a quarter turn. Beo draws the group once, with a `border-image`, and gives it to four boxes, one inside the other. A ray then turns and moves each box from the center of its parent.

Use **Teaching colors** to tell the four boxes apart, and to follow the strip that turns two squares into a bar.

{% include animations/2025-09-24.html lang=page.lang %}

## The code, spaced out

```css
<dl x=5><p>                    /* two boxes, one inside the other */
<style>
* {                            /* html, body, dl and p */
  width: 70;
  height: 70;
  background: #7DDDEB;         /* the one of html fills the canvas */
  margin: 40%210;              /* html: 160px and 210px */
  border-image:
    conic-gradient(#9A5DCB)    /* a plain purple image, 70 × 70px */
    9 3 1 64                   /* cuts: top, right, bottom, left */
    / 44%                      /* corners: 30 × 30px in my Chrome */
    space;                     /* only whole copies of the strips */
  * {                          /* body, dl and p */
    offset:
      ray(180deg)              /* from the center of the parent, down */
      attr(x lh, -5lh          /* dl: 5lh, the others: -5lh */
```

## How it works

### 1. Four boxes of the same size

The browser adds html, head and body. dl goes into body, p goes into dl, and the `<style>` tag ends up inside p. head and style are not displayed. Four boxes are left: html, body, dl and p, all 70 × 70px.

Only html is placed by its margins. `40%` is counted on the width of the canvas, even at the top: 40% of 400 = 160px. html starts at (210, 160). It is the bottom right group.

### 2. A plain image, cut in nine

`conic-gradient(#9A5DCB)` has a single color. It gives a purple image, with the size of the box: 70 × 70px.

`9 3 1 64` cuts it 9px from the top, 3px from the right, 1px from the bottom and 64px from the left. In the middle, 70 − 64 − 3 = 3px are left across, and 70 − 9 − 1 = 60px down. That makes four corners, four strips and a center. The center is not painted.

The boxes have no border: its style is `none` and its width is 0. The border image shows anyway, because its own width is in %, and does not depend on the border.

### 3. The corners make the squares

`44%` of 70 is 30.8px. On my render, each corner covers 30 × 30px. The four corners have very different sizes in the image, from 64 × 9px to 3 × 1px, but they are all stretched to this size. As the image is plain, the stretching does not show.

70 − 2 × 30 = 10px are left between two squares.

### 4. One strip fits, three do not

Each strip is resized to be 30px thick, and its length follows. `space` then paints as many whole copies as it can. If not even one fits, it paints nothing. The room is 10px long on each side:

| strip | in the image | once resized | in 10px |
| --- | --- | --- | --- |
| top | 3 × 9px | 10 × 30px | fits |
| right | 3 × 60px | 30 × 600px | too long |
| bottom | 3 × 1px | 90 × 30px | too long |
| left | 64 × 60px | 30 × 28.1px | too long |

The top strip fills the space between the two top squares. They become a bar of 70 × 30px. The two bottom squares stay apart.

### 5. A ray to turn and to move

`offset` places body, dl and p on a path. The path is a ray that starts from the center of the parent. With a distance of 0, I measure the four boxes in the same place. So the margins of these three boxes do not matter: with `margin:0` on them, no pixel changes.

`180deg` points down. By default, a box also turns to follow its path: here, it makes a quarter turn clockwise.

The distance is `attr(x lh,-5lh)`:

- dl has `x=5`. The attribute is read in `lh`, the height of a line, so that is 5lh. In my Chrome, a line is 18px high: 5 × 18 = 90px;
- body and p have no `x`. They take the second value, -5lh, or -90px. They go back, away from the direction of the ray.

90px is one box of 70px and a gap of 20px.

### 6. Up, left, down

Each box takes its children along when it turns. So "down" is not the same direction for everyone:

- in html, down is down. body goes back: it goes up;
- in body, already turned by 90°, down is on the left. dl goes forward: it goes left;
- in dl, turned by 180°, down is up. p goes back: it goes down.

| | distance | total turn | position | bar |
| --- | --- | --- | --- | --- |
| html | none | 0° | x = 210, y = 160 | at the top |
| body | -90px | 90° | x = 210, y = 70 | on the right |
| dl | 90px | 180° | x = 120, y = 70 | at the bottom |
| p | -90px | 270° | x = 120, y = 160 | on the left |

These are also the positions of the four groups on the target.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `x=5` on dl changes the sign for one box only. Without it (156 characters), dl goes to the right of body, p lands under dl, and 15,600 pixels change. With the distance of dl in its own rule, `-5lh;dl{offset-distance:5lh`, the same picture takes 169 characters.
- `lh` is there twice, and saves two characters. In pixels, with `x=90` and `attr(x px,-90px`, the same picture takes 162 characters.
- `offset` centers, turns and moves at once. With `margin:0;rotate:90deg;translate:0 attr(x lh,-5lh` in the second rule, the same picture takes 176 characters.
- dl has to be the outer one. With `<p x=5><dl>` (160 characters too), dl closes p, the two boxes are side by side in body, and 7,800 pixels change.
- The top cut sets the length of the strip. With 8 in place of 9, it is 11.25px long and no longer fits: the four bars are cut in two, and 1,200 pixels change. With 10 (161 characters), it is only 9px long, and 240 pixels change along its ends.
- The bottom cut keeps the other two squares apart. With 9 in place of 1 (160 characters too), the bottom strip fits as well, and 1,200 pixels change.
- Without `space` (155 characters), the three other strips are stretched to fill their gaps, and 3,600 pixels change.
- `44%` needs no space before `space`. With `30px`, the same picture takes 162 characters. `45%` is too much: the squares are 31px wide in my render, the top strip no longer fits, and 1,696 pixels change.
- `40%` needs no space before `210`. With `160 210`, the same picture takes 161 characters.
- `conic-gradient` is one character shorter than `linear-gradient`. With the latter, the same picture takes 161 characters.
- The second rule is nested in the first one. With `}* *{` in place of `;*{`, the same picture takes 162 characters.
- The sizes and the margin have no unit: the page has no doctype, and quirks mode reads them as pixels. With `px`, the same picture takes 166 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 171 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target.

The page is taller than the canvas, so it can scroll. If your browser shows a scrollbar that takes up room, `40%` is counted on a smaller width. With a 15px scrollbar, I measure the four boxes 6px higher.

The page must have no doctype. With one, the sizes and the margin without a unit are ignored, and 20,528 pixels change. With `px` added too, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
