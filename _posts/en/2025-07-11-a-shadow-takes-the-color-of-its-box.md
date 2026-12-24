---
title: "A shadow takes the color of its box: four discs and four pills in 151 characters"
ref: 2025-07-11
permalink: /2025/07/11/a-shadow-takes-the-color-of-its-box/
description: "How one list of four shadows, shared by html and body, draws the four pills and the four discs of the July 11, 2025 CSS Battle target."
target: /assets/targets/2025-07-11.png
target_url: https://cssbattle.dev/play/gBbQiWv1sfQdxJhkFrFY
colors: ["#f7bed9", "#ec0076", "#f069ab"]
player: gunnar
chars: 151
score: 694.85
match: 100
code: |
  <style>*{background:#F7BED9;color:EC0076;border-radius:9in;margin:4%210 61%90;box-shadow:0 89q,0 9pc,10lh 89q,10lh 9pc;*{color:F069AB;margin:0 120 0-60
---

The July 11 target shows two identical rows on a pale pink background. In each one, a small pink disc, a long fuchsia pill, another disc and another pill follow each other, a bit like Morse code. Gunnar Bittersmann writes a single list of four shadows, with no color in it, and gives it to html and to body. The shadows of html make the four pills, in its color. Those of body make the four discs, in another color.

Use **Teaching colors** to tell the shadows of html from those of body.

{% include animations/2025-07-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  background: #F7BED9;          /* the canvas, and boxes nobody sees */
  color: EC0076;                /* the shadows of html: fuchsia */
  border-radius: 9in;           /* 864px, reduced to 20px */
  margin: 4% 210 61% 90;        /* html: 100 × 40px */
  box-shadow:                   /* no color: the one of the box */
    0 89q,                      /* 84.1px down */
    0 9pc,                      /* 144px down */
    10lh 89q,                   /* the same two, 180px to the right */
    10lh 9pc;
  * {                           /* body */
    color: F069AB;              /* its shadows: pink */
    margin: 0 120 0 -60         /* 40 × 40px, left of html */
```

## How it works

### 1. html is a small box at the top

The browser adds html, head and body. head and the `<style>` inside it are not displayed, so two boxes are left: html, and body inside it.

The first `*` gives html its margins. A percentage in a margin counts from the width, even at the top and at the bottom. The canvas is 400px wide, so `4%` is 16px and `61%` is 244px.

- Width: 400 − 210 − 90 = 100px.
- Height: the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 16 − 244 = 40px.

### 2. body is a square, outside html

The first `*` matches body too. The nested `*` matches an element inside another one: here, body but not html. It replaces two declarations, the color and the margins, and body keeps the rest.

With a left margin of -60px, body starts 60px before html, at x = 30. On the right, it stops 120px before the edge of html, at x = 70. In quirks mode, body also fills the height of html, so it is 40px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 190 | 16 to 56 | 100 × 40px |
| body | 30 to 70 | 16 to 56 | 40 × 40px |

### 3. One radius, a pill and a disc

`9in` is 864px. Two corners of that size don't fit in a box 40px high, so the browser reduces them all to 20px. On the 100 × 40px box, that makes a pill. On the 40 × 40px square, it makes a disc.

### 4. Four shadows each

A shadow has the shape of its box. Without blur or spread, it also has the same size. The list combines two offsets down and two offsets to the side:

- `89q` is 84.1px (1Q = 0.945px), and `9pc` is 144px (1pc = 16px): the two rows;
- `0` and `10lh`: the left half and the right half. `lh` is the height of a line, 18px in my Chrome, so `10lh` is 180px there.

The boxes start at y = 16. The rows start at 16 + 84.1 = 100.1px and at 16 + 144 = 160px. On the target, I measure:

| | x | y |
| --- | --- | --- |
| discs (body) | 30 to 70, 210 to 250 | 100 to 140, 160 to 200 |
| pills (html) | 90 to 190, 270 to 370 | 100 to 140, 160 to 200 |

There are 20px between a disc and a pill, and 20px between the two rows. No shadow covers another one, so the order in which they are painted changes nothing here.

### 5. The color comes from the box

A shadow without a color takes the `color` of its element. There is no text on the page: `color` only serves the shadows. That of html is `EC0076`, that of body is `F069AB`. The list doesn't have to change from one box to the other.

If I remove both `color`, the eight shadows are black.

### 6. The two boxes can't be seen

html and body are still there, above the first row. The background of html goes to the whole canvas: it is not painted in the box itself. body does paint its background, but in the same pale pink. With `background:red` on body, a red disc appears at the top left.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadow list is written once, without colors. With one list per box and the color in each shadow, instead of the two `color`, the same picture takes 222 characters.
- Quirks mode accepts a hex color without `#` in `color`. With both `#`, the same picture takes 153 characters.
- It doesn't in `background`: without its `#` (150 characters), the declaration is ignored, the canvas is white, and 100,995 pixels change. `background-color:F7BED9` works without the `#`, but the same picture then takes 156 characters.
- The nested `*` is shorter than a rule for body. With `}body{` instead of `;*{`, the same picture takes 154 characters.
- `4%` and `61%` don't need a space after them. `margin:16 210 244 90` gives the same picture in 153 characters.
- `0-60` doesn't need a space either. With it, the same picture takes 152 characters.
- `9pc` is two characters shorter than `144px`, and it is written twice: with `144px`, the same picture takes 155 characters.
- `10lh` is one character shorter than `180px`, also twice: with `180px`, the same picture takes 153 characters.
- `89q` is one character shorter than `84px`. With `84px` (153 characters), the first row moves by less than 0.1px, and 174 pixels change on the curves.
- `9in` only has to be big enough. With `20px`, the same picture takes 152 characters.
- The margins without a unit are read as pixels in quirks mode. With `px` on the four that are not 0, the same picture takes 159 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 161 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,183 pixels differ from the target. 1,140 of them are on the curves of the discs and the pills, less than 1px away from the edge. The other 43 are on the edge of the invisible box of body, at the top left: no channel is more than one level off, which the eye can't see. The straight edges are identical.

The page must have no doctype. With one, the margins without a unit and the colors without a `#` are ignored, and 26,567 pixels change. Adding `px` and `#` is not enough: html and body are then 0px high, and the canvas is entirely pale pink. The CSS Battle judge gives the official code a 100% match.
