---
title: "One shadow, three directions: a download arrow in 136 characters"
ref: 2025-09-19
permalink: /2025/09/19/one-shadow-three-directions/
description: "How html, body and p share one shadow, and how two 45° turns send it in three directions to draw the September 19, 2025 CSS Battle target."
target: /assets/targets/2025-09-19.png
target_url: https://cssbattle.dev/play/kd1vG0vrlkplA76QfqPg
colors: ["#3e4071", "#eddf5a"]
player: selenit
chars: 136
score: 709.43
match: 100
code: |
  .<p><style>*{box-shadow:5vw 5vw 0 21q#3E4071;margin:230 25%60%60;*{background:#EDDF5A;margin:-186 50 86 90;rotate:45deg;*{margin:6 0 0 5
---

The September 19 target shows a large blue-purple arrow on a yellow background. It points down to a horizontal bar of the same color, like a download icon. Ilya Streltsyn draws everything with one shadow, shared by html, body and p. body is turned by 45°, and p by 45° more. The shadow turns with them: it makes the bar, then the head of the arrow, then its shaft.

Use **Teaching colors** to see which box each shadow belongs to.

{% include animations/2025-09-19.html lang=page.lang %}

## The code, spaced out

```css
.                                       /* text in body, above p */
<p>
<style>
* {                                     /* html, body and p */
  box-shadow: 5vw 5vw 0 21q#3E4071;     /* moved by 20px, 19.84px bigger on each side */
  margin: 230 25%60%60;                 /* html: 240 × 0px */
  * {                                   /* body and p */
    background: #EDDF5A;                /* the canvas */
    margin: -186 50 86 90;              /* body: 100 × 100px */
    rotate: 45deg;                      /* 45° for body, 90° in total for p */
    * {                                 /* p */
      margin: 6 0 0 5                   /* p: 95 × 0px */
```

## How it works

### 1. Three boxes, one inside the other

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left: html, body and p. Each level of `*` skips one box:

- the first `*` matches the three boxes;
- the second one, nested, matches body and p;
- the third one matches p, among the displayed boxes.

So the shadow is on the three boxes, and the turn is only on body and p. These are the sizes before the turns:

| | x | y | size |
| --- | --- | --- | --- |
| html | 60 to 300 | 230 | 240 × 0px |
| body | 150 to 250 | 44 to 144 | 100 × 100px |
| p | 155 to 250 | 68 | 95 × 0px |

### 2. html is a line, its shadow is the bar

The percentages of a margin are counted on the width, even at the top and at the bottom. So `25%` is 100px, and `60%` is 240px. On the sides, 400 − 100 − 60 = 240px are left.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. But 230 + 240 is more than 300, so its height is 0.

A box with no height still has a shadow. `5vw 5vw` moves it by 20px to the right and 20px down. `21q` is 21 quarters of a millimeter, or 19.84px, and makes it bigger by that much on every side. The bar is 240 + 2 × 19.84 = 279.7px wide and 2 × 19.84 = 39.7px high.

### 3. body is a square, its shadow is the head

In quirks mode, body fills the height of html too, minus its own margins. That gives 0 + 186 − 86 = 100px. For the width, 240 − 90 − 50 = 100px. body starts at y = 230 − 186 = 44.

A shadow is never painted under its own box. For html, there is nothing to cut. For body, a 100 × 100px square is missing. The shadow only sticks out on the right and at the bottom, so it is a mirrored L.

Then `rotate:45deg` turns body around its center, and the shadow follows. The corner of the L goes to the very bottom: it is now a V. The offset has turned too. 20px to the right and 20px down become 28.28px straight down.

### 4. p is a line again, its shadow is the shaft

p is empty, so its height is 0. Its shadow is a bar of 95 + 2 × 19.84 = 134.7px by 39.7px.

p is inside body, so it already turns with it. Its own `rotate:45deg` adds to that: 90° in total. The bar is vertical, and the offset now goes 20px to the left and 20px down.

The bar goes from x = 180.3 to x = 220, and from y = 30 to y = 164.7. Its lower end is on top of the V.

### 5. The dot pushes p down

The dot is text, directly in body. It makes a line that is 18px high in my Chrome, and p comes after it. With the 6px of its margin, p is 24px below the top of body.

Without the dot, the margin of p would touch the margin of body, and the two would merge. body would start 6px lower, it would be only 94px high, and p would be at its very top.

The dot itself does not show: it is under the shadow of p. When I remove that shadow, a small black dot appears near (192, 34).

### 6. The yellow goes to the canvas

html has no background. In that case, the browser takes the one of body and paints the whole canvas with it. p has the same background, but it has no height, so it paints nothing.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| shaft | 180 to 220 | from 30 |
| whole arrow | 101 to 299 | 30 to 221 |
| bar | 60 to 340 | 230 to 270 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The dot costs one character. Without it (135 characters), the shaft is 15px too far to the right, the V is not symmetric any more, and 5,784 pixels change.
- `rotate:45deg` is written once and used twice. Without it (123 characters), the bar stays, but nothing else is tilted, and 13,897 pixels change.
- The `21q` is what gives a thickness to the two lines. With `box-shadow:5vw 5vw#3E4071` (130 characters), the bar and the shaft disappear, only a thinner V and the dot are left, and 22,545 pixels change.
- `5vw` is one character shorter than `20px`. With `20px 20px`, the same picture takes 138 characters.
- `21q` is one character shorter than `20px` too, but it is not the same length. With `20px` (137 characters), 1,646 pixels change, along the edges of the shapes.
- `25%60%60` needs no spaces after the `%`. With them, the same picture takes 138 characters. In pixels, `230 100 240 60` gives the same picture in 138 characters too.
- The bottom margin of html is what makes it flat. With `60` in place of `60%` (136 characters too), html is 10px high, body is 110px high, and 9,926 pixels change.
- The two values of p put the shaft in place. Without the 5, `margin:6 0 0` (134 characters), it is 5px longer and 1.8px too far to the left, and 955 pixels change. With `margin:0` (130 characters), 1,232 pixels change.
- p, its rule and the dot bring 5,039 pixels. The code without them takes 115 characters.
- The rules are nested. Written side by side, with `* *{` and `p{`, the same picture takes 138 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 152 characters.
- No space before the `#` of the shadow. With it, the same picture takes 137 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 147 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,325 pixels differ from the target. They are along the edges of the shapes, and on a very pale line that follows the two upper sides of body. 636 of them are the outline of the bar: it stops 0.16px before the edges of the target, because `21q` is a bit less than 20px. With `20px`, the bar is identical, and 1,020 pixels still differ around the arrow.

The page must have no doctype. With one, the margins without a unit are ignored, and 44,718 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 18px high, and 16,095 pixels change. The CSS Battle judge gives the official code a 100% match.
