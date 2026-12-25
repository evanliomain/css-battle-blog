---
title: "The hole stays, the rim grows: a disc over a dipping band in 124 characters"
ref: 2025-01-29
permalink: /2025/01/29/the-hole-stays-the-rim-grows/
description: "How one radial gradient, read with three font sizes, draws the disc, the half ring and the band of the January 29, 2025 CSS Battle target."
target: /assets/targets/2025-01-29.png
target_url: https://cssbattle.dev/play/lOlX5VElhr6skb53LvLO
colors: ["#61a74e", "#fade8b"]
player: selenit
chars: 124
score: 722.68
match: 100
code: |
  <p><style>*{background:radial-gradient(1q,#0000.04lh,#61A74E 0 5ch,#FADE8B)fixed;*{*{height:40}margin:150-5%0;font:3em/53cm'
---

The January 29 target shows a green horizontal band on a pale yellow background. In the middle, the band dips into the lower half of a ring, and a green disc floats at its center. Ilya Streltsyn draws all of it with a single gradient, given to html, body and p. The green stops at a distance that grows with the font. The hole in the middle depends on the line height, which is the same in body and in p.

Use **Teaching colors** to see which box paints what.

{% include animations/2025-01-29.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p > style */
<style>
* {                             /* html, body and p */
  background:
    radial-gradient(1q,         /* a circle */
      #0000 .04lh,              /* a hole: 0.72px, 80.13px, 80.13px */
      #61A74E 0 5ch,            /* green up to 40px, 120px, 360px */
      #FADE8B)                  /* yellow beyond */
    fixed;                      /* centered on the canvas */
  * {                           /* body and p */
    * { height: 40 }            /* p only */
    margin: 150 -5% 0;          /* both start at y = 150 */
    font: 3em/53cm '            /* three times bigger at each level */
```

## How it works

### 1. Three boxes

The browser puts the p in body, and the style tag in the p. The style tag is not displayed, so three boxes are left, one inside the other: html, body and p.

The three `*` are nested. The first one matches everything. The second one matches what is inside html: body and p. The third one starts one level lower, so only p gets `height:40`.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | -20 to 420 | 150 to 300 | 440 × 150px |
| p | -42 to 442 | 150 to 190 | 484 × 40px |

body and p both have a top margin of 150px. The two margins touch, so they merge into one: p starts at y = 150, like body, and not at y = 300. The `-5%` is counted on the width of the parent. That is 20px for body and 22px for p, and both go past the canvas on each side.

The page has no doctype, so it is in quirks mode. There, body fills the height of html, minus its margins: 300 − 150 = 150px.

### 2. One gradient, three drawings

The gradient has three colors: nothing, then green, then yellow. The two distances between them depend on the font of the box. `lh` is the line height, and `ch` is the width of a 0. In my Chrome, I measure:

| | font size | line height | hole, `.04lh` | green up to `5ch` |
| --- | --- | --- | --- | --- |
| html | 16px | 18px | 0.72px | 40px |
| body | 48px | 2,003.15px | 80.13px | 120px |
| p | 144px | 2,003.15px | 80.13px | 360px |

- On html, there is almost no hole. It is a disc.
- On body, it is a ring, 40px thick.
- On p, the green goes too far to see its end. In the canvas, the point of p that is furthest from the center is 204px away. All of p is green, except the hole.

### 3. The rim grows, the hole stays

`font:3em/53cm'` applies to body and to p. `3em` is three times the font size of the parent. body has 3 × 16 = 48px, and p has 3 × 48 = 144px. The 0 follows: 8, 24, then 72px wide.

`53cm` depends on nothing. It gives the same line height to body and p, so the same hole of 80px. That is needed: the inner edge of the band and the one of the half ring are a single curve.

### 4. fixed: the same center for everyone

Without `fixed`, each gradient would be centered on its own box: at y = 225 for body, and at y = 170 for p. `fixed` ties the background to the window. The three drawings now have the same center, (200, 150), and each box only cuts out its part.

### 5. Who paints what

p is painted over body, and body over html. From back to front:

- **html** covers the canvas: yellow, with the disc in the middle. Above y = 150, it is alone.
- **body** covers everything from y = 150 down. It paints the lower half of the ring, and yellow around it.
- **p** covers the first 40px of body. It hides the yellow there, on the left and on the right, and this makes the band.

The holes of body and p are see-through. The lower half of the disc, and the yellow around it, are those of html.

### 6. Against the target

| | computed | on the target |
| --- | --- | --- |
| band | y = 150 to 190 | y = 150 to 190 |
| disc | y = 110 to 190 | y = 110 to 190 |
| bottom of the hole | y = 230.13 | y = 230 |
| bottom of the ring | y = 270 | y = 270 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gradient is written once, and the font does the rest. With three gradients in `ch`, `pc` and `vw`, and no more `font`, the code takes 219 characters, and 40 pixels change.
- `5ch` can't be `40px`, even if html gives the same length. With `40px` (125 characters), the ring and the band are gone, and 19,110 pixels change.
- `.04` is small on purpose: the hole has to be tiny on html. With `.4lh` and `53mm` (123 characters), body and p keep their hole, but the one of html is ten times bigger. A white dot shows in the middle of the disc, and 160 pixels change.
- `53cm` is two characters shorter than `2000px`. With `2000px`, the code takes 126 characters, and 36 pixels change.
- The line height needs a unit. With `3em/42` (122 characters), it is 42 times the font size, so it grows from body to p. The hole of p goes to 241.9px, the band disappears, and 6,706 pixels change.
- `#0000` is the shortest see-through color here. With `transparent`, the same picture takes 130 characters. With yellow in its place (127 characters), body and p hide the lower half of the disc, and 2,514 pixels change.
- No space between `#0000` and `.04lh`: a color can't contain a dot, so it stops there. With the space, the same picture takes 125 characters. The usual 0 before the dot would break everything: `#00000.04lh` (125 characters for the code) starts with a color of five digits, which doesn't exist. The page is all white.
- `0 5ch` gives two positions to the green. The 0 comes before the end of the hole, so the browser moves it up to there, and the edge is sharp. With `.04lh` written again in its place, the same picture takes 128 characters. Without the 0 (122 characters), the green fades in, and 24,089 pixels change.
- `1q` makes a circle, and its end is so close that the yellow moves up to the end of the green. With `circle` and a 0 after the yellow, the same picture takes 130 characters. Without `1q` (121 characters), the green fades slowly to yellow, up to the corners, and 102,390 pixels change.
- Without `fixed` (119 characters), 16,324 pixels change.
- `font` needs a font name. The lone `'` opens an empty string, and the end of the file closes it. With `a` as a name, the same picture takes 125 characters. Without any name (123 characters), the browser ignores the whole `font`. Only the disc is left, and 19,110 pixels change.
- `*{height:40}` comes first, so that `font` can stay last. Placed after it, the string has to be closed, and the same picture takes 125 characters.
- `font` sets the size and the line height together. With `font-size` and `line-height`, the same picture takes 140 characters.
- Without the height (112 characters), or without the p (121 characters), the band is gone, and 6,578 pixels change.
- `150-5%0` needs no space. With both, the same picture takes 126 characters. This only works because 150 has no unit: in `150px-5%0`, the browser reads a unit named `px-5`, and ignores the margin.
- The margin and the height have no unit: quirks mode reads them as pixels. With `px`, and the space that it needs, the same picture takes 129 characters.
- The rules are nested. With `*{`, `p{` and `* *{` one after the other, the same picture takes 126 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 135 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 437 pixels differ from the target:

- 433 of them are on the circles, less than 1px away from the curve. The target has blended colors there. In my render, each pixel is all green or all yellow.
- The last 4 are white, at the very center of the disc. This is the hole of html. Its radius is 0.72px, and the centers of these four pixels are 0.71px away. With a line height of 0 on html, only these 4 pixels change: they turn green.

Chrome 134, released in March 2025, gives exactly the same picture. The disc also depends on the default font: with Arial on html, `5ch` is 44.48px, and the disc is too big.

The page must have no doctype. With one, the margin and the height without a unit are ignored. Only the disc is left, and 19,110 pixels change. Adding `px` is not enough: body is then only as high as p, the part of the half ring below the band is missing, and 9,242 pixels change. The CSS Battle judge gives the official code a 100% match.
