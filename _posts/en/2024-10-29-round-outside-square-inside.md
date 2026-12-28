---
title: "Round outside, square inside: two nested frames in 108 characters"
ref: 2024-10-29
permalink: /2024/10/29/round-outside-square-inside/
description: "How one border, one padding and one rounded clip-path, read by body and by an empty p, draw the two nested frames of the October 29, 2024 CSS Battle target."
target: /assets/targets/2024-10-29.png
target_url: https://cssbattle.dev/play/Wzydzu5eFq7D6q1ZGDBP
colors: ["#6255aa", "#d96e9f"]
player: selenit
chars: 108
score: 742.9
match: 100
code: |
  <p><style>&{background:#6255AA;margin:42 92;*{border:solid 27q#D96E9F;padding:25;clip-path:inset(0 round 20%
---

The October 29 target shows two pink square frames on a purple background, one inside the other. Their corners are round outside, but square inside. Ilya Streltsyn draws them with a single rule, read by body and by an empty p. The frames are borders, and a rounded `clip-path` cuts their outer corners. The inner corners are never touched, so they stay square.

Use **Teaching colors** to tell the two boxes apart and to see their paddings.

{% include animations/2024-10-29.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty: the small frame */
<style>
& {                             /* html */
  background: #6255AA;          /* the canvas */
  margin: 42 92;                /* 216 × 216px are left */
  * {                           /* body and p */
    border: solid 27q#D96E9F;   /* 25px, the frame */
    padding: 25;                /* 25px, the gap */
    clip-path: inset(0 round 20%  /* cuts the outer corners */
```

## How it works

### 1. Two boxes, one rule

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

Outside any other rule, `&` matches html. The nested `*` matches what is inside html. On screen, that is body and p. They get the same border, the same padding and the same cut.

| | x | y | size |
| --- | --- | --- | --- |
| html | 92 to 308 | 42 to 258 | 216 × 216px |
| body | 100 to 300 | 50 to 250 | 200 × 200px |
| p | 150 to 250 | 100 to 200 | 100 × 100px |

html has no border. It only gives the purple, which goes to the whole canvas, and the margins. body keeps its default margin of 8px, which adds up: 92 + 8 = 100px on the sides, 42 + 8 = 50px at the top and at the bottom.

### 2. A frame and a gap

A `q` is a quarter of a millimeter, so `27q` is 25.51px. My Chrome rounds this border down to 25px. It is the only whole number of `q` that works: `26q` gives 24px, and `28q` gives 26px.

Then `padding:25` leaves 25px where the background shows. The page has no doctype, so it is in quirks mode, and a number without a unit is read as pixels in `margin` and in `padding`.

### 3. p becomes a square

The code gives no size to p.

- Its width comes from body: 200 − 2 × (25 + 25) = 100px.
- Its height comes from p itself. It is empty, so it only has its two borders and its two paddings: 4 × 25 = 100px.

The two add up to the same number, so p is a square. Inside its border, 50 × 50px of background are left.

### 4. The margins of p don't count

By default, a p has a margin of 16px at the top and at the bottom, and the code doesn't remove it. Yet p starts at y = 100, right under the padding of body, and it is exactly in the center.

This comes from quirks mode. There, Chrome ignores the default margins of a p that is alone in body. They come back as soon as they are written in the code, even with the same value:

| margins of p | top of p | height of body |
| --- | --- | --- |
| the default ones, 16px | 100 | 200px |
| `margin-top:1em` added, 16px | 116 | 216px |
| `margin-bottom:1em` added, 16px | 100 | 216px |
| `margin:1em 0` added, 16px | 116 | 232px |

### 5. The cut follows the size

`inset(0` keeps the whole box, borders included. `round 20%` rounds the corners of the cut. The percentage counts on the size of each box:

- on body, 20% of 200 = 40px;
- on p, 20% of 100 = 20px.

So one value gives two radii, and the small frame is the large one at half the size, but for its border.

### 6. The inside stays square

`border-radius:20%` would give the same outer corners. But it also rounds the inside of a border: the inner radius is the outer one minus the thickness. For body, that is 40 − 25 = 15px, and four small pink corners appear inside the large frame. For p, 20 − 25 is less than zero, so its inside is square anyway.

`clip-path` works after the painting. It cuts the finished box from the outside, and it knows nothing about the border. On the target, both insides are square:

| | outside | radius | inside |
| --- | --- | --- | --- |
| large frame | 200 × 200px | 40px | 150 × 150px, square corners |
| small frame | 100 × 100px | 20px | 50 × 50px, square corners |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `clip-path:inset(0 round 20%` is longer than `border-radius:20%`, but it is the one that fits. With `border-radius:20%` (98 characters), 639 pixels change. 258 of them are in the four inner corners of the large frame. The others are on the outer curves, and they change by 27 levels out of 255 at most.
- Without the cut at all (80 characters), all the corners are square, and 1,974 pixels change.
- The percentage saves a second value. With `40px` (109 characters), p gets corners of 40px too, and 1,268 pixels change.
- p can stay as it is because its margins don't count. `<dl>` has the same default margins, but Chrome only ignores the top one: body is 216px high, and 5,880 pixels change (109 characters).
- `<dt>` and `<div>` have no margin at all. They give the same picture, in 109 and 110 characters.
- p is a block, so it takes the full width. With `<b>` (108 characters too), the box is inline: it starts at the top of body, it is 118px high, and 6,981 pixels change.
- Without p (105 characters), body keeps its size, but the small frame is gone. 7,218 pixels change.
- Without the padding (97 characters), p is 150 × 50px and touches the border of body. 9,880 pixels change.
- `26q` and `28q` are as short as `27q`. With `26q`, the border is 24px thick, p is 102 × 98px, and 1,684 pixels change. With `28q`, it is 26px thick, p is 102 × 102px, body is 204px high, and 3,217 pixels change.
- The first rule is on `&`, not on `*`. With `*` (108 characters too), body and p get the margins of 42px and 92px as well, and 27,663 pixels change.
- The default margin of body does a part of the work. With `margin:50 100` on html and `margin:0` in the nested rule, the same picture takes 118 characters.
- The second rule is nested in the first. With `}* *{` instead, the same picture takes 110 characters.
- The margins and the padding have no unit. With `px`, the same picture takes 114 characters.
- No space before the `#` of the border. With one, the same picture takes 109 characters.
- Nothing is closed at the end, not even the parenthesis. With `)}}</style>`, the same picture takes 119 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 435 pixels differ from the target, by 90 levels out of 255 at most. All of them are on the edges of the outer round corners, less than 1px away from the curve. The straight edges and the inner corners are identical.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 44,408 pixels change. Adding `px` is not enough: the margins of p count again. p moves down by 16px, body becomes 232px high, and 14,285 pixels change. With `margin:0` on p as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
