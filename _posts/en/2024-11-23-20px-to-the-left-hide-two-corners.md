---
title: "20px to the left hide two corners: a blue block with two slots in 112 characters"
ref: 2024-11-23
permalink: /2024/11/23/20px-to-the-left-hide-two-corners/
description: "How the same thick border on html and body, and a -20px margin that hides the round corners of body, draw the November 23, 2024 CSS Battle target."
target: /assets/targets/2024-11-23.png
target_url: https://cssbattle.dev/play/geGOt4quVsvk0SoIniNT
colors: ["#eeb850", "#243d83"]
player: jrojko
chars: 112
score: 737.55
match: 100
code: |
  <style>*{margin:95 90;background:#EEB850;border:solid#243D83;border-width:20 75;border-radius:21q;*{margin:15-20
---

The November 23 target shows a dark blue block with round corners on a yellow-orange background. Two horizontal slots are cut in its center, one above the other. Juraj Rojko draws it with two boxes that share one border. The border of html makes the block, with a square hole in the middle. body crosses the hole and leaves a slot above it and one below it. The round corners of body could show in the hole: a -20px margin hides them.

Use **Teaching colors** to tell html from body: in the real colors, their borders are the same blue.

{% include animations/2024-11-23.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  margin: 95 90;             /* html: 220 × 110px */
  background: #EEB850;       /* the canvas, seen through the hole */
  border: solid#243D83;
  border-width: 20 75;       /* top and bottom, then the sides */
  border-radius: 21q;        /* 19.84px */
  * {                        /* body only */
    margin: 15-20            /* 15px above and below, -20px on the sides */
```

## How it works

### 1. html is a block with a hole

The browser adds html, head and body. head and style are not displayed. Two boxes are left: html, and body inside it. The first `*` gives both of them the same border.

The margins of html leave 400 − 2 × 90 = 220px in width. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 95 = 110px.

The borders take 20px at the top and at the bottom, and 75px on each side. In the middle, 220 − 2 × 75 = 70px are left in width, and 110 − 2 × 20 = 70px in height. This is a square hole, from x = 165 to 235 and from y = 115 to 185.

The background of html goes to the whole canvas, so the hole has the same color as the outside.

### 2. Round outside, square inside

`1q` is a quarter of a millimeter, so `21q` is 19.84px. That is the radius of the outer corners.

Inside a border, the radius is what is left once the thickness is removed. Here, the thinnest border is 20px, more than 19.84px. Nothing is left, so the corners of the hole are square.

### 3. body is all border

The nested `*` only matches body, and changes its margins to `15-20`: 15px at the top and bottom, -20px on the sides.

- In height, 70 − 2 × 15 = 40px. That is exactly its two borders of 20px.
- In width, 70 + 2 × 20 = 110px. But its two side borders already take 2 × 75 = 150px. A box can't be narrower than its borders, so body is 150px wide. The 40 extra pixels go out on the right.

There is no room inside: Chrome gives a content of 0 × 0px. body is nothing but a blue bar.

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 310 | 95 to 205 | 220 × 110px |
| hole of html | 165 to 235 | 115 to 185 | 70 × 70px |
| body | 145 to 295 | 130 to 170 | 150 × 40px |

### 4. 20px to hide two corners

body has the same border radius as html, so it has round corners too. The bar must cross the hole with straight ends, and these corners must not be seen.

On the right, they are far from the hole. On the left, everything depends on the margin. I tried several values:

| side margin | body, in x | what shows |
| --- | --- | --- |
| 0 | 165 to 315 | two round corners in the hole, and 5px too many on the right of the block |
| -5px | 160 to 310 | most of the two corners |
| -10px | 155 to 305 | a piece of the two corners |
| -20px | 145 to 295 | nothing |

With -20px, body starts at x = 145. The curve of its corners ends 19.84px further, at x = 164.84. The hole starts at x = 165. So the four corners are painted over the border of html, blue on blue.

### 5. Two slots

In the hole, body covers 40px out of 70. Its top and bottom margins leave 15px above it and 15px below it. On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| block | 90 to 310 | 95 to 205 | 220 × 110px |
| top slot | 165 to 235 | 115 to 130 | 70 × 15px |
| bottom slot | 165 to 235 | 170 to 185 | 70 × 15px |

## Golf notes

Below, "the same picture" means that no pixel changes by more than one level out of 255, compared with my render of the official code. The pixel counts leave these one-level changes out.

- The border is written once for both boxes. With a body that has no border and a blue background, `border:0;background:#243D83` after its margin, the same picture takes 140 characters.
- `border` then `border-width` writes the color only once. With `border-block:20px solid#243D83` and `border-inline:75px solid#243D83`, the same picture takes 136 characters.
- `border` comes before `border-width`, because it resets the widths. The other way round (112 characters too), every side is 3px thick, and 20,078 pixels change.
- -20px is the smallest round value that hides the corners. With `15-5` (111 characters), 82 pixels change. With `15 0` (111 characters), 312 pixels change.
- It could be more. With `15-30` or `15-70` (112 characters too), the picture is the same.
- Another way to hide the corners is to remove them. With `margin:15-5;border-radius:0` on body, the same picture takes 127 characters.
- The right margin of body plays no part. With `15 0 15-20`, where it is 0, the same picture takes 117 characters.
- Without the nested rule (97 characters), body keeps the margins `95 90`. html stretches down to y = 365 to hold it, and 22,213 pixels change.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 114 characters.
- The background is in the rule of both boxes, but the one of body never shows: with a red one, no pixel changes. With a rule for html only, `&{background:#EEB850}`, the same picture takes 114 characters.
- `21q` is one character shorter than `20px`. With `20px` (113 characters), 117 pixels change on the curves, by 12 levels out of 255 at most.
- The radius needs its unit. With `20` (111 characters), the corners are square, and 417 pixels change.
- The margins and the border widths have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 125 characters.
- `15-20` needs no space: the minus sign starts a new number. With a space, the same picture takes 113 characters. It is the same with a space before the `#` of the border.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 122 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 134 pixels differ from the target by more than one level. All of them are on the four outer corners, less than 1px away from the curve. The straight edges and the two slots are in the right place.

134 other pixels differ by exactly one level out of 255, too little to be seen. 133 of them are along the round corners of body, hidden on the border of html.

The page must have no doctype. With one, the margins and the border widths without a unit are ignored, and 26,634 pixels change. Here, adding `px` is enough to get the same picture again. html no longer fills the window, but its content gives it the same height: 15 + 40 + 15 = 70px for body and its margins, plus 2 × 20px of borders, that is 110px. The CSS Battle judge gives the official code a 100% match.
