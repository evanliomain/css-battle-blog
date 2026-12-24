---
title: "One border, 15px then 20px: a pill ring and three bands in 125 characters"
ref: 2025-04-28
permalink: /2025/04/28/one-border-15px-then-20px/
description: "How one border on html, body and p, a zoom on body, and a background that goes to the canvas draw the April 28, 2025 CSS Battle target."
target: /assets/targets/2025-04-28.png
target_url: https://cssbattle.dev/play/uyVa0X1zsI3rVFTC1h7B
colors: ["#4c4c6b", "#66dbb8"]
player: levito
chars: 125
score: 721.52
match: 100
code: |
  <p><style>*{margin:50 150;border:16q solid#4C4C6B;border-radius:1in;+*{zoom:1.33;margin:26-160;background:#66DBB8;*{margin:8q
---

The April 28 target shows three dark purple-gray bands on a mint green background. They go from one edge to the other, a thick one between two thin ones. In the center, an upright ring in the shape of a pill has the same dark color. Veit Lehmann gives the same border to html, body and p. html is the ring, body makes the two thin bands, and p makes the thick one. A zoom on body turns the 15px border into a 20px one.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see the round ends of the bands, off canvas.

{% include animations/2025-04-28.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty: the thick band */
<style>
* {                             /* every element */
  margin: 50 150;               /* for html: 100 × 200px */
  border: 16q solid#4C4C6B;     /* 15.12px, drawn as 15px on html */
  border-radius: 1in;           /* 96px, reduced to fit each box */
  + * {                         /* body, which follows head */
    zoom: 1.33;                 /* for body and what is inside: 20px borders */
    margin: 26-160;             /* 34.58px and -212.8px with the zoom */
    background: #66DBB8;        /* goes to the canvas */
    * {                         /* p */
      margin: 8q                /* 10.05px with the zoom */
```

## How it works

### 1. Three boxes, three rules

The browser adds html, head and body. `<p>` starts body, and the `<style>` tag ends up inside p. head and style are not displayed. Three boxes are left, one inside the other: html, body and p.

- `*` matches every element. It gives the three boxes their border and their round corners. Only html keeps its margins.
- `+*`, nested in it, reads as `*+*`: an element that comes right after a sibling. html has no sibling, head is the first child of html, p is the first child of body and style the first child of p. Only body matches.
- The last `*` reads as `*+* *`: what is inside body. It matches p and style.

`*` adds no specificity, so the three rules have the same weight. When two of them set the same property, the last one wins.

The page has no doctype, so it is in quirks mode: numbers without a unit are read as pixels, and html and body fill the height they are given.

| | x | y | size |
| --- | --- | --- | --- |
| html | 150 to 250 | 50 to 250 | 100 × 200px |
| body | -47.8 to 447.8 | 99.58 to 200.42 | 495.59 × 100.84px |
| p | -17.75 to 417.75 | 129.63 to 169.63 | 435.5 × 40px |

### 2. html is the ring

The margins leave 400 − 2 × 150 = 100px for the width, and 300 − 2 × 50 = 200px for the height. `16q` is 15.12px, and my Chrome rounds a border down to a whole number of pixels: 15px.

`1in` is 96px. Two corners of 96px don't fit side by side in 100px, so the browser reduces the radius to 100 / 2 = 50px. Both ends are half circles. The inside has a radius of 50 − 15 = 35px.

### 3. The zoom makes a thicker border

`zoom:1.33` multiplies every length of body, before the rounding. The border is 15.12 × 1.33 = 20.11px, rounded down to 20px. The margins grow too: 26 becomes 34.58px, and -160 becomes -212.8px.

The inside of html is 70 × 170px. For body, this gives:

- a width of 70 + 2 × 212.8 = 495.6px, wider than the canvas;
- a height of 170 − 2 × 34.58 = 100.84px.

The top and bottom borders of body are the two thin bands. Its left and right borders are off canvas. body has round ends too: `1in` is reduced to half its height, 50.42px.

p is inside body, so it is zoomed as well, by 1.33 and not by 1.33 twice: its border is 20px too.

### 4. An empty p makes the thick band

p has no text, so its height is 0. Its top border and its bottom border touch: 20 + 20 = 40px. This is the thick band.

`8q` is 7.56px, and 10.05px with the zoom. This is the gap between the top thin band and the thick one. The fractions of a pixel don't show: my Chrome paints the bands on whole pixels. The gaps are 10px high on both sides.

On the target, I measure:

| | y | height |
| --- | --- | --- |
| top band | 100 to 120 | 20px |
| thick band | 130 to 170 | 40px |
| bottom band | 180 to 200 | 20px |

The ring goes from x = 150 to 250 and from y = 50 to 250, and it is 15px thick.

### 5. The background goes to the canvas

The mint green is written on body. But html has no background, and in that case the browser takes the one of body for the whole canvas. body itself is not filled.

This is what lets the ring show in the gaps between the bands. body is painted after html, so a filled body would hide it there. With `background:red` added on html, the canvas turns red, body keeps its mint green, and the ring disappears between the bands.

### 6. The crossings

The bands are painted over the ring. If I turn the borders of body red, the thin bands stay red from edge to edge. In the official code, everything has the same color, so the crossings don't show. They hide 2,400 of the 7,320 pixels of the ring.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `+*` is two characters shorter than `body`, which gives the same picture in 127 characters.
- The `+` matters. With `*` alone (124 characters), the rule matches p too, and the zoom is applied twice: the border of p is 26px thick, body gets higher, and 19,434 pixels change.
- The zoom makes two borders thicker at once. With no zoom, `&,*{border-width:5vw}` inside the rule of body, `margin:35-213` and `margin:10`, the same picture takes 136 characters.
- Without `zoom:1.33;` and nothing in its place (115 characters), the bands are 15px thick, body stops 5px before the edges, and 26,563 pixels change.
- `1.33` needs its two decimals. With `1.3` (124 characters), the border is 19.66px, rounded down to 19px, and 4,457 pixels change.
- `16q` is one character shorter than `15px`, and it is not the same length. 15 × 1.33 = 19.95px, which is rounded down to 19px: with `15px` (126 characters), 2,225 pixels change.
- The radius must be at least 50px. `1in` is one character shorter than `50px`, which gives the same picture. Without the radius (107 characters), the ring has square corners, and 3,533 pixels change.
- The place of the background matters. On the first `*` (125 characters too), html and body both get it. body is then filled and hides the ring in the gaps: 600 pixels change.
- With `margin:8` for p (124 characters), its margins are 10.64px. p and its margins are then 61.28px high, and there is only 60.84px inside body. body gets a little higher, and 757 pixels change.
- Without `<p>` (122 characters), the `<style>` tag goes into head and body is empty. The thick band is missing, and 14,800 pixels change.
- `-160` is there to push the round ends of the bands out. With `-99` (124 characters), they come back on the canvas, and 9,581 pixels change.
- `26-160` needs no space, because the minus sign starts a new number. With a space, the same picture takes 126 characters.
- With `px` on the margins, the space is needed again: `26px-160px` would be a single number with an unknown unit. The same picture takes 134 characters.
- No space before the `#` of the border. With it, the same picture takes 126 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 613 pixels differ from the target:

- 605 are on the edges of the round ends of the ring, less than 1px away from the curve;
- 8 are at the right edge of the canvas, on the last two columns. The round ends of body and p start just before the edge. With `-200` in place of `-160`, those 8 pixels are identical to the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 53,009 pixels change. With a doctype and `px`, html is 199.25px high instead of 200px, and 471 pixels change, all in the lower end of the ring. The CSS Battle judge gives the official code a 100% match.
