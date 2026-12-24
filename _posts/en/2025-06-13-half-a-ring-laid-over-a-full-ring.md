---
title: "Half a ring laid over a full ring: two linked arcs in 143 characters"
ref: 2025-06-13
permalink: /2025/06/13/half-a-ring-laid-over-a-full-ring/
description: "How one background and one mirror, shared by html, body and p, draw the two linked arcs of the June 13, 2025 CSS Battle target."
target: /assets/targets/2025-06-13.png
target_url: https://cssbattle.dev/play/l9SS8rYUPMpsxlekbWIL
colors: ["#ebf6f0", "#d95362"]
player: selenit
chars: 143
score: 702.36
match: 100
code: |
  <p>.<style>*{background:radial-gradient(1q,#EBF6F0 5pc,#0000 0 130px,#EBF6F0)0 0/65em 65em space#D95362;scale:-1 1;+*{margin:5%5;font:25%/21.7'
---

The June 13 target shows a thick rosy red ribbon on a very pale green background. It makes two big interlocked arcs: one opens downwards, the other opens upwards. A red rectangle fills the top left, another one fills the bottom right. Ilya Streltsyn gives the same background to every box: a ring, and a red strip next to it. body shows the whole ring. p covers its top half with half a ring, flipped by one more mirror.

Use **Teaching colors** to tell body and p apart, and **Wide view** to see where the ring of html goes.

{% include animations/2025-06-13.html lang=page.lang %}

## The code, spaced out

```css
<p>.                            /* the dot gives p one line of text */
<style>
* {                             /* html, body and p */
  background:
    radial-gradient(1q,
      #EBF6F0 5pc,              /* pale disc, radius 80px */
      #0000 0 130px,            /* see-through from 80 to 130px */
      #EBF6F0)                  /* pale again */
    0 0/65em 65em space         /* 260px on body and p, 1,040px on html */
    #D95362;                    /* the red behind the tile */
  scale: -1 1;                  /* swaps left and right */
  + * {                         /* body only */
    margin: 5%5;                /* 20px and 5px */
    font: 25%/21.7'             /* em: 4px, line: 130.2px in my Chrome */
```

## How it works

### 1. One tile makes a ring

The gradient has two colors. It is pale up to `5pc`, which is 80px. It is transparent up to 130px. Then it is pale again. The color changes are sharp: `#0000 0` starts right where the pale disc ends, because a position can't be smaller than the one before it.

The red comes from the background color, `#D95362`, behind the gradient. It only shows through the transparent part: a ring 50px thick, with a hole 160px wide.

`1q` is the radius of the gradient, about 0.94px. The last color has no position, so it sits at the end of that radius. That is before 130px, so it is pushed to 130px, and the edge stays sharp there too.

### 2. One whole tile, and a red strip

`+*` means "an element that comes right after another one". body comes after head, so it matches. p has only its dot and the `<style>` inside it, and no element before it, so it does not match.

The page has no doctype, so it is in quirks mode, and body fills the height of the window minus its margins. `5%` of 400px is 20px. body goes from x = 5 to x = 395 and from y = 20 to y = 280: 390 × 260px.

On body, `65em` is 65 × 4 = 260px. The tile takes all the height, but only 260px of the 390px of width. With `space`, only whole tiles are painted. A second one does not fit, so 390 − 260 = 130px stay red. That is the strip on the right.

### 3. p shows half a tile

p inherits the font of body, so its tile is 260px too. Its width is the same, 390px. But it is only as high as one line of text, 130.2px in my Chrome. No whole tile fits in that height: one tile is painted anyway, and p cuts it. What is left is the top half of the ring, and the top half of the strip.

p sits at the top of body and is painted after it. It hides the top half of body, down to y = 150.

### 4. Two mirrors, then three

`scale:-1 1` flips a box from left to right. When a box is flipped, everything inside it is flipped too. The mirrors add up:

| | mirrors | ring | strip |
| --- | --- | --- | --- |
| body | html + body = 2 | on the left | on the right |
| p | html + body + p = 3 | on the right | on the left |

Two mirrors cancel out. body and p are both centered on x = 200, so nothing moves out of place. Without `scale`, p would show the same thing as the top of body, and the picture would be a full ring next to a red strip.

On the target, I measure:

| | comes from | x | y |
| --- | --- | --- | --- |
| left rectangle | p | 5 to 135 | 20 to 150 |
| upper arc | p | 135 to 395 | 20 to 150 |
| lower arc | body | 5 to 265 | 150 to 280 |
| right rectangle | body | 265 to 395 | 150 to 280 |

### 5. An em of 4px, a line of 6px

`font:25%/21.7'` sets a size, a line height and a font name. The quote is never closed: the end of the file closes it, and the name is empty. That is enough for a valid `font`.

25% of 16px is 4px, and `65em` does give 260px. But in my Chrome, the font size used for the text is 6px, not 4px. The line height follows this one: 6 × 21.7 = 130.2px. When I write the size as `4px/21.7`, the text does stay at 4px, the line is only 86.8px high, and p stops too early.

### 6. The ring of html is off the canvas

html has the same background, but not the small font. Its em is 16px, and its tile is 65 × 16 = 1,040px wide. The center of the ring is 520px from the left and from the top. In a taller window, I do see its left edge appear at x = 390, below the canvas. On the canvas itself, only the pale color outside the ring is left. That is the background of the picture.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `scale` is on all the boxes, but only the mirror of p shows. On p alone, with `'';p{scale:-1 1` at the end, the same picture takes 146 characters.
- The ` 1` of `scale:-1 1` keeps the top at the top. With `scale:-1` (141 characters), p is also turned upside down, and 23,276 pixels change.
- `65em` depends on the font, and that is what sends the ring of html away. `65vw` is 260px too, but on every box: html then shows a ring on the canvas, and 14,320 pixels change.
- `space` leaves the strip red. Without it (137 characters), a second tile starts in the strip, and 17,306 pixels change. `no-repeat` gives the same picture in 147 characters.
- The second `65em` is needed. With only one (138 characters), the tile of p is as high as p, its ring moves up, and 16,628 pixels change.
- Same thing for `0 0`: with a single `0` (141 characters), the tile is centered vertically, and 16,618 pixels change in p.
- Without `1q,` (140 characters), the last color goes much further than 130px. The outer edge turns into a fade, and 33,100 pixels change.
- `font` sets the em and the height of p at once. With `font-size:25%;line-height:21.7`, the same picture takes 159 characters.
- The decimal of `21.7` matters. With `22` (141 characters), p is 132px high, and 526 pixels change. With `21` (141 characters), p is 126px high, and 1,048 pixels change.
- The dot is one character. Without it (142 characters), p is empty and has no height: 28,604 pixels change.
- `+*` is shorter than `body`. With `body{` in its place, the same picture takes 145 characters.
- `5%5` needs no space after the `%`. With `20 5`, the same picture takes 144 characters.
- `5pc` is one character shorter than `80px`, and `#0000` is six shorter than `transparent`. Each of these gives the same picture, in 144 and 149 characters.
- The `0` after `#0000` stands for "right after the previous color". With `5pc` written again, the same picture takes 145 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 154 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 705 pixels differ from the target. 701 of them are on the edges of the arcs, less than 1px away from the curve: my render has hard steps there, and the target is smooth. The 4 others are the dot of p, a faint gray mark near the right edge, at y = 86 and y = 87. With a transparent text color, these 4 pixels go away and the 701 others stay. The straight edges are identical.

The page must have no doctype. With one, `5%5` is ignored because the 5 has no unit, and 43,368 pixels change. Writing `5%5px` is not enough: body is then only as high as p, and 33,394 pixels change. The CSS Battle judge gives the official code a 100% match.
