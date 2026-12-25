---
title: "A half turn that cancels out: a peach rectangle with two pink corners in 112 characters"
ref: 2025-04-19
permalink: /2025/04/19/a-half-turn-that-cancels-out/
description: "How two boxes without height, one pair of shadows and one scale:-1 draw the peach rectangle and the two pink corners of the April 19, 2025 CSS Battle target."
target: /assets/targets/2025-04-19.png
target_url: https://cssbattle.dev/play/n2xs5qfBFI5TIsb3I17c
colors: ["#fefaee", "#f9d9bf", "#d4a29f"]
player: selenit
chars: 112
score: 737.55
match: 100
code: |
  <p><style>&{margin:142 147;background:#EB01;*{box-shadow:-32q 45px 0 45px#F9D9BF,32q 45px 0 45px#D4A29F;scale:-1
---

The April 19 target shows a large peach rectangle in the center of a cream background. A dusty pink rectangle fills its top left corner, and another one its bottom right corner. Ilya Streltsyn gives the same two shadows and the same half turn to body and to p. p is inside body, so it turns twice, and its second half turn cancels the first one. body draws the top half, p draws the bottom half.

Use **Teaching colors** to tell the four shadows apart.

{% include animations/2025-04-19.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty */
<style>
& {                             /* html */
  margin: 142 147;              /* 106 × 16px: body gets 90 × 0px */
  background: #EB01;            /* a yellow at 7%: the cream */
  * {                           /* body and p */
    box-shadow:
      -32q 45px 0 45px#F9D9BF,  /* peach, to the left, on top */
      32q 45px 0 45px#D4A29F;   /* pink, to the right, under it */
    scale: -1                   /* a half turn: one for body, two for p */
```

## How it works

### 1. Two boxes that turn

The browser adds html, head and body. The `<style>` tag ends up inside p. Outside any other rule, `&` matches html, and the nested `*` matches everything inside it: head, body, p and style. head and style are not displayed, so only body and p show their shadows.

### 2. 142 and 147 leave no height

html is 400 − 2 × 147 = 106px wide. The page has no doctype, so it is in quirks mode, where html fills the height of the window minus its margins: 300 − 2 × 142 = 16px.

body has a default margin of 8px on each side. It is left with 106 − 16 = 90px of width, and 16 − 16 = 0px of height. p has default margins too, 16px at the top and at the bottom, but in quirks mode the top one does not move it. p is exactly where body is.

| | x | y | size |
| --- | --- | --- | --- |
| html | 147 to 253 | 142 to 158 | 106 × 16px |
| body | 155 to 245 | 150 | 90 × 0px |
| p | 155 to 245 | 150 | 90 × 0px |

The center of body and the center of p are both at (200, 150), the center of the canvas.

### 3. The spread makes the rectangles

In `-32q 45px 0 45px`, the four lengths are the shift to the right, the shift down, the blur and the spread. The spread adds 45px on each side of the shadow: 90 + 2 × 45 = 180px wide, 0 + 2 × 45 = 90px high.

The shift down is 45px, half of that height. So the shadows start right at y = 150 and go down to y = 240. `32q` is 30.24px: the first shadow goes that far to the left, the second one that far to the right. In a list of shadows, the first one is on top. The peach hides the pink over 119.52px, and 60.48px of pink are left on one side.

### 4. One half turn for body, two for p

`scale:-1` flips a box in both directions, around its center. This is the same as a half turn. The shadows of a box turn with it.

- body turns once. Its shadows go from the bottom to the top, and its pink goes from the right to the left.
- p is inside body, so it turns with body, then once more by itself. That makes a full turn: its shadows are back at the bottom, with the pink on the right.

| | x | y |
| --- | --- | --- |
| body, peach | 140.24 to 320.24 | 60 to 150 |
| body, pink | 79.76 to 259.76, visible up to 140.24 | 60 to 150 |
| p, peach | 79.76 to 259.76 | 150 to 240 |
| p, pink | 140.24 to 320.24, visible from 259.76 | 150 to 240 |

The two halves meet at y = 150, without covering each other.

### 5. No hole under the boxes

A shadow is never painted under its own box, even when the box is empty. Here, body and p have no height, so there is nothing to cut out. With `margin:132 147`, body becomes 20px high, and a cream hole of 90 × 20px opens in the middle of the picture.

### 6. A cream made with almost no color

`#EB01` has four digits, and the last one is the opacity. `1` means `11` in hexadecimal: 17 out of 255, about 7%. The color is a yellow, `#eebb00`. Painted over the white page, it gives `#fefaee`, the cream of the target.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `<p>` only takes 3 characters, and it brings half of the picture. Without it (109 characters), only the top half is left, and 21,780 pixels change.
- Without `;scale:-1` (103 characters), body and p draw the same thing at the same place, at the bottom. The top half is empty, and 21,960 pixels change.
- `scale:-1` is shorter than a rotation. With `rotate:180deg`, the same picture takes 117 characters.
- The order of the shadows matters. With the pink one first (112 characters too), the pink covers the middle, and 21,600 pixels change.
- The spread does all the drawing. With only `-32q 45px` and `32q 45px` (98 characters), the canvas is entirely cream.
- `margin:142` alone (108 characters) makes body 100px wide. The shape is 5px wider on each side, and 3,240 pixels change.
- `#EB01` is two characters shorter than `#FEFAEE`, which gives the same picture in 114 characters.
- `32q` is one character shorter than `30px`. It is 0.24px too long, so the vertical edges are blended over one column of pixels. With `30px` (114 characters), 540 pixels change, all in these four columns.
- `*` is nested in the rule of html. With `}& *{` in place of `;*{`, the same picture takes 114 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 116 characters.
- No space before the `#` of the shadows. With both spaces, the same picture takes 114 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 122 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its peach is mostly `#f9d9c0`, not `#f9d9bf`. When I give each pixel the closest of the three colors, no pixel differs between the target and my render, in Chrome 159. In exact values, 180 pixels are more than 20 levels out of 255 away, and none is more than 21 levels away. These 180 pixels are in the columns x = 79 and x = 320, where the shadows go 0.24px past the edges of the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 66,594 pixels change. Adding `px` is not enough: the margin of p then counts, body and p go down by 8px, and 4,864 pixels change. The CSS Battle judge gives the official code a 100% match.
