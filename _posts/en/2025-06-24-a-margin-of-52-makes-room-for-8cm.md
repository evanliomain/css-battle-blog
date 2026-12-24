---
title: "A margin of -52 makes room for 8cm: two stepped shapes in 132 characters"
ref: 2025-06-24
permalink: /2025/06/24/a-margin-of-52-makes-room-for-8cm/
description: "How html and body share three shadows, and how a flip turns the second stepped shape over, in the June 24, 2025 CSS Battle target."
target: /assets/targets/2025-06-24.png
target_url: https://cssbattle.dev/play/7nlhjaKjtugzgYJHs0vU
colors: ["#f7bed9", "#ec007b"]
player: beo
chars: 132
score: 713.68
match: 100
code: |
   <style>*{background:#F7BED9;color:EC007B;margin:40 250 210-52;box-shadow:50vh 0,50px 50px,8cm 50px;*{margin:170 50-170-50;scale:1-1
---

The June 24 target shows two big magenta shapes on a pale pink background. Each one is a wide band, cut by a gap, with a step in the middle. The top one steps up, the bottom one steps down. Beo draws them with the same three shadows, once on html and once on body. body is then flipped upside down. The two boxes themselves can't be seen.

Use **Teaching colors** to tell the three shadows apart, and **Wide view** to see the two boxes, which start to the left of the canvas.

{% include animations/2025-06-24.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                        /* a character in body, nobody sees it */
<style>
* {                           /* html and body */
  background: #F7BED9;        /* the canvas */
  color: EC007B;              /* #ec007b, for the shadows */
  margin: 40 250 210-52;      /* html: 202 × 50px */
  box-shadow:
    50vh 0,                   /* 150px to the right: the step */
    50px 50px,                /* lower: the left part of the band */
    8cm 50px;                 /* lower, 302.36px to the right: the right part */
  * {                         /* body only */
    margin: 170 50-170-50;    /* 170px lower, 50px further left */
    scale: 1-1                /* upside down, with its shadows */
```

## How it works

### 1. Two boxes of the same size

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

The page has no doctype, so it is in quirks mode. There, margins without a unit are read as pixels, and html fills the height of the window minus its margins:

- width: 400 − 250 + 52 = 202px;
- height: 300 − 40 − 210 = 50px.

The nested `*` matches what is inside another element, so body and not html. It replaces the margins. `margin:170 50-170-50` moves body down by 170px and left by 50px. The opposite sides get the same numbers with the other sign, so body keeps the size of html.

| | x | y | size |
| --- | --- | --- | --- |
| html | -52 to 150 | 40 to 90 | 202 × 50px |
| body | -102 to 100 | 210 to 260 | 202 × 50px |

### 2. A shadow is not painted under its box

Each shadow has the size of its box, 202 × 50px. None of them has a color, so they take `color`. In quirks mode, `EC007B` works there without its `#`.

`50vh` is half the height of the canvas, 150px. The first shadow of html goes from x = 98 to x = 300. The browser never paints a shadow under its own box, so the first 52px are missing. What is left goes from x = 150 to x = 300, right next to the box. This is the step.

It is not the background of the box that hides those 52px. With a see-through body, no pixel changes.

### 3. Two shadows make the band

The two other shadows go down by 50px, just below the box:

| shadow of html | x | y |
| --- | --- | --- |
| `50vh 0` | 98 to 300, visible from 150 | 40 to 90 |
| `50px 50px` | -2 to 200 | 90 to 140 |
| `8cm 50px` | 250.36 to 452.36 | 90 to 140 |

The gap between the second shadow and the third one is the notch. The three shadows touch along y = 90, and they make one shape in two parts.

### 4. Why -52

`8cm` is 302.36px. For the right part of the band to start at x = 250, the box has to start close to 250 − 302 = -52. With a left margin of -52px, the shadow starts at x = 250.36.

The right edge of the box does not move: it only depends on the right margin. So the first two shadows still end at x = 300 and x = 200. The 2 extra pixels on the left are off the canvas for the second one, and under the box for the first one.

### 5. The same shadows, upside down

body also gets the three shadows. Without anything else, they draw the same shape as html, 50px further left. The band would be under body, from y = 260 to y = 310.

`scale:1-1` keeps the width and turns the height over. The flip is around the center of body, at y = 235. The box stays where it is, and everything painted with it is flipped:

| shadow of body | x | y, after the flip |
| --- | --- | --- |
| `50vh 0` | 48 to 250, visible from 100 | 210 to 260 |
| `50px 50px` | -52 to 150 | 160 to 210 |
| `8cm 50px` | 200.36 to 402.36 | 160 to 210 |

The band is now above the step.

### 6. The no-break space keeps html low

The first character is a no-break space (U+00A0). It counts as text, so body is not empty. I measured the page without it: body stays in the same place, but html is 220px high instead of 50px. Its shadows grow with it, and they cover a large part of the canvas.

A `<body>` tag in its place is not enough: html is 220px high too. It is the text that counts. An `x` gives the same picture as the no-break space: it is written at the left edge of body, off the canvas.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top step | 150 to 300 | 40 to 90 |
| top band | 0 to 200, 250 to 400 | 90 to 140 |
| bottom band | 0 to 150, 200 to 400 | 160 to 210 |
| bottom step | 100 to 250 | 210 to 260 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The first character is worth its place. Without it (131 characters), 39,100 pixels change. With an ordinary space (132 characters), the browser drops it, and the same number of pixels change.
- `8cm` is two characters shorter than `302px`. With `302px`, the code takes 134 characters.
- `-52` goes with `8cm`. With `-50` (132 characters too), the right parts start 2px too far, and 300 pixels change. With `-50` and `75vw`, which is exactly 300px, the code takes 133 characters.
- `50vh` is one character shorter than `150px`. The same picture takes 133 characters.
- The flip lets body reuse the shadows. With `box-shadow:50vh 0,50px -50px,8cm -50px` in place of `scale:1-1`, the same picture takes 161 characters.
- Without the flip (122 characters), the bottom band is under the step, partly off the canvas, and 31,500 pixels change.
- `scale:-1` is one character shorter, but it also swaps left and right. The shadows of body go left, and 22,500 pixels change.
- The color is written once, in `color`. Written in each shadow, the same picture takes 140 characters.
- No `#` in `color:EC007B`. With it, the same picture takes 133 characters. The one of the background has to stay: without it (131 characters), the declaration is ignored, the canvas is white, and 70,100 pixels change.
- The margins move body without a `translate`. With `margin:0;translate:-50px 170px`, the same picture takes 142 characters.
- The -170 matters as much as the 170. With `margin:170 50 0-50` (130 characters), body is only 18px high, html grows to 188px, and 41,000 pixels change.
- The second rule is nested in the first one. Written after it, as `* *{`, the same picture takes 134 characters.
- No space in `210-52` or in `1-1`: the minus sign is enough to start a new value. Each space would add one character, for the same picture.
- The margins have no unit. With `px`, the same picture takes 151 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 142 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 100 pixels differ from the target. They are in two columns, 1px wide and 50px high: x = 250 in the top band, and x = 200 in the bottom one. The right parts start 0.36px too late there, so these pixels are a mix of pink and magenta, `#f0459c`. With `302px` in place of `8cm`, no pixel differs.

If you copy the code, check that the first character is still a no-break space. The page must also have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 56,944 pixels change. Adding the `px` and the `#` is not enough: html and body no longer fill the height, they are only 18px high, and 32,000 pixels change. The CSS Battle judge gives the official code a 100% match.
