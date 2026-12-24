---
title: "A bigger font, a shorter bar: three framed bars in 102 characters"
ref: 2026-02-03
permalink: /2026/02/03/a-bigger-font-a-shorter-bar/
description: "How body, a paragraph and two headings, with one border and a zoom that adds up, draw the February 3, 2026 CSS Battle target."
target: /assets/targets/2026-02-03.png
target_url: https://cssbattle.dev/play/a66nbgcfqlZDVHlNhQ1x
colors: ["#556d7f", "#d99795"]
player: gabriele19
chars: 102
score: 751.31
match: 100
code: |
  <p><h1><h4><style>*>*{zoom:.5;background:#556D7F;border:64q solid#D99795;margin:70 200;*{margin:80 5ch
---

The February 3 target shows a tall pink frame on a blue-gray background. Inside it, there are three pink bars, and the middle one is a little shorter than the two others. Gabriele draws the frame with the border of body, and the bars with three empty tags: a paragraph, an h1 and an h4. They all share the same margin, `5ch` on the sides, but the font of the h1 is twice as big. That makes its bar shorter.

With **Teaching colors**, body and the three bars have different colors.

{% include animations/2026-02-03.html lang=page.lang %}

## The code, spaced out

```css
<p><h1><h4>                       /* three empty boxes */
<style>
* > * {                           /* body, p, h1 and h4, not html */
  zoom: .5;                       /* 0.5 for body, 0.25 for the others */
  background: #556D7F;            /* the one of body fills the canvas */
  border: 64q solid #D99795;      /* 30px for body, 15px for the others */
  margin: 70 200;                 /* body: 35px and 100px */
  * {                             /* p, h1 and h4 */
    margin: 80 5ch                /* 20px, then 10px or 20px */
```

## How it works

### 1. Three boxes side by side in the code

None of the three tags is closed, but they do not end up inside each other. `<h1>` closes the paragraph, and `<h4>` closes the h1: a heading cannot start directly inside another heading. So p, h1 and h4 are three children of body, one below the other. The `<style>` ends up in the h4, and it is not displayed.

`*>*` means an element that is the child of another one. html has no parent element, so it gets nothing. body, p, h1 and h4 are matched. The `*` inside matches what is inside those elements, so it changes the margin of p, h1 and h4, but not the one of body.

### 2. A zoom that counts twice

`zoom:.5` divides all the lengths of an element by two, and it applies to its children too. Here, the children have their own `zoom:.5` on top of it. On the canvas, the lengths of body are divided by 2, and those of the three others by 4.

That is how one border gives two thicknesses. `64q` is 60.47px:

- for body, half of it is 30.24px, and Chrome draws 30px;
- for p, h1 and h4, a quarter of it is 15.12px, and Chrome draws 15px.

### 3. body is the frame

The margins of body are 70 / 2 = 35px at the top and bottom, and 200 / 2 = 100px on the sides. Its width is 400 - 100 - 100 = 200px.

The page has no doctype, so body stretches to fill the height of the canvas: 300 - 35 - 35 = 230px. The frame goes from (100, 35) to (300, 265). With 30px of border, 140 × 170px are left inside, from (130, 65) to (270, 235).

html has no background, so the browser takes the one of body and paints it on the whole canvas. The blue-gray is the same around the frame and inside it.

### 4. Three bars without a height

p, h1 and h4 are empty, so their content is 0px tall. Only their borders remain: 15px at the top and 15px at the bottom, which touch. Each box is a solid bar 30px tall.

They have the blue-gray background too, but it does not show: the borders cover the whole box.

### 5. The same 5ch, two widths

`1ch` is the width of the character 0 in the font of the element. In my Chrome, that is half of the font size here.

- p has a font of 16px. `5ch` is 40px, so 10px on the canvas. The bar is 140 - 10 - 10 = 120px wide.
- h1 has a font of 32px, the size that the browser gives it. `5ch` is 80px, so 20px on the canvas. The bar is 140 - 20 - 20 = 100px wide.
- h4 is bold, but its font is 16px, like p. In my Chrome, a bold 0 has the same width, and the bar is 120px wide.

### 6. The heights add up

The other margin, 80px, is 20px on the canvas for the three bars. Between two bars, the two margins merge into one, so the gap is 20px and not 40.

From top to bottom, the inside of the frame holds 20 + 30 + 20 + 30 + 20 + 30 + 20 = 170px. That is exactly the room there is. The bars start at y = 85, 135 and 185.

In my Chrome, the result is identical to the target, down to the pixel.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `<h4>` closes the h1 by itself. With `<p>` instead (101 characters), the paragraph goes inside the h1, which becomes a small frame around it, and 4,120 pixels change. With `</h1><p>`, the same picture takes 106 characters.
- Among the headings, h4 is the one with the font size of a paragraph. With `<h3>` or `<h5>`, the last bar has another width, and 120 pixels change.
- `<p>` is the shortest tag for the first bar. With `<h4>`, the same picture takes 103 characters.
- `5ch` depends on the font. With `40`, one character less, the three bars are 120px wide, and 600 pixels change. With `2.5em`, the same picture takes 104 characters.
- The zoom pays for itself. Without it, the bars need their own border width: with `border:32q`, `margin:35 100` and `border-width:15;margin:20 1.25ch`, the same picture takes 113 characters.
- `*>*` leaves html out. With `*` (100 characters), html becomes the frame, body becomes a second frame inside it, and 6,680 pixels change.
- `*>*` also reaches the three bars. With `&>*`, the code has the same length, but the rule stops at body: p, h1 and h4 have no border any more, and 10,200 pixels change.
- The nested `*{` is shorter than a new rule. With `}*>*>*{`, the same picture takes 106 characters.
- `64q` is one character shorter than `60px`. It cannot be smaller, as the thickness is rounded down: with `63q`, the frame is 29px thick, the bars are 28px tall, and 3,512 pixels change.
- The background is in the shared rule, where only the one of body shows. With `<body bgcolor=556D7F>` instead, the same picture takes 104 characters.
- The `#` needs no space before it, and `.5` needs no zero. With `solid #D99795` or `zoom:0.5`, the same picture takes 103 characters.
- Without a doctype, margins need no unit. With `70px 200px` and `80px 5ch`, the same picture takes 108 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 112 characters.
