---
title: "The third outline has no curves: two rings and a bar in 118 characters"
ref: 2025-07-28
permalink: /2025/07/28/the-third-outline-has-no-curves/
description: "How one outline shared by html, body and an empty p draws the two rings and the bar of the July 28, 2025 CSS Battle target."
target: /assets/targets/2025-07-28.png
target_url: https://cssbattle.dev/play/0HOdqfUIHZGpnRVQOQbx
colors: ["#ebe77e", "#7e6293"]
player: emohdaziz
chars: 118
score: 729.91
match: 100
code: |
  <p><stYle>&{margin:80 130}*{border-radius:50%;background:#ebe77e;outline:22Q solid#7e6293;*+*{margin:40;p{scale:.2 1.5
---

The July 28 target shows two purple rings with the same center, on a light yellow background. A vertical bar crosses the top of the inner ring, like on a power button. Mohamed Ali gives the same round outline to html, body and p. html and body are squares, so they get rings. p has no height, so its outline is a full rectangle, and a `scale` turns it into the bar.

Use **Teaching colors** to tell the three outlines apart.

{% include animations/2025-07-28.html lang=page.lang %}

## The code, spaced out

```css
<p>                               /* body > p, empty: the bar */
<stYle>
& { margin: 80 130 }              /* html: 140 × 140px */
* {
  border-radius: 50%;
  background: #ebe77e;
  outline: 22Q solid#7e6293;      /* 20px in my Chrome */
  * + * {                         /* body, which comes after head */
    margin: 40;                   /* 60 × 60px */
    p {
      scale: .2 1.5               /* 100 × 40px becomes 20 × 60px */
```

## How it works

### 1. Three boxes, one outline

The browser adds html, head and body. The `<stYle>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p. The `*` rule gives them the same outline, the same radius and the same background.

An outline is drawn outside the box and takes no room. `22Q` is 20.787px, and my Chrome brings it down to a whole number of pixels: the computed width is 20px. Each box grows by 20px on every side, only for the eye.

| | box | with its outline |
| --- | --- | --- |
| html | 140 × 140px | 180 × 180px |
| body | 60 × 60px | 100 × 100px |
| p, before the scale | 60 × 0px | 100 × 40px |
| p, after the scale | 12 × 0px | 20 × 60px |

### 2. html makes the big ring

`&` matches html here. 130px on each side leave 400 − 2 × 130 = 140px. The page has no doctype, so it is in quirks mode, where html fills the height of the window minus its margins: 300 − 2 × 80 = 140px. It is a square, and `border-radius:50%` makes it a circle with a radius of 70px. The outline follows the curve: it goes from 70px to 90px away from the center.

### 3. body makes the small ring

`*+*` matches an element that comes right after another one, with the same parent. Here that is only body, after head. p is alone in body, and style is alone in p.

body fills html, minus a margin of 40px: 140 − 2 × 40 = 60px, in width and in height. Its ring goes from 30px to 50px away from the same center. Between the two rings, 70 − 50 = 20px of yellow are left.

### 4. p has nothing to round

p is empty. It is as wide as body, 60px, and 0px high. It sits at the top of body, at y = 120.

50% of a height of 0 is 0: the corners have no vertical radius, so they stay square. The outline has no hole either, because the box has no height. In my Chrome, it is a full rectangle, 60 + 2 × 20 = 100px wide and 2 × 20 = 40px high. With `height:20` on p, the corners get round, a hole opens, and the bar becomes an oval ring.

### 5. The scale makes the bar

`scale:.2 1.5` also applies to the outline:

- in width, 100 × 0.2 = 20px;
- in height, 40 × 1.5 = 60px.

The scale is done around the center of p, at x = 200 and y = 120. So the bar goes from x = 190 to x = 210, and from y = 90 to y = 150. It ends right at the center of the rings.

The scale also changes the order. Without it, the outline of p is painted under the one of body. With it, p goes on top. I checked by painting it red. Here both have the same color, so it does not show.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| big ring | 110 to 290 | 60 to 240 | 180px, 20px thick |
| small ring | 150 to 250 | 100 to 200 | 100px, 20px thick |
| bar | 190 to 210 | 90 to 150 | 20 × 60px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `*` reaches the three boxes with one character. With `&,body,p{` in its place, the same picture takes 125 characters.
- `*+*` is one character shorter than `body`, which gives the same picture in 119 characters. A plain `*` (116 characters) would also give the 40px margin to p: the bar is then only 8px wide and off center, and 812 pixels change.
- `22Q` is one character shorter than `20px`, which gives the same picture in 119 characters. `21Q` is too small: my Chrome draws 19px, and 2,047 pixels change.
- `scale` has its own property. With `transform:scale(.2,1.5)`, the same picture takes 129 characters.
- Both numbers of the scale matter. With `scale:.2` (114 characters), the bar is only 8px high, and 738 pixels change. Without the rule of p (103 characters), the outline stays 100 × 40px, and 2,030 pixels change.
- p needs no size, no color and no position of its own. The tag and its rule take 18 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 124 characters.
- No space before the `#` of the outline, and no 0 before `.2`. Each one would add a character, for the same picture.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 129 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,692 pixels differ from the target. All of them are less than 1px away from the edges of the two rings. The bar is identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 31,968 pixels change. Adding `px` is not enough: 15,057 pixels still change. The CSS Battle judge gives the official code a 100% match.
