---
title: "The dots round off the dashes: four bars and two discs in 111 characters"
ref: 2025-10-08
permalink: /2025/10/08/the-dots-round-off-the-dashes/
description: "How one outline, dotted on html and dashed on body, draws the four round-ended bars and the two discs of the October 8, 2025 CSS Battle target."
target: /assets/targets/2025-10-08.png
target_url: https://cssbattle.dev/play/7vDkVGXDYLSjAqjAE5uN
colors: ["#0b2429", "#48bf7d"]
player: levito
chars: 111
score: 738.87
match: 100
code: |
  <style>*{margin:95 175;outline:var(--b,dotted)5ch#0B2429;*{--b:dashed;margin:0-160;scale:2 1;background:#48BF7D
---

The October 8 target shows four almost black bars on a bright green background. Two come in from the left edge and two from the right edge, and their inner ends are round. Two discs sit between them, in the middle. Veit Lehmann writes a single outline for the whole page, with a variable inside. On html it makes six dots, on body it makes long dashes. The dashes cover four of the dots halfway, and the visible halves round off the bars.

Use **Teaching colors** to tell the dots from the dashes, and **Wide view** to see the dashes that end up off the canvas.

{% include animations/2025-10-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html and body */
  margin: 95 175;           /* html: 50 × 110px */
  outline: var(--b, dotted)5ch#0B2429;  /* html: six dots of 40px */
  * {                       /* body */
    --b: dashed;            /* body: dashes, same outline */
    margin: 0 -160;         /* 370 × 110px */
    scale: 2 1;             /* twice as wide, same height */
    background: #48BF7D     /* goes to the canvas */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head is not displayed, so two boxes are left. `*` matches both of them. The nested `*` only matches what is inside html, so its rule goes to body.

| | x | y | size |
| --- | --- | --- | --- |
| html | 175 to 225 | 95 to 205 | 50 × 110px |
| body, before `scale` | 15 to 385 | 95 to 205 | 370 × 110px |
| body | -170 to 570 | 95 to 205 | 740 × 110px |

The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins, 300 − 2 × 95 = 110px. body fills html. Its margins of -160px make it stick out by 160px on each side: 50 + 2 × 160 = 370px.

### 2. html takes the fallback

`var(--b,dotted)` reads the variable `--b`, or `dotted` when it does not exist. It never exists on html, so its outline is `dotted 5ch#0B2429`.

`5ch` is five times the width of a 0. In my Chrome, that is 40px. An outline goes around the box without taking any room in the layout. This one covers 50 + 2 × 40 = 130px in width and 110 + 2 × 40 = 190px in height.

The dots are round and as wide as the outline is thick: 40px. Chrome puts two of them on the horizontal sides and three on the vertical ones. The corners are shared, which makes six dots. Their centers are at x = 155 and x = 245, and at y = 75, y = 150 and y = 225.

### 3. body takes the variable

On body, `--b` is `dashed`. The outline is declared on `*`, so body has it too, but there it reads `dashed 5ch#0B2429`. The thickness and the color do not change.

Before `scale`, the outline of body is 370 + 2 × 40 = 450px wide. In my Chrome, a dash is twice as long as the outline is thick: 80px. Chrome puts four of them at the top and four at the bottom, with one at each end. The three gaps share what is left: (450 − 4 × 80) ÷ 3 = 43.3px. The left and right sides get two dashes each, which join the ones of the corners.

### 4. scale stretches the dashes

`scale:2 1` makes body twice as wide and leaves its height alone. It works on everything body paints, so on its outline too. The dashes at the top and at the bottom go from 80 to 160px, and the gaps from 43.3 to 86.7px. They are still 40px thick.

The stretch starts from the center of body, at x = 200. The middle gap stays centered there, from x = 156.7 to x = 243.3. The two dashes next to it go from x = -3.3 to x = 156.7, and from x = 243.3 to x = 403.3. They run past both edges of the canvas: these are the bars. All the other dashes are off the canvas.

### 5. The dots make the round ends

A dash ends square. A dot of html sits right there. Its center is at x = 155, and the dash stops at x = 156.7, 1.7px further. body is painted over html, so the dash covers one half of the dot. The other half sticks out, up to x = 175. It has the same color and the same 40px height, and the bar looks round. It is the same at the four ends.

The two dots in the middle, at y = 150, are between the bars. No dash touches them: these are the two discs.

### 6. The background goes to the canvas

html has no background. In that case, the one of body goes to the whole canvas, and body does not paint it in its own box. That matters here: the box of body goes over the two middle dots. It stays empty, and the dots show through.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left bars | 0 to 175 | 55 to 95, 205 to 245 |
| right bars | 225 to 400 | 55 to 95, 205 to 245 |
| discs | 135 to 175, 225 to 265 | 130 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids a second declaration. With `outline:dotted 5ch#0B2429` and then `outline-style:dashed` on body, the same picture takes 113 characters. With the whole outline written twice, it takes 118.
- The fallback saves one more declaration. With `var(--b)` and `--b:dotted` on `*`, the same picture takes 115 characters.
- No space is needed after the parenthesis of `var()`, nor before the `#`. With either of these spaces, the same picture takes 112 characters.
- Without `--b:dashed` (100 characters), body takes the fallback too. Its dots are stretched into ovals, and 14,860 pixels change.
- Without the dots, with `none` as the fallback (109 characters), the bars end square and the discs are gone. 5,101 pixels change.
- With `solid` in place of `dashed` (110 characters), the bars go across the canvas, and 4,823 pixels change.
- Without `scale:2 1` (101 characters), the dashes are 80px long and four of them show at the top and at the bottom. 10,924 pixels change. With `scale:2` (109 characters), the height doubles too, and 47,554 pixels change.
- `scale:2 1` is a property of its own. With `transform:scale(2,1)`, the same picture takes 122 characters.
- The -160px set the gaps. With `margin:0-150` (111 characters too), the middle gap is only 73.3px wide. The dashes stop at x = 163.3, and their square corners stick out of the dots. They also start 3.3px inside the canvas. 864 pixels change.
- The background has to be in the rule of body. In the first rule (111 characters too), html gives it to the canvas, and body paints its own box over the two middle dots. They disappear, and 2,629 pixels change.
- `5ch` is one character shorter than `40px`. With `40px`, the same picture takes 112 characters.
- The minus sign separates two values without a space: `0-160`. With a space, the same picture takes 112 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 117 characters.
- The rule of body is nested. Written after the other one, as `}* *{`, it gives the same picture in 113 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 121 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 536 pixels differ from the target. All of them are on the edges of the discs and of the round ends, less than 1px away from the curve. The rest is identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 45,971 pixels change. Adding `px` is not enough: html and body no longer fill the height, both are 0px high, and 30,154 pixels change. The CSS Battle judge gives the official code a 100% match.
