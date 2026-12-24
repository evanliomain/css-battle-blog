---
title: "A background that bites: three discs and a stem in 155 characters"
ref: 2025-12-14
permalink: /2025/12/14/a-background-that-bites/
description: "How four shadows shared by html and body draw three discs, a stem, the background and a bite on the December 14, 2025 CSS Battle target."
target: /assets/targets/2025-12-14.png
target_url: https://cssbattle.dev/play/qPIDsl1GfFSfpmk01pQO
colors: ["#f3ac3c", "#492d01"]
player: underdude
chars: 155
score: 691.3
match: 100
code: |
  <style>*{color:492D01;margin:150 215 45 155;box-shadow:inset 1in 0,0 0 0 38em#F3AC3C,-96q 0,-45vw 0 0 32q;*{margin:-45-150 60 90;border-radius:1in;font:5%a
---

The December 14 target shows dark brown shapes on a light orange background: a large disc with a stem going down, a smaller disc with a bite on its right, and a third disc, whole. Janne Ala-Äijälä draws everything with one list of four shadows, shared by html and body. One of them is orange. On html it is the background. On body the font is tiny, so the same shadow is only a ring, and it bites the disc next to it.

Use **Teaching colors** to tell the shadows apart, and **Wide view** to see the ones that html hides.

{% include animations/2025-12-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  color: 492D01;                 /* the brown, without its # */
  margin: 150 215 45 155;        /* html: 30 × 105px */
  box-shadow:
    inset 1in 0,                 /* fills the box */
    0 0 0 38em#F3AC3C,           /* html: the background, body: the bite */
    -96q 0,                      /* a copy, 90.71px to the left */
    -45vw 0 0 32q;               /* a larger copy, 180px to the left */
  * {                            /* body */
    margin: -45-150 60 90;       /* 90 × 90px */
    border-radius: 1in;          /* a disc */
    font: 5%a                    /* 38em is 30.4px here */
```

## How it works

### 1. Two boxes

The page has no content. The style tag is in head, and neither is displayed. Two boxes are left: html, and body inside it. The first `*` matches both. The nested `*` needs a parent, so of these two it only matches body, and its margins replace the first ones.

There is no doctype, so the page is in quirks mode. A margin without a unit is read in px, and html and body fill the height they are given, minus their margins.

| | width | height | x | y |
| --- | --- | --- | --- | --- |
| html | 400 − 155 − 215 = 30px | 300 − 150 − 45 = 105px | 155 to 185 | 150 to 255 |
| body | 30 − 90 + 150 = 90px | 105 + 45 − 60 = 90px | 245 to 335 | 105 to 195 |

The -150px on the right make body wider than html. The 90px on the left push it completely out of html.

### 2. A shadow that fills its box

`inset 1in 0` paints inside the box, around a hole that has the size of the box. The hole moves 96px to the right. html is 30px wide and body is 90px wide, so in both the hole is gone, and the whole box is filled.

This shadow has no color, so it takes the text color: `492D01`. In quirks mode, `color` accepts a hex color without its `#`. On html, this gives the stem.

### 3. The background is a shadow

Nothing sets a background here. `0 0 0 38em#F3AC3C` does not move the shadow, but spreads it by 38em. On html, the font size is 16px, so 38em is 608px. The canvas is only 400px wide: all of it turns orange, except under the box of html, because an outer shadow is not painted under its own box. The inset shadow is there.

In a list of shadows, the first one is on top. The last two shadows of html are therefore painted under the orange one, and never show. They would be two vertical bars, on the left of the stem.

### 4. Three discs from body

The radius of `1in` is more than half of body, so the browser reduces it to 45px, and body is a disc. Its shadows follow this shape:

- `inset 1in 0` fills body: this is the disc on the right;
- `-96q 0` is a copy of the same size. `q` is a quarter of a millimeter, so 96q is 90.71px. The copy goes from x = 154.29 to x = 244.29, right next to body;
- `-45vw 0 0 32q` is a copy 45% of 400 = 180px to the left, and 30.24px larger all around. Its radius is 45 + 30.24 = 75.24px.

body is painted after html, so these discs go over the background and over the top of the stem.

### 5. The same shadow bites

`font:5%a` sets the font size of body to 5% of 16px, which is 0.8px. In my Chrome, `getComputedStyle` gives a font size of 6px, but 38em is 30.4px there: the em does count from 0.8px.

So the orange shadow of body is no longer a background, but a ring of 30.4px around the disc. It comes before the two copies in the list, so it is painted over them. It has the color of the background: the only thing it shows is a bite in the middle disc. The large disc is too far away for it, 180px to the left.

On the target, I measure:

| | center | radius | what is seen |
| --- | --- | --- | --- |
| large disc | (110, 150) | 75px | x from 35 to 185 |
| middle disc | (200, 150) | 45px | y from 105 to 195, partly under the large disc |
| bite | (290, 150) | 75px | cuts the middle disc at x = 215, at mid-height |
| disc on the right | (290, 150) | 45px | x from 245 to 335 |

The stem goes from x = 155 to x = 185, down to y = 255.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One orange shadow makes the background and the bite. Without it (137 characters), the canvas is white, there is no bite, the bars of html show, and 91,459 pixels change.
- `font:5%a` changes the size of one shadow only. Without it (146 characters), 38em is 608px in body too: the orange covers all but the disc on the right, and 23,374 pixels change. With a variable, `var(--a,38em)` in the list and `--a:30.4px` in body, the same picture takes 166 characters.
- `font` needs a font name: `a` is enough, even if no such font exists. With `font-size:5%`, the same picture takes 159 characters.
- The order counts. With the orange shadow at the end of the list (155 characters too), the bite is gone, the bars of html show, and 8,802 pixels change.
- The inset shadow stands in for a background. Without it (143 characters), the stem is white, the disc on the right is orange, and 8,263 pixels change.
- Three shadows share the text color. It is written once, and without its `#`: with it, the same picture takes 156 characters.
- `-45vw` is one character shorter than `-180px`, for the same picture. `-96q` and `32q` are one character shorter than `-90px` and `30px`, but not quite the same size: 275 and 563 pixels change with these.
- The rules are nested. With `}*>*{` in place of `;*{`, the same picture takes 157 characters.
- The margins have no unit. With `px`, the same picture takes 172 characters.
- Three spaces are left out: in `-45-150`, before `#F3AC3C` and in `5%a`. Each one put back makes 156 characters, for the same picture.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 165 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,503 pixels differ from the target. All of them are on the edges of the discs and of the bite, less than 1.3px away from the curve. The straight edges of the stem are identical. With `37.5em`, `-90px`, `-180px` and `30px` in the shadows, 1,497 pixels still differ.

The page must have no doctype. With one, the margins and the text color are ignored, and 30,121 pixels change. With `px` and the `#` added, 25,151 pixels still change: html and body no longer fill the height. With `height:105px` on html and `height:90px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
