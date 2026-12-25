---
title: "A border of one dot: three figures, one upside down, in 159 characters"
ref: 2025-02-26
permalink: /2025/02/26/a-border-of-one-dot/
description: "How an empty body, with a one-dot border and three shadows, draws most of the three figures of the February 26, 2025 CSS Battle target."
target: /assets/targets/2025-02-26.png
target_url: https://cssbattle.dev/play/mkV85GILJYRhVRZQCvWx
colors: ["#46ba67", "#fae29e", "#4c4c6b"]
player: selenit
chars: 159
score: 687.89
match: 100
code: |
  <style>&{*{margin:130 45%0;color:4C4C6B;border-top:dotted 5ch;box-shadow:-25vw 5ch,25vw 5ch,0-4cm#FAE29E}background:0/50%radial-gradient(1q,#FAE29E 5vw,#46BA67
---

The February 26 target shows three figures on a green background. On the left and on the right, a round cream head sits on a dark purple body that goes down to the bottom edge. The one in the middle is upside down, with the colors swapped: its cream body comes down from the top edge, and its dark purple head is below. Ilya Streltsyn draws the two cream heads with the background of html. All the rest comes from body, an empty box: its top border is a single round dot, and its three shadows are the three rectangles.

**Teaching colors** show which part draws what, and **Wide view** shows where the shadows go past the canvas.

{% include animations/2025-02-26.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                              /* html */
  * {                            /* body */
    margin: 130 45% 0;           /* leaves 40 × 170px */
    color: 4C4C6B;               /* for the dot and two shadows */
    border-top: dotted 5ch;      /* 40px thick: one dot */
    box-shadow:
      -25vw 5ch,                 /* 100px left, 40px down */
      25vw 5ch,                  /* 100px right, 40px down */
      0 -4cm#FAE29E              /* 151.2px up, in cream */
  }
  background:
    0 / 50%                      /* starts on the left, half as wide as html */
    radial-gradient(
      1q,                        /* a circle */
      #FAE29E 5vw,               /* cream up to 20px */
      #46BA67                    /* then green */
```

## How it works

### 1. Two boxes, two rules

There is only a `<style>` tag. The browser puts it in head, and adds html and body. head and style are not displayed, so two boxes are left on screen.

Outside any other rule, `&` matches html. Inside `&{…}`, `*` matches everything in html. So the inner rule is for body, and the `background` that comes after it is for html.

### 2. One gradient, two heads

`0/50%` gives the position, then the size, of the background image. It is 50% of 400 = 200px wide. The height is not written, so the image takes the full height of html, 300px. It starts at the left edge.

The gradient is centered in this image. `1q` is the radius of the circle, a quarter of a millimeter, less than 1px. The last color has no position, so it should start at the end of this tiny radius. But a color can't start before the previous one, and the cream goes up to `5vw`, 20px. So the green starts at 20px too, with a sharp edge. The result is a cream disc with a radius of 20px.

A background repeats by itself. Two images of 200px fill the canvas, so there are two discs, centered at (100, 150) and (300, 150).

### 3. An empty box

`margin:130 45%0` leaves 130px at the top, 45% of 400 = 180px on each side, and nothing at the bottom. body is 400 − 2 × 180 = 40px wide.

The page has no doctype, so it is in quirks mode. There, body fills the height of html, minus its margins: 300 − 130 = 170px, border included. It has no background.

### 4. A border of one dot

In my Chrome, `5ch` is 40px. The top border is 40px thick, and as long as body is wide: 40px. A dot is as wide as the border is thick, so there is room for exactly one. It is a true circle, with a radius of 20px, centered at (200, 150).

I checked it with a wider body. With 150px on each side, body is 100px wide, and there are two dots.

### 5. Two shadows make the bodies

A shadow has the size of the whole box, border included: 40 × 170px. It is a full rectangle, even if the box is empty.

`-25vw 5ch` moves the first one 100px to the left and 40px down. The second one goes to the right. They start at y = 130 + 40 = 170, right under the cream heads, and end 40px below the canvas.

The border and these two shadows have no color. They take the `color` of body.

### 6. The third shadow stops at its own box

`0-4cm` moves the cream shadow up by 151.2px. It would go from y = -21.2 to y = 148.8, over the top of the dot. But a shadow is never painted under its own box, even a transparent one. body starts at y = 130, so the cream stops there, right above the dot.

The exact distance does not matter much. It has to be at least 130px, to reach the top of the canvas, and at most 170px, to reach body.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| cream rectangle | 180 to 220 | 0 to 130 |
| dark purple disc | 180 to 220 | 130 to 170 |
| cream discs | 80 to 120, 280 to 320 | 130 to 170 |
| dark purple rectangles | 80 to 120, 280 to 320 | 170 to 300 |

## Golf notes

The pixel counts below compare each variant with my render of the official code. "Same picture" means 0 pixels.

- The background comes last. The parenthesis of the gradient is the last thing open, so it is never closed. With the background before the inner rule, `);` is needed in place of a `}`, and the same picture takes 160 characters.
- No `;` is needed between the inner rule and `background`. With it, the same picture takes 160 characters.
- The two rules are nested. With `&>*{…}&{…}` side by side, the same picture takes 161 characters. With `*{…}&{…}` (159 characters too), html gets the margins, the border and the shadows as well, and 28,804 pixels change.
- `color` is written once for three shapes. With the color on the border and on the two shadows instead, the same picture takes 167 characters.
- `4C4C6B` has no `#`, which quirks mode accepts in `color`. With it, the same picture takes 160 characters.
- `dotted` makes the head round. With `solid` (158 characters), it is a square, and 424 pixels change.
- `1q,` costs 3 characters and makes a circle. Without it, and with a `0` after the last color to keep a sharp edge (158 characters), the heads are ellipses, their top is 10px higher, and 840 pixels change.
- `1q` also saves that `0`. With `circle,` and the `0`, the same picture takes 165 characters.
- `0/50%` costs 5 characters and makes the second head. Without it (154 characters), there is a single cream disc, at the center, behind the dot, and 2,616 pixels change.
- The `%` saves the space after it. With `50vw`, the same picture takes 161 characters. With the gradient first and `0/50%` after it, it takes 160, because the parenthesis has to be closed.
- `45%0` saves a space too. With `180 0`, the same picture takes 160 characters.
- The `0` at the bottom matters. Without it (158 characters), body has 130px at the bottom too. It is only 40px high, so its shadows are too, and 11,680 pixels change.
- `4cm` is a short length between 130px and 170px. With `130px` or `170px`, the same picture takes 161 characters.
- `5ch` and `5vw` are one character shorter than `40px` and `20px`. With `dotted 40px`, or with `20px` in the gradient, the same picture takes 160 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 169 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its cream is mostly `#fae19e`, and its dark purple `#4c4d6b`. To compare, I give each pixel the closest of the three colors. In my Chrome (version 159 when this was written), 75 pixels then differ from the target. All of them are on the edges of the three discs, less than 0.6px away from the curve. The straight edges are identical.

The page must have no doctype. With one, the margin and the color are ignored, and 40,166 pixels change. Adding `px` and `#` is not enough: html is only 170px high, so the discs repeat downwards too, body is 40px high, and 16,736 pixels change. The CSS Battle judge gives the official code a 100% match.
