---
title: "0px of room, 160px of body: five pink squares in 81 characters"
ref: 2024-12-19
permalink: /2024/12/19/0px-of-room-160px-of-body/
description: "How one dashed border and two margins make html a column and body a row, and draw the cross of the December 19, 2024 CSS Battle target."
target: /assets/targets/2024-12-19.png
target_url: https://cssbattle.dev/play/9MLTvjXcciyhEr25cdYE
colors: ["#35312f", "#cf81af"]
player: selenit
chars: 81
score: 784.83
match: 100
code: |
  <style>*{border:dashed 5vw#CF81AF;margin:70 180;*{margin:40-80;background:#35312F
---

The December 19 target shows five pink squares on a charcoal background. They form a cross, with gaps between them. Ilya Streltsyn draws them all with one dashed border, on html and on body. html is so narrow that there is only border in it, and no room left for body. But the side margins of body are negative: from 0px, it grows to 160px. html makes the column of the cross, and body makes the row.

Use **Teaching colors** to tell the two boxes apart, and to see which sides of the border draw the squares.

{% include animations/2024-12-19.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  border: dashed 5vw#CF81AF;    /* 20px */
  margin: 70 180;               /* html: 40 × 160px */
  * {                           /* body */
    margin: 40 -80;             /* 160 × 40px */
    background: #35312F         /* goes to the canvas */
```

## How it works

### 1. Two boxes, two margins

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches both, and gives them the same border. The nested `*` matches what is inside another element. Of the two boxes, that is only body. Its margin replaces the one of the first rule. The default margin of body, 8px in Chrome, plays no part: `*` has already replaced it.

| | x | y | size with the borders | inside |
| --- | --- | --- | --- | --- |
| html | 180 to 220 | 70 to 230 | 40 × 160px | 0 × 120px |
| body | 120 to 280 | 130 to 170 | 160 × 40px | 120 × 0px |

### 2. html: a column of borders

On the sides, 400 − 2 × 180 = 40px are left. `5vw` is 5% of the 400px of the canvas: 20px. The left border and the right border take 20px each, so they fill the whole width. They touch at x = 200, and the inside of html is 0px wide.

For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 70 = 160px.

### 3. Three dashes per side

CSS does not say how long a dash is: the browser decides. In my Chrome, on a side of 160px with a 20px border, there are three dashes of 40px and two gaps of 20px:

40 + 20 + 40 + 20 + 40 = 160px

A dash of the left border is 20 × 40px. The one of the right border is just next to it, at the same height. Together they make a square of 40 × 40px. html has three of these squares, one above the other.

The top and bottom borders are only 40px long. I colored them to see them: each one paints a triangle in the square at its end, between the two corners. They add no shape, but without them that square would have a notch.

### 4. body: from 0px to 160px

body is laid out inside html, where the width left is 0px. Its side margins are negative, so they add up: 0 + 2 × 80 = 160px. body sticks out of html by 60px on each side.

In height, the inside of html is 120px. The margins of 40px leave 40px: the top border and the bottom border of body, 20px each, with 0px between them.

The border of html keeps these 40px inside. So body starts at 70 + 20 + 40 = 130px, and its center is the center of the canvas, (200, 150).

### 5. The same dashes, lying down

body is as wide as html is high: 160px. Its long sides are the top one and the bottom one, and they get the same three dashes and the same two gaps. A dash of the top border sits right on a dash of the bottom border. That makes three squares again, in a row this time.

### 6. Six squares, five visible

The middle square of html and the middle square of body are both at x = 180 to 220 and y = 130 to 170. body is painted over html, in the same color, so there is only one to see.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| center | 180 to 220 | 130 to 170 |
| top | 180 to 220 | 70 to 110 |
| bottom | 180 to 220 | 190 to 230 |
| left | 120 to 160 | 130 to 170 |
| right | 240 to 280 | 130 to 170 |

### 7. The background

html has no background, so the one of body goes to the whole canvas. body then paints no background in its own box.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border draws six squares. Without the one of html, the top and bottom squares are gone. Without the one of body, it is the left and right ones. In both cases, 3,200 pixels change.
- With `solid` (80 characters), the four gaps are filled. The cross is in one piece, and 3,200 pixels change.
- `5vw` does two jobs: it leaves nothing inside the boxes, and it gives gaps of 20px. With `4vw` (81 characters too), a slit of 8px opens in the middle of each box, the gaps shrink to less than 15px, and 6,320 pixels change. With `6vw` (81 characters too), html is 48 × 176px, the cross is no longer centered, and 5,408 pixels change.
- `5vw` is one character shorter than `20px`, which gives the same picture in 82 characters.
- With `40` in place of `40-80` (78 characters), body does not grow. It is a single square of 40px, in the place of the right one. The left one is missing, and 1,600 pixels change.
- With `40-60` (81 characters too), body is 120px wide. Its sides only have two dashes, which touch the center square. They make one bar with it, and 3,200 pixels change.
- Without the margin of body (68 characters), body gets `70 180` too. It goes to the right, html gets 60px taller, and 5,600 pixels change.
- html is the column and body the row. The other way around, with `130 120` for html and `-80 40` for body, the same picture takes 83 characters.
- The nested rule only holds what changes. With `}* *{` after the first one, the same picture takes 83 characters. With `}body{`, it takes 84.
- `40-80` needs no space: the minus sign starts a new number. With a space, the same picture takes 82 characters.
- No space before the `#` of the border. With one, the same picture takes 82 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, a space is needed again before the minus sign, and the same picture takes 90 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 91 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: its background is mostly `#35312e` instead of `#35312f`, and its pink mostly `#cf82b0` instead of `#cf81af`. In my Chrome (version 159 when this was written), every pixel of the canvas differs from it, by up to 32 levels out of 255 near the edges of the squares. When I give each pixel of the target the closest of the two colors, no pixel differs: all the edges are at the same place.

With a doctype, the margins without a unit are ignored, and 28,880 pixels change. Here, adding `px` is enough to get the same picture back: body, with its margins, already gives html its 160px of height. The CSS Battle judge gives the official code a 100% match.
