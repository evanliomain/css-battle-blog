---
title: "A line that runs backwards: four bars and two discs in 159 characters"
ref: 2025-05-10
permalink: /2025/05/10/a-line-that-runs-backwards/
description: "How a dotted border, a wide body and three empty images placed from right to left draw the May 10, 2025 CSS Battle target."
target: /assets/targets/2025-05-10.png
target_url: https://cssbattle.dev/play/ZSGbEiYniSxtbqb48YXX
colors: ["#594c94", "#f9ddc6"]
player: eguiluz
chars: 159
score: 687.89
match: 100
code: |
  <img><img><img><style>&{background:#594c94;border-top:64Q dotted#f9ddc6;margin:70 100;*{background:#f9ddc6;margin:60-60 0;*{margin:-120-460 0 280;padding:50 20
---

The May 10 target shows three cream vertical bars on an indigo violet background, with a cream disc in each of the two gaps. A wide cream bar lies below. David Eguiluz draws the two discs with one dotted border on html, and the wide bar with body. The three vertical bars are images with no file. Their right margin is so negative that each image starts further left than the one before: the first bar in the code is the last one on the right.

Use **Teaching colors** to tell the three images apart, and **Wide view** to see where the second and the third one start, outside the canvas.

{% include animations/2025-05-10.html lang=page.lang %}

## The code, spaced out

```css
<img><img><img>                 /* the three vertical bars */
<style>
& {                             /* html */
  background: #594c94;          /* the canvas */
  border-top: 64Q dotted#f9ddc6; /* two discs, 60px in my Chrome */
  margin: 70 100;               /* 200 × 160px */
  * {                           /* body, and the images too */
    background: #f9ddc6;
    margin: 60 -60 0;           /* body: 320 × 40px, the wide bar */
    * {                         /* the images */
      margin: -120 -460 0 280;  /* 120px up, and from right to left */
      padding: 50 20            /* 40 × 100px */
```

## How it works

### 1. html is a box in the middle

`&` is html here. The page has no doctype, so it is in quirks mode: the numbers without a unit are read as pixels, and html fills the height of the window, minus its margins.

- Width: 400 − 2 × 100 = 200px.
- Height: 300 − 2 × 70 = 160px, border included.

The violet background of html covers the whole canvas, not just this box.

### 2. The two discs are a border

1Q is a quarter of a millimeter, about 0.945px. So `64Q` is 60.47px, and my Chrome gives the border a thickness of 60px.

A dotted border is a row of round dots, each as wide as the border is thick. Here, the dots are 60px across, on a line 200px long. My Chrome puts two of them, one at each end. That leaves 200 − 2 × 60 = 80px between them.

### 3. body is the wide bar

The first `*` matches everything inside html: head, style, body and the images. head and style are not displayed. The second `*` gives the images other margins, so `margin:60-60 0` only counts for body.

- The 60px at the top leave a gap below the border. body starts at 70 + 60 + 60 = 190.
- The -60px on each side make body wider than html: 200 + 2 × 60 = 320px.
- In quirks mode, body fills the height that html has left: 160 − 60 − 60 = 40px.

### 4. Three images with no file

An `<img>` with no `src` has nothing to show. In my Chrome, its content is 0 × 0px. But its padding counts: `padding:50 20` makes it 2 × 20 = 40px wide and 2 × 50 = 100px high. Its cream background fills the padding, and comes from the same rule as the one of body.

An image sits on a line, like a letter. The first line starts at the top left corner of body, at (40, 190). The -120px at the top lift the images to 190 − 120 = 70, level with the discs. body keeps its 40px.

### 5. Each image steps back

On the line, an image takes up its left margin, its width and its right margin: 280 + 40 − 460 = -140px. The total is negative, so the next image starts 140px further left, not further right.

| | starts at x | plus 280px | visible bar |
| --- | --- | --- | --- |
| image 1 | 40 | 320 | 320 to 360 |
| image 2 | -100 | 180 | 180 to 220 |
| image 3 | -240 | 40 | 40 to 80 |

The line runs from right to left. 140px is also the distance between the two discs, center to center, so the middle bar lands between them. In the result, no shape covers another one.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| vertical bars | 40 to 80, 180 to 220, 320 to 360 | 70 to 170 |
| discs | 100 to 160, 240 to 300 | 70 to 130 |
| wide bar | 40 to 360 | 190 to 230 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The two discs take a single declaration and no element. The 200px of html matter: with `margin:70 80` (158 characters), html is 240px wide, my Chrome puts three dots on it, and 17,092 pixels change.
- `64Q` is one character shorter than `60px`, for the same picture. With `63Q`, the border is thinner, the shapes below it move, and 1,178 pixels change.
- -460px is what spreads the bars. With `-320` (159 characters too), an image takes up 0px on the line, all three land on the right, and 8,000 pixels change: two bars are missing.
- An image is only 5 characters, with no closing tag. With two images (154 characters), the left bar is missing, and 4,000 pixels change.
- `padding:50 20` sets the width and the height in one go. With `height:100;width:40`, the code takes 165 characters, and my Chrome draws a gray line, 1px thick, around each empty image: 828 pixels change.
- The nested `*` reuses the background of body for the images. With `img` in place of the last `*`, the same picture takes 161 characters. With the three rules side by side, `&{`, `& *{` and `img{`, it takes 163.
- The cream color is written twice. With `color:F9DDC6` on html and `background:currentColor`, the same picture takes 170 characters.
- `&` is html. With `html` written in full, the same picture takes 162 characters.
- The minus signs replace the spaces in `60-60` and `-120-460`. With spaces, the same picture takes 161 characters.
- No space before the `#` of the border. With it, the same picture takes 160 characters.
- The margins and the padding have no unit. With `px`, the same picture takes 179 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 170 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 423 pixels differ from the target. All of them are on the edges of the two discs, less than 1px away from the curve. The edges of the four bars are identical.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 42,939 pixels change. Adding `px` is not enough: the vertical bars are 34px too low, the wide bar is only 18px high, and 13,520 pixels change. The CSS Battle judge gives the official code a 100% match.
