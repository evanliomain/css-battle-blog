---
title: "One shadow, two boxes, one window: a tower in 88 characters"
ref: 2025-02-15
permalink: /2025/02/15/one-shadow-two-boxes-one-window/
description: "How a single box-shadow, painted around html and around body, draws the tower, its base and its window in the February 15, 2025 CSS Battle target."
target: /assets/targets/2025-02-15.png
target_url: https://cssbattle.dev/play/smUEpUgMOlL7PcabdUtf
colors: ["#fade8b", "#61a74e"]
player: selenit
chars: 88
score: 772.9
match: 100
code: |
  <style>*{background:#FADE8B;margin:169 45%;box-shadow:0-79q 0 5em#61A74E;*{margin:200-20
---

The February 15 target shows a green tower on a pale yellow background. It stands on a wider base, which goes down to the bottom edge. A small rectangle is cut out just above the base: I call it the window. Ilya Streltsyn writes one `box-shadow` for html and for body. Around html it makes the tower, with a hole in the middle. Around body, it makes the base, and closes the bottom of the hole.

Use **Teaching colors** to tell the two shadows apart, and **Wide view** to see body, which is below the canvas.

{% include animations/2025-02-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                  /* html and body */
  background: #FADE8B;               /* html's goes to the whole canvas */
  margin: 169 45%;                   /* html: 40px wide, from y = 169 */
  box-shadow: 0-79q 0 5em#61A74E;    /* 74.65px up, no blur, 80px bigger on each side */
  * {                                /* body only */
    margin: 200-20                   /* 200px below the top of html, 80px wide */
```

## How it works

### 1. Two narrow boxes

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left: html, and body inside it. The first `*` matches both. The nested `*` matches what is inside another element: of the two boxes, only body. It has the same specificity as the first rule, but it comes later, so its margin wins.

For html, `45%` of 400px is 180px on each side. The width left is 400 − 2 × 180 = 40px. For body, the margin of -20px on each side adds to the width: 40 + 2 × 20 = 80px.

body is empty, so its height is 0. Its top and bottom margins collapse into one, of 200px. They do not collapse with the margin of html: they stay inside it, and give it a height of 200px. body ends up at the very bottom of html, at 169 + 200 = 369px. This is below the canvas.

| | x | y | size |
| --- | --- | --- | --- |
| html | 180 to 220 | 169 to 369 | 40 × 200px |
| body | 160 to 240 | 369 | 80 × 0px |

### 2. One shadow for both

`0-79q 0 5em#61A74E` reads like this:

- `0`: no shift to the side;
- `-79q`: 74.65px up (1q is a quarter of a millimeter, 0.945px);
- `0`: no blur;
- `5em`: a spread of 80px, so the shadow sticks out by 80px on every side.

A box with no height can have a shadow too: with the spread, the one of body is 0 + 2 × 80 = 160px high.

| | x | y | size |
| --- | --- | --- | --- |
| shadow of html | 100 to 300 | 14.35 to 374.35 | 200 × 360px |
| shadow of body | 80 to 320 | 214.35 to 374.35 | 240 × 160px |

The first one is the tower, the second one is the base. The 200px between their tops are the top margin of body. The base sticks out by 20px on each side: this is the -20.

### 3. The hole in the tower

An outer shadow is never painted under its own box, even when the box is see-through. The shadow of html moves up, but the hole stays where html is: 40px wide, from y = 169 to y = 369.

What shows in the hole is the canvas. The background of html goes to the whole canvas, and body, with no height, has nothing to paint. Without the `background`, the hole turns white, like the rest of the page.

### 4. body closes the bottom

body is painted after html, so its shadow goes over the hole. It starts at y = 214.35: what is left of the hole is a window of 40 × 45.35px, from y = 169 to y = 214.35. The shadow of body has a hole too, in theory, but its box has no height.

Without the shadow of body, the hole goes down to the bottom of the canvas, the base is as narrow as the tower, and 7,040 pixels change.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| tower | 100 to 300 | 14 to 214 | 200 × 200px |
| window | 180 to 220 | 169 to 214 | 40 × 45px |
| base | 80 to 320 | 214 to 300 | 240 × 86px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadow is written once, on `*`. With the shadow written again for body, and `&` in place of the first `*`, the same picture takes 118 characters.
- `79q` is one character shorter than `75px`. With `75px` (89 characters), the edges are exactly at y = 14 and y = 214. With `79q`, they are 0.35px lower, and 440 pixels change color between the two. 79 is the closest whole number: `80q` moves the edges up to 13.41 and 213.41.
- `5em` is 5 × 16 = 80px in my Chrome. With `80px`, the same picture takes 89 characters.
- The second `*` is shorter than `body`: with `body`, the same picture takes 91 characters. With the two rules side by side, `*{` and `* *{`, it takes 90.
- The nested rule has to come last. Placed first (88 characters too), it loses, and body keeps the margins of the first rule: it is only 4px wide, at y = 338. The base disappears, the window is shorter, and 5,004 pixels change.
- `margin:200-20` holds two values. After a number, a minus sign starts a new one, so no space is needed. It works the same way in `0-79q`, and the `#` can touch `5em`. With these three spaces, the same picture takes 91 characters.
- Without the -20, in `margin:200 0` (87 characters), the base is as wide as the tower, and 3,440 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 95 characters, and a space has to come back. In `200px-20px`, the browser reads a single number, with an unknown unit: the margin is ignored.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 98 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the top of the tower and the top of the base fall between two pixels. In the rows y = 14 and y = 214, 280 pixels are a mix of green and yellow. The target is a JPEG image, so its colors are not perfectly flat either: 1,389 pixels differ from my render by more than 8 levels on a channel, 57 at most, all of them less than 6px from an edge. If I replace each pixel with the nearest of the two colors, in both images, no pixel differs.

The page must have no doctype. With one, the margins without a unit are ignored, html takes the full width, and 64,440 pixels change. With `px` on the margins, the doctype changes nothing.

Hide the scrollbars: the page is 538px high, so it can scroll. In a page 385px wide, as with a 15px scrollbar, 45% is only 173.25px, and the tower is 198.5px wide. The CSS Battle judge gives the official code a 100% match.
