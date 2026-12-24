---
title: "The same outline, five times smaller: a pixel shape in 118 characters"
ref: 2025-09-27
permalink: /2025/09/27/the-same-outline-five-times-smaller/
description: "How one dashed outline, solid around html and cut into dashes around body, uncovers the pixel shape of the September 27, 2025 CSS Battle target."
target: /assets/targets/2025-09-27.png
target_url: https://cssbattle.dev/play/GyItQV5v1RXiLURkpd75
colors: ["#eddf5a", "#e8625f", "#333333"]
player: jrojko
chars: 118
score: 729.91
match: 100
code: |
  <style>*{margin:50 70;outline:dashed 50vw#EDDF5A;*{margin:200-50;zoom:.2;background:linear-gradient(#E8625F 50%,#333 0
---

The September 27 target shows a blocky pixel shape on a yellow background. It is coral red at the top and very dark gray at the bottom. Two blocks stick out at the top, and two at the bottom. Juraj Rojko does not draw the shape itself: they cover a two-color background with yellow. One dashed outline is given to html and to body, and a zoom makes the second one five times smaller. The first leaves a window open, the second leaves four gaps.

Use **Teaching colors** to tell the two outlines apart, and **Wide view** to see how far the one of html goes.

{% include animations/2025-09-27.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body too */
  margin: 50 70;                /* html: 260 × 200px */
  outline: dashed 50vw#EDDF5A;  /* 200px thick */
  * {                           /* body */
    margin: 200-50;             /* two values: 200 and -50 */
    zoom: .2;                   /* margins and outline divided by five */
    background: linear-gradient(#E8625F 50%, #333 0  /* goes to the canvas */
```

## How it works

### 1. Two boxes, one inside the other

The browser adds html, head and body. The `<style>` tag goes into head, which is not displayed. Two boxes are left, html and body.

`*` matches both. The nested `*` only matches what is inside another element, so body here. Its margins replace the first ones, and it keeps the outline.

| | x | y | size |
| --- | --- | --- | --- |
| html | 70 to 330 | 50 to 250 | 260 × 200px |
| body | 60 to 340 | 90 to 210 | 280 × 120px |

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 50 = 200px. body fills the height of html in the same way.

### 2. The gradient goes to the canvas

body has a background and html has none. In that case, the browser paints the background of body on the whole canvas, and sizes it on the box of html. One copy of the gradient is 260 × 200px and starts at x = 70, y = 50. The colors change at 50%, so at y = 50 + 100 = 150.

The copies repeat all around. Without the outlines, the canvas shows dark gray from 0 to 50, coral from 50 to 150, dark gray from 150 to 250 and coral again from 250 to 300. The zoom of body does not change this: its size comes from html.

### 3. The outline of html is solid

`50vw` is half of the 400px of the canvas: 200px. In my Chrome, the dashes of this outline are twice as long as it is thick, so 400px here. The longest side of the outline is 260 + 2 × 200 = 660px, corners included. There is no room for two dashes, and Chrome draws the side without any gap. I tried other widths for the box: a side of 800px is still solid, and one of 801px gets a gap.

So html gets a solid yellow frame, larger than the canvas. All that stays open is a window the size of html, 260 × 200px.

### 4. The zoom makes body's version smaller

`zoom:.2` applies to the lengths of body:

- the margins go from 200 and -50 to 40px and -10px;
- the outline goes from 200px to 40px.

body is 260 + 2 × 10 = 280px wide and 200 − 2 × 40 = 120px high.

### 5. The outline of body has gaps

Around body, the top side of the outline is 280 + 2 × 40 = 360px long. The dashes are 80px long. Three of them fit, with two gaps of 60px: 3 × 80 + 2 × 60 = 360.

| top and bottom sides | x |
| --- | --- |
| dash | 20 to 100 |
| gap | 100 to 160 |
| dash | 160 to 240 |
| gap | 240 to 300 |
| dash | 300 to 380 |

The left and right sides have a gap too, from y = 130 to y = 170. Nobody sees it: these sides go from x = 20 to 60 and from 340 to 380, and the outline of html is painted over them.

### 6. What is left of the gradient

The outline of body starts at y = 50, right at the edge of the window, and stops at y = 90. At the bottom, it goes from 210 to 250. Between the two, nothing covers the gradient. On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| middle | 70 to 330 | 90 to 210 | 260 × 120px |
| top blocks | 100 to 160, 240 to 300 | 50 to 90 | 60 × 40px each |
| bottom blocks | 100 to 160, 240 to 300 | 210 to 250 | 60 × 40px each |

The middle is as wide as the window, not as body: the frame of html hides 10px of body on each side. As for the yellow, 68,000 of its pixels come from html, and 11,200 from body.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The outline is written once for two sizes. Without the zoom, with `margin:40-10` and `outline-width:10vw` on body, the same picture takes 128 characters.
- With `solid` in place of `dashed` (117 characters), the frame of html stays the same, but the four blocks disappear: 9,600 pixels change.
- The outline has to be thick enough to stay solid around html. With an outline half as thick and the same result for body, `25vw`, `margin:100-25` and `zoom:.4` (118 characters too), the top and the bottom of the frame get a gap each, and 9,200 pixels change.
- The -50 sets the width of the gaps. With `margin:200 0` (117 characters), body is 260px wide, the gaps are only 50px wide, and 1,600 pixels change.
- The background is in the last rule. In the first one, it needs its closing parenthesis, and the same picture takes 119 characters.
- The rules are nested. With `* *{` written after the first rule, the same picture takes 120 characters.
- `#333 0` makes a sharp edge: a stop placed before the previous one is moved to it. With `#333 50%`, the same picture takes 120 characters.
- `50vw` is one character shorter than `200px`.
- `200-50` needs no space before the minus sign, and `50vw#EDDF5A` none before the `#`. Each space would cost one character.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 127 characters, because `200px -50px` needs its space.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 129 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge falls on the same pixel as on the target. The two colors of the shape are one level away: the target image has `#e8625e` and `#323232`, the code paints `#e8625f` and `#333`. The yellow is identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 69,992 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 40px high, and 42,400 pixels change. The CSS Battle judge gives the official code a 100% match.
