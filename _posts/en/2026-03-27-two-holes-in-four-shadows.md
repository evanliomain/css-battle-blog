---
title: "Two holes in four shadows: a pinwheel of blocks in 99 characters"
ref: 2026-03-27
permalink: /2026/03/27/two-holes-in-four-shadows/
description: "How two empty boxes, one shadow list and two half turns draw the March 27, 2026 CSS Battle target, a pinwheel of olive and slate blue blocks with two white squares."
target: /assets/targets/2026-03-27.png
target_url: https://cssbattle.dev/play/XoqplLN2Vz9U6Ju0uuC9
colors: ["#b5bd49", "#3f4869"]
player: jrojko
chars: 99
score: 755.69
match: 100
code: |
  <style>*{margin:120;scale:-1;box-shadow:64q -64q 0 64q#B5BD49,91q 0 0 7lh#3F4869;*{margin:0 100 0 0
---

The March 27 target is a pinwheel of four big blocks, two olive and two slate blue, with two small white squares in the middle. Juraj Rojko draws it with two empty boxes, html and body, and one list of two shadows that they share. `scale:-1` turns html half a turn, and body a second time, so the two sets of shadows point in opposite directions. The white squares are the places where no shadow is painted.

Use **Teaching colors** to tell the four shadows apart, and **Wide view** to see how far they go outside the canvas.

{% include animations/2026-03-27.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 120;                  /* html: a 160 × 60 box in the center */
  scale: -1;                    /* half a turn */
  box-shadow:
    64q -64q 0 64q #B5BD49,     /* olive, on top: 60.47px right and up */
    91q 0 0 7lh #3F4869;        /* slate blue, below: 85.98px right */
  * {                           /* body only */
    margin: 0 100 0 0           /* a 60 × 60 box inside html */
```

## How it works

### 1. Two empty boxes

CSS Battle pages have no doctype, so they are in quirks mode. There, a length without a unit is in px, and html and body both fill the height they have, minus their margins.

- html has a margin of 120px on every side. In a page of 400 × 300, that leaves a box of 160 × 60, at (120, 120). Its center is the center of the canvas.
- The nested `*{` only matches elements inside another one, so of the two boxes, only body gets it. Its margin is 100px on the right and 0 elsewhere. Inside html, that leaves a box of 60 × 60, on the left side.

Neither box has a background. The canvas stays white.

### 2. The olive shadow

`64q -64q 0 64q` means: 64q to the right, 64q up, no blur, and 64q bigger on each side. `q` is a quarter of a millimeter, 0.945px, so 64q is 60.47px.

The move and the growth are equal, so they cancel out on two sides: the left edge and the bottom edge of the shadow stay level with those of the box. The other two edges go twice as far, 120.94px. Around html, before any flip, the shadow goes from x = 120 to 400.94 and from y = −0.94 to 180. It fills the top right corner of the canvas.

### 3. The slate blue shadow

`91q 0 0 7lh` moves 85.98px to the right, and grows by `7lh` on each side. `lh` is the line height of the element. In my Chrome it is 18px here, so 7lh is 126px.

Around html, before any flip, this shadow goes from x = 79.98 to 491.98 and from y = −6 to 306: more than the full height of the canvas. In a list, the first shadow is on top, so olive covers slate blue.

### 4. html: one half turn

`scale:-1` multiplies the two axes by −1. Everything is flipped left to right and top to bottom, which is half a turn around the center of the box. The box of html stays where it is, but what it paints changes sides:

- olive now goes from x = −0.94 to 280 and from y = 120 to 300.94: the bottom left;
- slate blue now goes from x = −91.98 to 320.02.

body is inside html, so it is carried along. Its box moves to the other end, from x = 220 to 280.

### 5. body: two half turns

body gets the first rule too, with the same shadows and the same `scale:-1`. It turns around its own center, so its box doesn't move. But html has already turned it once, and two half turns make a full one: −1 × −1 = 1. The shadows of body point the way they are written:

- olive goes from x = 220 to 400.94 and from y = −0.94 to 180: the top right;
- slate blue goes from x = 179.98 to 491.98.

I checked with other colors on body: they show in the top right, in the bottom right and in the bar in the middle, and nowhere else.

### 6. body on top of html

body is painted after the shadows of html. Its slate blue starts at x = 179.98 and covers everything html has painted to the right of it, except in the box of body. This is what cuts the olive block of html at x = 180.

### 7. The two white squares

An outer shadow is never painted under its own box, even when the box is transparent. So there is a hole in the shadows of html, 160 × 60, and one in the shadows of body, 60 × 60.

- The hole of html goes from x = 120 to 280. The slate blue of body covers it from x = 180 to 220: this is the bar between the squares. On its left, a square of 60 × 60 is left.
- The hole of body goes from x = 220 to 280. It is entirely inside the one of html, so nothing is painted there either.

I put a red background on html, which goes to the whole canvas: the two squares turn red, and nothing else does. They are the bare canvas.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- Two shadows are written, four are drawn. If the list moves into the second rule (99 characters too), only body has it: the left side of the canvas is white up to x = 180, and 50,400 pixels change.
- `scale:-1` is what makes the two sets different. Without it (90 characters), all four shadows point the same way, and 72,780 pixels change. `rotate:180deg` gives the same picture in 104 characters, and so does `rotate:.5turn`.
- The order of the shadows matters. Swapped (99 characters too), slate blue covers olive everywhere: the olive is gone, and 57,600 pixels change.
- The last `64q` of the olive shadow makes it big. Without it and the zero of the blur (93 characters), the olive shadows keep the size of their boxes, and 47,039 pixels change.
- `64q` is one character shorter than `60px`. With `60px` three times, the same picture takes 102 characters.
- `91q` is one character shorter than `86px`, which gives the same picture in 100, and `7lh` is two shorter than `126px`, which gives it in 101.
- Lengths without a unit work in quirks mode, but only in the margins here. With `120px` and `100px`, the same picture takes 103 characters.
- `margin:0 100 0 0` needs its four values. With `0 100 0` (97 characters), body also has 100px on its left, more than html can hold. It has no width left, the right square disappears, and 36,780 pixels change.
- Without a margin of its own (80 characters), body takes the 120px of the first rule. It is an empty 0 × 0 box, and 51,408 pixels change.
- Nesting is short. `body{` after a closed first rule gives the same picture in 102 characters, and `* *{` in 101.
- No space is needed before `#`. With one before each color, the same picture takes 101 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 109 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same blocks as the target, with the same edges. 340 pixels differ from the target by more than 8 in one channel, all of them within 5px of an edge between two colors. The target image is a JPEG file, and its olive is also one level away from `#b5bd49` in the red and blue channels, which the eye can't see. The CSS Battle judge gives the official code a 100% match.
