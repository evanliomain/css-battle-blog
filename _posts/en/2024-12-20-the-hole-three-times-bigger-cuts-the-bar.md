---
title: "The hole, three times bigger, cuts the bar: a power button in 102 characters"
ref: 2024-12-20
permalink: /2024/12/20/the-hole-three-times-bigger-cuts-the-bar/
description: "How one radial gradient, read at two zooms, draws the ring and the upright bar of the December 20, 2024 CSS Battle target."
target: /assets/targets/2024-12-20.png
target_url: https://cssbattle.dev/play/IuWJ0gm5roA8joqogHp6
colors: ["#3f4869", "#61a74e"]
player: eguiluz
chars: 102
score: 751.31
match: 100
code: |
  <style>*{*{zoom:3;margin:-110 61.6 60q}background:radial-gradient(1Q,#3f4869 53Q,#61a74e 0 5pc,#3f4869
---

The December 20 target looks like a power button: a green ring on a slate blue background, and an upright bar that crosses the top of the ring and goes down into the hole. David Eguiluz draws the ring on html and the bar on body, with a single gradient for both. On body, everything is three times bigger. The hole of the ring becomes so wide that its edge looks flat, and it cuts the top of the bar.

Use **Teaching colors** to tell html from body, and **Wide view** to see the part of body above the canvas.

{% include animations/2024-12-20.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html and body */
  * {                       /* body only */
    zoom: 3;                /* every length × 3, the gradient too */
    margin: -110 61.6 60q   /* top -330px, sides 184.8px, bottom 170.1px */
  }
  background:
    radial-gradient(
      1Q,                   /* a circle */
      #3f4869 53Q,          /* slate up to 50.1px, or 150.2 on body */
      #61a74e 0 5pc,        /* green up to 80px, or 240 on body */
      #3f4869               /* slate beyond */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both. The second one is nested in it, so it only matches what is inside another element: of the two boxes, that is body.

The nested rule comes first, and the background after it. A declaration can follow a nested rule: it still belongs to the outer rule, so html and body both get it.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given. Here is what I read:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 184.8 to 215.2 | -330 to 129.9 | 30.4 × 459.9px |

### 2. A ring on html

A `Q` is a quarter of a millimeter, 0.945px, and a `pc` is 16px. The gradient is slate up to `53Q`, or 50.1px, green up to `5pc`, or 80px, then slate again. Its center is the one of the canvas, at (200, 150).

`1Q` is the radius of the gradient, but the ring is much larger: positions in Q or pc can go past it. Here, it only does two things:

- a single length asks for a circle, not an ellipse;
- the last slate has no position, so it would be at the end of the radius, 0.945px. It can't come before the green, so the browser moves it to 80px. Green stops there and slate starts there, with no fade.

### 3. Everything is tripled on body

`zoom:3` multiplies every length of body by 3, those of its margins and those of its background:

| | written | on screen |
| --- | --- | --- |
| top margin | -110 | -330px |
| side margins | 61.6 | 184.8px |
| bottom margin | 60q | 170.1px |
| hole | 53Q | 150.2px |
| edge of the ring | 5pc | 240px |

body starts 330px above the canvas and stops 170.1px above its bottom, at y = 129.9. The gradient is centered on body, so its center is at y = -100, far above the canvas.

### 4. A long strip, green at both ends

body is 30px wide, and its ring is 480px wide. body only shows a narrow strip of it, right through the center:

| y | color |
| --- | --- |
| -330 to -250 | green, off the canvas |
| -250 to 50 | slate |
| 50 to 130 | green: the bar |

The strip is the same at the top and at the bottom. So there is a second bar, but it stays above the canvas.

### 5. The hole cuts the top, the box cuts the bottom

The top of the bar is the edge of the hole: −100 + 150.2 = 50.2. It is an arc of a circle, but with a radius of 150px, it is almost flat over 30px. I enlarged my render 8 times to see it: the edge is at y = 49.4 on the sides and at y = 50.1 in the middle. At normal size, this does not show: in my render, the bar starts at y = 50 over its whole width.

The bottom of the bar is the bottom of body. The ring of body would go down to y = 140, but the box ends 10px before. So the outer edge of this ring never shows: with red in place of the last slate, on body only, no pixel changes.

This also tells what each margin does. The bottom one sets the bottom of the bar. The top one sets its top, but from afar: when body gets taller or shorter, its center only moves by half. With -109 in place of -110, body starts 3px lower, and the bar starts 1.5px lower.

### 6. Slate on slate

Above the bar, body is slate, from y = 0 to y = 50. The ring of html only starts at y = 70, so body only covers slate there. With a see-through color in place of the slate of body, no pixel changes.

The bar crosses the ring of html, green on green. It sticks out by 20px at the top, and it goes 30px down into the hole.

### 7. On the target

| | x | y |
| --- | --- | --- |
| ring, outside | 120 to 280 | 70 to 230 |
| ring, inside | 150 to 250 | 100 to 200 |
| bar | 185 to 215 | 50 to 130 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The zoom saves a second background. With `margin:50 185 170;background:#61a74e` on body, the same picture takes 112 characters.
- Without the zoom, and with margins of the same size on screen, `-330 185 170` (94 characters), the ring of body stays above the canvas. body is all slate there, and it cuts the ring of html: 2,400 pixels change, the whole area of the bar.
- Still without the zoom, `-130 185 170` (94 characters) puts the green of body at y = 50. But it stops at y = 80, and its top is visibly curved. 1,532 pixels change.
- With `zoom:2;margin:-115 92.5 85` (101 characters), the bar starts at the right place, but the ring of body stops at y = 110, before the bottom of the box. 612 pixels change.
- `60q` is one character shorter than `56.7`, which gives the same picture. With `57` (101 characters), the bar loses its last row, and 44 pixels change.
- With `62` on the sides (100 characters), the bar is only 28px wide, and 98 pixels change. With `61`, it is 34px wide, and 202 pixels change.
- The nested rule comes first, so its `}` is enough. At the end, it needs `);` before it, and the same picture takes 103 characters.
- The rules are nested. With two separate rules, `*` then `body`, the same picture takes 106 characters.
- `53Q` is one character shorter than `50px`, which changes 20 pixels. `5pc` is one character shorter than `80px`, for the same picture.
- `1Q` is shorter than `circle`, and the last slate needs no position. With `circle` (106 characters), the green fades out up to the corners of the canvas, and 97,777 pixels change. It needs a `0` after the last slate, and then the same picture takes 108 characters.
- The `0` after `#61a74e` stands for a second `53Q`. With `53Q`, the same picture takes 104 characters. With nothing (100 characters), slate turns to green little by little, and 13,671 pixels change.
- The margins have no unit where they are in pixels. With `px`, the same picture takes 106 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 112 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 414 pixels differ from the target. All of them are on the two circles of the ring: 156 around the hole and 258 on the outer edge. In my render, the two circles have no smoothing, and those of the target do. On the bar, no pixel differs.

The page does not scroll, and the default font changes nothing.

It must have no doctype. With one, the margins without a unit are ignored, and 21,218 pixels change. Adding `px` is not enough: html and body have no height any more, and the canvas is all white. With `height:153.3px` on body as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.
