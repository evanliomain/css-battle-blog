---
title: "The second border loses its top: a dome and two half arches in 132 characters"
ref: 2025-08-15
permalink: /2025/08/15/the-second-border-loses-its-top/
description: "How one border rule on html and body, and a font of 50% with a line height of 0, draw the dome and the two half arches of the August 15, 2025 CSS Battle target."
target: /assets/targets/2025-08-15.png
target_url: https://cssbattle.dev/play/ruupegQJjmffoyuMpSMs
colors: ["#ffeff3", "#4e78fe"]
player: selenit
chars: 132
score: 713.68
match: 100
code: |
  <style>&{background:#F141;zoom:1.25;margin:56 16}*{border:solid#36FD;border-radius:5em 5em 0 0;border-width:1.33lh 5em;*{font:50%/0'
---

The August 15 target shows a wide and low blue dome on a very pale pink background. A rectangular window is cut in it, and holds two blue half arches, back to back, with a gap between them. Ilya Streltsyn gives the same border to html and to body. Then one font rule on body halves the sides of its border and removes its top and bottom.

Use **Teaching colors** to tell the border of html from the border of body.

{% include animations/2025-08-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                                /* html */
  background: #F141;               /* see-through pink: the whole canvas */
  zoom: 1.25;                      /* for html and everything inside */
  margin: 56 16                    /* 70px and 20px once zoomed */
}
* {                                /* html and body */
  border: solid#36FD;              /* see-through blue */
  border-radius: 5em 5em 0 0;      /* html: 100px, body: 50px */
  border-width: 1.33lh 5em;        /* html: 30px and 100px, body: 0 and 50px */
  * {                              /* body */
    font: 50%/0'                   /* half the size, line height 0 */
```

## How it works

### 1. Two boxes, one zoom

The page has two visible boxes: html, and body inside it. Outside any other rule, `&` matches html. `*` matches both. `*{…*{…}}` matches the elements inside another one: here, body.

`zoom:1.25` on html multiplies its lengths by 1.25, margins and borders included, and those of body too. The margins of html become 56 × 1.25 = 70px and 16 × 1.25 = 20px. The width is 400 − 2 × 20 = 360px.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 70 = 160px. body fills html in the same way.

body has no margin in the code. It keeps the one of the browser, 8px, and the zoom makes it 10px. This is the gap between the window and the half arches.

| | x | y | size |
| --- | --- | --- | --- |
| html | 20 to 380 | 70 to 230 | 360 × 160px |
| inside of html | 120 to 280 | 100 to 200 | 160 × 100px |
| body | 130 to 270 | 110 to 190 | 140 × 80px |
| inside of body | 180 to 220 | 110 to 190 | 40 × 80px |

### 2. html makes the dome

On html, the font size is 16px. `5em` is 5 × 16 × 1.25 = 100px: these are the two sides. `lh` is the height of a line. In my Chrome, a line of html is 23px high with the zoom, so `1.33lh` is 30.59px, and Chrome draws a border of 30px.

The border is the dome, and the inside of html is the window.

### 3. Round outside, square inside

`5em 5em 0 0` rounds the two top corners, with a radius of 100px. The inner radius is the outer one minus the border. On the sides, 100 − 100 = 0. With a radius of 0 in one direction, a corner is square. So the window has four square corners.

### 4. body takes the same rules, at half the size

`font:50%/0'` sets three things on body: a font size of 50%, a line height of 0, and a font with an empty name.

- The font size is 8px. `5em` is now 5 × 8 × 1.25 = 50px, for the sides and for the radii.
- The line height is 0. `1.33lh` is 1.33 × 0 = 0: no top border and no bottom border.

Two sides of 50 × 80px are left, with 140 − 2 × 50 = 40px between them. Each has one round corner, at the top, on the outside. Here too, the inner radius is 50 − 50 = 0.

Without this font rule, body has the same border as html. It is 200px wide, sticks out of the window on the right, and covers a part of the dome.

### 5. Two see-through colors

`#F141` is short for `#FF114411`. The last pair is the opacity: 17/255, or 1/15. Over the white page, it gives a very pale pink, `#ffeff3` in my render. The background of html goes to the whole canvas.

`#36FD` is short for `#3366FFDD`: 221/255, or 13/15. Over the pink, it gives `#4e78fe` in my render. The two borders are 10px apart, so they never overlap, and there is only one blue.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once for two boxes. The only difference is in `font:50%/0'`. Without this last rule (118 characters), 14,145 pixels change.
- `lh` lets the same `font` remove the top and bottom borders. With `border-width:24 5em` and `*{border-block:0;font:50%'`, the same picture takes 141 characters.
- Without the `/0` (130 characters), body keeps a top and a bottom border of 17px, and 1,494 pixels change.
- `font` sets the size and the line height at once. With `font-size:50%;line-height:0`, the same picture takes 148 characters.
- The `'` is there because `font` needs a font name. An open quote is an empty name. Without it (131 characters), Chrome ignores the declaration, and 14,145 pixels change. With a name, `font:50%/0 a`, the same picture takes 133 characters.
- `zoom:1.25;` costs 10 characters, but it turns the 8px margin of body into 10px, and makes `5em` worth 100px. Without it, body needs a `margin:10` and `5em` becomes `6.25em`. With `margin:70 20` and `1.7lh`, the same picture takes 140 characters.
- The two decimals of `1.33lh` matter. With `1.3lh` (131 characters), the bars of html are 29px thick, and 702 pixels change. With `1.4lh` (131 characters), they are 32px thick, and 1,222 pixels change.
- The two zeros of the radius keep the bottom corners square. With `border-radius:5em` (124 characters), 6,025 pixels change.
- Each see-through color is 5 characters long, against 7 for an opaque one. With `#FFEFF2` and `#4F77FF`, the colors of the target, the code takes 136 characters. No pixel moves by more than 2 levels.
- The rule of body is nested in the one of `*`. With `}body{` in place of `;*{`, the same picture takes 135 characters. With `html` in place of `&`, it takes 135 characters too.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 136 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 143 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the flat colors are one level away from the target: `#ffeff3` instead of `#ffeff2`, and `#4e78fe` instead of `#4f77ff`. This cannot be seen.

528 pixels differ by more than 2 levels. All of them are on the edges of the round corners, less than 1px away from the curve. The colors are not the cause: with the two colors of the target in the code, 524 pixels still differ by more than 2 levels.

The page must have no doctype. With one, the margins without a unit are ignored, and 68,482 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 70px high, and 49,306 pixels change. The CSS Battle judge gives the official code a 100% match.
