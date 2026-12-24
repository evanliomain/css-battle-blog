---
title: "Two boxes, half a square each: three purple squares in 132 characters"
ref: 2025-05-02
permalink: /2025/05/02/two-boxes-half-a-square-each/
description: "How body and p, two boxes in the same place, share one pair of shadows and draw the three purple squares of the May 2, 2025 CSS Battle target."
target: /assets/targets/2025-05-02.png
target_url: https://cssbattle.dev/play/cfWM4kCUiWEe9UzkOrtG
colors: ["#fefaed", "#9a5dcb"]
player: melody
chars: 132
score: 713.68
match: 100
code: |
  <p><style>&{background:#fefaed;margin:62 152;*{height:80;color:9a5dcb;border-radius:0 25%;box-shadow:inset -5ch 0,5pc 5pc;scale:-1 1
---

The May 2 target shows three purple squares on a cream background. One is at the top center. The two others are lower, one on each side, and touch it by a corner. Each square has two round corners. melody draws them with two boxes, body and p, which sit in the same place and share the same two shadows. One shadow makes a lower square, the other one makes half of the top square. A mirror sends the shadows of body to the left, and a second one sends those of p back to the right.

Use **Teaching colors** to see which box paints what.

{% include animations/2025-05-02.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty */
<style>
& {                             /* html */
  background: #fefaed;          /* the canvas */
  margin: 62 152;               /* 8px less than 70 and 160 */
  * {                           /* body and p */
    height: 80;                 /* two boxes of 80 × 80px */
    color: 9a5dcb;              /* the color of the shadows */
    border-radius: 0 25%;       /* 20px, top right and bottom left */
    box-shadow:
      inset -5ch 0,             /* the right half of the box */
      5pc 5pc;                  /* a copy 80px right, 80px down */
    scale: -1 1                 /* a left-right mirror */
```

## How it works

### 1. Two boxes in the same place

The browser adds html, head and body. The `<style>` tag ends up inside p. Outside any other rule, `&` matches html. The nested `*` matches everything inside html. head and style are not displayed, so it gives its styles to two visible boxes: body, and p inside it.

html has margins of 62px at the top and 152px on the sides. body keeps its default margin of 8px, which adds up: it starts at x = 152 + 8 = 160 and y = 62 + 8 = 70. Its width is 400 − 2 × 160 = 80px, and `height:80` makes it a square.

p has a default margin too, at the top and at the bottom. The page has no doctype, so it is in quirks mode, and there the top one does not push p down. In my Chrome, p is exactly over body.

| | x | y | size |
| --- | --- | --- | --- |
| html | 152 to 248 | 62 to 238 | 96 × 176px |
| body | 160 to 240 | 70 to 150 | 80 × 80px |
| p | 160 to 240 | 70 to 150 | 80 × 80px |

Neither of the two boxes has a background. All the purple comes from their shadows.

### 2. Two opposite corners

`border-radius:0 25%` has two values. The first one is for the top left and bottom right corners, which stay square. The second one is for the top right and bottom left corners: 25% of 80px, so 20px.

### 3. An inset shadow for half a box

An inset shadow paints the inside of the box, except a hole that has the shape of the box. `-5ch 0` moves this hole to the left. In my Chrome, `5ch` is 40px. The hole leaves the right side of the box, and the right half is painted.

The hole has round corners too. Its top right corner lets the shadow go a little past the middle, along the top edge: up to 20px, half the width of the hole that is still in the box.

### 4. An outer shadow for a lower square

`5pc` is 5 × 16 = 80px, the size of the box. The second shadow is a full copy of the box, 80px to the right and 80px down. It touches the box by a corner. It has the same round corners: top right and bottom left.

The shadows have no color of their own, so they take the one of `color`. `9a5dcb` has no `#`: quirks mode accepts it for this property.

### 5. One mirror, then two

`scale:-1 1` flips a box left to right, around its middle. Here, the middle is at x = 200 for both boxes.

- body is flipped once. Its lower square goes to the left, and its inset shadow paints the left half. The round corners change sides too: they are now at the top left and at the bottom right.
- p is inside body, so the mirror of body flips it as well. Its own mirror comes on top. Two mirrors cancel out: its lower square is on the right, its inset shadow paints the right half, and its round corners are at the top right and at the bottom left.

### 6. Two halves make another square

The top square is shared. body paints its left half, with a round top left corner and a square bottom left one. p paints its right half, with a round top right corner and a square bottom right one. Together, they give a square that is round at the top only, a shape that neither of the two boxes has.

The small part that each shadow paints past the middle falls on the half of the other box, in the same color.

On the target, I measure:

| square | x | y | round corners |
| --- | --- | --- | --- |
| top | 160 to 240 | 70 to 150 | top left, top right |
| left | 80 to 160 | 150 to 230 | top left, bottom right |
| right | 240 to 320 | 150 to 230 | top right, bottom left |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The two shadows are written once, for two boxes. Without p (129 characters), the right square and the right half of the top one are missing, and 9,333 pixels change.
- The mirror is written once too. Without it (121 characters), p paints exactly the same thing as body. The left square is missing, the top one is half empty, and 9,423 pixels change.
- `scale:-1 1` is short. With `transform:scaleX(-1)`, the same picture takes 142 characters. With `scale:-1` (130 characters), body is also flipped upside down: its lower square goes to the top left, and 11,995 pixels change.
- The inset shadow must stop at the middle. With `-5pc` in place of `-5ch` (132 characters too), each box paints its whole square. Each one fills the corner that the other one rounds, the top square has four square corners, and 247 pixels change.
- With `25%` alone (130 characters), all the corners are round, and 657 pixels change.
- The margins of html count on the 8px of body. With `margin:70 160` and a `margin:0` in the nested rule, the same picture takes 141 characters.
- The background is on html only. In the nested rule (132 characters too), the one of p hides most of what body paints in the top square, and 3,010 pixels change.
- `color` gives its color to both shadows. With the color written in each shadow, where it needs its `#`, the same picture takes 133 characters.
- `color` does without the `#`. With it, the same picture takes 133 characters. `background` needs it: without it (131 characters), the declaration is ignored and the canvas is white.
- `5ch` is one character shorter than `40px`, `25%` one shorter than `20px`, and `5pc` one shorter than `80px`. Changing any one of them gives the same picture in 133 characters.
- The second rule is nested. Written after the first one, as `}* *{`, the same picture takes 134 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 138 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 142 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is `#fefaee`, not `#fefaed`. When I give each pixel to the closer of the two colors, 34 pixels differ from my render, in Chrome 159. All of them are on the edges of the round corners, less than 1px away from the curves. The straight edges are identical.

The page must have no doctype. With one, the margins, the height and the color are ignored, and no purple is left: 18,779 pixels change. Adding `px` and the `#` is not enough: the top margin of p now counts, the three squares move down by 8px, and 4,079 pixels change. The CSS Battle judge gives the official code a 100% match.
