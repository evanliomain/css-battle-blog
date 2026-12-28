---
title: "body stops inside the hole: a ring with an orange mark in 118 characters"
ref: 2024-10-19
permalink: /2024/10/19/body-stops-inside-the-hole/
description: "How one fixed gradient, painted on html and on body, and a variable that changes one color, draw the ring of the October 19, 2024 CSS Battle target."
target: /assets/targets/2024-10-19.png
target_url: https://cssbattle.dev/play/9uGatH9mqIIE1aCc5y3P
colors: ["#62306d", "#f7ec7d", "#e38f66"]
player: selenit
chars: 118
score: 729.91
match: 100
code: |
  <style>*{background:radial-gradient(1q,#62306D 60px,var(--c,#F7EC7D)0 25vw,#62306D)fixed;*{--c:#E38F66;margin:0 175 99
---

The October 19 target shows a pale yellow ring on a purple background. At the top, a piece of the ring is orange. Its left and right sides are straight and vertical, and it follows the ring at the top and at the bottom. Ilya Streltsyn paints the same ring twice, in yellow on html and in orange on body, exactly at the same place. body is only a strip, 50px wide. It cuts the orange ring on both sides, and it stops inside the hole, where its bottom edge can't be seen.

Use **Teaching colors** to tell the purple of html from the purple of body.

{% include animations/2024-10-19.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  background:
    radial-gradient(
      1q,                       /* a tiny circle */
      #62306D 60px,             /* purple: the hole */
      var(--c,#F7EC7D)0 25vw,   /* the ring: --c, or yellow */
      #62306D                   /* purple again, all around */
    )
    fixed;                      /* placed in the window, not in the box */
  * {                           /* body */
    --c: #E38F66;               /* orange */
    margin: 0 175 99            /* a strip of 50 × 201px */
```

## How it works

### 1. One gradient, sharp edges

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it. `*` gives them the same background.

`1q` is the size of the gradient: a circle with a radius of 0.945px. The colors go much further:

- purple up to `60px`: this is the hole;
- then the color of the ring, with two positions, `0` and `25vw`. `25vw` is a quarter of the 400px of the canvas: 100px. A color can't start before the end of the previous one, so the browser moves the `0` up to 60px;
- purple again. It has no position, so it would start at the end of the circle, at 0.945px. It is moved up too, to 100px.

Each color stops where the next one starts, so there is no fade.

### 2. The variable changes one color

`var(--c,#F7EC7D)` means: the value of `--c`, or `#F7EC7D` if there is no `--c`.

The second `*` is nested in the first one, so it matches an element inside another one. body is one, html is not. So `--c` exists on body, but not on html.

| | `--c` | ring | box |
| --- | --- | --- | --- |
| html | not set | yellow, `#F7EC7D` | 400 × 300px |
| body | `#E38F66` | orange | 50 × 201px |

The rest of the gradient is the same: same radii, same purple.

### 3. body is a strip

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read in pixels, and body fills the height of the window, minus its margins.

`0 175 99` is 0 at the top, 175px on both sides and 99px at the bottom:

- the width is 400 − 2 × 175 = 50px, from x = 175 to x = 225;
- the height is 300 − 99 = 201px, from y = 0 to y = 201.

The two vertical sides of the orange piece are the sides of body. Its top and its bottom are the two circles of the gradient.

### 4. The same center for both rings

Without `fixed`, each gradient is centered in its own box. For body, that is (200, 100.5). The orange ring then goes up by 49.5px, and no longer follows the yellow one.

With `fixed`, the gradient is placed in the window. The center is (200, 150) for both boxes, whatever the size of body. The orange falls exactly on the yellow: if I remove the variable, the same 2,036 pixels turn yellow, and no other pixel changes.

html is as large as the window, so its center is the same either way. body is the one that needs `fixed`: when only body has it, no pixel changes.

### 5. The bottom edge hides in the hole

body is opaque. It covers 50 × 201 = 10,050 pixels, but only 2,036 of them are orange. The 8,014 others are purple, painted over the purple of html. They don't show.

The hole goes from y = 90 to y = 210, and body stops at y = 201. Its bottom edge is purple on purple.

The hole is round, so it is a little less high on the sides of the strip: at x = 175 and x = 225, it goes from y = 95.46 to y = 204.54. The end of body has to stay in there. In my Chrome, every bottom margin from 95 to 205 gives the same picture. With 94, body goes down to y = 206, and 4 orange pixels show up on the yellow, under the hole.

### 6. Against the target

On the target, I measure:

| | x | y |
| --- | --- | --- |
| ring | 100 to 300 | 50 to 250 |
| hole | 140 to 260 | 90 to 210 |
| orange piece | 175 to 225 | 50 to 95 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gradient is written once. With one gradient for html and another for body, and no variable, the same picture takes 170 characters.
- `color` can also carry the color that changes, with `currentColor` in the gradient. The same picture then takes 131 characters.
- `--c` has to be on body only. In the first rule (118 characters too), html gets it as well, the whole ring is orange, and 18,088 pixels change.
- The fallback draws the yellow ring. With `var(--c)` (110 characters), the background of html is not valid, so html has none. The one of body goes to the whole canvas: the ring is all orange, and 18,088 pixels change too.
- `fixed` takes 5 characters. Without it (113 characters), 6,104 pixels change.
- Among the bottom margins with two digits, only 95 to 99 work. With `0 175` (115 characters), body goes down to y = 300, the bottom of the ring gets an orange piece too, and 2,036 pixels change.
- The margin has three values: the second one is for both sides. With the four values, `0 175 99 175`, the same picture takes 122 characters.
- `1q` makes a circle, and it is so small that the last purple needs no position. With `circle`, it needs a `0`, and the same picture takes 124 characters. Without `1q` (115 characters), the gradient is a large ellipse that fades out, and 99,037 pixels change.
- `1q` is one character shorter than `1px`, which gives the same picture in 119 characters.
- The `0` before `25vw` makes the edge of the hole sharp. With `60px` written again in its place, the same picture takes 121 characters. Without it (116 characters), the purple fades into the color of the ring, and 20,051 pixels change.
- `25vw` is one character shorter than `100px`, which gives the same picture in 119 characters.
- No space after a parenthesis, before `0` or before `fixed`. Each space would add one character for the same picture.
- The rules are nested. Side by side, with `* *{` for the second one, the same picture takes 120 characters.
- The margins have no unit. With `px`, the same picture takes 122 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 128 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 525 pixels differ from the target. All of them are on the two circles, less than 1px away from the curve. The target softens its curves with in-between colors. My render has only three colors, without any in-between. The straight sides of the orange piece are identical.

The page must have no doctype. With one, the margins without a unit are ignored, body has no height, the orange piece is gone, and 2,036 pixels change. Adding `px` is not enough: body is 50px wide, but it still has no height. With `height:201px` as well, no pixel changes. The CSS Battle judge gives the official code a 100% match.
