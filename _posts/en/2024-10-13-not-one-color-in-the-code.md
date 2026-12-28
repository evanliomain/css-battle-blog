---
title: "Not one color in the code: an E and its mirror image in 103 characters"
ref: 2024-10-13
permalink: /2024/10/13/not-one-color-in-the-code/
description: "How a border with no color, two empty p stacked from the bottom up and a mirror image draw the two frames of the October 13, 2024 CSS Battle target."
target: /assets/targets/2024-10-13.png
target_url: https://cssbattle.dev/play/78yBdQO0hBhvCvm2J4xP
colors: ["#ffffff", "#000000"]
player: jrojko
chars: 103
score: 749.87
match: 100
code: |
  <p><p><style>&{margin:62 42 62 222;-Webkit-box-reflect:left 47q;*{border:solid 5vw;p{margin:70 30-170 0
---

The October 13 target shows two black frames side by side on a white background. In the left one, the remaining white draws an E. The right one is its mirror image, with a backwards E. Juraj Rojko doesn't write a single color: the white is the empty page, and the black is the default color of the text. They only build the right frame, with body and two empty p. `-webkit-box-reflect` makes the left one.

Use **Teaching colors** to tell the boxes apart, and to see the E.

{% include animations/2024-10-13.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                            /* two empty p, one after the other */
<style>
& {                               /* html, which paints nothing */
  margin: 62 42 62 222;           /* 136 × 176px, on the right */
  -Webkit-box-reflect: left 47q;  /* a mirror image, 44.41px to the left */
  * {                             /* body and both p */
    border: solid 5vw;            /* 20px, in the color of the text */
    p {
      margin: 70 30-170 0         /* the second p goes above the first */
```

## How it works

### 1. Four boxes, three of them painted

The browser adds html, head and body. The second `<p>` closes the first one, so the two p are siblings in body. The `<style>` tag ends up inside the second p. head and style are not displayed. Four boxes are left: html, body and the two p.

- `&`, outside any other rule, matches html;
- `*`, inside `&{…}`, matches everything that is in html, but not html itself;
- `p` matches the two p.

So html has no border and no background. It can't be seen, but it holds the others.

| | x | y | size |
| --- | --- | --- | --- |
| html | 222 to 358 | 62 to 238 | 136 × 176px |
| body | 230 to 350 | 70 to 230 | 120 × 160px |
| first p | 250 to 300 | 160 to 200 | 50 × 40px |
| second p | 250 to 300 | 100 to 140 | 50 × 40px |

### 2. A border with no color

`5vw` is 5% of the 400px of the canvas: 20px. The border has a style and a thickness, but no color. It then takes the color of the text of its box. Nobody changes it here, so it is black.

No background is written either. The canvas stays white, like any empty page.

### 3. body keeps its 8px

The browser gives body a margin of 8px, and the code leaves it there. The frame has to start at y = 70 and stop 50px from the right edge. So html takes 62 and 42, 8px less than 70 and 50. On the left, 222 is 230 − 8.

For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 62 = 176px. body fills html in the same way: 176 − 2 × 8 = 160px.

Inside its borders, body has 80 × 120px left.

### 4. A p with nothing inside

The p have no text, so their content is 0px high. The top border touches the bottom one: 2 × 20 = 40px of solid black. For the width, the right margin takes 30px out of the 80, and 50px are left.

The left margin is 0, so each block touches the left side of the frame.

### 5. The second p goes above the first

The inside of body starts at y = 90. The first p has 70px above it, so it goes from y = 160 to y = 200. It is the lower block.

Between the two p, the bottom margin of the first one, -170px, meets the top margin of the second one, 70px. They merge. When one is negative and the other positive, the browser adds them: -170 + 70 = -100px. The second p starts at 200 − 100 = 100.

### 6. 10px, 20px, 10px

The white is 10px high above the blocks, 20px between them and 10px below. From top to bottom, a single margin can't do that for both p. When two positive margins meet, the browser keeps the larger one. The top one has to be 10, so the bottom one has to be 20.

With `margin:10 30 20 0`, the two blocks are in the right places. But the last p also has 20px under it, and the total is 10 + 40 + 20 + 40 + 20 = 130px. That is too much for 120px: body grows to 170px, and the bottom of the frame goes down by 10px.

From the bottom up, the last margin is negative. It asks for no room, and body keeps its 160px.

### 7. The mirror image

`-webkit-box-reflect:left 47q` paints a mirror image of html on its left, with everything in it. The gap is measured from the edge of html, not from the black frame. A `q` is a quarter of a millimeter, so `47q` is 44.41px. The 8px of body are there on both sides: 44.41 + 2 × 8 = 60.41px between the two frames.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| left frame | 50 to 170 | 70 to 230 | 120 × 160px |
| left blocks | 100 to 150 | 100 to 140, 160 to 200 | 50 × 40px each |
| right frame | 230 to 350 | 70 to 230 | 120 × 160px |
| right blocks | 250 to 300 | 100 to 140, 160 to 200 | 50 × 40px each |

The gap between the frames is 60px.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The color of the border is free. With `5vw#000`, the same picture takes 107 characters.
- The mirror draws half of the target. Without `-Webkit-box-reflect:left 47q;` (74 characters), the left frame is gone, and 13,880 pixels change.
- I also tried with two real frames and four p. My shortest version uses two `<dl>`, the second one turned upside down with `scale:-1`. It takes 146 characters.
- Keeping the 8px of body saves a declaration. With `margin:0` on `*`, html takes `70 50 70 230` and the gap becomes `63q`. The right frame doesn't change, but the code takes 112 characters.
- The `*` has to be inside `&{…}`. With `}*{` in place of `;*{` (103 characters too), html gets the border as well, and 28,734 pixels change. With `}* *{`, and `}p{` after it, the same picture takes 105 characters.
- One margin for both p. From top to bottom, `margin:10 30 0 0` needs a second rule, `+*{margin-top:20`. The same picture then takes 118 characters.
- The -170 has to be exact. With `-160` (103 characters too), the upper block is 10px too low, and 2,020 pixels change.
- The last `0` is needed. Without it (101 characters), the left margin is 30px too, the blocks leave the side of the frame, and 8,160 pixels change.
- The 30 gives the column of white. Without it, `70 0-170` (100 characters), the blocks go right across the frame, and 4,880 pixels change.
- `left` is one character shorter than `right`. With the left frame drawn first and the image on its right, the code takes 104 characters.
- The `-webkit-` prefix is needed. With `box-reflect` (95 characters), the image is lost, and 13,880 pixels change. The capital W changes nothing: `-webkit-` gives the same picture, in 103 characters.
- `5vw` is one character shorter than `20px`. With `20px`, the same picture takes 104 characters.
- No space before `-170`. With it, the same picture takes 104 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 118 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 114 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the right frame is identical to the target. The left one is 0.41px too far to the left, because `47q` is 44.41px and not 44. Its vertical edges turn gray, and 560 pixels differ. With `44px` in place of `47q` (104 characters), no pixel differs.

The page must have no doctype. With one, the margins without a unit are ignored, and 47,960 pixels change. Adding `px` is not enough: body no longer fills the height, the frame is only 40px high, and 15,240 pixels change. The CSS Battle judge gives the official code a 100% match.
