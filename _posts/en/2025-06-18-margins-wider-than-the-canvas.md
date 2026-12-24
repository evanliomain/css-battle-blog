---
title: "Margins wider than the canvas: a backwards E in 98 characters"
ref: 2025-06-18
permalink: /2025/06/18/margins-wider-than-the-canvas/
description: "How margins too wide for the canvas leave body with nothing but its borders, and how three empty p climb to draw the backwards E of the June 18, 2025 CSS Battle target."
target: /assets/targets/2025-06-18.png
target_url: https://cssbattle.dev/play/1mmGpHvUAIxTZ5xSLujV
colors: ["#fade8b", "#d24444"]
player: beo
chars: 98
score: 757.19
match: 100
code: |
  <p><p><p><style>*>*{background:#FADE8B;border:solid+5vw#D24444;margin:40 215;p{margin:160 0-290-90
---

The June 18 target shows a red E, turned backwards, on a pale yellow background. A thick vertical bar stands on the right, and three short bars go left from it. Beo draws it with four boxes that have no inside: only their borders show. The margins of body are wider than the canvas, so its two sides touch and make the vertical bar. Three empty p make the short ones, starting from the bottom.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see where the p would land without a rule of their own.

{% include animations/2025-06-18.html lang=page.lang %}

## The code, spaced out

```css
<p><p><p>                       /* three empty p, inside body */
<style>
*>* {                           /* body and the three p, not html */
  background: #FADE8B;          /* the canvas, through body */
  border: solid+5vw#D24444;     /* 20px */
  margin: 40 215;               /* body: 40 × 220px, all border */
  p {
    margin: 160 0-290-90        /* 90 × 40px, each one 90px above the last */
```

## How it works

### 1. A rule for everyone but html

`*>*` matches an element that is the child of another one. html has no parent element, so the rule leaves it out. It matches body and the three p. It also matches head and `<style>`, which are not displayed.

html has no background of its own, so the browser takes the one of body and paints the whole canvas with it. That is the only place where the yellow shows. The four boxes have no room inside for it.

### 2. body is all border

`5vw` is 5% of the 400px of the canvas: 20px. The margins of body take 215px on each side, which is 430px, more than the canvas. The inside of body can't be narrower than 0, so its width is 0. The left border and the right border touch, from x = 215 to x = 255.

For the height, the page has no doctype, so it is in quirks mode. There, body fills the height of the window, minus its margins: 300 − 2 × 40 = 220px. This is the vertical bar of the E, 40 × 220px.

### 3. Each p is 90px wide

The rule `p{…}` is nested in the first one. The first selector, `*>*`, has a specificity of zero, so naming p is enough to win. Only the margins change: the p keep the border.

The p are in body, where the width is 0, at x = 235. The right margin is 0 and the left one is -90px. A box with an automatic width fills what its margins leave, so 0 + 90 = 90px. That gives 20px of border, 50px of inside and 20px of border, from x = 145 to x = 235.

The p are empty, so the inside is 0px high. The top border and the bottom border touch: each p is a plain red block of 90 × 40px. Its last 20px lie over the left border of body, so 70px stick out.

### 4. The bars climb

The inside of body starts at y = 40 + 20 = 60. The border keeps the margin of the first p inside body, so this p starts at 60 + 160 = 220. It is the bottom bar.

Between two p, the bottom margin of one and the top margin of the next collapse. When one is positive and the other negative, they add up: 160 − 290 = -130px. So each p starts 130px above the bottom of the one before. As a p is 40px high, that makes a step of 90px up.

| | x | y | size |
| --- | --- | --- | --- |
| body | 215 to 255 | 40 to 260 | 40 × 220px |
| first p | 145 to 235 | 220 to 260 | 90 × 40px |
| second p | 145 to 235 | 130 to 170 | 90 × 40px |
| third p | 145 to 235 | 40 to 80 | 90 × 40px |

On the target, I find the same edges: the E goes from x = 145 to x = 255 and from y = 40 to y = 260, and the gaps between the bars are 50px high.

### 5. Why start at the bottom

A bottom margin remains under the last p. Here, that p is at the top, and its margin is -290px: it asks for no room, and body keeps its 220px.

From top to bottom, the margins could be `-20 0 70-90`. The three bars land in the same places. But the last p is now at the bottom, with 70px of margin under it. body grows to hold them, and ends at y = 350 instead of 260.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `*>*` leaves html out for two more characters than `*`. With `*` (96 characters), html gets the border and the margins too, body moves to the right, and 10,400 pixels change. With `body,p`, the same picture takes 101 characters.
- One background for the four boxes is enough for the canvas. With a separate `body{background:#FADE8B}` rule, the same picture takes 103 characters.
- There is no `width` and no `height`. The borders and the margins give every size.
- `-90` sets the place and the width of the p at once. Without it, `margin:160 0-290` (95 characters), each p is 40px wide and starts at x = 235, on the wrong side. 10,800 pixels change.
- `-290` pulls the next p up. With 0 in its place, `160 0 0-90` (96 characters), the second and the third p go below the canvas, body grows, and 7,200 pixels change.
- The order from the bottom up is what keeps body short. With `-20 0 70-90` (97 characters), body crosses the bottom of the canvas, and 1,600 pixels change.
- Each `<p>` is 3 characters for one bar. With two of them (95 characters), the top bar is missing, which is 2,800 pixels.
- `5vw` is one character shorter than `20px`. With `20px`, the same picture takes 99 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 109 characters.
- Without units, a minus sign is enough to start the next number: `0-290-90`. With spaces, `0 -290 -90`, the same picture takes 100 characters. With units, the last space is needed: `-290px-90px` is read as a single value, the rule is dropped, and 10,000 pixels change.
- No space before the `#` of the border. With it, the same picture takes 99 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 108 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no edge moves: every pixel of the target that is closer to the red than to the yellow is red in my render, and the reverse. The colors are not exactly the same. The target is a JPEG: it has 493 different colors, my render 2, and its flat red is `#d24443`, one step away from the code's. 1,244 pixels differ by more than 8 levels out of 255 on a color channel, 39 at most. All of them are less than 8px away from an edge of the E.

The page must have no doctype. With one, the margins without a unit are ignored, and 59,920 pixels change. Adding `px` is not enough: body no longer fills the height and stops at y = 80, and 5,600 pixels change. The CSS Battle judge gives the official code a 100% match.
