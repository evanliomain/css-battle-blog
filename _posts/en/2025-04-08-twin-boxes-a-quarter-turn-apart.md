---
title: "Twin boxes, a quarter turn apart: eight bars and a square in 139 characters"
ref: 2025-04-08
permalink: /2025/04/08/twin-boxes-a-quarter-turn-apart/
description: "How five nested boxes, each one turned by 90 degrees, draw the square and the eight bars of the April 8, 2025 CSS Battle target."
target: /assets/targets/2025-04-08.png
target_url: https://cssbattle.dev/play/at5854DTrmGtT1PzkaoC
colors: ["#14576b", "#599d49"]
player: h_blierzt
chars: 139
score: 706.34
match: 100
code: |
  <dl><dt><p><stylE>dl,p{margin:14-20}*{background:#14576B;border-block:solid 2.5ch#AE27;rotate:90deg;margin:3%170;*{margin:-20 0;p{font:7ch'
---

The April 8 target shows a large green square in the center of a dark teal background. Two green bars run along each of its four sides, and the outer one is shorter. H_Bliertz nests five boxes, and gives all of them the same rule: a border at the top and at the bottom, and a quarter turn. The first four boxes go in pairs of the same size. A quarter turn apart, the two boxes of a pair put their bars on the four sides.

Use **Teaching colors** to tell the five boxes apart: some of them have exactly the same size.

{% include animations/2025-04-08.html lang=page.lang %}

## The code, spaced out

```css
<dl><dt><p>
<stylE>
dl, p { margin: 14-20 }           /* 14px and -20px, wins over the * rules */
* {
  background: #14576B;
  border-block: solid 2.5ch#AE27; /* top and bottom only: 20px, 70px on p */
  rotate: 90deg;                  /* for each box, inside a turned box */
  margin: 3%170;                  /* html: 60 × 276px */
  * {
    margin: -20 0;                /* body and dt: over the bars of the parent */
    p {
      /* a font of 56px, and a name that is never closed */
      font: 7ch'
```

## How it works

### 1. Five nested boxes

The browser adds html, head and body. The `<style>` tag ends up inside p, and it is not displayed. Neither is head. Five boxes are left, one inside the other: html, body, dl, dt and p.

Every box matches `*`, so every box gets the background, the border and the rotation. Only the margins and the font change:

- html only matches the first `*`: `3%170`.
- body and dt also match the nested `*`. It is as specific as the first one and comes later, so it wins: `-20 0`.
- dl and p match `dl,p`. It comes first in the code, but a tag name is more specific than any number of `*`: `14-20`.

In my Chrome, I measure, before any rotation:

| | margins | size | borders | total rotation |
| --- | --- | --- | --- | --- |
| html | 12px 170px | 60 × 276px | 20px | 90° |
| body | -20px 0 | 60 × 276px | 20px | 180° |
| dl | 14px -20px | 100 × 208px | 20px | 270° |
| dt | -20px 0 | 100 × 208px | 20px | 360° |
| p | 14px -20px | 140 × 140px | 70px | 450° |

### 2. Boxes in pairs

html loses 170px on each side: 400 − 2 × 170 = 60px. `3%` is 3% of the width, even at the top: 12px.

body should fit between the two borders of html. Its margins of -20px pull it over them, by exactly their thickness. It gets the same size and the same place as html. dt does the same thing with dl.

Between the two pairs, dl gets 20px wider on each side: 60 + 2 × 20 = 100px. At the top and at the bottom, it stays 14px away from the borders of body. p does the same thing inside dt: 100 + 2 × 20 = 140px wide, 14px away from the borders.

Without the rotations, body would hide html, and dt would hide dl.

### 3. A square made of two borders

`2.5ch` is two and a half times the width of a 0. It depends on the font of each box. The first four have the default font of 16px, where a 0 is 8px wide: the border is 20px.

For p, `font:7ch'` changes the size. Here, `ch` still looks at the parent: 7 × 8 = 56px. In that font, a 0 is 28px wide, and `2.5ch` is 70px. p is empty, so its two borders touch: 2 × 70 = 140px high, for a width of 140px. It is the square.

`font` also needs a font name. The quote starts one, and the end of the code closes it. The name is an empty text, and that is enough for the declaration to count.

### 4. The heights come from p

p is 140px high. The other heights follow from it:

- dt and dl: 140 + 2 × 14 + 2 × 20 = 208px;
- body and html: 208 + 2 × 14 + 2 × 20 = 276px.

With its margin of 12px at the top, html also has 300 − 12 − 276 = 12px below it. It is in the middle of the canvas, and so are all the others: the five centers are at (200, 150).

### 5. The quarter turns

A box turns around its center, and it takes its children with it. As all the centers are at the same point, nothing moves away. The rotations add up: 90° for html, then 180°, 270°, 360° and 450°.

So each box is a quarter turn away from its parent. The bars of html are on the left and on the right, those of body at the top and at the bottom. The same goes for dl and dt. p also has its two borders on the left and on the right, but a square looks the same either way.

On the target, I measure:

| | box | x | y |
| --- | --- | --- | --- |
| outer bars, left and right | html | 62 to 82, 318 to 338 | 120 to 180 |
| outer bars, top and bottom | body | 170 to 230 | 12 to 32, 268 to 288 |
| inner bars, left and right | dl | 96 to 116, 284 to 304 | 100 to 200 |
| inner bars, top and bottom | dt | 150 to 250 | 46 to 66, 234 to 254 |
| square | p | 130 to 270 | 80 to 220 |

### 6. A green made of two colors

`#AE27` has four digits. The last one is the opacity: `7` stands for `77`, 119 out of 255, so 47%. The bright green `#AE2` is blended with the teal below it, and I see `#599d49`.

No bar covers another one, so the green is the same everywhere. I checked it with `background:none` on every box but html: no pixel changes.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule draws the nine shapes. Without `rotate:90deg` (126 characters), body and dt hide the bars of html and dl: the four bars on the left and on the right disappear, and 6,400 pixels change.
- `2.5ch` gives two thicknesses with one border. With `5vw` for all the boxes and `border-width:75q` on p instead of the font, the same picture takes 144 characters.
- The quote is the shortest font name. With a letter, `font:7ch a`, the same picture takes 140 characters. With `font-size:7ch`, it takes 143.
- Without the quote (138 characters), the declaration is not valid. The borders of p stay at 20px, dl and dt are 100px less high and go off center, and 21,600 pixels change.
- `7ch` is one character shorter than `56px`. With `6ch`, the borders of p are 60px thick, and 12,400 pixels change.
- `dl,p{margin:14-20}` sets two boxes at once. Without it (121 characters), dl, dt and p are only 60px wide, and 23,040 pixels change.
- Without the nested `*` and its margin (124 characters), body and dt take the 170px too. They have no width left, and 29,540 pixels change.
- `border-block` keeps the sides empty. With `border` (133 characters), each box has four sides, and 18,320 pixels change. With `border` and a `border-inline:0` after it, the same picture takes 149 characters.
- The opacity makes the color shorter: `#AE27` is 5 characters, and `#5A9F48`, the green of the target, is 7. The code would take 141 characters.
- `14-20`, `3%170` and `2.5ch#AE27` need no space. With a space, each one gives the same picture in 140 characters.
- The rules are nested. With `* *{` and `p{` written after the first rule, the same picture takes 141 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 148 characters.
- The capital E of `<stylE>` changes nothing: HTML tag names ignore case. With `<style>`, the picture and the length are the same.
- Nothing is closed at the end. With `'}}}</style>` added, the same picture takes 151 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the edges are identical to those of the target. The green is not quite the same: I get `#599d49`, and the target has `#5a9f48`. That is 2 out of 255 at most, on 32,400 pixels, which is all the green. With `#5A9F48` in the code, no pixel differs.

The page must have no doctype. With one, the margins without a unit are ignored, and 29,760 pixels change. With a doctype and `px` on the margins, I get the same picture again: the heights come from p, not from quirks mode. The CSS Battle judge gives the official code a 100% match.
