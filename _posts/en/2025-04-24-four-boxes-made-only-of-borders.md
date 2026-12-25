---
title: "Four boxes made only of borders: a pixel trident in 117 characters"
ref: 2025-04-24
permalink: /2025/04/24/four-boxes-made-only-of-borders/
description: "How html, body and two empty p, with one shared border and no room for any content, draw the April 24, 2025 CSS Battle target."
target: /assets/targets/2025-04-24.png
target_url: https://cssbattle.dev/play/PHnkz4ZENzF6RCnZTJ6B
colors: ["#6255aa", "#5dcba3"]
player: jrojko
chars: 117
score: 731.15
match: 100
code: |
  <p><p><style>*{margin:125 25;background:#6255AA;border:solid 27q#5DCBA3;*{margin:-75 30-75 225;*{margin:125-75-375 25
---

The April 24 target shows a mint green shape on a purple background, like a trident in pixel art. A long horizontal bar crosses the canvas. Towards the right, one square sits above it and one below. Two more squares are further out, diagonally, near the right corners of the canvas. Juraj Rojko draws it with four boxes: html, body and two p. They all have the same 25px border, and no room for a content. Each box is a solid block, made of its borders only.

Use **Teaching colors** to tell the four boxes apart.

{% include animations/2025-04-24.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                          /* two empty p, one after the other */
<style>
* {                             /* every box */
  margin: 125 25;               /* html: 350 × 50px, the bar */
  background: #6255AA;          /* the canvas */
  border: solid 27q#5DCBA3;     /* 25px in my Chrome */
  * {                           /* body */
    margin: -75 30-75 225;      /* 50 × 150px, crosses the bar */
    * {                         /* the two p */
      margin: 125-75-375 25     /* 50 × 50px each */
```

## How it works

### 1. Four boxes, three levels

The browser adds html, head and body. The second `<p>` closes the first one, so the two p are siblings in body. The `<style>` tag ends up inside the second p. head and style are not displayed. Four boxes are left: html, body and the two p.

Each `*` goes one level deeper:

- the first one matches every element;
- the second one matches the elements inside another one, so not html;
- the third one matches the elements at least two levels down: the two p, and style.

All three weigh the same, so the last one that matches wins. html, body and the p each get their own margin. The border and the background are only written once, so the four boxes share them.

The page has no doctype, so it is in quirks mode. A margin without a unit is read in pixels.

### 2. A block made of borders

`27q` is 27 quarters of a millimeter, 25.51px. My Chrome rounds it down to 25px.

When the content of a box has no height, its top border touches its bottom border: 25 + 25 = 50px of solid color. The same goes for the width. This is what happens here:

| | x | y | size | content |
| --- | --- | --- | --- | --- |
| html | 25 to 375 | 125 to 175 | 350 × 50px | 300 × 0px |
| body | 275 to 325 | 75 to 225 | 50 × 150px | 0 × 100px |
| first p | 325 to 375 | 225 to 275 | 50 × 50px | 0 × 0px |
| second p | 325 to 375 | 25 to 75 | 50 × 50px | 0 × 0px |

### 3. html is the bar

On the sides, 400 − 2 × 25 = 350px. In quirks mode, html fills the height of the window, minus its margins: 300 − 2 × 125 = 50px. The two borders take all of it.

### 4. body crosses the bar

The four values of a margin go in this order: top, right, bottom, left. For body, that is -75, 30, -75 and 225.

- Width: the content of html is 300px wide. 225px on the left and 30px on the right leave 45px, but the two borders need 50px. body is 50px wide, and its content has no width. The left margin sets its place: 50 + 225 = 275.
- Height: in quirks mode, body fills html too. The content of html is 0px high, at y = 150. The two negative margins add up: 0 + 2 × 75 = 150px.

body is a vertical block of 50 × 150px. Its middle is on top of the bar, in the same color. Its two ends are the squares above and below the bar.

### 5. The first p goes to the bottom

The content of body starts at x = 300 and y = 100. The p has 25px on its left and 125px above it, so it lands at x = 325 and y = 225. body has a border at the top, so the margin of the p stays inside body.

The content of body has no width. The left margin of 25px and the right one of -75px leave 0 − 25 + 75 = 50px for the p, just enough for its two borders. The p is empty, so it has no height either. It is a 50px square.

### 6. The second p goes to the top

Between the two p, the bottom margin of the first one and the top margin of the second one collapse. With one negative and one positive margin, they add up: -375 + 125 = -250px.

The first p ends at y = 275, so the second one starts at 275 − 250 = 25. The one that comes second in the code is the top square.

### 7. One background shows

The background of html goes to the whole canvas. The three other boxes have the same one, but their borders cover all of it. With the background on html only, no pixel changes.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| bar | 25 to 375 | 125 to 175 |
| square above the bar | 275 to 325 | 75 to 125 |
| square below the bar | 275 to 325 | 175 to 225 |
| top right square | 325 to 375 | 25 to 75 |
| bottom right square | 325 to 375 | 225 to 275 |

The outer squares only touch the inner ones at a corner.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `27q` is one character shorter than `25px`, which gives the same picture. The number has to be 27: with `26q`, my Chrome draws 24px and 2,156 pixels change. With `28q`, it draws 26px and 2,463 pixels change.
- The second `<p>` costs three characters. Without it (114 characters), the top right square is gone, and 2,500 pixels change.
- `-375` brings the second p back up. With 0 in its place, `125-75 0 25` (115 characters), that p starts at y = 400, html is 300px high, and 17,500 pixels change.
- The negative margins of body give it its height. With `0 30 0 225` (114 characters), body is only 50px high, html is 100px high, and 23,750 pixels change.
- The background is in the rule for every box. With a rule for html only, `&{background:#6255AA}`, the same picture takes 119 characters.
- The rules are nested. With `}* *{` in place of the first `;*{`, and `}p{` in place of the second one, the same picture takes 119 characters.
- `30-75` and `125-75-375` need no spaces: the minus sign starts a new number. With the three spaces, the same picture takes 120 characters.
- The margins have no unit. With `px`, the same picture takes 140 characters. The spaces before the minus signs are needed there: `30px-75px` is not valid.
- No space before the `#` of the border. With it, the same picture takes 118 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 128 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: 0 pixels differ.

That is with one screen pixel per CSS pixel. With two, Chrome rounds `27q` to 25.5px, and the blocks are 51px thick. I compared that render with the target enlarged twice: 4,963 pixels differ, out of 480,000. With `25px`, none does.

The page must have no doctype. With one, the margins without a unit are ignored, and 71,532 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 50px high, the square below the bar is gone, and 2,500 pixels change. The CSS Battle judge gives the official code a 100% match.
