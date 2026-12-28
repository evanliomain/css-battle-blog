---
title: "Two squares of canvas under the legs: an arch in 109 characters"
ref: 2024-11-13
permalink: /2024/11/13/two-squares-of-canvas-under-the-legs/
description: "How html, with one shadow outside and one inside, and body on top of it, draw the arch of the November 13, 2024 CSS Battle target."
target: /assets/targets/2024-11-13.png
target_url: https://cssbattle.dev/play/UEq3nlqvRKlRjnF0loG8
colors: ["#d97d71", "#f3ead2", "#857495"]
player: underdude
chars: 109
score: 741.54
match: 100
code: |
  .<style>*{background:#D97D71}&{box-shadow:0 0 0 9in#F3EAD2,inset 0 140px#857495;margin:65 20;*{margin:40 30 0
---

The November 13 target shows a purple-gray arch on a cream background. It has square corners, it is filled with salmon, and it stands on a bar of the same salmon. Janne Ala-Äijälä paints the whole canvas salmon, then covers it with two shadows of html: a cream one outside, a purple one inside. body goes on top. In the end, the canvas only shows in two small squares, under the legs of the arch.

Use **Teaching colors** to tell body from the canvas, which have the same color, and **Wide view** to see where the hole of the inner shadow goes.

{% include animations/2024-11-13.html lang=page.lang %}

## The code, spaced out

```css
.                               /* a bit of text for body */
<style>
* { background: #D97D71 }       /* the canvas, and body */
& {                             /* html */
  box-shadow:
    0 0 0 9in#F3EAD2,           /* 864px of cream all around */
    inset 0 140px#857495;       /* the top 140px in purple */
  margin: 65 20;                /* 360 × 170px */
  * {                           /* body */
    margin: 40 30 0             /* 300 × 130px */
```

## How it works

### 1. Two boxes

The dot is text, so the browser opens body and puts it there. The `<style>` tag goes in after it. head and style are not displayed. Two boxes are left: html, and body inside it.

- `*` matches every element. It gives the salmon background to both boxes.
- `&`, outside any other rule, matches html.
- The nested `*` matches what is inside html, so body.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is in pixels, html fills the height of the window minus its margins, and body fills html minus its own margins.

- html: 400 − 2 × 20 = 360px wide, 300 − 2 × 65 = 170px high;
- body: 360 − 2 × 30 = 300px wide, 170 − 40 = 130px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 20 to 380 | 65 to 235 | 360 × 170px |
| body | 50 to 350 | 105 to 235 | 300 × 130px |

### 2. Cream outside

The background of html is not painted in its box. It goes to the whole canvas, which turns salmon.

`0 0 0 9in` is a shadow with no offset and no blur, only a spread: 9 × 96 = 864px on each side of html. It covers the canvas again, in cream. A shadow like this one is never painted under its own box, so the canvas still shows inside html: a salmon rectangle of 360 × 170px.

### 3. Purple inside

An `inset` shadow is painted inside the box, around a hole. With no blur and no spread, the hole has the size of the box. `0 140px` moves it down by 140px.

The purple fills what the hole has left: the top 140px of html, from y = 65 to y = 205. html is 170px high, so the last 30px are still in the hole. There, the salmon of the canvas shows.

### 4. body cuts the arch

body is painted after the shadows of html. Its salmon box covers the middle of the purple. It leaves 40px at the top and 30px on each side: this is the arch.

It leaves nothing at the bottom. body goes down to y = 235, like html, so it covers the middle of the bottom bar too. That bar is made of two things: body, over 300px, and the canvas, over 30px at each end.

I checked with a red background on html. The red goes to the canvas, and all that shows of it is two squares of 30 × 30px, under the legs: 1,800 pixels.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top of the arch | 20 to 380 | 65 to 105 | 360 × 40px |
| legs | 20 to 50, 350 to 380 | 105 to 205 | 30 × 100px each |
| inside of the arch | 50 to 350 | 105 to 205 | 300 × 100px |
| bottom bar | 20 to 380 | 205 to 235 | 360 × 30px |

### 5. The dot is worth 40px

Without the dot, `<style>` goes into head, and body is empty. In my Chrome, body stays in the same place, with the same size. But html is 210px high instead of 170. The purple still stops after 140px, so the bottom bar is 70px high instead of 30.

These 40px are the top margin of body. With `50` in its place, still without the dot, html grows by 50px. With `10`, it grows by 10px.

What matters is that body isn't empty. Without the dot, but with `height:130` on body, html is back to 170px. A plain space is not enough: the parser drops it, and I get the same picture as without the dot.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The background is written once, in a rule of its own. Written in the rule of html and again in the rule of body, the same picture takes 126 characters.
- Both boxes need it. On html only (107 characters), body is see-through and the inside of the arch turns purple: 29,999 pixels change. On body only (107 characters too), the canvas takes it, body no longer paints it, and the picture is the same as with html only.
- The shadows stay out of the rule of `*`. With everything in one rule (107 characters), body gets both shadows. Its cream covers the arch, its purple fills it, and 61,199 pixels change.
- The short rule comes first. With `*{background:#D97D71` at the end, the two braces before it have to be closed, and the same picture takes 110 characters.
- The dot costs one character. Without it (108 characters), 14,408 pixels change: 14,400 for the 40px strip at the bottom, and 8 for the dot itself.
- The 0 at the end of `40 30 0` costs two characters, with its space. Without it (107 characters), body also gets 40px at the bottom. It stops 10px above the bottom bar, and 3,000 pixels turn purple.
- `9in` is a big length in three characters. The cream has to go 65px far, to the top and bottom of the canvas. With `65px`, the same picture takes 110 characters. With `64px` (110 too), a salmon line stays at the top and another at the bottom: 800 pixels.
- A shadow needs a unit, even in quirks mode. With `140` in place of `140px` (107 characters), the whole `box-shadow` is ignored, and 79,200 pixels change.
- The two shadows never meet. In the other order (109 characters too), the picture is the same.
- No space before the `#` of the shadows. Each of these two spaces gives the same picture in 110 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 117 characters.
- The rule of body is nested. With `}* *{` in place of `;*{`, the same picture takes 111 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 119 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 8 pixels differ from the target. They are the dot: it is painted in black, around (52, 118), near the top left corner of body. With a no-break space in its place, no pixel differs.

The size of the font only matters if the line of the dot is higher than body. With 100px on body, the line is 115px high, html keeps its 170px, and only the dot changes. With 200px, the line is 230px high, html grows by 100px, and 23,408 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 74,800 pixels change. Adding `px` is not enough: html is only 58px high, body 18px, and 40,320 pixels change. With `height:170px` on html and `height:130px` on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
