---
title: "Half a column from each box: two teal blocks on pink in 114 characters"
ref: 2026-02-19
permalink: /2026/02/19/half-a-column-from-each-box/
description: "How html and body, with the same three shadows and half a turn between them, draw a pink column and two teal rectangles in the February 19, 2026 CSS Battle target."
target: /assets/targets/2026-02-19.png
target_url: https://cssbattle.dev/play/9776J6h4StVmKBy8PZhO
colors: ["#d99595", "#558c90", "#d7d7d7"]
player: emohdaziz
chars: 114
score: 734.95
match: 100
code: |
  <style>*{box-shadow:inset 5pc 0#d115,5pc 5pc#558c90,0 5pc#d115;scale:-1;margin:0}&{margin:110 120;background:#8885
---

The February 19 target shows a pale pink column on a light gray background. Two teal rectangles cover part of it: one at the top left, one at the bottom right. The picture stays the same after half a turn. Mohamed Ali uses that: html and body have the same place, the same size and the same three shadows, but body is turned half a turn from html. Each box paints one teal rectangle and half of the pink.

With **Teaching colors**, each of the three shadows has its own color.

{% include animations/2026-02-19.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html and body */
  box-shadow:
    inset 5pc 0#d115,       /* the left 80px of the box */
    5pc 5pc#558c90,         /* 80px right, 80px down */
    0 5pc#d115;             /* 80px down */
  scale: -1;                /* half a turn */
  margin: 0
}
& {                         /* html */
  margin: 110 120;          /* 160 × 80px */
  background: #8885         /* the whole canvas */
```

## How it works

### 1. Two boxes in the same place

The `*` rule applies to html and body. Then `&`, at the top level, is the root element: html. It weighs nothing, like `*`, but it comes later, so its margin wins.

html is 400 - 2 × 120 = 160px wide. In quirks mode, it also fills the height of the page: 300 - 2 × 110 = 80px. body keeps `margin:0` and fills html in the same way. So both boxes go from (120, 110) to (280, 190).

### 2. One gray for the whole canvas

`#8885` has four digits: the last one is the opacity, 5 out of 15, so one third. The background of the root element covers the whole canvas, and html's own box does not paint it a second time. Over the white of the page, this gives `#d7d7d7` in my Chrome.

### 3. Three shadows of 80px

`5pc` is 80px: half the width of the box, and its full height. No shadow has a blur. Before any turn, they are here:

- `inset 5pc 0#d115` is an inner shadow, moved 80px to the right. It fills the left half of the box, 80 × 80px.
- `5pc 5pc#558c90` is a teal copy of the box, 80px to the right and 80px down.
- `0 5pc#d115` is a pink copy of the box, just below it.

The first shadow in a list is on top, so the teal copy covers half of the pink copy. Teal is opaque: the 80 × 80px of pink under it do not show.

### 4. One half turn for html, two for body

`scale:-1` flips an element from left to right and from top to bottom. That is the same as a half turn around its center. The box stays in place, and its shadows change sides:

- html's teal copy goes to the top left, from (40, 30) to (200, 110). Its pink copy goes above the box, and its inner shadow to the right half.
- body is inside html, so it turns with it. Then its own `scale:-1` turns it again. Two half turns make a full turn: body is upright. Its teal copy is at the bottom right, from (200, 190) to (360, 270), its pink copy is below the box, and its inner shadow is in the left half.

### 5. A column in two halves

The pink column goes from (120, 30) to (280, 270). At the top, what shows is html's pink copy. At the bottom, it is body's. In the middle, the two inner shadows share the box: body's on the left, html's on the right. They touch at x = 200.

`#d115` is a red at one third opacity. Painted twice in the same place, it would be darker. Here, no red ever falls on another red. The whole column is one layer of red over the gray, so it has one color: `#d99595` for body's half in my Chrome, and `#da9696` for html's, 1 apart per channel.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One shadow list makes six shapes. Without `scale:-1;` (105 characters), html and body paint the same shapes in the same place: the red doubles, the top of the picture is empty, and 38,400 pixels change.
- The inset shadow is needed. Without `inset 5pc 0#d115,` (97 characters), the middle of the column is gray, and 12,800 pixels change.
- The order of the list matters. With `0 5pc#d115` before `5pc 5pc#558c90`, it is still 114 characters, but the red falls on the teal, and 12,800 pixels change.
- The background has to be on html only. In the `*` rule, it is also 114 characters, but body paints its own gray over the middle of the column, and 12,800 pixels change.
- `margin:0` is needed too. Without it (105 characters), body keeps its default 8px margin and shrinks to 144 × 64px, and 7,680 pixels change.
- `#d115` is 2 characters shorter than `#d99595`, and it is there twice. With the opaque color, it is 118 characters, and the picture is the same to within 1 per channel.
- `#8885` is 2 characters shorter than `#d7d7d7`. With the opaque color, it is 116 characters, and the picture is the same to within 1 per channel.
- `5pc` is one character shorter than `80px`, and it is there four times. In pixels, the same picture takes 118 characters.
- `scale:-1` is 5 characters shorter than `rotate:180deg`. With the rotation, the same picture takes 119 characters.
- A color needs no space before its `#`. With the three spaces, the same picture takes 117 characters.
- `&` is 3 characters shorter than `html`. With `html{`, the same picture takes 117 characters.
- In quirks mode, margins need no unit. With `110px 120px`, the same picture takes 118 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 123 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are in the right place, but the picture is not identical to the target. The target image has thin lines of slightly different colors along the horizontal edges, and my render does not. 1,680 pixels differ by more than 8 in one channel, all less than 5px from an edge. The flat colors are very close: the target has `#d8d8d8`, `#d99896` and `#558c8f`. The CSS Battle judge gives the official code a 100% match.
