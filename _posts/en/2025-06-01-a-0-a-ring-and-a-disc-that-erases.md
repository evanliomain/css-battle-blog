---
title: "A 0, a ring and a disc that erases: a white 9 in 123 characters"
ref: 2025-06-01
permalink: /2025/06/01/a-0-a-ring-and-a-disc-that-erases/
description: "How the same two shadows on html and body draw a 0, a ring and a violet disc that erases one bar, and make the 9 of the June 1, 2025 CSS Battle target."
target: /assets/targets/2025-06-01.png
target_url: https://cssbattle.dev/play/rAF4Ler2ROggUKcCH38k
colors: ["#9076d8", "#ffffff"]
player: h_blierzt
chars: 123
score: 723.86
match: 100
code: |
  <stylE>*{border-radius:6in;margin:80 170;box-shadow:0 0 0 32q#fff,-48q -36q 0 4pc#9076D8;*{background:#9076D8;margin:0 0 80
---

The June 1 target shows a big white 9 on a violet background, with a stroke 30px thick. H_Bliertz draws it with html and body, and one rule that gives both of them the same two shadows. The white shadow of html draws a 0, the one of body draws a ring on its top half. The violet shadow of body is a big disc that erases the left bar of the 0, just under the ring.

Use **Teaching colors** to tell the four shadows apart. In the real colors, two of them can't be seen on the background.

{% include animations/2025-06-01.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html, then body */
  border-radius: 6in;           /* as round as the box allows */
  margin: 80 170;               /* html: 60 × 140px */
  box-shadow:
    0 0 0 32q#fff,              /* white, 30.24px all around */
    -48q -36q 0 4pc#9076D8;     /* violet, up and to the left, 64px larger */
  * {                           /* body */
    background: #9076D8;        /* goes to the canvas */
    margin: 0 0 80              /* 60 × 60px, at the top of html */
```

## How it works

### 1. Two boxes from two rules

The browser adds html, head and body. The `<style>` tag is in head, and neither of them is displayed, so two boxes are left. The capital E of `<stylE>` changes nothing: with `<style>`, no pixel changes in my Chrome.

`*` matches html and body. The nested `*` only matches elements inside another one, so body gets its margin and html doesn't.

| | x | y | size |
| --- | --- | --- | --- |
| html | 170 to 230 | 80 to 220 | 60 × 140px |
| body | 170 to 230 | 80 to 140 | 60 × 60px |

170px on each side leave 400 − 2 × 170 = 60px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 80 = 140px. body does the same inside html: 140 − 80 = 60px.

### 2. A pill and a disc

`6in` is 576px, far too much for boxes 60px wide. The browser scales the radius down until it fits, here to 30px, half the width. html gets two round ends and straight sides. body is a square, so it becomes a disc.

### 3. The white shadow draws a 0 and a ring

`0 0 0 32q#fff` has no offset and no blur, only a spread: it grows by 30.24px on every side. An outer shadow is never painted inside its own box, so each box leaves a hole. Around html, that gives a 0. Around body, it gives a ring.

body is painted after html. Its ring covers the top of the 0 exactly. Its bottom crosses the hole of the 0 and closes the loop of the 9.

One thing is left to do: the 0 has a bar on the left that the 9 doesn't have.

### 4. The violet disc erases a bar

`4pc` is 64px. Around body, the second shadow is a disc of 60 + 2 × 64 = 188px. `-48q -36q` moves it by 45.35px to the left and 34.02px up.

The order does the rest:

- in a `box-shadow` list, the first shadow is on top, so the disc goes under the white ring;
- the disc belongs to body, so it goes over the 0 of html.

The disc erases the left bar down to the tail. It also passes over the right bar, but only where the ring covers it.

### 5. A cut that is almost flat

On the target, the tail goes from x = 140 to x = 170, and its end is flat, at y = 170. The disc cuts it with a curve. Its center is at (154.65, 75.98) and its radius is 94px. Its lowest point is at x = 154.65, almost in the middle of the tail, and at y = 75.98 + 94 = 169.98. On both sides of the tail, the edge of the disc is less than 1.3px higher.

### 6. Violet on violet

Only body has a background. html has none, so the background of body goes to the whole canvas. You see this canvas in the hole of the ring and in the one of the tail. With `pink` as the background, both holes turn pink.

html has the violet shadow too. It is under the 0 of html, and it has the color of the canvas, so it doesn't show.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| outside of the 9 | 140 to 260 | 50 to 250 |
| hole of the ring | 170 to 230 | 80 to 140 |
| right bar | 230 to 260 | from y = 110 down to the curve |
| end of the tail | 140 to 170 | 170 |
| lowest point of the inner curve | | 220 |

## Golf notes

Below, I compare each variant with my render of the official code. I don't count the pixels that differ by a single color level out of 255, which is too little to see. "The same picture" means that no other pixel changes.

- One `box-shadow` for two boxes. With the white shadow in the first rule, and both shadows written again in the rule of body, the same picture takes 148 characters.
- Swapping the two shadows costs nothing, but only one order works. With the violet first (123 characters too), it covers the white, and 11,076 pixels change.
- Without the violet shadow (100 characters), the left bar comes back, and 1,037 pixels change.
- Both offsets are needed. With `0` in place of `-48q` (120 characters), the disc erases the right bar as much as the left one, and 852 pixels change. With `0` in place of `-36q` (120 characters), it goes too low, and 1,140 pixels change.
- `4pc` is one character shorter than `64px`, for the same length.
- `32q` is one character shorter than `30px`, and 0.24px longer. With `30px` (124 characters), 767 pixels change, all on the edges.
- `-48q` and `-36q` are one character shorter than `-45px` and `-34px`. With `-45px`, 30 pixels change. With `-34px`, the picture is the same.
- `6in` only has to be large enough. `30px` gives the same picture in 124 characters. `50%` is as short as `6in`, but it turns the pill of html into an ellipse, and 2,581 pixels change.
- The second rule is nested. Written after the first one, as `* *{`, the same picture takes 125 characters.
- `margin:0 0 80` gives the height of body. With `margin:0;height:60`, the same picture takes 128 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 129 characters.
- No space before the `#` of the two shadows. With these spaces, the same picture takes 125 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,024 pixels differ from the target by more than one color level. All of them are less than 1.5px away from an edge. Two things stand out:

- the end of the tail is slightly hollow, where the target is flat;
- the outside of the 9 is 0.24px too large on each side, so its straight edges are slightly blurred.

The page must have no doctype. With one, the margins without a unit are ignored, and 30,924 pixels change. Adding `px` is not enough: html is only 80px high, body has no height, and 12,262 pixels change. The CSS Battle judge gives the official code a 100% match.
