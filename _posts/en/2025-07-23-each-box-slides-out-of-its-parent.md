---
title: "Each box slides out of its parent: a funnel of bars in 124 characters"
ref: 2025-07-23
permalink: /2025/07/23/each-box-slides-out-of-its-parent/
description: "How five nested boxes with the same pink border and the same height leave twelve pale bars visible, in the July 23, 2025 CSS Battle target."
target: /assets/targets/2025-07-23.png
target_url: https://cssbattle.dev/play/JBC3QDsdqoOG3PEaKOC7
colors: ["#c05f6a", "#f1eba7"]
player: levito
chars: 124
score: 722.68
match: 100
code: |
  <dl><dl><p><style>*{border:32q solid#C05F6A;height:210}&{border-width:45 65;background:#DC26;*{margin:30-10}p{margin:-210 10
---

The July 23 target shows twelve pale yellow bars on a dusty pink background, in four rows of three. The middle bars all have the same width. The left and right ones get shorter towards the bottom, like a funnel. Veit Lehmann draws no bar at all. The background is pale yellow, and everything pink is a border. Five boxes, one inside the other, have the same border and the same height. Each one slides a little further down, and the last one goes back up to cut the rows in three.

Use **Teaching colors** to tell the five borders apart, and **Wide view** to see the boxes go past the bottom of the canvas.

{% include animations/2025-07-23.html lang=page.lang %}

## The code, spaced out

```css
<dl><dl><p>                     /* html > body > dl > dl > p */
<style>
* {
  border: 32q solid#C05F6A;     /* 30px, on the five boxes */
  height: 210                   /* the same height inside, for all */
}
& {                             /* html */
  border-width: 45 65;          /* a thicker frame around the canvas */
  background: #DC26;            /* pale yellow over the white page */
  * {                           /* everything inside html */
    margin: 30-10               /* 30px down, 10px wider on each side */
  }
  p {
    margin: -210 10             /* back up, over the four rows */
```

## How it works

### 1. Five boxes, one inside the other

The browser adds html, head and body. A dl can contain another dl, and a dl can contain a p. The `<style>` tag ends up inside p. head and style are not displayed, so five boxes are left: html, body, dl, dl and p.

`*` gives all of them the same border and the same height. `32q` is 30.24px, and the border is 30px thick in my Chrome. The height does not include the borders: a box with two 30px borders is 210 + 2 × 30 = 270px high.

Here is where the boxes are, borders included:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 55 to 345 | 75 to 345 | 290 × 270px |
| first dl | 75 to 325 | 135 to 405 | 250 × 270px |
| second dl | 95 to 305 | 195 to 465 | 210 × 270px |
| p | 135 to 265 | 15 to 285 | 130 × 270px |

### 2. One pale background

`#DC26` is short for `#DDCC2266`: a yellow with an opacity of 6/15 = 40%. Over the white page, it gives a pale yellow, `#f1eba7` in my Chrome.

Only html has a background, and it goes to the whole canvas. It is painted once, so the yellow is the same everywhere. The four other boxes are see-through: they only add their border.

### 3. html makes the frame

`border-width:45 65` makes the border of html thicker: 45px at the top and at the bottom, 65px on the sides. The height fits: 45 + 210 + 45 = 300px, the whole canvas.

What is left inside is a pale window, from x = 65 to x = 335 and from y = 45 to y = 255. All the bars are in it.

### 4. Each box slides down

`margin:30-10` is two values: 30px at the top and bottom, -10px on the sides. It applies to everything inside html.

At the top, the margin leaves 30px of background visible above each box. This is the height of a row. Then comes the border of the box, 30px too: this is the pink between two rows. So each dl starts 30 + 30 = 60px lower than its parent.

On the sides, each border takes 30px, and the margin gives 10px back. So the inside of each box starts 30 − 10 = 20px further in than the inside of its parent, on each side. The rows follow:

| row | y | above the border of | x | width |
| --- | --- | --- | --- | --- |
| 1 | 45 to 75 | body | 65 to 335 | 270px |
| 2 | 105 to 135 | first dl | 85 to 315 | 230px |
| 3 | 165 to 195 | second dl | 105 to 295 | 190px |
| 4 | 225 to 255 | bottom of html | 125 to 275 | 150px |

All the boxes have the same height, so each one sticks out of its parent. The bottom borders of body and of the two dl are below y = 300, out of the canvas. The fourth row is closed by the bottom border of html, at y = 255.

### 5. p cuts the rows

Without its margin at the top, p would start at y = 225, inside the second dl. With -210px, it starts at 225 − 210 = 15.

p has 150px of room, minus 10px on each side: it is 130px wide. Its left border goes from x = 135 to x = 165, and its right border from x = 235 to x = 265. They cut the four rows, and 70px are left between them for the middle bars.

The inside of p goes from y = 45 to y = 255, like the inside of html. Its top and bottom borders fall on the border of html, pink on pink: they cannot be seen.

On the target, I measure:

| row | left bar | middle bar | right bar | side width |
| --- | --- | --- | --- | --- |
| 1 | 65 to 135 | 165 to 235 | 265 to 335 | 70px |
| 2 | 85 to 135 | 165 to 235 | 265 to 315 | 50px |
| 3 | 105 to 135 | 165 to 235 | 265 to 295 | 30px |
| 4 | 125 to 135 | 165 to 235 | 265 to 275 | 10px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border for the five boxes, and html only changes its thickness. With the border of html written apart, `border:solid#C05F6A;border-width:45 65`, and the 30px border written in the nested `*`, the same picture takes 144 characters.
- `32q` is one character shorter than `30px`. With `30px`, the same picture takes 125 characters. With `31q`, the borders are 29px thick and 3,406 pixels change.
- The height is written once too. Without it (113 characters), the second dl and p are only 60px high, just their two borders. p no longer cuts the rows, and 14,100 pixels change.
- `30-10` needs no space: the minus sign starts a new number. With a space, the same picture takes 125 characters.
- The negative side margin sets the slope of the funnel. With `margin:30` (121 characters), the boxes shrink much faster, they are no longer centered, and 24,300 pixels change.
- Two dl are needed for the four rows. With only one (120 characters), p also moves up by 60px and gets 40px wider, and 10,800 pixels change.
- p cannot replace dl: a p cannot contain another p. With `<p><p><p>` (122 characters), the three p follow each other in body, not nested, and 14,400 pixels change.
- p is only there for the two cuts. Without p and its rule (104 characters), the four rows are whole, and 7,200 pixels change: two cuts of 30px in four rows of 30px.
- The translucent color is shorter. With `#F1EBA7`, the same picture takes 126 characters.
- The background is on html only. Written in the first `*` (124 characters too), each box adds its own layer of yellow, even over the borders of the others: 22,950 pixels change.
- The rules are nested. With `}& *{` instead of `;*{`, the same picture takes 126 characters.
- The numbers have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 139 characters. `30px-10px` does not work: it is read as a single value, so the margin is ignored, and a space is needed.
- No space before the `#` of the border. With it, the same picture takes 125 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 134 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge falls on the same pixel as on the target, and the pink is identical. Only the yellow is slightly different: `#f1eba7` in my render, `#f2eaa8` on the target, one level out of 255 on each channel. It covers 18,000 pixels. With `#F2EAA8` in place of `#DC26`, no pixel differs.

The page must have no doctype. With one, the sizes without a unit are ignored, and 30,096 pixels change. With a doctype and `px` everywhere, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
