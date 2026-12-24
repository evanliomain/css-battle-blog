---
title: "The middle of a shadow, painted green: three navy pieces in 102 characters"
ref: 2025-07-01
permalink: /2025/07/01/the-middle-of-a-shadow-painted-green/
description: "How html and body share one shadow, and how the background of body cuts the first one into two half-discs, in the July 1, 2025 CSS Battle target."
target: /assets/targets/2025-07-01.png
target_url: https://cssbattle.dev/play/EcElU81kiG5yf5xLUxlX
colors: ["#51a498", "#21384d"]
player: jrojko
chars: 102
score: 751.31
match: 100
code: |
   <style>*{margin:40-80;background:#51A498;box-shadow:5pc 0#113b}&{margin:50 70%30 40;border-radius:42q
---

The July 1 target shows three dark navy shapes on a sea-green background: a half-disc at the top, a rectangle on the right, and a second half-disc of the same size at the bottom, turned downwards. The rectangle only touches each half-disc at a corner. Juraj Rojko draws them with two boxes, html and body, and one shadow written once for both. The shadow of html is a tall shape with round ends. The background of body, in the color of the canvas, paints over its middle, and only the two ends are left. The shadow of body is the rectangle.

Use **Teaching colors** to tell the two shadows and the background of body apart, and **Wide view** to see where the two boxes really are.

{% include animations/2025-07-01.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                        /* a line of text in body, invisible */
<style>
* {                           /* html and body */
  margin: 40-80;              /* only body keeps it: 240 × 140px */
  background: #51A498;        /* the canvas, and the color that hides */
  box-shadow: 5pc 0#113b      /* 80px to the right, translucent */
}
& {                           /* html */
  margin: 50 70%30 40;        /* 80 × 220px */
  border-radius: 42q          /* 39.69px */
```

## How it works

### 1. Two boxes, two margins

The browser adds html, head and body. The first character of the code is a no-break space (U+00A0). It counts as text, so it opens body, and the `<style>` tag ends up in body too. In my Chrome, this invisible line starts at the left edge of body, off the canvas. head and style are not displayed, so two boxes are left: html, and body inside it.

`*` matches both. `&`, outside any other rule, matches html only. Both selectors have a specificity of 0, so the last rule wins: html takes the margin of `&`, and body keeps the one of `*`.

| | x | y | size |
| --- | --- | --- | --- |
| html | 40 to 120 | 50 to 270 | 80 × 220px |
| body | -40 to 200 | 90 to 230 | 240 × 140px |

For html, `70%` is 70% of the 400px of the canvas: 280px. That leaves 400 − 40 − 280 = 80px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 50 − 30 = 220px.

body fills html, minus its own margins: 220 − 2 × 40 = 140px high. On the sides, its margins are negative, so they add up: 80 + 2 × 80 = 240px wide.

### 2. The shadow of html

`5pc` is 5 × 16 = 80px. The shadow has the size of html, with no blur, and moves by exactly the width of the box. It goes from x = 120 to x = 200, right next to html.

html itself can't be seen: its background goes to the whole canvas.

A q is a quarter of a millimeter, 0.945px, so `42q` is 39.69px. Two corners take 2 × 39.69 = 79.38px on a side of 80px. They fit, and the browser doesn't reduce them. The shadow follows the round corners of its box, so its two ends are almost exact half-discs.

### 3. The background of body cuts it

body is painted after html and its shadow. Its background has the color of the canvas, and it covers x = -40 to x = 200, from y = 90 to y = 230. That hides the middle of the shadow of html, 80 × 140px. What is left is 40px at the top and 40px at the bottom: the two half-discs.

With no background on body, those 80 × 140 = 11,200 pixels turn navy.

### 4. The shadow of body

body has the same shadow, but no round corners: `border-radius` is in the rule of html. The shadow is 240 × 140px, 80px to the right, from x = 40 to x = 280.

A shadow is never painted under its own box, so nothing is drawn before x = 200. The last 80px are left, from x = 200 to x = 280. That is the rectangle.

### 5. A blue mixed with the green

`#113b` has four digits. The first three are the color, `#113`, and the last one is the opacity: `b` is 73%. Over the green `#51a498`, my Chrome paints `#21384d`.

Two translucent shadows would make a darker blue where they overlap. Here they never do: the one of html stops at x = 200, and the visible part of the one of body starts there. The three pieces have the same color.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top half-disc | 120 to 200 | 50 to 90 | 80 × 40px |
| rectangle | 200 to 280 | 90 to 230 | 80 × 140px |
| bottom half-disc | 120 to 200 | 230 to 270 | 80 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadow and the background are written once, on `*`, for the two boxes. With the shadow on html only (102 characters too), the rectangle disappears, and 11,200 pixels change.
- html gets the margin of `*` first, then loses it. That is shorter than keeping it away from html: with the `40-80` margin moved to a `*` rule nested in `&`, the same picture takes 104 characters.
- The order of the two rules matters. With `&` first (102 characters too), html takes the margin of `*` and is 560px wide. The canvas is all green, and 16,374 pixels change.
- The radius stays out of `*`. Moved there (102 characters too), body gets round corners as well, and 1,524 pixels change.
- `&` is three characters shorter than `html`. With `html`, the same picture takes 105 characters.
- `42q` is one character shorter than `40px`. With `40px` (103 characters), 316 pixels change, all on the edges of the two half-discs.
- `#113b` is two characters shorter than the opaque color `#21384d`. With that one (104 characters), 250 pixels change on the edges of the half-discs, by 2 levels out of 255 at most.
- `5pc` is one character shorter than `80px`. With `80px`, the same picture takes 103 characters.
- `70%` needs no space after it. With `280`, which needs one, the same picture takes 103 characters.
- No space either in `40-80` or in `0#113b`: the minus sign and the `#` are enough to start a new value. With a space in these two places and one after `70%`, the same picture takes 105 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 113 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 111 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are in the right place, but the colors are not exactly those of the target image, which is a JPEG. Its green is mostly `#51a49a` and its navy mostly `#23384b`, a few levels away from the ones I get. Because of that, every pixel differs by at least one level. If I only count the differences of more than 32 levels out of 255, 65 pixels are left, all less than 1px away from the curves of the half-discs.

If you copy the code, check that the first character is still a no-break space. The page must also have no doctype. With one, the margins without a unit are ignored, and 16,651 pixels change. Adding the `px` is not enough: html and body no longer fill the height, html is only 98px high, body 18px, and 14,936 pixels change. The CSS Battle judge gives the official code a 100% match.
