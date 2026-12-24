---
title: "Fifteen pixels wider on each side: a pixel Christmas tree in 130 characters"
ref: 2025-12-25
permalink: /2025/12/25/fifteen-pixels-wider-on-each-side/
description: "How five nested boxes, one top border and a negative margin become the pixel Christmas tree of the December 25, 2025 CSS Battle target."
target: /assets/targets/2025-12-25.png
target_url: https://cssbattle.dev/play/MjOjFgW5rP2qbY8aQxbm
colors: ["#10092d", "#106b38", "#ffca00", "#1bbc63"]
player: selenit
chars: 130
score: 715.87
match: 100
code: |
  <dl><dt><dl><style>*{border-top:solid 5vw;color:FFCA00;background:#10092D;margin:60 190;*{margin:20-15;color:1BBC63;dl{color:#1D47
---

The December 25 target shows a pixel Christmas tree on a very dark purple background: a small yellow square at the top, then four green bars, wider and wider, light and dark in turn. Ilya Streltsyn nests five boxes and gives them all the same top border. A negative margin makes each box stick out of its parent by 15px on both sides, and the tree grows on its own.

Use **Teaching colors** to see the boxes behind the bars.

{% include animations/2025-12-25.html lang=page.lang %}

## The code, spaced out

```css
<dl><dt><dl>                    /* three nested boxes */
<style>
* {                             /* html, and every other box */
  border-top: solid 5vw;        /* a 20px bar */
  color: FFCA00;                /* the star */
  background: #10092D;
  margin: 60 190;               /* html is 20px wide */
  * {                           /* all the boxes inside html */
    margin: 20 -15;             /* 30px wider than the parent */
    color: 1BBC63;              /* light green: body and dt */
    dl {
      color: #1D47;             /* dark green: both dl */
```

## How it works

### 1. Five nested boxes

No tag is closed, so each one lands inside the one before:

- html
  - body
    - dl
      - dt
        - dl

The `<style>` ends up in the second dl, but it is not displayed.

### 2. One border for everyone

`*` matches all five boxes. Each one gets a top border of `5vw`: 5% of the 400px of the window, so 20px. No color is written in the border, so it takes the color of the text.

That gives five bars, one per box. All I have to follow is where each box goes, and which text color it has.

### 3. The star

html has `margin:60 190`. The 190px on the left and on the right leave 400 − 380 = 20px of width. Its border is 20px thick too: it is the yellow square, 60px from the top.

### 4. Wider and wider

The nested `*` matches everything inside html, and replaces the margin with `20 -15`.

- **On the sides**, -15px makes each box stick out of its parent by 15px on both sides. It is 30px wider than its parent, and still centered.
- **At the top**, 20px separates the box from the border of its parent. That border is 20px thick, so each bar is 20 + 20 = 40px below the one above.

| box | left | top of the bar | width |
| --- | --- | --- | --- |
| html | 190 | 60 | 20px |
| body | 175 | 100 | 50px |
| first dl | 160 | 140 | 80px |
| dt | 145 | 180 | 110px |
| second dl | 130 | 220 | 140px |

By default, a dl has margins of its own. The rule replaces them, so all the boxes are spaced in the same way.

### 5. Two greens

The nested `*` also turns the text light green, `1BBC63`. Then `dl{color:#1D47` changes both dl. The boxes are body, dl, dt, dl: the two greens alternate.

`#1D47` is short for `#11DD4477`. The first six digits are a bright green. The last two are the opacity: 119 out of 255, so 46.7%. A background also goes under the border of its box, so this green is seen over `#10092D`. The result is a dark green, `#106b38`.

### 6. The background

The background of html covers the whole canvas. The four other boxes have the same background, so they do not show: only their borders do.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `#1D47` is one character shorter than the dark green it gives. With `106B38`, the same picture takes 131 characters.
- That `#` cannot go. Quirks mode reads `1D47` as `#001D47`: both dl bars become dark blue, and 4,400 pixels change.
- `FFCA00` and `1BBC63` have no `#`: quirks mode accepts them in `color`. With the `#` on either one, the same picture takes 131 characters.
- In `background`, the `#` is needed. Without it, the canvas is white, and 116,400 pixels change.
- The border takes the color of the text. With `solid 5vw#FFCA00` on the first border and `border-color` for the two greens (`#1BBC63` and `#1D47`), the same picture takes 139 characters.
- The rules are nested. Written one after the other, `*{…}* *{…}dl{…`, they give the same picture in 132 characters.
- `<dl>` is a two-letter tag with no padding. With `div` in its three places, the same picture takes 133 characters. `ul` is as short, but it has a padding of 40px on the left: the left ends of the last two bars move 40px to the right, and 1,600 pixels change.
- Without `<dt>` (126 characters), there are only three green bars, one light and two dark, and 5,000 pixels change.
- `20-15` needs no space: the minus sign is enough to start a new number. With the space, the same picture takes 131 characters.
- The margins have no unit: quirks mode reads them as pixels. With `60px 190px`, the same picture takes 134 characters. With `20px -15px`, it takes 135.
- `5vw` is one character shorter than `20px`.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 141 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the edges of the bars land on the same pixels as in the target. But 119,744 pixels differ from my render. The target file I have is a JPEG: 115,303 of these pixels are only one level away, and the largest difference is 39 levels out of 255. If I replace each pixel of the target with the nearest of the four colors, no pixel differs any more.

The page is 320px high, so it can be scrolled. My render hides the scrollbar. With a scrollbar of 15px, the window is only 385px wide, and html is only 5px wide. Every bar loses 15px on the right, and 6,000 pixels change.

The page must have no doctype. With one, the margins and the first two text colors are ignored, and 45,400 pixels change. The CSS Battle judge gives the official code a 100% match.
