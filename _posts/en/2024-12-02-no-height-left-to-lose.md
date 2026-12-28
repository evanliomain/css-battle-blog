---
title: "No height left to lose: four pink stairs around a cross in 159 characters"
ref: 2024-12-02
permalink: /2024/12/02/no-height-left-to-lose/
description: "How three boxes with no area, one outline and one border-image draw the four pink stairs and the dark cross of the December 2, 2024 CSS Battle target."
target: /assets/targets/2024-12-02.png
target_url: https://cssbattle.dev/play/MCSE5DRbV6qkXf3F09Ja
colors: ["#e0e7ff", "#d96c7b", "#0b2429"]
player: selenit
chars: 159
score: 687.89
match: 100
code: |
  <p><style>*{outline:solid.6lh#0B2429;background:#68f3;margin:130 200;border-image:conic-gradient(#D96C7B 0 0)199/64q 5vw/5.6em 32q;*{margin:20-20;*{font:78%/0'
---

The December 2 target shows four pink stairs on a very pale lavender background, one per quarter, around a small dark blue cross. Ilya Streltsyn gives the same outline and the same `border-image` to html, body and p, three boxes with no area at all. From html to body, the pink moves out and gets closer to the middle, because body is wider and less high. p has no height left to lose. So its font gets smaller instead.

Use **Teaching colors** to see which box draws which part.

{% include animations/2024-12-02.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* a third box, inside body */
<style>
* {                             /* html, body and p */
  outline: solid .6lh #0B2429;  /* 10px, then 0px on p */
  background: #68f3;            /* see-through blue, on the whole canvas */
  margin: 130 200;              /* html: 0 × 40px */
  border-image:
    conic-gradient(
      #D96C7B 0 0               /* one plain color */
    )
    199                         /* slice: only the corners are left */
    / 64q 5vw                   /* corners 60.47px high, 20px wide */
    / 5.6em 32q;                /* outset: 89.6px, then 69.89px on p */
  * {                           /* body and p */
    margin: 20 -20;             /* 40px wider, and body has no height left */
    * {                         /* p only */
      font: 78% / 0 '           /* a smaller font, no line height */
```

## How it works

### 1. Three boxes with no area

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The rules are nested. `*` matches the three boxes, `* *` matches body and p, and `* * *` matches only p.

The page has no doctype, so it is in quirks mode: numbers without a unit are pixels, and html and body fill the height they are given, minus their margins.

- html: 400 − 2 × 200 = 0px wide, 300 − 2 × 130 = 40px high.
- body: the -20px on each side give it 40px more in width. The 20px at the top and bottom take away 40px of height, all that html had.
- p: 40px wider again. It is empty, so its height is zero.

| | x | y | size |
| --- | --- | --- | --- |
| html | 200 | 130 to 170 | 0 × 40px |
| body | 180 to 220 | 150 | 40 × 0px |
| p | 160 to 240 | 150 | 80 × 0px |

The three boxes have the same center, (200, 150). It is the center of the canvas.

### 2. Two outlines make the cross

An outline is painted around the box, even when the box has no area. `lh` is the height of a line of text. In my Chrome, with the default font, it is 18px. `.6lh` is then 10.8px, and Chrome computes a width of 10px.

- Around html, 0 × 40px, that makes 20 × 60px: the upright bar.
- Around body, 40 × 0px, that makes 60 × 20px: the bar lying down.

They cross in the center, over 20 × 20px, in the same opaque color. p has the same declaration, but no visible outline. That is the job of the last rule, in section 5.

### 3. A pink image, only its corners

The boxes have no border, but `border-image` has its own widths, in lengths, so the image is painted anyway. The outset, `5.6em 32q`, pushes it out of the box: 89.6px at the top and bottom, 30.24px on the sides. For html, the image covers 60.47 × 219.2px.

The gradient has a single color, so the image is plain pink. The slice of 199 cuts it 199px from each edge. Two times 199 is 398px, more than the width and more than the height. Nothing is left for the four sides, and the middle is only painted with the word `fill`. The four corners remain.

Each corner goes into a piece of `5vw` by `64q`, so 20 × 60.47px. On the canvas, I measure four bars of 20 × 60px.

### 4. The same four bars, one step further

body has the same image. But its box is 40px wider and 40px less high than the one of html. So on each side, its bars are 20px further out, and 20px closer to the middle. That is one step of the stairs.

p should make the next step. It is 40px wider, so its bars go 20px further out. But body already has a height of zero. p can't be less high than that. With the same font, its bars stay level with those of body.

### 5. The font makes the last step

`font:78%/0'` applies to p only. The quote opens a string that is never closed. At the end of the code, the browser closes it: the name of the font is an empty string. It is a valid name, and `font` needs one.

This line changes two lengths of p:

- `78%` gives a font of 0.78 × 16 = 12.48px. The outset of `5.6em` goes from 89.6px to 69.89px. The bars of p move 20px closer to the middle.
- `/0` gives a line height of zero. `.6lh` is then 0px, and the outline of p is gone.

Without this rule, the bars of p stay 20px too far from the middle, and the cross is 100px wide. 4,000 pixels change: 3,200 for the pink bars, and 800 for the cross.

| | area of the image | bars: x | bars: y |
| --- | --- | --- | --- |
| html | 60.47 × 219.2px | 170 to 190, 210 to 230 | 40 to 100, 200 to 260 |
| body | 100.47 × 179.2px | 150 to 170, 230 to 250 | 60 to 120, 180 to 240 |
| p | 140.47 × 139.78px | 130 to 150, 250 to 270 | 80 to 140, 160 to 220 |

That makes twelve bars of 1,200 pixels. None of them overlaps another: 14,400 pixels, as many as the pink pixels of the target. The dark cross has 1,200 + 1,200 − 400 = 2,000, as on the target.

### 6. One see-through background

`#68f3` is a blue with 20% opacity: the last `3` is the opacity. The background of html goes to the whole canvas, over white, and gives `#e0e7ff`. body and p have the same background, but no area to paint. So nothing piles up, and there is only one lavender.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `font` changes the outset and the outline of p. With `outline:0;font:78%'` in its place, the same picture takes 167 characters.
- The quote gives `font` its name. Without it (158 characters), the declaration is ignored, and the same 4,000 pixels change as without the rule. With a name, ` a` in place of the quote, the same picture takes 160 characters.
- `78%` is precise. With `77%` or `79%` (159 characters too), 160 pixels change.
- `lh` is there for the `/0`. With `solid 11q` (159 characters too), the outline is also 10px, but p keeps its own, and 800 pixels change. With `solid.6em` (159 characters), the outline is 9px on html and body, p still has one of 7px, and 684 pixels change.
- `.6lh` starts with a period, so it needs no space after `solid`. With the space, the same picture takes 160 characters. The `#` needs none either: 160 characters with it.
- `5.6em` has to follow the font. With `90px` (158 characters), p's bars stay level with body's, and 3,200 pixels change.
- The slice has to be at least half the height of html's image, 109.6px. With `110` or `999` (159 characters), I get the same picture. With `109` (159 characters), the sides of html appear, and 3,200 pixels change.
- `64q` is one character shorter than `60px`, `5vw` one shorter than `20px`, and `32q` one shorter than `30px`. Each of these gives the same picture in 160 characters.
- The widths need a unit: without one, they are multiples of the border, which is zero. With `60` in place of `64q` (158 characters), all the pink is gone, and 14,400 pixels change.
- The third box costs three characters. Without `<p>` (156 characters), its four bars are missing, and 4,800 pixels change.
- `#68f3` is two characters shorter than `#E0E7FF`, which gives the same picture in 161 characters.
- `20-20` needs no space before the minus sign. With it, the same picture takes 160 characters.
- The rules are nested. Written one after the other, with `* *{` and `p{`, the same picture takes 161 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 168 characters.
- `conic-gradient` is one character shorter than `linear-gradient`, which gives the same picture in 160 characters.
- Nothing is closed at the end. With `'}}}</style>` added, the same picture takes 171 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: not a single pixel differs.

The default font counts, because of `em` and `lh`. With the default font at 18px, the bars move and the cross gets thicker: 5,716 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 47,280 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 20px high, and 2,000 pixels change. The CSS Battle judge gives the official code a 100% match.
