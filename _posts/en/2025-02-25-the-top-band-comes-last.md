---
title: "The top band comes last: two bands, a frame and a rectangle in 105 characters"
ref: 2025-02-25
permalink: /2025/02/25/the-top-band-comes-last/
description: "How one border on four boxes, and a second p that goes back up over 300px, draw the February 25, 2025 CSS Battle target."
target: /assets/targets/2025-02-25.png
target_url: https://cssbattle.dev/play/h51vXTPX2nBSiDPkeb6p
colors: ["#3f4869", "#f1eba7"]
player: selenit
chars: 105
score: 747.04
match: 100
code: |
  <p><p><style>*{border:solid 27q#3F4869;margin:75 110;*{background:#dc26;margin:25 20;*{margin:100-160-400
---

The February 25 target shows two wide dark blue bands on a pale yellow background, one along the top edge and one along the bottom edge. In the center, a thick frame of the same blue holds a solid rectangle. Ilya Streltsyn draws these four shapes with four boxes, html, body and two p, and gives them all the same border. The second p makes the top band: a negative margin pulls it back up, above all the others.

**Teaching colors** show which box draws what, and **Wide view** shows where the second p would land without its negative margin.

{% include animations/2025-02-25.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                           /* the two bands */
<style>
* {                              /* every box */
  border: solid 27q#3F4869;      /* 25px thick once rounded */
  margin: 75 110;                /* html: the frame */
  * {                            /* all but html */
    background: #dc26;           /* yellow, 40% opacity */
    margin: 25 20;               /* body: the solid rectangle */
    * {                          /* all but html, head and body */
      margin: 100-160-400        /* p: 100px, -160px, -400px */
```

## How it works

### 1. Four boxes, one border

The browser adds html, head and body. A p can't hold another p, so the second `<p>` closes the first one, and both are children of body. The `<style>` tag ends up inside the second p. head and style are not displayed, so four boxes are left.

The first `*` matches all of them. The second one, nested, only matches what is inside another element: body and the two p. The third one goes one level deeper: the two p. So all the boxes keep the border, and each level replaces the margins of the previous one.

`27q` is about 25.5px. Chrome rounds a border down to a whole number of pixels: 25px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 110 to 290 | 75 to 225 | 180 × 150px |
| body | 155 to 245 | 125 to 175 | 90 × 50px |
| first p | 20 to 380 | 250 to 300 | 360 × 50px |
| second p | 20 to 380 | 0 to 50 | 360 × 50px |

### 2. html is the frame

110px on each side leave 400 − 2 × 110 = 180px. The 75px margin puts the top edge at y = 75. Without the border, the inside is 130px wide and 100px high. That is the hole of the frame.

### 3. body is only a border

body is in that hole, with margins of 25px and 20px. Its width is 130 − 2 × 20 = 90px, which leaves 40px between its left and right borders. But its content is 0px high. The top border and the bottom border touch, and the box is a solid rectangle, 50px high.

### 4. The p are wider than body

The two p are solid too: two borders of 25px, with nothing visible between them. Their side margins are -160px, so they grow past the 40px of body: 40 + 2 × 160 = 360px, from x = 20 to x = 380.

The inside of body starts at y = 150. The first p has a top margin of 100px, so it starts at y = 250 and ends at the bottom of the canvas. This works because body has a border: without it, the margin of the p merges with the one of body, and the first p starts at y = 200.

### 5. The second p goes back up

Between the two p, the bottom margin of the first one and the top margin of the second one merge. With a negative margin and a positive one, the browser adds them up: -400 + 100 = -300px. The first p ends at y = 300, so the second one starts at y = 0, at the top of the canvas.

The same -400px keep body at 0px of content. With the margins of the two p, the total height goes below 0, and a height can't be negative. So the bands, 300px apart, stretch neither body nor html.

### 6. A yellow over white

`#dc26` is short for `#ddcc2266`: the yellow `#ddcc22`, with an opacity of 40%. html has no background, so the one of body goes to the whole canvas, over white. In my Chrome, the result is `#f1eba7`.

The two p have this background too, but it never shows: their borders are opaque and cover all of it.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top band | 20 to 380 | 0 to 50 |
| frame, outside | 110 to 290 | 75 to 225 |
| frame, hole | 135 to 265 | 100 to 200 |
| solid rectangle | 155 to 245 | 125 to 175 |
| bottom band | 20 to 380 | 250 to 300 |

## Golf notes

The pixel counts below compare each variant with my render of the official code. "Same picture" means 0 pixels.

- The rules are nested. With `*{…}&>*{…}p{…}` side by side, the same picture takes 107 characters.
- The second `<p>` costs 3 characters. Without it (102 characters), the top band is missing, and 18,000 pixels change.
- The margin has three values: top, sides, bottom. The left side takes the value of the right side. With the fourth value written, the same picture takes 109 characters.
- `100-160-400` has no space, because a minus sign is enough to start a new number. With spaces, the same picture takes 107 characters.
- The `-400` does a lot for 4 characters. Without it (101 characters), the bottom margin is 100px too. The second p lands at y = 400, below the canvas, body and html get taller, and 24,750 pixels change.
- It has to be exact. With `-390` (105 characters too), the top band starts at y = 10, and 7,200 pixels change.
- body needs its two values. With `margin:25` (102 characters), body is 80px wide and the bands 350px, and 1,500 pixels change.
- `27q` is one character shorter than `25px`, which gives the same picture in 106 characters. The rounding makes it work: `26q` is cut to 24px, `28q` to 26px.
- `#dc26` is 5 characters long. With the opaque `#F1EBA7`, the same picture takes 107 characters. Without the opacity, `#dc2` (104 characters) is a much stronger yellow, and the 65,500 pixels of the background change.
- No space before the `#` of the border. With it, the same picture takes 106 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 121 characters.
- Nothing is closed at the end. With `}}}</style>`, the same picture takes 116 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge is exactly where the target has it. The blue is the same, `#3f4869`. The background is `#f1eba7`, and `#f2eaa8` on the target image: one step apart on each channel, out of 255.

The page must have no doctype. With one, the margins without a unit are ignored, and 68,224 pixels change. With a doctype and `px` on the margins, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
