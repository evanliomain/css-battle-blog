---
title: "1px of margin, 100px of height: a light blue I in 88 characters"
ref: 2024-10-11
permalink: /2024/10/11/1px-of-margin-100px-of-height/
description: "How one margin, two shadows and one scale, shared by html and body, draw the light blue I of the October 11, 2024 CSS Battle target."
target: /assets/targets/2024-10-11.png
target_url: https://cssbattle.dev/play/SpSS86OrOPfH8kFaNf2s
colors: ["#eeb850", "#243d83", "#6592cf"]
player: levito
chars: 88
score: 772.9
match: 100
code: |
  <style>*{margin:73 80;box-shadow:-5em 0#EEB850,5em 0#243D83;background:#6592CF;scale:1 5
---

The October 11 target shows a big light blue I between two shapes, a yellow one on the left and a navy one on the right. They look like two puzzle pieces that nearly meet. Veit Lehmann draws everything with a single rule, for html and for body: the same margin, the same two shadows, the same scale. body is only 8px high. It is stretched by 5 twice, and ends up 200px high. So the margin has to be right to the pixel.

Use **Teaching colors** to tell the shadows of html from the ones of body, and **Wide view** to see how far html goes past the canvas.

{% include animations/2024-10-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                       /* html and body */
  margin: 73 80;          /* html: 240 × 154px, body: 80 × 8px */
  box-shadow:
    -5em 0#EEB850,        /* yellow, 80px to the left */
    5em 0#243D83;         /* navy, 80px to the right */
  background: #6592CF;    /* the canvas: the blue of the I */
  scale: 1 5              /* 5 times higher, and body gets it twice */
```

## How it works

### 1. The same margin, twice

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left: html, and body inside it. `*` matches both.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is in pixels, and html fills the height of the window, minus its margins. body fills html in the same way. Before the scale:

| | x | y | size |
| --- | --- | --- | --- |
| html | 80 to 320 | 73 to 227 | 240 × 154px |
| body | 160 to 240 | 146 to 154 | 80 × 8px |

The two boxes have the same center, which is also the center of the canvas.

### 2. Two shadows on each side

The shadows have no blur, so each one is a plain copy of its box. The first one goes to the left, the second one to the right. `5em` is 5 × 16 = 80px.

A shadow is never painted under its own box:

- html is 240px wide. 160px of each shadow are under it, and the other 80px stick out: yellow from x = 0 to x = 80, navy from x = 320 to x = 400;
- body is 80px wide, as much as the offset. Its shadows are right next to it, in full: yellow from x = 80 to x = 160, navy from x = 240 to x = 320.

The two shadows of html overlap from x = 160 to x = 240. That is under html, so it is not painted.

### 3. The two scales multiply

`scale:1 5` keeps the width and multiplies the height by 5, from the center of the box. The shadows are stretched with their box. They have no vertical offset, so they stay level with it.

- **html**: 154 × 5 = 770px, from y = -235 to y = 535. It covers the whole height of the canvas.
- **body** is inside html, so it is stretched with it: 8 × 5 = 40px. Then its own scale applies: 40 × 5 = 200px, from y = 50 to y = 250.

### 4. Why 73

The margin takes 73px four times from the height of body: at the top and at the bottom of html, then at the top and at the bottom of body. What is left is multiplied by 25:

(300 − 4 × 73) × 25 = 200px

So 1px of margin is worth 4 × 25 = 100px of height:

| margin | body before the scale | body on the canvas |
| --- | --- | --- |
| 72 | 12px | 300px |
| 73 | 8px | 200px |
| 74 | 4px | 100px |

With 72, the bars of the I are gone. With 74, they are 100px high instead of 50px.

### 5. Why 5

Without the scale, a margin of 25px gives body the right height: 300 − 4 × 25 = 200px. But html starts at y = 25 and stops at y = 275. It leaves a blue strip above and below the yellow and the navy.

With a scale, the margins can be much bigger, and html still goes past the canvas. The number has to be well chosen, though. body has to be 200px high after two scales. By 2, the margin would be 62.5px. By 3, 4 or 6, it would not be a whole number either. By 5, it is exactly 73px.

### 6. The blue is the canvas

The background of html goes to the whole canvas, not to its box. The two bars of the I are the canvas, seen through html.

body has a background too, in the same color. It blends in: with a see-through body, no pixel changes. The I is the room that the four shadows leave.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| bars of the I | 80 to 320 | 0 to 50, 250 to 300 |
| stem | 160 to 240 | 50 to 250 |
| yellow | 0 to 80, then 0 to 160 in the middle | 0 to 300, 50 to 250 |
| navy | 320 to 400, then 240 to 400 in the middle | 0 to 300, 50 to 250 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule is enough for both boxes. `;scale:1 5` costs 10 characters, and it is what makes this possible. Without it, `margin:25 80` takes 78 characters, and 8,000 pixels change: the blue strips above and below html.
- With `72 80` or `74 80` (88 characters too), 16,000 pixels change.
- With `scale:1 4` (88 characters too), body is 128px high, and 11,520 pixels change. With `scale:1 6`, it is 288px high, and 14,080 pixels change.
- `scale:1 2` needs `margin:62.5 80`. It takes 90 characters, and 800 pixels change.
- The `1` keeps the widths. With `scale:5` (86 characters), html is 1,200px wide, its shadows are off the canvas, and everything is blue: 80,000 pixels change.
- `scale:1 5` is much shorter than `transform:scaleY(5)`, which gives the same picture in 98 characters.
- `5em` is one character shorter than `80px`. With `-80px` and `80px`, the same picture takes 90 characters.
- The order of the two shadows is free: with the navy one first, it is the same picture, in 88 characters.
- `0#EEB850` needs no space before the `#`. With a space in each shadow, the same picture takes 90 characters.
- The margins have no unit. With `px`, the same picture takes 92 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 97 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the edges are in the right place. The colors are very slightly different: my render has the ones of the code, and the target image has `#edb850`, `#253d83` and `#6591ce` in its flat areas, one level away in one or two channels. In 2,320 pixels, the difference is more than one level, and at most 11. They are all in the rows from y = 48 to y = 55 and from y = 248 to y = 255. If I replace each pixel of the target with the closest of the three colors of the code, I get exactly my render.

html is 770px high, so the page scrolls, by 235px. My renders hide the scrollbar. With a visible one, 15px wide in my Chrome, html is only 225px wide and body 65px. The bars of the I are then 225px wide, and its stem 95px, because the yellow shadow of body no longer touches body.

The page must have no doctype. With one, the margins without a unit are ignored, the whole canvas is blue, and 80,000 pixels change. Adding `px` is not enough: body has a height of 0, html is only 365px high after the scale and stops at y = 292, and 33,280 pixels change. The CSS Battle judge gives the official code a 100% match.
