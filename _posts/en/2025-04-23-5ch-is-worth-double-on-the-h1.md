---
title: "5ch is worth double on the h1: a square, two rectangles and two discs in 147 characters"
ref: 2025-04-23
permalink: /2025/04/23/5ch-is-worth-double-on-the-h1/
description: "How one list of two shadows, shared by body and an h1, draws the two rectangles and the two discs of the April 23, 2025 CSS Battle target."
target: /assets/targets/2025-04-23.png
target_url: https://cssbattle.dev/play/8jh2NqE46ZNyYdSUq0cs
colors: ["#68d0df", "#ffffff", "#9a5dcb"]
player: selenit
chars: 147
score: 698.53
match: 100
code: |
  <h1><style>&{margin:-58-8;border:solid 8em#68D0DF;color:9A5DCB;*{margin:60 25%;box-shadow:5ch -5pc,-5ch 5pc;*{height:40;scale:1-1;border-radius:1in
---

The April 23 target shows a white square in the center of a sky blue background. Two purple rectangles cover its top right and bottom left corners. Two purple discs are centered on its other two corners. Ilya Streltsyn gives the same two shadows to body and to an h1. The ones of body are the rectangles, the ones of the h1 are the discs. The text of an h1 is twice as big, so its `5ch` goes twice as far.

Use **Teaching colors** to tell the shadows of body from the ones of the h1.

{% include animations/2025-04-23.html lang=page.lang %}

## The code, spaced out

```css
<h1>                          /* its text is 32px, not 16px */
<style>
& {                           /* html */
  margin: -58-8;              /* 416 × 416px, sticks out of the canvas */
  border: solid 8em#68D0DF;   /* 128px: a white square of 160px is left */
  color: 9A5DCB;              /* the color of all the shadows */
  * {                         /* body and h1 */
    margin: 60 25%;           /* body: 80px wide, h1: 40px wide */
    box-shadow:
      5ch -5pc,               /* body: 40px -80px, h1: 80px -80px */
      -5ch 5pc;               /* body: -40px 80px, h1: -80px 80px */
    * {                       /* h1 */
      height: 40;             /* a square */
      scale: 1-1;             /* its two shadows change sides */
      border-radius: 1in      /* a disc */
```

## How it works

### 1. Three boxes, two levels

The browser adds html, head and body. The `<style>` tag ends up inside the h1. head and style are not displayed. Three boxes are left, one inside the other: html, body and h1.

- `&` matches html.
- The first `*` matches everything inside html, so body and h1.
- The second `*` goes one level deeper. It matches h1, but not body.

So h1 gets the margin and the shadows of the first `*`, plus the height, the scale and the round corners of the second one.

The page has no doctype, so it is in quirks mode. There, a margin or a height without a unit is read in pixels, and a color can lose its `#`.

### 2. The border of html leaves a white square

The negative margins push the edges of html out of the canvas. Its width is 400 + 2 × 8 = 416px. In quirks mode, html fills the height of the window, minus its margins: 300 + 2 × 58 = 416px. It is a square, from x = -8 to 408 and from y = -58 to 358.

`8em` is 8 × 16 = 128px. The border covers the whole canvas, except for the content of html: 416 − 2 × 128 = 160px on each side. No box has a background, so the square shows the white of the empty page.

### 3. Two see-through boxes in the center

`25%` is a part of the width of the parent, so the same margin gives two sizes:

- body: 25% of 160px is 40px. 160 − 2 × 40 = 80px are left.
- h1: 25% of 80px is 20px. 80 − 2 × 20 = 40px are left.

In quirks mode, body fills the height of html, minus its margins: 160 − 2 × 60 = 40px. The h1 is 40px high too. Its top margin of 60px collapses with the one of body: nothing separates them, so they count only once. Both boxes start at the same height.

| | x | y | size |
| --- | --- | --- | --- |
| html | -8 to 408 | -58 to 358 | 416 × 416px |
| body | 160 to 240 | 130 to 170 | 80 × 40px |
| h1 | 180 to 220 | 130 to 170 | 40 × 40px |

body and h1 paint nothing at their own place. Only their shadows show.

### 4. The shadows of body: two rectangles

A shadow without blur is a copy of the box. It has no color here, so it takes the color of the text. html sets it, body and h1 inherit it.

`5pc` is 5 × 16 = 80px. `ch` is the width of a 0. In body, the text is 16px and a 0 is 8px wide, so `5ch` is 40px. One copy goes 40px to the right and 80px up. The other one goes 40px to the left and 80px down.

### 5. The shadows of the h1: two discs

`1in` is 96px, far more than the box can hold. The browser reduces the radius to 20px, half of the side of the square: the h1 is a disc, and its shadows too.

The browser gives an h1 a text of 2em, so 32px. A 0 is now 16px wide, and `5ch` is 80px. The bold text changes nothing: with `font-weight:400`, no pixel changes. `5pc` doesn't depend on the text, it stays at 80px. The h1 has the same center as body, but its shadows go twice as far to the sides.

### 6. The flip

With these shadows alone, one disc would go to the top right and the other one to the bottom left. They would be centered on the two corners that already have a rectangle.

`scale:1-1` holds two values, 1 and -1. The width doesn't change, and the height is multiplied by -1. The h1 is turned over, from top to bottom, around its own center. The disc itself looks the same, but its shadows turn over with it: the one that was 80px above is now 80px below, and the other way around.

None of the four shadows touches another one. On the target, I measure:

| | x | y |
| --- | --- | --- |
| white square | 120 to 280 | 70 to 230 |
| top right rectangle | 200 to 280 | 50 to 90 |
| bottom left rectangle | 120 to 200 | 210 to 250 |
| top left disc | 100 to 140 | 50 to 90 |
| bottom right disc | 260 to 300 | 210 to 250 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The h1 is there for its big text. With `<p>` (146 characters), `5ch` is 40px for both boxes, the discs are 40px too close to the center, and 5,272 pixels change. A p with `font:2em a` gives the same picture in 157 characters.
- `5ch` is shorter than `40px`, and it can have two sizes. With `40px` (149 characters), the same 5,272 pixels change.
- `25%` also has two sizes. With `60 40` (146 characters), the h1 has no width left, the discs are gone, and 2,636 pixels change. With `margin:0 20` added for the h1, the same picture takes 158 characters.
- `scale:1-1` saves a second list of shadows. With `box-shadow:5ch 5pc,-5ch -5pc` on the h1 in its place, the code takes 166 characters, and 130 pixels change, by 3 levels at most.
- Without the flip (137 characters), 4,077 pixels change. With `scale:-1` (146 characters), 4,037 pixels change: the width is flipped too, and the two discs only swap places.
- Without the height (137 characters), the h1 is 0px high, the discs are gone, and 2,636 pixels change.
- `1in` is one character shorter than `20px`, which gives the same picture. The unit is needed: `border-radius:20` (146 characters) is ignored, the discs are squares, and 848 pixels change.
- `8em` is two characters shorter than `128px`, and `5pc` one shorter than `80px`. The same picture takes 149 characters in each case: the `5pc` is there twice.
- The color is written once, for four shadows. Written in the two shadows, with the `#` it needs there, the same picture takes 148 characters.
- `color:9A5DCB` has no `#`. With it, the same picture takes 148 characters. The border needs its `#`, but no space before it: with the space, that is 148 characters too.
- `-58-8` and `1-1` need no space: the minus sign starts a new number. With the two spaces, the same picture takes 149 characters.
- The -58px keep the square in the middle. With `margin:-8` (144 characters), everything inside the border goes down by 50px, and 26,354 pixels change.
- The rules are nested. Written side by side, with `* *{` and `h1{`, the same picture takes 150 characters.
- The margins and the height have no unit. With `px`, the same picture takes 156 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 158 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target, in the same places. The target image is a JPEG, and its colors vary a little around the shapes. 1,918 pixels differ from it by more than 8 in one channel, none of them more than 9.1px from an edge. The 65 that differ by more than 40 are all on the edges of the discs, less than 1px away from the circles.

The page must have no doctype. With one, the margins and the height without a unit are ignored, and so is the color without a `#`. 36,953 pixels change. With the `px` and the `#` added, no pixel changes. The CSS Battle judge gives the official code a 100% match.
