---
title: "Each half turn swaps the colors: two nested rectangles in 91 characters"
ref: 2025-05-11
permalink: /2025/05/11/each-half-turn-swaps-the-colors/
description: "How one conic gradient, on three nested boxes that each turn once more, draws the May 11, 2025 CSS Battle target."
target: /assets/targets/2025-05-11.png
target_url: https://cssbattle.dev/play/6or03xG5CFQ8e2DbGqe7
colors: ["#4c6b4f", "#f7ec7d"]
player: jrojko
chars: 91
score: 768.03
match: 100
code: |
  <p><style>*{*{margin:30;scale:-1}padding:30;background:conic-gradient(#F7EC7D 50%,#4C6B4F 0
---

The May 11 target is split in two halves, dark green on the left and pale yellow on the right. Two nested rectangles sit in the center. Each one swaps the two colors of what is around it. Juraj Rojko paints the same gradient on three boxes, html, body and p. body makes a half turn, p turns with it and then once more by itself, and the colors change sides each time.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2025-05-11.html lang=page.lang %}

## The code, spaced out

```css
<p>                       /* body > p, empty: the small rectangle */
<style>
* {                       /* html, body and p */
  * {                     /* body and p, not html */
    margin: 30;
    scale: -1             /* a half turn */
  }
  padding: 30;
  background: conic-gradient(
    #F7EC7D 50%,          /* yellow, on the right */
    #4C6B4F 0             /* green, on the left */
```

## How it works

### 1. Two rules, three boxes

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

`*` matches all of them. The nested `*` matches only what is inside another element: body and p, but not html. So the three boxes get the padding and the gradient, and only body and p get the margin and the `scale`.

### 2. A gradient with a clean cut

A conic gradient turns around the center of its box. It starts at the top and goes clockwise. `#F7EC7D 50%` keeps yellow for the first half turn, so the right half of the box is yellow.

The `0` of the green asks for a position before 50%. A color stop can't go back, so the browser moves it to 50%. Yellow and green change at the same point, with no fade. In my render, column 199 and column 200 only hold the two pure colors.

### 3. 60px further in, twice

Between the edge of html and the edge of body, there are 30px of padding (from html) and 30px of margin (from body). Between body and p, the same thing happens again.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 60 to 340 | 60 to 240 | 280 × 180px |
| p | 120 to 280 | 120 to 180 | 160 × 60px |

p is empty. Its height is only its own padding: 2 × 30 = 60px. From there, everything adds up to the height of the canvas: 60 + 2 × 60 + 2 × 60 = 300px.

These are also the edges I measure on the target.

### 4. The half turns add up

Without `scale`, the three gradients fall exactly on each other, because the three boxes have the same center. The picture is just two halves.

`scale:-1` flips a box horizontally and vertically. That is the same as a half turn. It also applies to everything inside the box:

| | own flip | flips in total | yellow side |
| --- | --- | --- | --- |
| html | none | 0 | right |
| body | 1 | 1 | left |
| p | 1 | 2 | right |

To check it, I reset the flip of p alone, with `p{scale:1`. p then only turns with body: it has the same colors on the same sides, and it disappears. 9,600 pixels change, which is all of p (160 × 60).

The boxes stay in place when they turn, because each one is centered in its parent.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient does everything. The code only has two colors, each written once.
- The conic gradient needs no direction. With `linear-gradient(90deg,#4C6B4F 50%,#F7EC7D 0`, the same picture takes 98 characters.
- `0` for the second color is two characters shorter than `50%`: the same picture takes 93 characters with it. With no position at all (89 characters), the green comes in slowly over the left half of each box, and 59,904 pixels change.
- `scale:-1` is a short half turn. With `rotate:180deg`, the same picture takes 96 characters.
- The rules are nested. Written side by side, `* *{margin:30;scale:-1}*{padding:30;…`, the same picture takes 93 characters.
- The nested rule comes first, and the gradient last. That way, its closing parenthesis can be left out. With the nested rule at the end, the same picture takes 92 characters.
- html has to stay out of the nested rule. With everything in a single `*{…}` (89 characters), html gets the margin and the flip too, and 58,800 pixels change.
- The 60px are split between padding and margin because the padding also sets the height of p. With `padding:60` and no margin (81 characters), p is 120px high instead of 60px, and 30,432 pixels change.
- `<p>` takes three characters. Without it (88 characters), the small rectangle is missing, and 9,600 pixels change.
- The margin and the padding have no unit: with no doctype, the page is in quirks mode, which reads them as pixels. With `px`, the same picture takes 95 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 101 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its yellow is mostly `#f8ec7e` instead of `#f7ec7d`, and its green `#4d6b51` instead of `#4c6b4f`. In my Chrome (version 159 when this was written), all 120,000 pixels differ from it, by 33 levels out of 255 at most. When I give each pixel of the target the closer of the two colors, no pixel differs: every edge is at the same place.

The page must have no doctype. With one, the margin and the padding without a unit are ignored, only the two halves of the canvas are left, and 40,800 pixels change. With a doctype and `px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
