---
title: "A solid side and a dotted side: a string of candies in 155 characters"
ref: 2024-10-08
permalink: /2024/10/08/a-solid-side-and-a-dotted-side/
description: "How three empty img, with one solid border and one dotted border each, draw the six shapes of the October 8, 2024 CSS Battle target."
target: /assets/targets/2024-10-08.png
target_url: https://cssbattle.dev/play/bvhRcaK2uJHQI62uqTSa
colors: ["#8ab8b6", "#f3ead2", "#d96c7b"]
player: underdude
chars: 155
score: 691.3
match: 100
code: |
  <img><img><img><style>&{background:#8AB8B6;margin:28%12;img{height:60;border-left:64q solid#F3EAD2;border-right:64q dotted#D96C7B;border-radius:1in 0 0 1in
---

The October 8 target shows a row of six shapes on a teal gray background, like candies on a string. A cream block with a round left side is followed by a pink disc, three times in a row. Janne Ala-Äijälä draws all six with three empty img. An img has nothing inside, not even a width: there are only its two side borders. The left one is solid and makes the block. The right one is dotted, just high enough for a single dot, and makes the disc.

Use **Teaching colors** to see which shapes belong to the same img.

{% include animations/2024-10-08.html lang=page.lang %}

## The code, spaced out

```css
<img><img><img>                       /* no src: three empty boxes */
<style>
& {                                   /* html */
  background: #8AB8B6;                /* the canvas */
  margin: 28% 12;                     /* 112px at the top, 12px on the sides */
  img {
    height: 60;                       /* the height, but no width */
    border-left: 64q solid#F3EAD2;    /* the block, 60px in my Chrome */
    border-right: 64q dotted#D96C7B;  /* the disc, 60px too */
    border-radius: 1in 0 0 1in        /* the two left corners only */
```

## How it works

### 1. A strip of 360px

`&` is html here. Its background goes to the whole canvas.

A margin in % counts from the width, even at the top: 28% of 400 = 112px. body adds its own margin of 8px, which nobody removed. So the row starts at 112 + 8 = 120px from the top.

On the sides, 12 + 8 = 20px are gone on the left and on the right. body is 400 − 2 × 20 = 360px wide.

### 2. An img with no width

The img have no `src`, so there is no picture to show. The code gives them a height, 60px, and no width. In my Chrome, their content is 0 × 60px. Without the borders, all three are in the same place, at x = 20, and nothing shows.

### 3. The solid side

`1q` is a quarter of a millimeter, about 0.945px. So `64q` is 60.47px. My Chrome rounds a border down to a whole number of pixels: I measure 60px.

The left border is a cream rectangle, 60 × 60px.

### 4. The dotted side

The right border has the same thickness, but it is dotted. A dot is as wide as the border is thick: 60px. The side is 60px high, so there is room for exactly one dot. It is a disc, with a diameter of 60px. With `height:180`, I get two of them.

The content is 0px wide, so the two borders touch. The cream stops at x = 80, and the disc starts there. Around the dot, the border paints nothing. The canvas is visible in the corners.

### 5. Three img fill the line

Each img is 60 + 60 = 120px wide. They sit on the line like words in a text, with no space between them. 3 × 120 = 360px: body is full, to the pixel.

These are the boxes I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 12 to 388 | 112 to 188 | 376 × 76px |
| body | 20 to 380 | 120 to 180 | 360 × 60px |
| first img | 20 to 140 | 120 to 180 | 120 × 60px |
| second img | 140 to 260 | 120 to 180 | 120 × 60px |
| third img | 260 to 380 | 120 to 180 | 120 × 60px |

The rounding matters. With `65q`, my Chrome gives 61px. Three img then need 366px, the third one goes to the next line, and 13,779 pixels change.

### 6. A radius of 96px in 60px

`1in` is 96px. The two left corners ask for 96 + 96 = 192px, on a side of 60px. The browser shrinks all the corners by the same factor, until they fit: 30px each. The two quarter circles meet in the middle of the side, and the block starts with a half disc.

The two `0` are for the right corners. They stay square, but it doesn't show: the dot is round without any radius.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| cream blocks | 20 to 80, 140 to 200, 260 to 320 | 120 to 180 |
| pink discs | 80 to 140, 200 to 260, 320 to 380 | 120 to 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One img is 5 characters, and gives two shapes. With two img (150 characters), the last block and the last disc are missing, and 6,163 pixels change.
- An img stays on the line, and it takes a height. With three p (147 characters), each one is a block, 360px wide, with its cream side on the left and its disc at the other end. They are one below the other, and 21,334 pixels change.
- The height is needed. Without it (145 characters), the img are 0px high, and all six shapes disappear: 18,490 pixels change.
- The two `0` and the second `1in` cost 8 characters, spaces included. With `border-radius:1in` (147 characters), the right corners are round too. The cream blocks don't change, but my Chrome no longer draws whole discs: 5,976 pixels change.
- The fourth value is needed too. With `1in 0 0` (151 characters), the bottom left corner copies the top right one and stays square. The top left corner grows to 60px, and 2,454 pixels change.
- Without any radius (129 characters), the blocks are squares, and 1,460 pixels change.
- `1in` is one character shorter than `30px`, and the browser does the rest. With `30px 0 0 30px`, the same picture takes 157 characters.
- A % would save a space, but it counts the width of the img for one direction and its height for the other. With `50%0 0 50%` (154 characters), the corners are 60px wide and 30px high, and 1,526 pixels change.
- `64q` is one character shorter than `60px`. With `60px` twice, the same picture takes 157 characters. With `63q` twice (155 characters), the borders are 59px thick, and 2,678 pixels change.
- The % of the margin saves the space after it. With `112 12`, the same picture takes 156 characters.
- The side margin has no slack. With `28%13` (155 characters too), body is 358px wide, the third img goes to the next line, and 13,358 pixels change.
- There is no space between the img. With one between the first two (156 characters), the line is too long as well, and 13,418 pixels change.
- `&` is html. With `html` written in full, the same picture takes 158 characters.
- The margin and the height have no unit. With `px`, the same picture takes 159 characters.
- No space before the `#` of the borders. With them, the same picture takes 157 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 165 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 954 pixels differ from the target. All of them are on the edges of the round shapes, less than 1px away from the curve. The straight edges are identical. With `60px` in place of `64q`, or `30px` in place of `1in`, the count is the same.

The page must have no doctype. With one, the margin and the height without a unit are ignored. The img are 0px high, and all the shapes disappear: 18,490 pixels change. With a doctype and `px`, the img are back in the same place, and 36 pixels change slightly, on the edges of the curves. The CSS Battle judge gives the official code a 100% match.
