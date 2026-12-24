---
title: "The same strip, turned around: three dark green squares in 113 characters"
ref: 2025-12-18
permalink: /2025/12/18/the-same-strip-turned-around/
description: "How two inset shadows shared by html and body, and a half turn on body, draw the three dark green squares of the December 18, 2025 CSS Battle target."
target: /assets/targets/2025-12-18.png
target_url: https://cssbattle.dev/play/GsEMtYqgRk2sQ3588dPj
colors: ["#08331b", "#1d7b47", "#f0cd48"]
player: levito
chars: 113
score: 736.25
match: 100
code: |
  <style>*{margin:45 105;box-shadow:inset 74q 0#08331B,inset 2in 0#1D7B47;*{margin:70 0;background:#F0CD48;scale:-1
---

The December 18 target shows a green rectangle in the middle of a yellow background, with three dark green squares inside: two on the left, at the top and bottom, and one on the right, in the middle. Veit Lehmann draws them with two inset shadows, shared by html and body. body covers the middle of html, and a half turn sends its dark strip to the other side.

Use **Teaching colors** to tell the shadows of html from those of body, and **Wide view** to see where the second shadow goes.

{% include animations/2025-12-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  margin: 45 105;            /* html: 190 × 210px */
  box-shadow:
    inset 74q 0#08331B,      /* dark strip on the left, on top */
    inset 2in 0#1D7B47;      /* fills the rest of the box */
  * {                        /* body */
    margin: 70 0;            /* 190 × 70px, in the middle of html */
    background: #F0CD48;     /* the canvas */
    scale: -1                /* half turn: its strip goes to the right */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. The style tag goes into head, and neither of them is displayed. Two boxes are left: html, and body inside it.

The first `*` matches both. The nested `*` needs a parent, so it does not match html. It gives body its own margin, which replaces the first one. The shadows are not written again, so body keeps them.

No width and no height is written. In quirks mode, html and body fill the height they are given, minus their margins:

| | x | y | size |
| --- | --- | --- | --- |
| html | 105 to 295 | 45 to 255 | 190 × 210px |
| body | 105 to 295 | 115 to 185 | 190 × 70px |

The margins of body stay inside html: they do not merge with those of html. body is as wide as html, and takes exactly the middle third of its height.

### 2. An inset shadow is a hole that moves

An `inset` shadow is painted inside the box. Picture a hole of the same size as the box, in a sheet of color. With no offset, the hole shows the whole box. When the shadow moves to the right, the hole moves too, and the left side of the box gets covered.

`74q` is 69.92px. So `inset 74q 0#08331B` paints a dark green strip of that width, on the left, over the full height of the box. There is no blur, so the edge is straight.

### 3. A second shadow to fill the box

`2in` is 192px, and the box is 190px wide. The hole leaves the box completely, and the second shadow covers all of it.

The first shadow of a list is painted on top. So the dark strip stays visible, and the light green only shows on its right.

At this point, html and body have the same strip in the same place. body is painted over html, but it cannot be seen.

### 4. A half turn for body

`scale:-1` flips a box left to right and top to bottom. This is the same as a half turn: with `rotate:.5turn`, no pixel changes.

The box turns around its own center, (200, 150), so it stays in place. Its shadows turn with it: the dark strip goes from the left edge to the right edge.

body now hides the middle of the strip of html. Two squares are left on the left, and body adds the third one on the right.

### 5. One background for the canvas

html has no background, so the one of body goes to the whole canvas. I took the shadows out and tried a see-through red on body: the whole canvas has the same color, so the background is not painted a second time in the box of body.

The half turn does not touch it either. With a gradient in place of the yellow, and still no shadows, the canvas is the same with and without `scale:-1`.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| green rectangle | 105 to 295 | 45 to 255 | 190 × 210px |
| top left square | 105 to 175 | 45 to 115 | 70 × 70px |
| right square | 225 to 295 | 115 to 185 | 70 × 70px |
| bottom left square | 105 to 175 | 185 to 255 | 70 × 70px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `scale:-1` is the short way to write a half turn. With `rotate:.5turn` or `rotate:180deg`, the same picture takes 118 characters. Without it (104 characters), body blends into html, there is one long strip on the left, and 9,800 pixels change.
- `74q` is one character shorter than `70px`, and only 0.08px narrower.
- `2in` only has to be wider than the box. With `190px`, the same picture takes 115 characters. `5cm` is as short as `2in`, but it is 188.98px: a thin line is left at the edge of each box, and 420 pixels change.
- The light green has to be a shadow. As a background on html, with `background:#1D7B47;box-shadow:inset 74q 0#08331B` in the first rule, the code also takes 113 characters. But the green then goes to the canvas, body becomes yellow, and 88,570 pixels change.
- The order of the shadows matters. With the light green first, it hides the dark strips, and 14,700 pixels change.
- The nested `margin:70 0` has to be there. Without it (101 characters), body keeps `45 105`. The side margins take more than the 190px of html, so body has no width: 9,800 pixels change.
- The `0` of `70 0` counts too. With `margin:70` (111 characters), body is only 50px wide, less than its dark strip, and 13,300 pixels change.
- No space before the `#`: it starts a new value by itself. With a space before each one, the same picture takes 115 characters.
- The second rule is nested. With `}*>*{` in place of `;*{`, the same picture takes 115 characters. With `}body{`, it takes 116.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 119 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 123 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is almost identical to the target. 210 pixels differ, by 6 levels out of 255 at most. They are in two columns of pixels, on the inner edges of the dark squares: x = 174 and x = 225.

This comes from `74q`, which is 0.08px short of 70px: the dark green does not quite fill its last column. With `70px`, no pixel differs from the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 41,436 pixels change. Adding `px` is not enough: html is then only 70px high, body has no height, and 26,600 pixels change. The CSS Battle judge gives the official code a 100% match.
