---
title: "One border, read two ways: a notched red frame in 100 characters"
ref: 2025-08-30
permalink: /2025/08/30/one-border-read-two-ways/
description: "How one border with a variable inside, solid on html and dashed on body, draws the notched red frame of the August 30, 2025 CSS Battle target."
target: /assets/targets/2025-08-30.png
target_url: https://cssbattle.dev/play/nmGK2p23ItHW1FI85JPe
colors: ["#a0e7a8", "#d2495c"]
player: h_blierzt
chars: 100
score: 754.22
match: 100
code: |
  <stylE>*{margin:50 75-100;*{background:#3C47;margin:50-50;--t:dashed}border:53q#D2495C var(--t,solid
---

The August 30 target shows a pinkish red frame on a soft green background. It runs down to the bottom of the canvas, where it stays open. Inside, two square teeth stick out on each side, like battlements. H_Bliertz writes a single border for the whole page, with a variable inside. On html it is a solid line and makes the frame. On body it is dashed, and the ends of the dashes make the teeth.

Use **Teaching colors** to tell the two borders apart, and **Wide view** to see where the frame closes, below the canvas.

{% include animations/2025-08-30.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                         /* html and body */
  margin: 50 75 -100;       /* html: 250 × 350px, 100px below the canvas */
  * {                       /* body */
    background: #3C47;      /* goes to the canvas, over white */
    margin: 50 -50;         /* 250 × 150px */
    --t: dashed             /* only body has it */
  }
  border: 53q#D2495C var(--t, solid   /* html: solid, body: dashed */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head is not displayed, so two boxes are left. `*` matches both of them. The nested `*` only matches what is inside html, so its rule goes to body.

| | x | y | size |
| --- | --- | --- | --- |
| html | 75 to 325 | 50 to 400 | 250 × 350px |
| inside of html | 125 to 275 | 100 to 350 | 150 × 250px |
| body | 75 to 325 | 150 to 300 | 250 × 150px |

The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins. The bottom margin is negative, so it adds up: 300 − 50 + 100 = 350px. html goes 100px below the canvas.

body fills the inside of html, minus its own margins. In height, 250 − 2 × 50 = 150px. In width, the negative margins make it stick out by 50px on each side: 150 + 2 × 50 = 250px. body is exactly as wide as html, and it ends right at the bottom of the canvas.

### 2. html takes the fallback

`var(--t,solid)` reads the variable `--t`, or `solid` when it does not exist. It never exists on html, so its border is `53q#D2495C solid`.

`q` is a quarter of a millimeter. 53q are 50.08px, and Chrome rounds the thickness of a border down to a whole pixel: 50px.

The bottom side of this border goes from y = 350 to y = 400. It is never visible, and the frame looks open at the bottom.

### 3. body takes the variable

On body, `--t` is `dashed`. The border is declared on `*`, so body has it too, with the same thickness and the same color.

In my Chrome, a dash is twice as long as the border is thick: 100px. The top side of body is 250px wide. It gets two dashes, one at each end, and a gap of 250 − 2 × 100 = 50px. The bottom side is the same.

The left and right sides are 150px high. There is no room for two dashes of 100px, and Chrome paints them full. They fall exactly on the sides of html, in the same color, so they change nothing.

Each dash is 100px long, and its first 50px are also on a side of html. The other 50px stick out inside the frame: these are the teeth.

### 4. The border comes last

The border is written after the nested rule. Both `*` have the same weight, zero, so the last declaration wins. This border therefore applies to body as well, and it would override a `border-style:dashed` written in the nested rule.

The variable gets around that. The border does not touch `--t`. It reads it, separately for each box.

The first margin is written before the nested rule, for the opposite reason: there, body has to keep its own margins.

### 5. A see-through green over white

`#3C47` is `#33CC44` with an opacity of 7/15, about 47%. Over the white page, I measure `#a0e7a8` in my Chrome.

The background is only on body. html has none, so the color goes to the whole canvas, and body does not paint it in its own box. With a see-through color, it matters: a second layer would be visible.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| frame, outside | 75 to 325 | from 50 |
| frame, inside | 125 to 275 | from 100 |
| upper teeth | 125 to 175, 225 to 275 | 150 to 200 |
| lower teeth | 125 to 175, 225 to 275 | 250 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids a second declaration. With `border:solid 53q#D2495C` before the nested rule, and `border-style:dashed` inside it, the same picture takes 101 characters. With the whole border written twice, it takes 106.
- With `border-style:dashed` and the border still at the end (101 characters too), body gets a solid border. The two gaps are filled, and 5,000 pixels change.
- The fallback saves a declaration. With `--t:solid` on `*` and `var(--t` at the end, the same picture takes 104 characters.
- `var(` is at the very end, so its parenthesis can stay open. With it closed, the same picture takes 101 characters.
- The space before `var` is needed. Without it (99 characters), the color and `var` stick together, the border is not valid, and only the green is left: 42,500 pixels change.
- Without the -100px, with `margin:50 75` (96 characters), body is only 100px high. Its two borders touch, the lower notch is gone, and 10,000 pixels change.
- With `margin:0-50` on body (99 characters), body moves up against the top of the frame and gets 100px higher. 15,000 pixels change.
- The background has to be in the rule of body. In the first rule (100 characters too), body paints a second layer of green in its box, and 12,500 pixels turn to `#6dda7a`.
- The see-through color has 4 digits. With `#A0E7A8`, the same picture takes 102 characters.
- `53q` is one character shorter than `50px`. With `50px`, the same picture takes 101 characters.
- The minus sign separates two values without a space: `75-100` and `50-50`. With a space in either of them, the same picture takes 101 characters.
- No space before the `#` of the border. With it, the same picture takes 101 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, a space is needed again before each minus sign, and the same picture takes 112 characters.
- The rule of body is nested. Written after the other one, as `}* *{`, it gives the same picture in 103 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 110 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge falls on the same pixel as on the target, and the red is identical. Only the green is slightly different: `rgb(160, 231, 168)` in my render, `rgb(161, 232, 167)` on the target, so one level out of 255 on each channel. With `#A1E8A7` in place of `#3C47`, no pixel differs.

The page must have no doctype. With one, the margins without a unit are ignored, and 70,700 pixels change. Writing the margins in `px` is not enough: html and body no longer fill the height, body is only 100px high, and 10,000 pixels change. The CSS Battle judge gives the official code a 100% match.
