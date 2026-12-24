---
title: "Three discs on html, one on body: a disc and two halves in 164 characters"
ref: 2025-06-29
permalink: /2025/06/29/three-discs-on-html-one-on-body/
description: "How one shared background and an empty CSS variable draw a white disc, two half discs and four colors for the June 29, 2025 CSS Battle target."
target: /assets/targets/2025-06-29.png
target_url: https://cssbattle.dev/play/nJyGqyDaZqTbG2DG8qrC
colors: ["#394257", "#48bf7d", "#d24444", "#fade8b", "#ffffff"]
player: levito
chars: 164
score: 683.8
match: 100
code: |
  <style>*{background:radial-gradient(1q,#FFF 5ch,#0000)var(--x,5q/138q)fixed,conic-gradient(#48BF7D 25%,#FADE8B 0 50%,#D24444 0 75%,#394257 0)fixed;*{--x:;height:142
---

The June 29 target is cut into four rectangles of the same size: navy, green, red and yellow. A white disc sits in the center. Two white half discs hang under the middle line, one on each side. Veit Lehmann gives the same background to html and to body. An empty variable changes one thing: html gets a row of three discs, body gets only one. body covers the top half of the canvas, so it hides the top of the two side discs.

Use **Teaching colors** to tell the discs of html from the disc of body, and **Wide view** to see the row go on outside the canvas.

{% include animations/2025-06-29.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  background:
    radial-gradient(1q, #FFF 5ch, #0000)  /* a white disc, 40px radius in my Chrome */
      var(--x, 5q/138q)         /* html: position / size; body: nothing */
      fixed,                    /* lined up with the canvas */
    conic-gradient(             /* four quarters, clockwise from the top */
      #48BF7D 25%,
      #FADE8B 0 50%,
      #D24444 0 75%,
      #394257 0
    ) fixed;
  * {                           /* body */
    --x:;                       /* the variable exists, but it is empty */
    height: 142                 /* from y = 8 to y = 150 */
```

## How it works

### 1. Four colors from one conic gradient

The conic gradient turns clockwise around the center, from the top. Each color takes a quarter of a turn: green, yellow, red, then navy. A `0` as the start of a color means "right where the last one stopped", so the edges are sharp. On a 400 × 300px image, each quarter is a rectangle of 200 × 150px.

### 2. A disc with a sharp edge

`1q` is the radius of the radial gradient. A single length makes a circle. 1q is 0.945px, much less than the disc, but white goes on to `5ch`. In my Chrome, 5ch is 40px. The transparent end should come at 1q, before the end of the white. The browser moves it to 5ch, so white stops at once.

### 3. A fallback for html

`var(--x,5q/138q)` reads the variable `--x`. Nothing sets it on html, so the fallback is used. `5q/138q` is a position and a size:

- the image is 138q wide, which is 130.39px, and as high as the canvas;
- it starts at 5q, which is 4.72px;
- it repeats, to the left and to the right.

Each copy has a disc in its center. Three of them land on the canvas, at x = 69.92, 200.31 and 330.71, all at y = 150. The next ones, on each side, are fully outside the canvas.

### 4. Nothing for body

`--x:;` gives an empty value to the variable. It is not the same as no variable: the fallback is not used, and `var()` is replaced by nothing. The browser then uses the default position and size. In my Chrome, I read these values:

| | position of the disc image | size |
| --- | --- | --- |
| html | 4.72441px 50% | 130.394px auto |
| body | 0% 0% | auto |

With `auto`, the image takes all the room it has. On body, the canvas shows one disc, right in the center.

### 5. fixed ignores the box

body has a margin of 8px, which is the browser's default. It is a box of 384 × 142px, from y = 8 to y = 150.

Without `fixed`, its two images would be centered on this box, at y = 79. With `fixed`, they line up with the canvas instead: the center is at x = 200 and y = 150. body is only a window. It shows the part of the images that falls inside its box.

### 6. body cuts the side discs

body paints over html. The navy and the green are in the same place on both boxes, so its edges don't show. But body has no disc on the sides. It hides everything above y = 150, and the two side discs lose their top half.

The bottom of body has to be on the middle line: 8 + 142 = 150.

### 7. The center disc has two owners

The top half of the center disc is painted by body, around x = 200. The bottom half is the one of html, around x = 200.31. The two halves are 0.31px apart.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| left half disc | 30 to 110 | 150 to 190 | 80 × 40px |
| center disc | 160 to 240 | 110 to 190 | 80 × 80px |
| right half disc | 290 to 370 | 150 to 190 | 80 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids writing the background twice. With `1.752%/138q fixed` in place of the variable and its `fixed`, and `background-size:auto` on body, the same picture takes 176 characters. With `5q/138q fixed`, body also needs a `background-position:0`, and it takes 194 characters.
- `--x:;` is only 5 characters. Without it (159 characters), body has the same three discs as html. The side discs are whole, and 5,220 pixels change.
- `--x:initial` (171 characters) gives that same wrong picture: the variable counts as missing, so the fallback comes back.
- Without the height (153 characters), body goes down to y = 292 and hides the side discs completely. 5,220 pixels change too: this time, the bottom halves.
- `height:142` works with the default margin of 8px. With `margin:0 0 150`, the same picture takes 168 characters. With `height:150` (164 characters), body stops at y = 158, the half discs lose 8px, and 1,312 pixels change.
- Both `fixed` count. Without the first one (159 characters), the disc of body goes up to y = 79, and 7,088 pixels change. Without the second one (159 characters), the red and the yellow of body start at y = 79, and 24,752 pixels change.
- `1q` makes a circle in two characters. Without it and its comma (161 characters), the gradient is a stretched ellipse that fades out slowly, and 110,609 pixels change.
- `5ch` is one character shorter than `40px`, which gives the same picture in 165 characters.
- `5q/138q` is two characters shorter than `5px/130px`. With pixels (166 characters), the three discs of html are centered on x = 70, 200 and 330, and 280 pixels change on their edges.
- The `0` in the conic gradient saves two characters each time. With `25%`, `50%` and `75%` in full, the same picture takes 170 characters.
- No space is needed after the closing parentheses, before `var` and `fixed`. With these three spaces, the same picture takes 167 characters.
- The rules are nested. Written side by side, with `*{` and `* *{`, the same picture takes 166 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 174 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 456 pixels differ from the target. All of them are on the round edges of the three discs, less than 2px away from the curve. The straight edges are identical. A part comes from the small shift of the row on html: with `5px/130px`, 246 pixels differ.

The page must have no doctype. With one, `height:142` has no unit and is ignored. body has no height left, the three discs are whole, and 5,220 pixels change. With `142px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
