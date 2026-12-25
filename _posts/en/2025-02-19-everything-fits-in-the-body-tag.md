---
title: "Everything fits in the body tag: a bar and three discs in 98 characters"
ref: 2025-02-19
permalink: /2025/02/19/everything-fits-in-the-body-tag/
description: "How a single body tag, with two borders and no style sheet, draws the bar and the three discs of the February 19, 2025 CSS Battle target."
target: /assets/targets/2025-02-19.png
target_url: https://cssbattle.dev/play/BsAM4Ha9XfJ3QpuKDCB3
colors: ["#d95360", "#fdffe9"]
player: levito
chars: 98
score: 757.19
match: 100
code: |
  <body bgcolor=D9536 style=margin:40+125;border-left:solid+5em;border-right:dotted+53q text=FDFFE9>
---

The February 19 target shows a tall cream rectangle on a pinkish red background. On its right, three cream discs form a column of the same height. Veit Lehmann draws all of it with one empty body tag, and no `<style>`. The rectangle is its left border, and the discs are its right border, a dotted one.

Use **Teaching colors** to tell the two borders apart.

{% include animations/2025-02-19.html lang=page.lang %}

## The code, spaced out

```css
<body
  bgcolor=D9536                 /* the background: #D95360 */
  style=
    margin:40+125;              /* body: 150 × 220px */
    border-left:solid+5em;      /* the rectangle: 80px wide */
    border-right:dotted+53q     /* the discs: 50px wide */
  text=FDFFE9                   /* the color of both borders */
>
```

This version is only for reading. In the real code, the value of `style` has no space and no line break.

## How it works

### 1. A color with five digits

`bgcolor` is an old HTML attribute. It gives body its background color, and it does not follow the rules of CSS. The `#` is optional. When digits are missing, the browser adds zeros at the end until it can cut the value into three equal parts.

`D9536` has five digits. It becomes `D95360`, so D9 for red, 53 for green and 60 for blue. `bgcolor=D95360` gives the same picture.

The background of the target is `#d95362`. The two colors are two levels apart, out of 255, on the blue channel only.

html has no background. In that case, the browser takes the one of body and paints the whole canvas with it. With a white background on html, the red stays inside body.

### 2. Plus signs in place of spaces

The value of `style` has no quotes. A space would end it. But the three declarations need a separator between their two values:

| in the code | what CSS reads |
| --- | --- |
| `40+125` | `40`, then `+125` |
| `solid+5em` | `solid`, then `+5em` |
| `dotted+53q` | `dotted`, then `+53q` |

A number can carry its sign, and `+125` is worth 125. A new number starts at the `+`, so no space is needed before it.

The order matters. A `+` can start a number, not a word. With `5em+solid`, the declaration is not valid and the rectangle disappears. A minus sign does not work here: `solid-5em` is read as a single word, and the rectangle disappears too.

### 3. The box

`margin:40 125` leaves 40px at the top and bottom, and 125px on the sides. The width of body is 400 − 2 × 125 = 150px.

The page has no doctype, so it is in quirks mode. This does two things:

- lengths without a unit are read as pixels;
- body fills the height of the window, minus its margins: 300 − 2 × 40 = 220px.

### 4. Two borders, 20px apart

`5em` is five times the font size, 16px here: 80px. A `q` is a quarter of a millimeter, so 53q is 50.08px. Chrome rounds the width of a border down to a whole pixel, and I measure 50px.

Body has no content. Between the two borders, 150 − 80 − 50 = 20px are left, and the background shows there.

| | x | y |
| --- | --- | --- |
| body | 125 to 275 | 40 to 260 |
| left border | 125 to 205 | 40 to 260 |
| right border | 225 to 275 | 40 to 260 |

The borders have no color in the code. They take the color of the text, and `text` is the old attribute that sets it. Without it, both borders are black.

### 5. Why three dots

In a dotted border, a dot is as wide as the border: 50px. The first one touches the top of body, the last one the bottom. The number of dots is up to the browser, and so is the gap between them.

| dots | gap in 220px |
| --- | --- |
| 2 | 120px |
| 3 | 35px |
| 4 | 6.7px |

Chrome draws three, at y = 40, 125 and 210. I tried 15 heights for body, from 100 to 300px. Each time, no other number of dots gives a gap closer to 50px, the size of a dot. Three dots appear at 184px and at 288px, but I get two at 182px and four at 290px.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| rectangle, x | 125 to 205 | 125 to 205 |
| rectangle, y | 40 to 260 | 40 to 260 |
| discs, x | 225 to 275 | 225 to 275 |
| discs, y | 40 to 90, 125 to 175, 210 to 260 | 40 to 90, 125 to 175, 210 to 260 |

The rectangle is identical, pixel for pixel. The discs are in the right place, 50px wide and 50px high.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- No `<style>` tag. With both colors left on body and the rest in `<style>&>*{…`, the same picture takes 102 characters.
- No quotes around `style`. With quotes, spaces can replace the plus signs, and the same picture takes 100 characters.
- With spaces and no quotes (98 characters too), `style` stops at `margin:40`. The borders are gone, only red is left, and 23,695 pixels change.
- `bgcolor` is shorter than a background in `style`. With `;background:#D95360` there, the same picture takes 103 characters.
- `text` is shorter than `color`. With `;color:#FDFFE9` in `style`, the same picture takes 100 characters.
- The missing digit of `bgcolor` saves one character. With all six, `D95360`, the same picture takes 99.
- The attributes do not need a `#`. With one on each color, the same picture takes 100 characters.
- `53q` is one character shorter than `50px`, for the same picture. With `52q`, the border is 49px wide and 746 pixels change. With `54q`, it is 51px wide and 783 pixels change.
- `5em` is one character shorter than `80px`, for the same picture.
- Each border has its own side. With `border:dotted+53q;border-left:solid+5em` (92 characters), body also gets dots at the top and bottom. They cut into the rectangle, and 3,269 pixels change.
- The second margin brings the borders together. With `margin:40` (94 characters), body is 320px wide, the two borders are 190px apart, and 47,384 pixels change.
- The margins have no unit. With `px`, the same picture takes 102 characters.
- The last `>` is needed. Without it, the tag is never finished, and the browser drops it: the page stays white.

## If you try it at home

In my Chrome (version 159 when this was written), the background is two levels away from the target on the blue channel, which cannot be seen. Apart from that, 516 pixels differ by more than two levels. All of them are on the edges of the three discs, less than 1px from the circle.

The page must have no doctype. With one, the margins without a unit are ignored, body is empty and has no height, and the borders disappear: 23,695 pixels change. Adding `px` is not enough, because body still has no height. With `height:220px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
