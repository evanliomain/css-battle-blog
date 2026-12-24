---
title: "One ending, an offset then a size: a hollow T in 163 characters"
ref: 2025-09-06
permalink: /2025/09/06/one-ending-an-offset-then-a-size/
description: "How five shadows on two empty boxes, and a variable that starts with a comma, draw the September 6, 2025 CSS Battle target."
target: /assets/targets/2025-09-06.png
target_url: https://cssbattle.dev/play/rcy0TxAZx0Tb6kAQdUAh
colors: ["#142932", "#00d47e"]
player: h_blierzt
chars: 163
score: 684.6
match: 100
code: |
  <stylE>&{border-radius:1in;margin:35 45 145}*{color:142932;box-shadow:0 63q var(--s,0 9in,inset 8in)-5pc#00D47E;*{margin:-99%29 90 31;--s:,-1q 70vw 0-116q,0 70vw 0
---

The September 6 target shows a bright green T, drawn as a thick outline on a very dark blue-green background. Its head is a horizontal pill, and its foot is a rectangle. Both are hollowed out by dark rectangles. H_Bliertz draws everything with shadows: html has two, body has three, and none of the boxes has a background. One `box-shadow` is written for both, and a variable that starts with a comma changes the middle of the list.

Use **Teaching colors** to tell the five shadows apart, and **Wide view** to see body, which is mostly above the canvas.

{% include animations/2025-09-06.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
& {                                 /* html */
  border-radius: 1in;               /* 96px, reduced to 60px */
  margin: 35 45 145                 /* 310 × 120px */
}
* {                                 /* html and body */
  color: 142932;                    /* the color of the dark shadows */
  box-shadow: 0 63q                 /* down by 59.5px */
    var(--s,                        /* body: the value of --s below */
      0 9in,                        /* html: the end of its first shadow */
      inset 8in)                    /* html: the start of its second shadow */
    -5pc#00D47E;                    /* the shared ending: -80px and the green */
  * {                               /* body */
    margin: -99%29 90 31;           /* 250 × 336.9px, from y = -271.9 to y = 65 */
    --s: ,                          /* closes the first shadow */
      -1q 70vw 0-116q,              /* the slot of the foot, dark */
      0 70vw 0                      /* the start of the foot, green */
```

## How it works

### 1. Two empty boxes

The browser adds html, head and body. The `<stylE>` tag ends up in head (the case of a tag name does not matter), and head is not displayed. Two boxes are left: html and body. Outside any other rule, `&` matches html. The nested `*` matches what is inside html, so body.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 35 − 145 = 120px. The sides leave 400 − 2 × 45 = 310px.

`1in` is 96px. Two radii of 96px do not fit in 120px, so the browser reduces them to 60px. html is a pill.

### 2. One list of shadows, two readings

`var(--s,…)` gives the value of `--s`, or what comes after the first comma when `--s` does not exist. On html it does not exist, so the fallback is used: `0 9in,inset 8in`. The comma in the middle is part of it.

On body, `--s` exists. Its value starts with a comma, which is allowed in a variable. So `0 63q` stops there and becomes a whole shadow.

These are the two lists I read in Chrome, in pixels:

| | offset | size | color |
| --- | --- | --- | --- |
| html 1 | 0, 59.53 | +864 | dark |
| html 2, inset | 768, -80 | 0 | green |
| body 1 | 0, 59.53 | 0 | dark |
| body 2 | -0.94, 280 | -109.61 | dark |
| body 3 | 0, 280 | -80 | green |

Only the last shadow of each list gets the ending `-5pc#00D47E`, so only that one is green. The others have no color of their own: they take the one of `color`.

The `-5pc` changes its role. On html, it comes after one length, `8in`, so it is the vertical offset. On body, it comes after `0 70vw 0`, so it is the fourth length: the size.

### 3. The first shadow of html is the background

No box has a background, so the canvas starts out white. The first shadow of html grows by 864px on every side. It covers the whole canvas, except html itself: an outer shadow is never painted under its own box.

### 4. The second one fills the pill

An inset shadow paints the inside of the box, around a hole that has the shape of the box. The offset moves that hole. With 768px to the right and 80px up, it is completely out of html, and the whole pill is green.

With `1in` in place of `8in`, the hole is still partly in the pill, and a white piece appears in its upper part, towards the right.

### 5. body hides above the canvas

The percentages of a margin are counted on the width of the parent, even at the top. So `-99%` is 99% of 310px, or -306.9px. In quirks mode, body fills html too, minus its own margins: 120 + 306.9 − 90 = 336.9px. Its width is 310 − 29 − 31 = 250px.

body stops at y = 155 − 90 = 65. Its shadows are not painted under it either, so all that can be seen of them is what goes past that line.

### 6. The first shadow of body hollows out the head

It has the size of body, and it is 59.5px lower. What sticks out is a dark rectangle of 250 × 59.5px, right under body. body has no radius, so the corners are square.

### 7. The two others make the foot

Both go down by `70vw`, which is 280px, and both have a negative size:

- the green one loses 80px on each side: 250 − 160 = 90px wide, down to y = 65 + 280 − 80 = 265;
- the dark one loses 109.6px on each side: 30.8px wide, down to y = 235.4. It is also 0.94px more to the left.

The first shadow of a list is on top. So the dark one covers the green one, and the first shadow covers the top of both.

A negative size also takes off the top and the bottom. This is why body has to be so tall: with a height of 39px, these two shadows have nothing left.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| head | 45 to 355 | 35 to 155 | 310 × 120px |
| inside of the head | 76 to 326 | 65 to 125 | 250 × 60px |
| foot | 156 to 246 | down to 265 | 90px wide |
| slot of the foot | 185 to 215 | 125 to 235 | 30 × 110px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable saves 8 characters. With one full `box-shadow` for html and one for body, and `color` on html only, the same picture takes 171 characters.
- The comma at the start of `--s` is needed. Without it (162 characters), the list of body is not valid any more, body has no shadow at all, and 23,460 pixels change.
- Without `--s` (133 characters), body gets the two shadows of html: 27,730 pixels change.
- `color:142932` gives its color to three shadows. With `#142932` written in each of them, the same picture takes 171 characters. With no dark color at all (150 characters), they are black, and 94,693 pixels change.
- `color` does without its `#` in quirks mode. With it, the same picture takes 164 characters. The green, inside `box-shadow`, needs its `#`: with a space in its place, there is no shadow left and all 120,000 pixels change.
- The `9in` paints the background. Without it, with `var(--s,,inset 8in)` (158 characters), the canvas stays white around the T, and 63,518 pixels change.
- `border-radius` is on `&` only. Moved to `*` (163 characters too), body and its shadows get round corners, and 7,053 pixels change.
- `-99%` makes body tall. With `-9` in its place (162 characters), body is only 39px high, the foot is gone, and 13,742 pixels change. With `-307`, the same picture takes 164 characters.
- `29` and `31` shift body by 1px to the right. Without the `31` (160 characters), the left margin is 29px too, and 676 pixels change.
- The `145` sets the height of html. Without it, with `35 45` (159 characters), html is 230px high, and 38,505 pixels change.
- The dark slot costs 16 characters. Without it (147 characters), 3,584 pixels change.
- `-1q` puts the slot 0.94px more to the left. With `0` (161 characters), 448 pixels change, on its edges.
- The short units save one character each: `1in` for `96px`, `5pc` for `80px`, and each `70vw` for `280px`.
- `63q` is one character shorter than `60px`, but it is not the same length. With `60px`, 250 pixels change, all on the row y = 124.
- The rule of body is nested. Written after the other one, with `* *{`, the same picture takes 165 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 175 characters.
- `-99%29`, `0-116q`, `)-5pc` and `-5pc#` do without a space. Each space would cost one character, for the same picture.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 173 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 945 pixels differ from the target:

- 443 are on the round ends of the head, less than 1px away from the curve. A thin light line shows there: the canvas has no background, and a bit of white comes through between the two shadows of html. With a `background:#142932` on html, the light line is gone, but the same number of pixels differ.
- 502 are on straight edges: the row y = 124 at the bottom of the inside of the head, and the edges of the slot. The lengths in `q` stop a little before or after a whole pixel there. With `60px`, `-1px` and `-110px`, these edges are identical, and only the 443 others are left.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and all 120,000 pixels change. Adding `px` and the `#` is not enough: html and body no longer fill the height, both are 0px high, the T is gone, and 26,159 pixels change. The CSS Battle judge gives the official code a 100% match.
