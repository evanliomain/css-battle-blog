---
title: "One orange for the page and the bite: a crescent and two discs in 115 characters"
lang: en
ref: 2026-12-23
permalink: /2026/12/23/one-orange-for-the-page-and-the-bite/
description: "How one shadow in em, shared by html and the body, fills the page on one and carves a crescent on the other, in the December 23, 2026 CSS Battle target."
target: /assets/targets/2026-12-23.png
target_url: https://cssbattle.dev/play/9l2L69oWGAtfQHVcms9f
colors: ["#e38f66", "#ffffff", "#2f2f2f"]
player: evanliomain
chars: 115
score: 733.67
match: 100
code: |
  <style>*{background:#2f2f2f;scale:-1;font:9%a;box-shadow:63Q 0 0 8mm#fff,0 0 0 233em#e38f66;border-shape:circle(21Q
---

The December 23 target shows a white crescent, a white disc and a small dark disc between them, on an orange background. I draw it with one rule and no added tag. `html` and the `body` get the same two shadows, a white one and an orange one. The orange one is sized in `em`, and `1em` is not the same on both: on `html` it fills the page, on the `body` it is just big enough to carve the crescent.

**Teaching colors** show which shadow comes from which box: in real colors, the two oranges blend together.

{% include animations/2026-12-23.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and the body */
  background: #2f2f2f;           /* dark gray: the whole canvas */
  scale: -1;                     /* a half turn: html once, the body twice */
  font: 9% a;                    /* 1em = 1.44px on html, 0.13px on the body */
  box-shadow:
    63Q 0 0 8mm #fff,            /* white disc, radius 50, 60px to the side */
    0 0 0 233em #e38f66;         /* 335px on html, 30px on the body */
  border-shape: circle(21Q);     /* a disc of radius 20, in the center */
}
```

## How it works

### 1. Two boxes, one shape

The page has no doctype, so it runs in quirks mode and `html` fills the window: I measured 400 × 300. The `body` keeps its default margin of 8: it is 384 × 284. The margin is the same on all sides, so both boxes are centered on (200, 150).

`border-shape:circle(21Q)` replaces the rectangle of each box with a disc. 1Q is 0.945px, so the radius is 19.84px. With no position given, the disc is in the center of the box. That is where the target has its small dark disc.

The `html` background still paints the whole canvas: at this point, everything is dark gray.

### 2. The white shadow

A shadow copies the shape, not the rectangle. `63Q 0 0 8mm#fff` moves the copy 59.53px to the right and makes it 30.24px bigger all around. That gives a white disc of radius 19.84 + 30.24 = 50.08.

An outer shadow is never painted under the shape that casts it. The disc in the center stays empty, and it cuts into the white disc.

### 3. The orange shadow, on html

`0 0 0 233em#e38f66` does not move. It only spreads, by 233em.

`font:9%a` sets the font size to 9% of the parent's. For `html`, that is 9% of 16px: 1em is 1.44px, and the shadow spreads by 335.52px. The corners of the canvas are 250px from the center, so the orange covers everything, except the hole.

The first shadow in the list is painted on top. The white disc stays above the orange.

### 4. scale:-1

`scale:-1` flips a box both ways around its center, which is a half turn. On `html`, the white disc goes from the right to the left: its center moves from x = 259.53 to x = 140.47. The hole and the orange are centered, so they do not change.

### 5. The orange shadow, on the body

The `body` is inside `html`, so its 9% is taken from 1.44px. 1em is only 0.13px, and the same 233em is 30.2px.

The orange shadow is now a disc of radius 19.84 + 30.2 = 50.04. The `body` is painted after `html`, so this disc covers the right side of the white one. What is left is the crescent.

I checked both sizes. With `335px` on both boxes, the `body` hides the white disc completely. With `30px` on both, the page stays dark gray around the discs.

### 6. The white shadow, on the body

The white shadow is in `Q` and `mm`, which do not depend on the font: it is the same on both boxes. The `body` turns with its own rule, and once more with `html`, which contains it. Two half turns cancel out, so its white disc is on the right.

It is painted above everything else, but not under the shape of the `body`. The dark background shows in the hole, as if a small disc sat on top.

### 7. Under half a pixel

The discs are not exactly on the target's pixels: the crescent starts at x = 90.39 instead of 90, and the right disc ends at 309.61 instead of 310. The site scores it 100%.

## Golf notes

- The orange is written once, for the page and for the bite.
- The dark disc has no box of its own: it is the hole in the shadows.
- `border-shape:circle(21Q` needs no `margin`, no `width` and no `border-radius`: the shape centers itself.
- `font` needs a size and a family. `a` is a family name that does not exist, and one letter is enough.
- `8mm`, `63Q` and `21Q` are each shorter than the same size in `px`.
- `circle(` comes last, so the parenthesis and the rule are not closed.
