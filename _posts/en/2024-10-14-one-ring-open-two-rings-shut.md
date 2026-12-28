---
title: "One ring open, two rings shut: a compass in 115 characters"
ref: 2024-10-14
permalink: /2024/10/14/one-ring-open-two-rings-shut/
description: "How one 20px border on html, body and p draws the ring and the two crossed ellipses of the October 14, 2024 CSS Battle target."
target: /assets/targets/2024-10-14.png
target_url: https://cssbattle.dev/play/5mnVFD53zr9V7mETCRbS
colors: ["#6592cf", "#f7cb71"]
player: gunnar
chars: 115
score: 733.67
match: 100
code: |
  <p><style>*{background:#6592CF;border-radius:50%;margin:30 80;border:5vw solid#F7CB71;+*{scale:1.277;p{margin:30-70
---

The October 14 target looks like a compass: a yellow ring on a blue background, with a four-armed star inside. The star is made of two crossed ellipses, one standing up and one lying down. Gunnar Bittersmann gives the same round border to html, body and p. On html, there is room in the middle, and the border is a ring. On body and p, there is no room left: the ring closes up and becomes a solid ellipse.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2024-10-14.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty: the ellipse lying down */
<style>
* {                             /* html, body and p */
  background: #6592CF;          /* goes to the canvas */
  border-radius: 50%;
  margin: 30 80;                /* html: 240 × 240px, body: 40 × 140px */
  border: 5vw solid#F7CB71;     /* 20px */
  + * {                         /* body, which comes after head */
    scale: 1.277;               /* body, and p with it */
    p {
      margin: 30-70             /* two values, 30 and -70: 140 × 40px */
```

## How it works

### 1. Three boxes, one rule

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

`*` matches all three. They all get the same border, 5% of the 400px of the canvas: 20px. `border-radius:50%` makes them all round.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given, minus their margins.

Without the scale, my Chrome measures:

| | x | y | size | inside the border |
| --- | --- | --- | --- | --- |
| html | 80 to 320 | 30 to 270 | 240 × 240px | 200 × 200px |
| body | 180 to 220 | 80 to 220 | 40 × 140px | 0 × 100px |
| p | 130 to 270 | 130 to 170 | 140 × 40px | 100 × 0px |

All three have their center at (200, 150).

### 2. html: the ring stays open

80px on each side leave 400 − 2 × 80 = 240px. 30px at the top and at the bottom leave 300 − 2 × 30 = 240px. html is a square, so with a radius of 50% it is a circle. Inside its border, there is a round hole of 200px.

### 3. body: the ring closes

body is inside the border of html, where 200px are left. It has the same margins: 200 − 2 × 80 = 40px wide, and 200 − 2 × 30 = 140px high.

Its left border takes 20px, and its right border takes 20px. They touch in the middle. There is still 100px of height inside body, but no width at all, so there is no hole. The border fills the whole box: a solid ellipse, 40 × 140px.

### 4. p: the ring closes the other way

p starts from the inside of body, which has a width of 0. With the margins of `*`, it would only be a disc of 40px, too far to the right. `30-70` is two values, 30 and -70. A negative margin makes the box wider: 0 + 2 × 70 = 140px.

p is empty, so nothing separates its top and bottom borders: 2 × 20 = 40px high. It is the ellipse of body, lying down.

The 30px at the top put it in the center. body has a border, so the margin of p stays inside it: 30px of margin, then 40px for p, then 30px. That is the 100px inside body.

### 5. `+*` only finds body

Nested in `*{…}`, `+*` reads `*+*`: an element that comes after another one, in the same parent. body comes after head. html is alone, and p is the first in body. So only body gets the scale.

p is inside body, so it is scaled with it, around the same center. html is outside, and it keeps its size.

`p` is nested one level deeper: a p inside an element that follows another one. This selector weighs more than `*`, because it names a tag. So its margin wins on p.

### 6. One factor for two sizes

On the target, each ellipse is 180px long and 50px wide. In the code, before the scale, they are 140px long and 40px wide. Both sizes don't need the same factor:

| | before | target | factor needed | with 1.277 |
| --- | --- | --- | --- | --- |
| length | 140px | 180px | 1.286 | 178.8px |
| width | 40px | 50px | 1.25 | 51.1px |

1.277 is in between. The tips stop 0.6px too early, and the sides go 0.5px too far.

I rendered 14 values from 1.25 to 1.3 and counted the pixels that clearly differ from the target. 1.277 has the fewest: 1,544. With 1.275, there are 1,545. With 1.25, there are 1,812, and with 1.286, 1,658.

### 7. Against the target

| | target | with the code |
| --- | --- | --- |
| ring, outside | 240 × 240px | 240 × 240px |
| ring, hole | 200 × 200px | 200 × 200px |
| standing ellipse | 50 × 180px | 51.1 × 178.8px |
| lying ellipse | 180 × 50px | 178.8 × 51.1px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border draws three shapes. It has to fill the whole width of body. With `19px` (116 characters), a thin slit opens in the standing ellipse, and 3,896 pixels change.
- `5vw` is one character shorter than `20px`, which gives the same picture.
- `+*` is shorter than `body`, which gives the same picture in 117 characters. With a plain `*` (114 characters), p is scaled twice: it is 228.3px long, it runs over the ring, and 4,918 pixels change. With `scale:1` added on p to cancel that, the same picture takes 122 characters.
- The scale costs 15 characters, with its rule. Without it (100 characters), the star is too small, and 5,235 pixels change.
- `zoom:1.277` is one character shorter than the scale. But it also makes the margins bigger: html gets taller, the ring is no longer round, and 25,593 pixels change.
- The margin of p costs 15 characters, with its rule. Without it (100 characters), p is a disc on the right of the ring, and 6,448 pixels change.
- `50%` follows the size of each box. With a very large radius like `9in` (115 characters too), html is still a circle, but body and p have straight sides and round ends. 3,502 pixels change.
- The background is on every box, but only the one of html matters. With `&{background:#6592CF}` before the `*`, the code takes 117 characters, and 62 pixels change, by a single level out of 255.
- `30-70` needs no space. With one, the same picture takes 116 characters.
- The margins have no unit. With `px`, `30-70` has to become `30px -70px`, with a space, and the same picture takes 124 characters.
- No space before the `#` of the border. With one, the same picture takes 116 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 126 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,544 pixels clearly differ from the target. All of them are on the curves, less than 1px away from them: 1,048 on the ring, and 496 on the star.

The page must have no doctype. With one, the margins without a unit are ignored, and 45,963 pixels change. With a doctype and `px`, I get the same picture: 30px of margin, p, and 30px of margin add up to the 100px inside body, so the heights are right without quirks mode. The CSS Battle judge gives the official code a 100% match.
