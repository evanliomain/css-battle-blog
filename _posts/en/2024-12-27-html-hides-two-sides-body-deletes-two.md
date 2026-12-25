---
title: "html hides two sides, body deletes two: a hash in 96 characters"
ref: 2024-12-27
permalink: /2024/12/27/html-hides-two-sides-body-deletes-two/
description: "How one border on html and body draws the hash sign of the December 27, 2024 CSS Battle target, once each box has lost the two sides it does not need."
target: /assets/targets/2024-12-27.png
target_url: https://cssbattle.dev/play/iWzEiLip5ozZrISDufHI
colors: ["#61a74e", "#eff8fe"]
player: ludvig
chars: 96
score: 760.21
match: 100
code: |
  <STYLE>*{border:5ch solid#EFF8FE;margin:70-40;*{margin:-80 120;background:#61A74E;border-block:0
---

The December 27 target shows a bluish white hash sign on a green background. Two horizontal bars cross the whole canvas, and two shorter vertical bars cross them. Ludvig gives the same border to html and to body. A border has four sides, and each box only needs two of them. html pushes its left and right sides off the canvas. body deletes its top and bottom ones. What is left is the hash.

Use **Teaching colors** to tell the two boxes apart, and **Wide view** to see the two sides that html hides.

{% include animations/2024-12-27.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {                            /* html, and body too */
  border: 5ch solid#EFF8FE;    /* 40px in my Chrome, on four sides */
  margin: 70-40;               /* html: 480 × 160px */
  * {                          /* body */
    margin: -80 120;           /* 160 × 240px, sticks out of html */
    background: #61A74E;       /* goes to the whole canvas */
    border-block: 0            /* no top, no bottom */
```

## How it works

### 1. Two boxes, one border

The first `*` matches every element: html, head, body and the `<STYLE>` tag. The nested `*` only matches what is inside another element, so not html. head and `<STYLE>` are not displayed. Two boxes are left, html and body.

body gets both rules. Where they disagree, the nested one comes last and wins.

| | html | body |
| --- | --- | --- |
| margin, top and bottom | 70px | -80px |
| margin, left and right | -40px | 120px |
| border, top and bottom | 40px | none |
| border, left and right | 40px | 40px |
| background | none | `#61A74E` |

`5ch` is five times the width of a 0. In my Chrome, that is 5 × 8 = 40px.

### 2. html hides two sides

The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins. That is 300 − 2 × 70 = 160px, from y = 70 to y = 230. Its top and bottom sides are the two horizontal bars.

On the left and on the right, the margin is -40px. A negative margin makes the box wider: 400 + 2 × 40 = 480px, from x = -40 to x = 440. 40px is also the thickness of the border. So the left and right sides end up just outside the canvas, and nothing of them shows.

### 3. body deletes two sides

`border-block:0` removes the top and bottom sides of body. The left and right ones stay: they are the two vertical bars.

The inside of html is 480 − 2 × 40 = 400px wide, exactly the canvas. So the 120px margins of body count from the edges of the canvas: body goes from x = 120 to x = 280.

In quirks mode, body fills the height of html, minus its own margins. The inside of html is 160 − 2 × 40 = 80px high, from y = 110 to y = 190. The margins of -80px add up: 80 + 2 × 80 = 240px. body goes from y = 30 to y = 270, 40px past html at the top and at the bottom.

| | x | y | size |
| --- | --- | --- | --- |
| html | -40 to 440 | 70 to 230 | 480 × 160px |
| body | 120 to 280 | 30 to 270 | 160 × 240px |

### 4. A background that hides nothing

body is painted over html, and it has a green background. The horizontal bars of html still show between the two vertical bars.

That is because html has no background. The browser then takes the one of body for the whole canvas, and doesn't paint it again in the box of body. The green goes behind everything.

With the background on html too, body keeps its own. It then hides the two horizontal bars from x = 160 to x = 240, and 6,400 pixels change: 2 × 80 × 40.

### 5. On the target

| | x | y | size |
| --- | --- | --- | --- |
| horizontal bars | 0 to 400 | 70 to 110, 190 to 230 | 400 × 40px each |
| vertical bars | 120 to 160, 240 to 280 | 30 to 270 | 40 × 240px each |

The bars cross in four squares of 40 × 40px. There, the border of body is painted over the one of html, in the same color.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once. With `border-block` on html and `border-inline` on body, the color is there twice, and the same picture takes 117 characters.
- Hiding the sides of html costs one character: `margin:70-40` instead of `margin:70 0`. With `70 0` (95 characters), the two sides come back on the canvas. body is then only 80px wide, its two sides touch, and 32,000 pixels change.
- Deleting them costs more. With `border-inline:0` and `margin:70 0` in a rule for html only, the same picture takes 113 characters.
- body can't hide its top and bottom sides off the canvas, because its bars stop at y = 30 and y = 270. Without `border-block:0` (81 characters), these two sides close the gap between the vertical bars, and 6,400 pixels change.
- `border-block:0` is shorter than `border-width:0 5ch`: with that one, the same picture takes 100 characters.
- The background has to be in the rule of body. In the first rule (96 characters too), body hides a part of the bars. Adding `background:0` on body brings them back, but the same picture then takes 109 characters.
- The -80px make the ends of the hash. With `margin:0 120` (94 characters), body stops at the inner edges of the horizontal bars, the four ends of the vertical bars are missing, and 6,400 pixels change.
- `5ch` is one character shorter than `40px` or `10vw`. Each of these gives the same picture in 97 characters.
- `solid#EFF8FE` and `70-40` need no space. With one, the same picture takes 97 characters each time.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 105 characters. That is four units, plus a space: `70px-40px` is not valid.
- The rule of body is nested. With `}*>*{` in place of `;*{`, the same picture takes 98 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 106 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target.

`5ch` depends on the default font. In my Chrome it is Times, 16px. With Arial on html, the border is 44px thick, and 7,232 pixels change. With a font size of 20px, it is 50px thick, and 16,400 pixels change.

html ends at x = 440, so the page can scroll by 40px to the right. My renders hide the scroll bars. If your browser shows one that takes some height, the picture changes: with a 15px bar, the second horizontal bar moves up by 15px, and the vertical bars stop at y = 255.

The page must have no doctype. With one, the margins without a unit are ignored, and 57,920 pixels change. Adding `px` is not enough: html and body no longer fill the height, the vertical bars are gone, and 38,400 pixels change. With a height of 80px on html and of 240px on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
