---
title: "A small copy hides a quarter: a cut disc in 85 characters"
ref: 2026-02-08
permalink: /2026/02/08/a-small-copy-hides-a-quarter/
description: "How one gradient, painted large by html and small by body, draws the cut disc and the small disc of the February 8, 2026 CSS Battle target."
target: /assets/targets/2026-02-08.png
target_url: https://cssbattle.dev/play/yjL32QG15jMJqvxr1DRd
colors: ["#dd7777", "#664444"]
player: levito
chars: 85
score: 777.92
match: 100
code: |
   <style>*{*{scale:.444;margin:93 53 3 143}background:radial-gradient(1q,#644 5lh,#D77
---

The February 8 target shows a big brown disc on a pink background. Its lower right quarter is missing, and a small brown disc sits in the gap. Veit Lehmann writes a single background, and gives it to both html and body. html paints the big disc. body is shrunk: its pink square hides the quarter, and its own disc is the small one.

With **Teaching colors**, the two discs and the square of body each have their own color.

{% include animations/2026-02-08.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<style>                 /* a real no-break space: 1 character */
* {                           /* html and body */
  * {                         /* body, but not html */
    scale: .444;
    margin: 93 53 3 143       /* a box of 204 × 204px */
  }
  background:                 /* back in the first rule */
    radial-gradient(
      1q,                     /* a circle */
      #644 5lh,               /* brown up to 90px */
      #D77                    /* then pink at once */
```

## How it works

### 1. Two rules in one

The first `*` matches every element: html, head, body and `<style>`. The nested `*` matches every element that is inside another one. That is the same list without html. head and `<style>` are not displayed, so only html and body matter.

`background` comes after the nested block, but it still belongs to the first `*`. So html and body both get it. Only body gets the scale and the margins.

### 2. The big disc

The background of html covers the canvas. html is 400 × 300px, and the gradient is centered in it, at (200, 150).

- `1q` is the radius of the gradient, less than 1px. A single length also makes it a circle.
- `#644 5lh` is brown up to 5 line heights. A line is 18px in my Chrome, so that is 90px. A color stop can go past the radius.
- `#D77` has no position, so it is at 100% of the radius: less than 1px. That is before 90px, so the browser moves it to 90px too. The brown turns pink at once, and the edge is sharp.

This gives a disc of radius 90px, from x = 110 to x = 290 and from y = 60 to y = 240.

### 3. The box of body

CSS Battle pages have no doctype, so they are in quirks mode. A margin without a unit is in px, and body fills the height of html.

- Width: 400 - 143 - 53 = 204px.
- Height: 300 - 93 - 3 = 204px.

body is a square, from (143, 93) to (347, 297). Its center is at (245, 195). That is also the center of the lower right quarter of the big disc, which goes from (200, 150) to (290, 240).

### 4. The same background, smaller

html already has a background for the canvas, so body paints its own in its own box, on top. It is the same gradient: a disc of radius 90px in the middle, and pink around it.

`scale:.444` shrinks body around its center, with everything it paints:

- The square goes from 204 to 90.6px.
- The radius of the disc goes from 90 to 39.96px. The target wants 40.

### 5. The missing quarter

The small square now goes from (199.7, 149.7) to (290.3, 240.3). It covers the whole quarter of the big disc, with 0.3px to spare on each side. It has the same pink as the canvas, so its own edges don't show: the big disc just looks cut.

The small disc is in the middle of the square, with 5.3px of pink around it at the closest points.

### 6. What the no-break space does

A no-break space is not white space for the HTML parser. It opens body, and stays there as a line of text. There is nothing to see in it, but body is not empty anymore.

Without it, body keeps its place and its size, but html grows from 300 to 390px. In my Chrome, an empty body gets its top margin a second time at the bottom, instead of its 3px: 93 + 204 + 93 = 390. The two margins of an empty box merge, and the larger one wins.

The gradient of html is centered in those 390px, so the big disc moves down by 45px, to y = 195. The small square then cuts it on the side, and no longer in the corner.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The no-break space costs one character. Without it (84 characters), 14,376 pixels change. A plain space (85 characters) is dropped by the parser, and the same 14,376 pixels change. A letter `a` keeps html at 300px, but it shows: 11 pixels change.
- One background for two elements. With `&` instead of the first `*` (85 characters), only html has it. The quarter is not hidden, there is no small disc, and 2,921 pixels change.
- The nested `*` keeps html out. With everything in one rule, `*{scale:.444;margin:93 53 3 143;background:…` (83 characters), html shrinks and moves too, and 66,972 pixels change.
- Nesting is shorter than two rules. With `* *{…}*{…`, the same picture takes 87 characters.
- The background comes last, so its parenthesis stays open. With the background first, it needs `);` before the nested `*`, and the same picture takes 86 characters.
- `1q` is a very short way to ask for a circle with a sharp edge. Without `1q,` (82 characters), the big disc becomes an ellipse, both edges are blurred, and 97,207 pixels change. With `circle,` (89 characters), both discs are round, but their edges are still blurred, and 95,477 pixels change.
- `5lh` is one character shorter than `90px`. With `90px`, the same picture takes 86 characters.
- `scale` makes the small disc. Without `scale:.444;` (74 characters), the two discs have the same size, and 17,628 pixels change.
- `scale:.444` is shorter than a transform. With `transform:scale(.444)`, the same picture takes 96 characters.
- In quirks mode, margins need no unit. With `93px 53px 3px 143px`, the same picture takes 93 characters.
- Both colors have a short form. With `#664444` and `#DD7777`, the same picture takes 91 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 95 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are in the right place, but 2,332 pixels differ from the target, with the same rule as in the golf notes. They are all less than 10px from an edge. The target has many slightly different shades there: 2,765 colors in the whole image, against 7 in my render.

181 of these pixels are in the column x = 199 and the row y = 149, along the missing quarter. The pink square starts at 199.7 and 149.7, while the target is cut at 200 and 150.

The flat colors are close, but not equal: `#dd7777` and `#664444` on my render, `#db7777` and `#674343` in the target. The CSS Battle judge gives the official code a 100% match.
