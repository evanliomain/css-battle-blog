---
title: "Three corners out of four in a variable: a big 5 in 190 characters"
ref: 2025-07-10
permalink: /2025/07/10/three-corners-out-of-four-in-a-variable/
description: "How two bordered boxes, one border-radius with a fallback and a green shadow draw the big white 5 of the July 10, 2025 CSS Battle target."
target: /assets/targets/2025-07-10.png
target_url: https://cssbattle.dev/play/lE3H9aNN7mjyxaUAm7Ij
colors: ["#ffffff", "#7aa70a"]
player: ludvig
chars: 190
score: 665.4
match: 100
code: |
  <STYLE>*{margin:30%115 40;border:5ch solid#FFF;*{background:#7AA70A;margin:-120-40 60;border-width:40 0 0 40;--r:5ch 5ch 32q;box-shadow:-1in 60px#7AA70A}border-radius:5ch var(--r,74q 74q 5ch
---

The July 10 target shows a big white 5 on an olive green background. The stroke is 40px thick, and the outer corners are round. Ludvig draws it with two boxes only: body makes the top of the 5, html makes the bottom. The same `border-radius` declaration gives different corners to each box, thanks to a variable with a fallback. A green shadow then removes the side that a 5 doesn't have.

Use **Teaching colors** to tell html, body and the shadow apart.

{% include animations/2025-07-10.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {                               /* html (and body, for what it keeps) */
  margin: 30% 115 40;             /* html: 170 × 140px */
  border: 5ch solid#FFF;          /* 40px in my Chrome */
  * {                             /* body */
    background: #7AA70A;          /* goes to the canvas */
    margin: -120 -40 60;          /* 170 × 120px, sticks out of html */
    border-width: 40 0 0 40;      /* top and left only */
    --r: 5ch 5ch 32q;             /* three of the four corners of body */
    box-shadow: -1in 60px#7AA70A  /* hides a part of html */
  }
  border-radius: 5ch var(--r, 74q 74q 5ch   /* html has no --r: fallback */
```

## How it works

### 1. html is the bottom of the 5

The first `*` matches every element. The nested one matches every element inside another one: body, but not html. head and style are not displayed. That leaves two boxes.

The margins of html are `30%115 40`. A margin in % is a part of the width, even at the top: 30% of 400px is 120px. On the sides, 400 − 2 × 115 = 170px are left.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 120 − 40 = 140px. With its 40px border, html is a closed frame. Its top border is the middle bar of the 5, and its bottom border is the bottom bar.

### 2. body is the top of the 5

The inside of html is 90 × 60px. The margins of body are negative on three sides: it gets 40px wider on each side, and goes up by 120px.

- width: 90 + 2 × 40 = 170px, the same as html;
- height: 60 + 120 − 60 = 120px.

body gets the white border too, but `border-width:40 0 0 40` keeps only the top and the left. This line comes after the shared border, so it wins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 115 to 285 | 120 to 260 | 170 × 140px |
| body | 115 to 285 | 40 to 160 | 170 × 120px |

The two boxes overlap between y = 120 and y = 160, where the middle bar is.

### 3. One radius, two sets of corners

Both boxes read the same declaration: `border-radius:5ch var(--r,74q 74q 5ch`. The first value, the top left corner, is the same for both. The three others come from the variable.

body has a `--r`, so it uses it. html has none: a variable goes down to the children, never up to the parent. So html takes what follows the comma.

| corner | html | body |
| --- | --- | --- |
| top left | `5ch` = 40px | `5ch` = 40px |
| top right | `74q` = 69.92px | `5ch` = 40px |
| bottom right | `74q` = 69.92px | `5ch` = 40px |
| bottom left | `5ch` = 40px | `32q` = 30.24px |

1q is a quarter of a millimeter, 0.945px.

- The top left corner of html can't be seen: it is under the left border of body, or under the shadow of body.
- The bottom right corner of body has no border. Only the shadow, which has the same corners as body, shows it.

The curve inside the 5 comes for free: the inner radius is the outer one minus the border, 69.92 − 40 = 29.92px. In the top left corner of body, 40 − 40 = 0, so the inner angle is square.

### 4. The background leaves body

The green is written on body, not on html. When html has no background, the one of body goes to the whole canvas, and body itself paints nothing.

This matters here, because body covers the middle bar. With the same background on both boxes, body paints its own: the middle bar disappears to the right of the left border.

### 5. The shadow opens the 5

html is a closed frame: its left border joins the middle bar and the bottom bar. A 5 is open there.

The shadow of body has the same size as body. It moves by `-1in`, so 96px to the left, and 60px down. It goes from x = 19 to x = 189, and from y = 100 to y = 220. It has the color of the canvas, and it is painted over html:

- it hides the left border of html between y = 160 and y = 220, 40 × 60px;
- it stops at y = 220, right where the bottom bar starts;
- at the bottom left of body, it also hides the white of html outside the round corner.

A shadow is not drawn inside its own box. So the middle bar, which is inside body, stays visible even where the shadow would cover it.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top bar | 115 to 285 | 40 to 80 |
| left side | 115 to 155 | 40 to 160 |
| middle bar | 115 to 285 | 120 to 160 |
| right side | 245 to 285 | 120 to 260 |
| bottom bar | 115 to 285 | 220 to 260 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. For the other variants, I count the pixels that change by more than 1 level out of 255.

- With one full `border-radius` for each box, `5ch 74q 74q 5ch` and `5ch 5ch 5ch 32q`, the same picture takes 196 characters.
- The first `5ch` is outside the variable. With the four values in the variable and in its fallback, the same picture takes 194 characters.
- `border-radius` is written last, after the nested rule. The code stops there, so the parenthesis of `var()` is never closed. Placed before the nested rule, it needs a `)`, and the same picture takes 191 characters.
- The variable is what makes this order possible. Both selectors have the same weight, so the last declaration wins. With `border-radius:5ch 5ch 5ch 32q` in the nested rule and `border-radius:5ch 74q 74q 5ch` at the end, body takes the corners of html, and 1,085 pixels change.
- The border, on the other hand, has to stay before the nested rule. Placed after it (190 characters too), body gets its four borders back, and 2,496 pixels change.
- The background is only in the nested rule. Placed in the first one (190 characters too), it is on both boxes, and 4,179 pixels change.
- Without the shadow (162 characters), the left side of html comes back, and 2,586 pixels change: the 40 × 60px, and 186 pixels around the round corner of body.
- `60px` keeps its unit: quirks mode doesn't help shadows. With `60`, the shadow is ignored, and the same 2,586 pixels change.
- `30%115` needs no space after the `%`. With `120 115`, the same picture takes 191 characters.
- `-1in` is one character shorter than `-96px`, for the same picture.
- `5ch` is one character shorter than `40px`, five times. With `40px`, the same picture takes 195 characters.
- `74q` is one character shorter than `70px`. With `70px` twice (192 characters), 205 pixels change, all along the round corners.
- The rules are nested. With `* *{` written after the first rule, the same picture takes 193 characters.
- The margins and `border-width` have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 205 characters.
- Nothing is closed at the end. With `)}</STYLE>` added, the same picture takes 200 characters.

## If you try it at home

In my Chrome (version 159 when this was written), in a 400 × 300 window, 818 pixels differ from the target, but 209 of them by only 1 level out of 255. Among the 609 others, 603 are along the round corners, less than 1px away from the curve. The last 6 are in a row at y = 219, from x = 149 to x = 154. The bottom right corner of the shadow is round, and it lets a thin bit of the left border of html show.

The page must have no doctype. With one, the margins and the border widths without a unit are ignored, and 54,403 pixels change. Adding `px` is not enough: html and body no longer fill the height, html is only 80px high, and 16,524 pixels change. The CSS Battle judge gives the official code a 100% match.
