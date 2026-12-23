---
title: "The shadow follows the half turn: a square S in 116 characters"
ref: 2026-03-12
permalink: /2026/03/12/the-shadow-follows-the-half-turn/
description: "How html and two empty paragraphs share one rule to make the March 12, 2026 CSS Battle target: a square S, bluish white on green."
target: /assets/targets/2026-03-12.png
target_url: https://cssbattle.dev/play/HKEbDTGtUxVjAl4PvT8p
colors: ["#eff8fe", "#48bf7d"]
player: selenit
chars: 116
score: 732.41
match: 100
code: |
  <p><p><style>&,p{border:solid 5vw;color:48BF7D;box-shadow:5cm -63q 0 52q;background:#19E1;*{margin:60 55;+*{scale:-1
---

The March 12 target shows a big square S, bluish white on a green background. Ilya Streltsyn doesn't draw the S. html and two empty paragraphs share one rule, with a green border and a large green shadow. A half turn then sends one of the two shadows to the opposite corner. The S is what is left of the background.

Use **Wide view** to see the shadows outside the canvas, and **Teaching colors** to tell which box each one belongs to.

{% include animations/2026-03-12.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                           /* two paragraphs, the style is in the second one */
<style>
&, p {                           /* html and both paragraphs */
  border: solid 5vw;             /* 20px, in the text color */
  color: 48BF7D;                 /* green, without the # */
  box-shadow: 5cm -63q 0 52q;    /* right, up, no blur, larger; also green */
  background: #19E1;             /* a blue at 6.7% */
  * {                            /* everything inside html */
    margin: 60 55;
    + * {                        /* an element that follows another one */
      scale: -1                  /* a half turn */
```

## How it works

### 1. One rule for three boxes

At the top level of a style sheet, `&` is the root element, html. So `&,p` gives the same border, the same color, the same shadow and the same background to html and to both paragraphs.

The second `<p>` closes the first one. The `<style>` is therefore inside the second paragraph. It displays nothing, so both paragraphs are empty on screen.

### 2. The frame and the light color

html fills the canvas, 400 × 300px. `5vw` is 5% of the width, 20px. Its border is the green frame.

`#19E1` has four digits: `1`, `9` and `E` for the color, and the last `1` for the opacity. It is short for `#1199EE11`, a blue at 6.7%. The page behind it is white, and the mix gives `#eff8fe`.

The background of html covers the whole canvas, once, so the light color is the same everywhere. The paragraphs have this background too, but their green border covers it entirely. To check it, I made their background red: not a single pixel changes.

### 3. Margins down to 140px

`margin:60 55` applies to everything inside html: 60px at the top and at the bottom, 55px on the left and on the right. It also replaces the default margins of body and of the paragraphs.

- The inside of html is 400 − 2 × 20 = 360px wide. body is 360 − 2 × 55 = 250px wide, and a paragraph 250 − 2 × 55 = 140px.
- Vertically, margins that touch merge into one. body and the first paragraph share the same 60px at the top, and body and the second one the same 60px at the bottom. There are also 60px between the two paragraphs, not 120.

A paragraph has nothing to show, so its content is 0px high. Only the border is left, 20px at the top and 20px at the bottom. It makes a solid green bar of 140 × 40px. From top to bottom, the canvas is full: 20 + 60 + 40 + 60 + 40 + 60 + 20 = 300px.

### 4. A shadow larger than its box

`box-shadow:5cm -63q 0 52q` has no color, so the shadow takes the text color, the same green. `1q` is a quarter of a millimeter, 0.945px.

| | Value | In px |
| --- | --- | --- |
| To the right | `5cm` | 189 |
| Up | `-63q` | 59.5 |
| Blur | `0` | 0 |
| Larger on each side | `52q` | 49.1 |

The shadow of a bar of 140 × 40px is therefore a rectangle of about 238 × 138px. For the bar at the top, from y = 80 to y = 120, it goes from x = 269.8 to x = 508.1, and from y = −28.7 to y = 109.6. It starts where the bar ends, at x = 270. The canvas cuts off the rest.

html has the same shadow, moved right and up. But a shadow is never painted under its own box, even when the background of the box is translucent. The box of html covers the whole canvas, so this shadow only exists outside. I colored it red, and not a single pixel changes.

### 5. Two half turns

Without the last rule, both shadows go up and to the right. The bottom left corner stays light.

`scale:-1` flips a box horizontally and vertically. This is the same as a half turn around its center, and the shadow turns with the box. `+*` matches any element that comes just after another one. There are two on the page that show:

- body, because it follows `<head>`. The browser adds this element even when it isn't in the code. body turns with everything in it, around the center of the canvas, (200, 150). The two bars swap places, and both shadows go down and to the left.
- The second paragraph, because it follows the first one. It turns once more, around its own center. Its bar doesn't change, but its shadow goes up and to the right again.

In the end, the second paragraph is at the top, with its shadow in the top right corner. The first one is at the bottom, with its shadow in the bottom left corner. The whole picture is the same after a half turn, like the letter S.

## Golf notes

- `&,p` writes the declarations once for html and for the paragraphs. If each one only gets what it needs (the background on html, the shadow on the paragraphs), the same picture takes 120 characters.
- `+*{scale:-1` moves one shadow to the other corner. Without `;+*{scale:-1` (104 characters), 21,139 pixels change. With a second shadow, `+p{box-shadow:-5cm 63q 0 52q`, the code takes 133 characters.
- `scale:-1` is the short way to a half turn. With `rotate:180deg` or `rotate:.5turn`, the same picture takes 121 characters.
- `color:48BF7D` colors the border and the shadow at the same time. With the color written in both, `solid 5vw#48BF7D` and `52q#48BF7D`, the same picture takes 117 characters.
- The `#` can be left out in `color`, because CSS Battle pages have no doctype. `margin:60 55` works without a unit for the same reason. With a doctype in front of the code, 93,442 pixels change.
- `border` doesn't accept a number without a unit. With `solid 20` (115 characters), the declaration is dropped, and 60,739 pixels change. `20px` works, with 117 characters.
- `#19E1` replaces `#EFF8FE`. With the opaque color, the same picture takes 118 characters. With `#19E` (115 characters), the opacity is gone: the S is bright blue.
- `5cm`, `-63q` and `52q` are short ways to get close to 190, 60 and 50. With `190px -60px 0 50px`, the code takes 120 characters.
- The `0` of the blur is needed. Without it (114 characters), `52q` becomes the blur and the shadows no longer grow: 19,920 pixels change.
- The `55` sets the width of the bars. With `margin:60` (113 characters), they are 120px wide instead of 140, and 3,520 pixels change.
- The end of the code closes everything. With `}}}</style>`, the same picture takes 127 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 380 pixels are not identical to the target, 40 of them by a single level out of 255. They are all on the edges of the two shadows, which don't fall on whole pixels: 109.6 instead of 110, for example. With `190px -60px 0 50px`, every pixel is identical in my Chrome. The CSS Battle judge gives the official code a 100% match.
