---
title: "Four squares cut the pink ring: four bars and a notched shape in 113 characters"
ref: 2025-03-24
permalink: /2025/03/24/four-squares-cut-the-pink-ring/
description: "How a double border on html and the four corners of a border-image on body draw the March 24, 2025 CSS Battle target."
target: /assets/targets/2025-03-24.png
target_url: https://cssbattle.dev/play/IScMrBlxMRQCvNXcrBx0
colors: ["#e3516e", "#69284a", "#66284a"]
player: selenit
chars: 113
score: 736.25
match: 100
code: |
  <style>*{border:double 64q#524d;margin:30;*{background:#E3516E;margin:-40;border-image:conic-gradient(#66284A 0 0
---

The March 24 target shows a large plum rectangle on a bright pink background, with pink cut-outs: a big shape with notched corners in the middle, one horizontal bar above it and one below, one vertical bar on its left and one on its right. Ilya Streltsyn gives html a double border: the gap between its two lines is a pink ring. Four plum squares, the corners of body, then cut this ring into four bars and notch the shape in the middle.

Use **Teaching colors** to tell html and body apart.

{% include animations/2025-03-24.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and every other element */
  border: double 64q#524d;      /* 20px line, 20px gap, 20px line */
  margin: 30;                   /* html: 340 × 240px */
  * {                           /* body: everything inside html */
    background: #E3516E;        /* goes to the canvas */
    margin: -40;                /* 300 × 200px */
    border-image:
      conic-gradient(
        #66284A 0 0             /* one plain color, only in the corners */
```

## How it works

### 1. Two boxes, two levels of `*`

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches every element. The second one, nested in the first, matches every element inside another one: body, but not html. Both selectors weigh the same, zero, so for body the last margin written wins.

| | border | margin | background | border-image |
| --- | --- | --- | --- | --- |
| html | double, 60px | 30px | none | none |
| body | double, 60px | -40px | `#E3516E` | plain `#66284A` |

The page has no doctype, so it is in quirks mode. The margins without a unit are read in pixels, and html and body fill the height, minus their margins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 30 to 370 | 30 to 270 | 340 × 240px |
| inside the borders of html | 90 to 310 | 90 to 210 | 220 × 120px |
| body | 50 to 350 | 50 to 250 | 300 × 200px |

### 2. A double border, three times 20px

A `q` is a quarter of a millimeter, so `64q` is 60.47px. Chrome brings a border down to whole pixels: 60px. `double` splits them in three: a line of 20px, a gap of 20px, a line of 20px.

From the outside in, html has a plum frame, a pink ring, a second plum frame, and then its inside.

### 3. The pink comes from the canvas

The pink background is written for body, but it does not stay in its box. html has no background, so the canvas takes the one of body. It fills all 400 × 300px, behind html. It shows around html, in the gap of its border, and inside it.

### 4. body gives four squares

The inside of html is 220 × 120px. The margin of -40px makes body 40px bigger on each side: 300 × 200px. Its edge falls right on the inner edge of the first plum line, at x = 50 and y = 50.

body also has the 60px border, but `border-image` replaces its two lines with an image. The gradient has a single color, with two positions, `0 0`: the image is plain plum.

A border image is cut into nine pieces: four corners, four sides and a middle. The size of the cut is not written here, so it is 100%. Each corner then takes the whole image, and nothing is left for the sides. In each corner of body, there is a square of 60 × 60px, and nothing between them.

### 5. What the squares cover

body is painted after html, so the squares go over its border. In each corner, the 3,600 pixels of a square fall on three areas:

- 2,000 pixels of the pink ring. The ring loses its four corners, and four bars are left;
- 1,200 pixels of the inner line, which is already plum;
- 400 pixels of the inside of html: a notch of 20 × 20px.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| plum rectangle | 30 to 370 | 30 to 270 | 340 × 240px |
| horizontal bars | 110 to 290 | 50 to 70, 230 to 250 | 180 × 20px each |
| vertical bars | 50 to 70, 330 to 350 | 110 to 190 | 20 × 80px each |
| middle shape | 90 to 310 | 90 to 210 | 220 × 120px, minus 20 × 20px in each corner |

### 6. Two plums that look the same

`#524d` is short for `#552244dd`: a dark plum with an opacity of 87%. Over the pink, I measure `#69284a` in my Chrome. The squares are `#66284a`. The two plums only differ by three levels of red, too little to see.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `#524d` is two characters shorter than `#66284A`. With `#66284A` on the border (115 characters), 32,000 pixels change, by three levels of red.
- The squares can't use `#524d` too. That code takes 111 characters, but the squares are painted over the inner line of html. The two see-through plums add up there, and 4,800 pixels get visibly darker.
- `border` is written once for both boxes: body needs its 60px for the squares. With `&` in place of the first `*` (113 characters too), only html has a border. There are no squares, the ring stays whole, and 14,400 pixels change.
- `border-image` has no cut size. With a `1` after the gradient (115 characters), the sides are painted too: body becomes a plain frame, and 31,200 pixels change.
- Without `border-image` (73 characters), body keeps its double border. One of its lines fills the gap of html, and 35,200 pixels change.
- `0 0` makes a gradient out of a single color. With the color written twice, `#66284A,#66284A`, the same picture takes 117 characters.
- `conic-gradient` is one character shorter than `linear-gradient`. With a plain color, the picture is the same.
- `double` gives the bars for one character more than `solid`. With `solid` (112 characters), the four bars disappear, and 10,400 pixels change.
- The background has to be in the second rule. In the first one (113 characters too), html has it as well, so the one of body stays in its box. It hides the inner line of html, and 10,400 pixels change.
- Without `margin:-40` (102 characters), body keeps the margin of 30px. It is only 160px wide, html stretches to 300px high, and 41,600 pixels change.
- `64q` is one character shorter than `60px`, and gives the same picture.
- The rules are nested. With `*{` and `* *{` written side by side, the same picture takes 115 characters.
- The margins have no unit. With `px`, the same picture takes 117 characters.
- No space before the `#` of the border. With it, the same picture takes 114 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 124 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the edges are in the exact place. Only the plum of the border is not quite the same: `#69284a` in my render, `#66284a` in the target. It is three levels of red, on 32,000 pixels. The squares and the pink are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 65,984 pixels change. Adding `px` is not enough: html and body no longer fill the height, html is only 160px high, and 36,000 pixels change. The CSS Battle judge gives the official code a 100% match.
