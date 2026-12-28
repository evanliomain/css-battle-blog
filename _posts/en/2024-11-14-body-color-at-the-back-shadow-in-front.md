---
title: "body's color at the back, its shadow in front: a flattened pill in 122 characters"
ref: 2024-11-14
permalink: /2024/11/14/body-color-at-the-back-shadow-in-front/
description: "How html and body, with the same two shadows, draw the navy blue and green pill of the November 14, 2024 CSS Battle target."
target: /assets/targets/2024-11-14.png
target_url: https://cssbattle.dev/play/o5ZxpoDWLzhId4ZOViCM
colors: ["#fade8b", "#61a74e", "#243d83"]
player: selenit
chars: 122
score: 725.05
match: 100
code: |
  <style>*{box-shadow:0 0 0 2in#FADE8B,inset -5ch 0#61A74E;border-radius:2in;margin:60 90;*{background:#243D83;margin:30-500
---

The November 14 target shows a pill on a pale yellow background. Its left and right sides are round, but it is cut flat at the top and at the bottom. It is navy blue, with a green band on the right. Ilya Streltsyn draws it with html and body only, and gives them the same two shadows. The blue of body goes to the page, behind html. The shadow of body stays in front, and cuts the pill flat.

Use **Teaching colors** to tell the shadows of html and body apart, and **Wide view** to see how far body sticks out of the canvas.

{% include animations/2024-11-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html and body */
  box-shadow:
    0 0 0 2in#FADE8B,       /* 192px of yellow around the box */
    inset -5ch 0#61A74E;    /* 40px of green inside, on the right */
  border-radius: 2in;       /* more than enough for round ends */
  margin: 60 90;            /* html: 220 × 180px */
  * {                       /* body only */
    background: #243D83;    /* goes to the whole page */
    margin: 30-500          /* 1220 × 120px */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. The `<style>` tag goes in head, which is not displayed. Two boxes are left: html, and body inside it.

The first `*` matches both. The nested `*` matches what is inside another element, so body but not html. Its margin comes later, so it wins on body.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read in pixels. html fills the height of the window minus its margins, and body fills html minus its own margins.

- html: 400 − 2 × 90 = 220px wide, 300 − 2 × 60 = 180px high;
- body: 220 + 2 × 500 = 1220px wide, 180 − 2 × 30 = 120px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 310 | 60 to 240 | 220 × 180px |
| body | -410 to 810 | 90 to 210 | 1220 × 120px |

### 2. A radius that is too big

`2in` is 2 × 96 = 192px. Two corners of 192px don't fit in a height of 180px, so the browser cuts the radius down to half the height: 90px for html, 60px for body. Both boxes are pills.

### 3. The blue goes to the back

html has no background. In that case, the background of body is painted on the whole page, behind everything, and no longer in body's box. body becomes see-through, and html shows through it.

This is what makes the picture possible. With a white background on html, the blue stays in body's box, over html. It fills the whole width between y = 90 and y = 210, and 28,290 pixels change.

### 4. html draws the pill

The first shadow has no offset and no blur, only a spread of 192px. It covers the whole canvas in yellow. But an outer shadow is never painted under its own box. It leaves a hole in the shape of html, and the blue page shows through it.

The second shadow is `inset`: it is painted inside the box. With no offset, it would not show. `-5ch` moves it to the left, and it uncovers a green band on the right. `5ch` is five times the width of a 0. In my Chrome, that is 5 × 8 = 40px.

The blue that is left is 220 − 40 = 180px wide, and html is 180px high. It is exactly a disc. Its center is at (180, 150), and the right side of the pill is the same arc, 40px further.

### 5. body cuts it flat

body has the same yellow shadow, and it is painted after html. It covers everything above y = 90 and below y = 210. The top and the bottom of the pill disappear under it: without the shadows of body, 8,128 pixels change.

Between y = 90 and y = 210, it is the other way round. That is body's own box, so its shadow has a hole there. The yellow on both sides of the pill comes from html. When I paint html's yellow shadow red, only this strip turns red, over 23,497 pixels.

### 6. The ends of body stay out of sight

body has round ends and a green band too. With -500px on each side, they are far from the canvas: the left end starts at x = -410, and the green band ends at x = 810. On the canvas, there is only the middle of body, which is see-through.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| whole pill | 90 to 310 | 90 to 210 |
| blue, in the middle row | 90 to 270 | |
| green, in the middle row | 270 to 310 | |

The three arcs have a radius of 90px. The ones of the blue are centered on (180, 150), and the one of the green on (220, 150).

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows does the work for two boxes. With the list on html, and only the yellow shadow written again on body, the same picture takes 150 characters.
- The first selector has to be `*`. With `&{` instead of `*{` (122 characters too), only html gets the shadows. The pill is not cut, and 8,128 pixels change.
- The background has to be on body only. Moved into the first rule (122 characters too), html gets it as well. It takes the page, body paints its own box, and 28,290 pixels change.
- `5ch` is one character shorter than `40px` or `10vw`. Each of these gives the same picture in 123 characters. `9vw` is as short, but it is 36px, and 602 pixels change.
- `2in` is a big length in three characters. With `192px` for the spread, or for the radius, the same picture takes 124 characters. `90px` is enough for the radius, but it gives the same picture in 123 characters.
- The spread can't be `1in`, which is as short. Near y = 90 and y = 210, the yellow of html stops just before the left and right edges of the canvas, and 133 pixels turn blue there.
- `border-radius:50%` is as long, but the sides become halves of an ellipse, and 1,915 pixels change. Without any radius (104 characters), they are straight, and 2,845 pixels change.
- The -500px need their three digits. With `30-99` (121 characters), the green band of body comes into the canvas, and 4,685 pixels change.
- The 30px set the height of the cut. With `0-500` (121 characters), body is as high as html, and 8,128 pixels change.
- The rule of body is nested. With `}* *{` in place of `;*{`, the same picture takes 124 characters.
- The margins have no unit. With `px`, a space has to come back before the minus sign, and the same picture takes 131 characters.
- No space before a `#`, and none before the minus sign of `30-500`. Each of these three spaces gives the same picture in 123 characters.
- The space after `inset` has to stay. With `inset-5ch` (121 characters), the whole `box-shadow` is ignored, and 100,290 pixels change.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 132 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 432 pixels differ from the target. All of them are on the three arcs, less than 1px away from the curve. The straight edges and the colors are identical.

`5ch` depends on the font. In my Chrome, the default font is Times, 16px. With Arial on the page, the green band gets wider, and 654 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 61,557 pixels change. Adding `px` is not enough: html is only 30px high, body has no height left, and 32,000 pixels change. The CSS Battle judge gives the official code a 100% match.
