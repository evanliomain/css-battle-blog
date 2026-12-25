---
title: "Two img fill a 400px line: five square frames in 122 characters"
ref: 2025-03-18
permalink: /2025/03/18/two-img-fill-a-400px-line/
description: "How one border on html and four empty img, placed two per line in a very large body, draws the five square frames of the March 18, 2025 CSS Battle target."
target: /assets/targets/2025-03-18.png
target_url: https://cssbattle.dev/play/qM6qiIkZq9FFXmk2DTuu
colors: ["#51a499", "#eac049"]
player: underdude
chars: 122
score: 725.05
match: 100
code: |
  <img><img><img><img><style>*{border:5vw solid#51A499;margin:60 110;*{background:#EAC049;margin:-150;*{padding:10;margin:70
---

The March 18 target shows a large teal square frame on a golden yellow background. A smaller square frame sits on each of its four corners, with a yellow hole. Janne Ala-Äijälä gives the same border to every box. html makes the large frame, and four empty img make the small ones. body is enlarged until its lines are 400px wide: two img fill one line, and the four img place themselves two by two.

Use **Teaching colors** to tell html, body and the img apart, and **Wide view** to see the border of body, outside the canvas.

{% include animations/2025-03-18.html lang=page.lang %}

## The code, spaced out

```css
<img><img><img><img>          /* no src: four empty boxes */
<style>
* {                           /* html, body and the four img */
  border: 5vw solid#51A499;   /* 20px */
  margin: 60 110;             /* html: 180 × 180px */
  * {                         /* body and the four img */
    background: #EAC049;      /* the one of body goes to the canvas */
    margin: -150;             /* body: 440 × 440px, 400px inside */
    * {                       /* the four img */
      padding: 10;            /* 60 × 60px with the border */
      margin: 70              /* 200 × 200px with the margin */
```

## How it works

### 1. Three nested stars, six boxes

The browser adds html, head and body. The four img and the `<style>` tag go in body. head and style are not displayed. Six boxes are left: html, body and the four img.

Each `*` is nested in the one before:

- the first `*` matches everything;
- the second one matches what is inside another element: body and the img, not html;
- the third one goes one level deeper: the img, not body.

The border is written once, for all six boxes. The margin is written again at each level, and the deepest rule wins.

These are the boxes I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 110 to 290 | 60 to 240 | 180 × 180px |
| body | -20 to 420 | -70 to 370 | 440 × 440px |
| first img | 70 to 130 | 20 to 80 | 60 × 60px |
| second img | 270 to 330 | 20 to 80 | 60 × 60px |
| third img | 70 to 130 | 220 to 280 | 60 × 60px |
| fourth img | 270 to 330 | 220 to 280 | 60 × 60px |

### 2. html makes the large frame

`5vw` is 5% of the 400px of the canvas: 20px.

With 110px on each side, html is 400 − 2 × 110 = 180px wide. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 60 = 180px. It is a square.

### 3. body leaves the canvas

There are 180 − 2 × 20 = 140px inside html. With a margin of -150px on every side, body grows to 140 + 2 × 150 = 440px, in both directions.

body has the 20px border too, and the target does not show it. It is entirely outside the canvas: on the left it goes from x = -20 to x = 0, and on the right from x = 400 to x = 420. At the top and at the bottom, it is even further away.

Inside this border, there are 400px left for the img.

### 4. The yellow goes to the canvas

body is painted over html, and it is larger. A yellow body should hide the large frame. But html has no background. In that case, the browser takes the one of body and paints it on the whole canvas, behind everything. body itself stays see-through.

This is why `background` is in the second `*`. In the first one, html has its own background, body keeps its own, and the large frame disappears: 11,200 pixels change.

### 5. An img without a picture makes a frame

The img have no `src`. Their content is 0 × 0px, but the padding and the border still count: 2 × 10 + 2 × 20 = 60px, in both directions. The padding makes the hole, 20 × 20px.

### 6. Two img per line

With its 70px margin, each img takes 70 + 60 + 70 = 200px on the line, like a word in a text. The inside of body is 400px wide: two img fill it exactly. The third one goes to the next line.

Each line is 200px high as well. The inside of body starts at x = 0 and y = -50. The first img starts 70px further, at x = 70 and y = 20. The others are 200px to the right, 200px lower, or both.

It works to the pixel. With `-149` in place of `-150`, there are only 398px inside body. There is room for one img per line only, all four end up in one column, and 9,514 pixels change.

### 7. A corner on each corner

Each small frame covers a corner of the large one, over 20 × 20px. The two borders have the same color, so nothing shows. The holes are outside the large frame, and touch it at a single point.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| large frame | 110 to 290 | 60 to 240 |
| small frames | 70 to 130, 270 to 330 | 20 to 80, 220 to 280 |
| holes | 90 to 110, 290 to 310 | 40 to 60, 240 to 260 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One margin places the four img, because the lines do the rest. No img has a rule of its own.
- `img` needs neither a `src` nor a closing tag, and it stays on the line. With four p's (114 characters), each one is a block, 260px wide, alone on its row, and 26,000 pixels change.
- The four img are glued together. With a space between them (125 characters), two img and a space need more than 400px: there is only one img per line, and 8,400 pixels change.
- `padding:10` makes the hole with one declaration. With `width:20;height:20` (130 characters), my Chrome draws a thin gray outline in each hole, and 304 pixels change.
- Without the padding (111 characters), the img are 40 × 40px with no hole, and they are closer together. 10,800 pixels change.
- Without the margin of the img (112 characters), they keep the -150px of the second `*`. All four leave the canvas, and 11,200 pixels change.
- `5vw` takes one character less than `20px`, which gives the same picture in 123 characters.
- The rules are nested. Side by side, with `* *{` and `img{`, the same picture takes 126 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 132 characters.
- No space before the `#` of the border. With it, the same picture takes 123 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159, on macOS, when this was written), the official code gives exactly the target: no pixel differs.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 51,760 pixels change. Adding `px` is not enough: the two img at the bottom go 4px lower, and 3,360 pixels change. An img sits on a line of text, and with a doctype this line keeps some room for letters under it. With `vertical-align:top` on the img as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.
