---
title: "Six dots, four hidden: twelve bars and two discs in 126 characters"
ref: 2025-11-10
permalink: /2025/11/10/six-dots-four-hidden/
description: "How a dashed border on body, stretched by scale, and a dotted border on html draw the twelve bars and two discs of the November 10, 2025 CSS Battle target."
target: /assets/targets/2025-11-10.png
target_url: https://cssbattle.dev/play/IYhmS4eOH9V65VfprhH0
colors: ["#984e77", "#cdc5a5"]
player: h_blierzt
chars: 126
score: 720.37
match: 100
code: |
  <stylE>&{background:#984E77;border:dotted 32q;color:CDC5A5;margin:70 160;*{margin:23-146;border-block:dashed 18q;scale:.9 3.52
---

The November 10 target shows twelve beige vertical bars on a plum background, in two rows of six. Two small beige discs sit between the rows. H_Bliertz draws all of it with two borders. The dashed border of body gives flat dashes, and `scale` stretches them into tall bars. The dotted border of html gives six dots: the bars hide four of them, and the two others are the discs.

Use **Teaching colors** to tell the two borders apart.

{% include animations/2025-11-10.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
& {                             /* html */
  background: #984E77;          /* the whole canvas */
  border: dotted 32q;           /* 30px: six dots */
  color: CDC5A5;                /* the color of both borders */
  margin: 70 160;               /* html: 80 × 160px */
  * {                           /* body */
    margin: 23 -146;            /* 312 × 54px, wider than html */
    border-block: dashed 18q;   /* 17px: two rows of six dashes */
    scale: .9 3.52              /* flat dashes become tall bars */
```

## How it works

### 1. A small box for html

The browser adds html, head and body. head is not displayed, so two boxes are left: html, matched by `&`, and body, matched by the `*` nested inside it.

The margins of html leave 400 − 2 × 160 = 80px in width. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 70 = 160px. The background of html goes to the whole canvas.

### 2. Six dots

`32q` is 30.24px, and Chrome draws a border of 30px. On a box of 80 × 160px, a dotted border of this size has two dots across and three down. That makes six dots of 30px:

| | x | y |
| --- | --- | --- |
| top dots | 160 to 190, 210 to 240 | 70 to 100 |
| middle dots | 160 to 190, 210 to 240 | 135 to 165 |
| bottom dots | 160 to 190, 210 to 240 | 200 to 230 |

The border has no color of its own, so it takes the text color, `CDC5A5`.

### 3. A body wider than html

Inside the borders of html, 20 × 100px are left. The side margins of body are negative, so they add width: 20 + 2 × 146 = 312px. In quirks mode, body fills the height of html too, minus its own margins: 100 − 2 × 23 = 54px.

`border-block` sets the top and bottom borders only. `18q` is 17.01px, drawn as 17px. Each border gives six dashes of 34 × 17px, twice as long as they are thick. The gaps between them are 21.6px. Between the two rows, 54 − 2 × 17 = 20px are left.

These borders have no color either. body inherits the text color of html, so they are beige too.

### 4. scale makes the dashes stand up

`scale:.9 3.52` multiplies the widths by 0.9 and the heights by 3.52, around the center of body. This center is also the center of the canvas.

| | before | after |
| --- | --- | --- |
| dash | 34 × 17px | 30.6 × 59.84px |
| gap between two dashes | 21.6px | 19.44px |
| space between the rows | 20px | 70.4px |
| body | 312 × 54px | 280.8 × 190.08px |

The dashes were lying down, and now they are bars. On the target, the bars are 30 × 60px, with 20px between two bars and 70px between the rows.

### 5. The bars hide four dots

body is painted after html, so its bars go in front of the dots. In each row, the third and fourth bars land on the corner dots of html. In the top row, they go from x = 159.68 to 190.28 and from x = 209.72 to 240.32, and from y = 54.96 to 114.8. The top dots are completely inside. The same happens at the bottom.

The two middle dots fall in the space between the rows. body has no background, so they stay visible. They are the two discs of the target.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `color` is written once for two borders. With `#CDC5A5` in each border instead, the same picture takes 127 characters.
- `color` also works without the `#` in quirks mode. With it, the same picture takes 127 characters. The background needs its `#`: without it (125 characters), the canvas stays white.
- `32q` is one character shorter than `30px`, and `18q` one shorter than `17px`. Each of these gives the same picture in 127 characters.
- `scale` does what a thicker border cannot. With `border-block:dashed 60px` and no `scale` (113 characters), the dashes are 120px long, and each border only has room for two.
- Both values of `scale` matter. With `1 3.52` (125 characters), the bars are too wide and too far apart, and 13,196 pixels change. With `.9` alone (121 characters), the heights shrink too, and 26,278 pixels change.
- `border-block` keeps the sides of body empty. With `border` (120 characters), a vertical line joins the two rows on each side, and 2,776 pixels change.
- The 23px margin of body brings the two rows closer. With `margin:0-146` (125 characters), body is 100px high before `scale`, the rows go past the canvas, and 33,518 pixels change.
- No space before the minus sign of `23-146`. With it, the same picture takes 127 characters.
- `&` and `*` stand for html and body. With `html` or `body` written in full, the same picture takes 129 characters.
- The `*` rule is nested. With the first rule closed and `&>*` after it, the same picture takes 128 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 135 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,008 pixels differ from the target. 1,800 are on the edges of the bars, and 208 on the edges of the two discs. The sizes after `scale` are not whole numbers, so the edges of the bars fall between two pixels, at most 0.4px away from the edges of the target.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 47,351 pixels change. Adding `px` and the `#` is not enough: body no longer fills the height of html, the two rows touch, and 25,530 pixels change. The CSS Battle judge gives the official code a 100% match.
