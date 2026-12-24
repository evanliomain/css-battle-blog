---
title: "A bar cut down to a disc: a chest with two slits in 117 characters"
ref: 2026-02-12
permalink: /2026/02/12/a-bar-cut-down-to-a-disc/
description: "How one border on body and three empty elements draws the February 12, 2026 CSS Battle target, a purple chest with two slits and a half disc on top."
target: /assets/targets/2026-02-12.png
target_url: https://cssbattle.dev/play/zA43eRUm0gVKqukSXx4Q
colors: ["#7060c0", "#b6ebe7"]
player: emohdaziz
chars: 117
score: 731.15
match: 100
code: |
  <p><p><h4><style>&{background:#b6ebe7;margin:92 22 2;*{border:32Q solid#7060c0;*{margin:80 0-210}h4{clip-path:circle(
---

The February 12 target shows a purple chest on a pale turquoise background, with two thin slits and a half disc on top. Mohamed Ali makes everything with one border: body draws the outside, and three empty elements become thick bars. The slits are the gaps between the bars. The last bar is cut down to a disc, and half of it sticks out of the chest.

With **Teaching colors**, body and the three bars get different colors, so you can see where each one ends.

{% include animations/2026-02-12.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* the bottom bar */
<p>                             /* the middle bar */
<h4>                            /* the disc */
<style>
& {                             /* html */
  background: #b6ebe7;          /* covers the whole canvas */
  margin: 92 22 2;              /* top, sides, bottom */
  * {                           /* body, p, p, h4 */
    border: 32Q solid #7060c0;  /* 30px wide */
    * {                         /* p, p, h4 */
      margin: 80 0 -210;        /* each one lands 70px above the last */
    }
    h4 {
      clip-path: circle(        /* a disc, 30px of radius */
```

## How it works

### 1. Three elements in a row

A `<p>` closes by itself when another `<p>` or an `<h4>` starts. So the two p's and the h4 are side by side in body. The `<style>` is inside the h4, but it isn't displayed. So all three elements look empty.

### 2. Who gets what

Outside any other rule, `&` is html. The `*` inside it means "any element inside html", so body, the p's and the h4 get the border. The next `*` means "any element inside one of those". body is not one of them, so only the p's and the h4 get the margins.

html itself has no border. Its background covers the whole canvas, and it is what you see through the slits.

### 3. body is the chest

CSS Battle pages have no doctype, so they are in quirks mode: a plain number counts as px in `margin`, and html and body fill the height of the window, minus the margins.

body also keeps its default margin of 8px. It adds up with the margins of html: 92 + 8 = 100px at the top, 22 + 8 = 30px on the sides, 2 + 8 = 10px at the bottom. body is 340 × 190, at (30, 100), exactly the outside of the chest.

`32Q` is 30.24px, and my Chrome rounds this border down to 30px. That leaves 280 × 130 inside body, at (60, 130).

### 4. An empty box with a border is a bar

An empty p has no height. But it still has a top border and a bottom border, 30px each, and they touch. That makes a solid bar, 60px high and 280px wide. The two p's and the h4 are the same bar, three times.

### 5. Down 80, up 210

The first p goes 80px below the inner top of body: 130 + 80 = 210. The bar ends at y = 270, over the first 10px of the bottom border of body.

Between two elements, the bottom margin of one and the top margin of the next merge. When one is negative, they add up: 80 - 210 = -130. So the second p starts 130px above the end of the first one: 270 - 130 = 140. Each bar is 60px high, so each one lands 70px above the last.

The slits are the gaps that are left. One goes from y = 130 to 140, between the top border of body and the second p. The other goes from y = 200 to 210, between the two p's. Both are 280 × 10.

### 6. A bar cut down to a disc

The h4 follows the same rule: 200 - 130 = 70. It is a 280 × 60 bar that starts 30px above the chest.

`circle()` with nothing inside takes the center of the box, and a radius that reaches its closest side. The center is at (200, 100) and the closest sides are the top and the bottom, 30px away. So the bar becomes a disc of 60px.

The disc is whole. Its center is right on the top edge of the chest, so the top half sticks out, and the bottom half is on the border of body, in the same purple.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One border does everything: the outside of the chest, the bars and the disc. The purple is written once.
- The bars go from bottom to top, and that is what lets the h4 come last. The `<p>` tags close by themselves, but an `<h4>` doesn't. With the h4 first and `margin:-60 0 70`, it needs a `</h4>`, which takes 122 characters. And the last margin is then positive: body grows from 190 to 270px, and 6,200 pixels change.
- The `h4` has its own name, so the last rule can pick it alone. With `<p a>` and `[a]`, the same picture takes 119 characters. `<b>` would be shorter, 115 characters in all, but it doesn't close the p before it. It lands inside the second p, and 7,161 pixels change.
- `circle(` without a radius is four characters shorter than `circle(30px`.
- The margins on html use the 8px of body. With `margin:25%30 10` on body instead, the same picture takes 118 characters.
- `&` is three characters shorter than `html`.
- `32Q` is one character shorter than `30px`, for the same border.
- A minus sign can touch the number before it, as in `0-210`, and a `#` can touch the word before it, as in `solid#7060c0`.
- In quirks mode, the margins need no unit. With `px` everywhere but on the `0`, the same picture takes 127 characters.
- The `clip-path` comes last, so its `)` can go. With the two inner rules swapped, the same picture takes 118 characters.
- Nothing is closed at the end. With `)}}}</style>`, the same picture takes 129 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 82 pixels are more than 8 levels away from the target. They are all along the curve of the half disc. The sides of the chest and the slits are exact. When I draw the half disc with a 60px square and `border-radius:50%` instead, 84 pixels are off, along the same curve. The CSS Battle judge gives the official code a 100% match.
