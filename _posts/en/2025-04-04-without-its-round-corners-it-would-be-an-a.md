---
title: "Without its round corners, it would be an A: a green R in 131 characters"
ref: 2025-04-04
permalink: /2025/04/04/without-its-round-corners-it-would-be-an-a/
description: "How html and body, two empty boxes with the same two shadows, draw the letter R of the April 4, 2025 CSS Battle target."
target: /assets/targets/2025-04-04.png
target_url: https://cssbattle.dev/play/fNdZbcgPWrMjQcGBCVpe
colors: ["#fee", "#56ae68"]
player: selenit
chars: 131
score: 714.77
match: 100
code: |
  <style>*{box-shadow:0 4in 0 216q#fee,0 0 0 32q#56AE68;border-radius:0 42q 42q 0;margin:185 110-0;*{background:#fee;margin:-61%0 145
---

The April 4 target shows a green letter R, drawn with a thick line, on a very pale pink background. The corners are square on the left. On the right, the bowl is round, and the leg starts with a curve and ends straight down. Ilya Streltsyn only uses html and body, two empty boxes with the same two shadows. The green shadow makes a frame around each box. The pink one has the color of the background: it cuts the bottom of the letter.

Use **Teaching colors** to tell the four shadows apart, and **Wide view** to see where the pink ones go.

{% include animations/2025-04-04.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, then body too */
  box-shadow:
    0 4in 0 216q#fee,           /* pink: 384px lower, 204px wider */
    0 0 0 32q#56AE68;           /* green: a 30px frame */
  border-radius: 0 42q 42q 0;   /* 39.7px, on the right only */
  margin: 185 110-0;            /* html: 180 × 115px */
  * {                           /* body */
    background: #fee;           /* goes to the whole canvas */
    margin: -61%0 145           /* 180 × 79.8px, above html */
```

## How it works

### 1. Two boxes, one above the other

The browser adds html, head and body, and the `<style>` tag ends up in head. head and style are not displayed. Two boxes are left: html, and body inside it. The first `*` matches both. The nested `*` matches what is inside html, so body, and its margins replace the first ones.

`185 110-0` is three values: 185px at the top, 110px on each side, 0 at the bottom. The minus sign starts a new number, so no space is needed. The width is 400 − 2 × 110 = 180px. The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins, 300 − 185 = 115px.

body fills html in the same way. A margin in % is computed from the width of the parent, even at the top: 61% of 180px is 109.8px. The margin is negative, so body goes up by that much, out of html. The 145px at the bottom make it shorter: 115 + 109.8 − 145 = 79.8px. html itself does not move.

| | x | y | size |
| --- | --- | --- | --- |
| html | 110 to 290 | 185 to 300 | 180 × 115px |
| body | 110 to 290 | 75.2 to 155 | 180 × 79.8px |

There are 30px between the two boxes: the thickness of the line.

### 2. The green shadow is a frame

`0 0 0 32q` has no shift and no blur, only a spread. 1q is a quarter of a millimeter, 0.945px, so 32q is 30.24px. A shadow is never painted under its own box, so what is left is a frame, 30px thick.

- The one of body goes from y = 45 to y = 185. It is the top of the R.
- The one of html starts at y = 155 and goes past the bottom of the canvas. Its two sides are the legs.

Between y = 155 and y = 185, the two frames overlap. This is the middle bar of the R.

### 3. The pink shadow is a cutter

`0 4in 0 216q` goes down by 4 × 96 = 384px and grows by 204px on each side. Both boxes have one, but they are not at the same height:

- for body, it starts at 75.2 + 384 − 204.1 = 255.1px;
- for html, it starts at 185 + 384 − 204.1 = 364.9px, below the canvas. It cuts nothing.

body is painted after html, with its shadows. So its pink shadow covers the frame of html, and cuts both legs flat at y = 255. Without the pink shadow, they go on, and 3,009 pixels change.

### 4. From A to R

`border-radius:0 42q 42q 0` rounds the two right corners by 39.7px. A shadow follows the corners of its box. The inside of the frame has the radius of the box, and the outside has 39.7 + 30.2 = 69.9px. The square corners on the left stay square.

Without this declaration, I get a letter A with square corners. With it:

- body is 79.8px high, so its two right corners make a half circle: this is the bowl;
- the top right corner of html makes the curve of the leg. It is behind the frame of body, and it only comes out from y = 170, where the two outer curves cross. This is the notch, near (293, 170);
- the bottom right corner of html only starts to turn at y = 260, below the cut. The leg ends straight.

The pink shadow has a round corner on the right too. Its top is flat up to x = 351, and the foot of the R stops at x = 320.

### 5. One background for everything

html has no background, so the one of body goes to the whole canvas. With `#ff0` in its place, the canvas, the inside of the bowl and the space between the legs all turn yellow. Only the strip at the bottom stays pink: that is the shadow.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| whole letter | 80 to 320 | 45 to 255 |
| inside of the bowl | 110 to 290 | 75 to 155 |
| between the legs | 110 to 290 | 185 to 255 |

The bowl has a radius of 70px outside and 40px inside.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The pink shadow is useless on html, but sharing the list is shorter. With only the green shadow on html, and the two written again on body, the same picture takes 159 characters.
- `4in` is two characters shorter than `384px`. With `384px`, the same picture takes 133 characters.
- `216q` is one character shorter than `204px`. `2in` is shorter still (130 characters for the code), but it is only 192px: the legs are too long, and 763 pixels change.
- `32q` is one character shorter than `30px`, and `42q` one shorter than `40px`. With `40px` twice, the code takes 133 characters.
- The two zeros of the radius keep the left side square. With `42q` alone (123 characters), the four corners are round, and 3,450 pixels change.
- The third value of `185 110-0` is needed. With `185 110` (129 characters), the bottom margin is 185px too, body has no height left, and 17,609 pixels change.
- `-61%0` needs no space after the `%`. With `-110 0`, the same picture takes 132 characters.
- Without the 145 (127 characters), body goes down past the bottom of the canvas, and 2,423 pixels change.
- Without the background (115 characters), the canvas is white, and 79,822 pixels change.
- The rules are nested. With `* *{` written after the first rule, the same picture takes 133 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 137 characters.
- There is no space before each `#`, before `-0`, or after the `%`. With these four spaces, the same picture takes 135 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 141 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,290 pixels differ from the target. 1,218 of them are less than 1px away from an edge, and the other 72 are off by a single level out of 255. The main reason is `32q`: it is 30.24px, and the line of the target is 30px thick, so the outer edges are 0.24px too far. With `30px` in its place, 536 pixels differ, all in the right part of the letter, from x = 251.

The page must have no doctype. With one, the margins without a unit are ignored, and 39,117 pixels change. Adding `px` is not enough: html and body no longer fill the height, body has no height at all, and 17,549 pixels change. The CSS Battle judge gives the official code a 100% match.
