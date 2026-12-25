---
title: "One arm carries the other: a giant K in 114 characters"
ref: 2024-12-23
permalink: /2024/12/23/one-arm-carries-the-other/
description: "How one left border on html, body and p, and one rotate that adds up, draw the giant yellow K of the December 23, 2024 CSS Battle target."
target: /assets/targets/2024-12-23.png
target_url: https://cssbattle.dev/play/hkqUzZ6o0zHOLlaRgYvT
colors: ["#3f4869", "#f4da64"]
player: levito
chars: 114
score: 734.95
match: 100
code: |
  <p><style>&{background:#3F4869}*{margin:-46 80;border-left:64q solid#F4DA64;*{height:98;rotate:60deg;padding:117 0
---

The December 23 target shows a giant yellow K on a slate blue background. Its vertical bar crosses the whole canvas from top to bottom, and its two arms go off on the right, through the corners. Veit Lehmann draws the three strokes with the same left border, on html, body and p. html stands straight. body turns by 60° and carries p, which turns by 60° more.

Use **Teaching colors** to tell the three strokes apart, and **Wide view** to see the boxes before they turn.

{% include animations/2024-12-23.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* body > p, empty */
<style>
& {                                 /* html */
  background: #3F4869               /* the canvas */
}
* {                                 /* html, body and p */
  margin: -46 80;                   /* up and down, then the sides */
  border-left: 64q solid#F4DA64;    /* 60px: the three strokes */
  * {                               /* body and p only */
    height: 98;                     /* 98 + 2 × 117 = 332px */
    rotate: 60deg;                  /* body: 60°, p: 60° + 60° */
    padding: 117 0                  /* length, and the place of p */
```

## How it works

### 1. Three boxes, two rules

The browser adds html, head and body. `<p>` opens body, and the `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

- `&`, outside any other rule, matches html. It only gets the background, which goes to the whole canvas.
- The first `*` matches the three boxes: they all get the margins and the left border.
- The nested `*` matches what is inside another element: body and p get the height, the rotation and the padding, html doesn't.

`64q` is 60.47px, because a `q` is a quarter of a millimeter. Chrome rounds a border down to a whole number of pixels: 60px.

Here are the boxes, as I measure them in Chrome without the rotation:

| | x | y | size |
| --- | --- | --- | --- |
| html | 80 to 320 | -46 to 346 | 240 × 392px |
| body | 220 to 280 | -92 to 240 | 60 × 332px |
| p | 360 to 420 | -21 to 311 | 60 × 332px |

### 2. html is the vertical bar

80px on each side leave a width of 400 − 2 × 80 = 240px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. They are negative here, so they add up: 300 + 2 × 46 = 392px.

The left border goes from x = 80 to x = 140, and it is longer than the canvas. The rest of html shows nothing but the background.

### 3. body and p are only a border

Inside html, 240 − 60 = 180px are left. body asks for 80px of margin on each side and 60px of border: 220px. There is no room for its content, which is 0px wide. body is just its border, a bar 60px wide.

It is the same for p, in a body with a content of 0px. The 80px on its left still count, and p goes past html on the right.

For the height, both have 98px of content, and 117px of padding at the top and at the bottom: 98 + 2 × 117 = 332px.

### 4. body turns, and carries p

A box turns around its own center. The one of body is at (250, 74), and its rotation makes the top arm. At 60° from the vertical, a bar is at 30° from the horizontal.

A rotation also carries everything inside the box. Before it, the center of p is 140px further right than the one of body, and 71px lower:

- 140 is the border of body, 60px, and the margin of p, 80px;
- 71 is the padding of body, 117px, minus the 46px of the margin of p.

After 60°, this gap is only 8.5px to the right, and 156.7px down. The center of p lands at (258.5, 230.7).

### 5. p turns again

At this point, p leans like body, further down. But it has its own `rotate:60deg`, around its own center. The two add up: 120° from the vertical. That is 30° from the horizontal again, but on the other side. p goes down to the right.

The three strokes are at 0°, 60° and 120°. Only one angle is written.

### 6. Where the arms end

An arm is 332px long, 166px on each side of its center.

- On the left, both ends are inside the vertical bar. The corners of the body end are from x = 91.2 to x = 121.2, those of the p end from x = 99.8 to x = 129.8. The bar goes from 80 to 140.
- On the right, p ends outside the canvas, past the bottom corner. body stops 0.9px short of the top corner. This only shows on two pixels.

On the target, I measure:

| | |
| --- | --- |
| vertical bar | x = 80 to 140, over the whole height |
| arms | 60px thick, at 30° from the horizontal |
| top arm, along the bar | y = 103 to 172 |
| bottom arm, along the bar | y = 127 to 197 |
| point where the arms part | (179, 150) |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The rotation is written once and used for two angles. Without it (101 characters), body and p stay upright, and 38,905 pixels change.
- html must not turn. With a single rule, without the nested `*` (112 characters), it turns too, and 59,609 pixels change.
- `;*{` opens a rule in 3 characters. With `}* *{` instead, the same picture takes 116 characters. With `}body,p{`, it takes 119.
- The height and the padding are both needed. `height:332` with no padding (101 characters) gives arms of the right length. But the margin of p then merges with the one of body, and p starts level with body instead of 71px lower. 29,314 pixels change.
- Without the height (104 characters), body fills html and grows to 484px, p shrinks to 234px, and 48,955 pixels change.
- The `0` of the padding keeps the boxes as thin as their border. With `padding:117` (112 characters), they are 294px wide, the border is far from the center of the box, and 42,092 pixels change.
- The -46px count on the three boxes. With `margin:0 80` (112 characters), they all start lower, and 43,308 pixels change.
- `<p>` brings the second arm for 3 characters. Without it (111 characters), the bottom arm is missing, and 16,312 pixels change.
- `64q` is one character shorter than `60px`, which gives the same picture in 115 characters. It is the only whole number of `q` that is drawn 60px wide: with `63q` it is 59px and 2,314 pixels change, with `65q` it is 61px and 2,290 pixels change.
- `rotate` has its own property. With `transform:rotate(60deg)`, the same picture takes 125 characters.
- `&` matches html in one character. With `html`, the same picture takes 117 characters.
- The margins, the height and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 122 characters.
- No space before the `#` of the border. With it, the same picture takes 115 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 124 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,387 pixels differ from the target.

- 1,189 are on the slanted edges of the arms, less than 1px away from them. The edges are smoother in my render than on the target, and my bottom arm is about half a pixel lower. The top arm is within 0.2px.
- 2 are in the top right corner, where body is a little too short.
- 196 are inside the K, along the hidden edges of the arms. They are 1 or 2 levels away out of 255, which can't be seen.

The vertical bar has no other difference: its edges fall on whole pixels.

The default font changes nothing: with a 20px font on html and a 40px monospace font on p, I get the same picture. The boxes go past the canvas, so the page scrolls. I hide the scrollbars in my renders. When they are shown, they cover the last 15px on the right and at the bottom, and nothing else moves.

The page must have no doctype. With one, the numbers without a unit are ignored, and 50,855 pixels change. Adding `px` is not enough: html no longer fills the window, it is only 240px high, the vertical bar stops at y = 194, and 6,356 pixels change. The CSS Battle judge gives the official code a 100% match.
