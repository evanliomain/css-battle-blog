---
title: "192px of radius in a 70px box: an ellipse and a ring in 114 characters"
ref: 2024-10-21
permalink: /2024/10/21/192px-of-radius-in-a-70px-box/
description: "How one border and one radius, shared by html and body, draw the ellipse and the pill-shaped ring of the October 21, 2024 CSS Battle target."
target: /assets/targets/2024-10-21.png
target_url: https://cssbattle.dev/play/94Gm3U5SIbXYOLDs9EG8
colors: ["#f0f0f0", "#e05947"]
player: eguiluz
chars: 114
score: 734.95
match: 100
code: |
  <style>*{*{font:38%a;margin:-83%25}background:#f0f0f0;border:5ch solid#e05947;margin:110 100;border-radius:1in/50%
---

The October 21 target shows a coral red shape on a very light gray background. An ellipse lies flat, and an upright ring in the shape of a pill crosses it. David Eguiluz draws both with html and body only, and with a single border and a single radius. On html, the border fills the whole box and the radius makes an ellipse. On body, the border is thinner, and the radius is far too wide. The browser shrinks it, and the ellipse becomes a pill.

Use **Teaching colors** to tell the two boxes apart.

{% include animations/2024-10-21.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html and body */
  * {                          /* body only */
    font: 38% a;               /* 6.08px, for a thinner border */
    margin: -83% 25            /* 70 × 199.2px */
  }
  background: #f0f0f0;         /* the canvas, and the hole of the ring */
  border: 5ch solid#e05947;    /* 40px on html, 15px on body */
  margin: 110 100;             /* html: 200 × 80px */
  border-radius: 1in / 50%     /* across / down */
```

## How it works

### 1. The nested rule has to win

The browser adds html, head and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The nested `*` only matches what is inside html, so body.

Both rules set a margin, and they weigh the same. So the order decides. Here, `margin:110 100` is written after the nested rule. Before Chrome 130, the browser moved such declarations up, and the nested rule won. [Since Chrome 130](https://web.dev/blog/css-nesting-cssnesteddeclarations), they stay in place, and `110 100` wins on body too. The target only comes out with the first reading, so it is the one I explain here. All my measurements below are made with the nested rule moved to the end of the code.

### 2. One box lying down, one standing up

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given.

- html gets `110 100`. It is 400 − 2 × 100 = 200px wide, and 300 − 2 × 110 = 80px high.
- body starts from the inside of html, between its two side borders of 40px: 120px wide, and 0px high. It loses 25px on each side: 70px. A margin in % counts on the width, even at the top: 83% of 120px is 99.6px. It is negative, so body sticks out by that much at the top and at the bottom: 199.2px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 100 to 300 | 110 to 190 | 200 × 80px |
| body | 165 to 235 | 50.4 to 249.6 | 70 × 199.2px |

Both boxes have their center at (200, 150).

### 3. One border, two thicknesses

`ch` is the width of a 0, so it follows the font.

- html keeps the 16px of the browser. In my Chrome, `5ch` is 40px. The top border and the bottom border fill the 80px of the box. html is solid red.
- body has 38% of 16px, or 6.08px. `5ch` is 15.2px there, and my Chrome draws 15px. 70 − 2 × 15 = 40px are left empty between the two sides: body is a ring.

`font` also needs a name. Here it is `a`, and no font has to exist under that name. With `Times` in its place, no pixel changes in my Chrome.

### 4. On html, the radius fits

`1in/50%` gives two radii to each corner: one across, one down. `1in` is 96px. `50%` counts on the height of the box: 40px on html.

Two corners share the top edge. 2 × 96 = 192px, and html is 200px wide. Everything fits. Between the two corners, 8px of flat edge are left, from x = 196 to x = 204. body is painted over that part, so nobody sees it.

### 5. On body, it does not

On body, `50%` is 99.6px. Two radii one above the other take 199.2px, exactly the height of the box. But `1in` is still 96px. Two of them side by side ask for 192px, and body is only 70px wide.

When radii don't fit, the browser reduces them all by the same ratio, across and down. Here it is 70 / 192, or 0.365:

| | asked for | drawn |
| --- | --- | --- |
| across | 96px | 35px |
| down | 99.6px | 36.3px |

The ends are now almost half circles, and the sides are straight between them. body is a pill. As a check, I wrote `35px/36.3px` for body: 15 pixels change, by 5 levels out of 255 at most.

### 6. The hole is a background

html is solid, so its red goes on inside the ring. body hides it with its own `#f0f0f0`, painted over html. With a see-through body, the ellipse shows in the hole, and 3,200 pixels change: 40 × 80px.

The background of html goes to the whole canvas. That is the light gray all around.

### 7. Against the target

| | target | my render |
| --- | --- | --- |
| ellipse, on y = 150 | x = 100 to 300 | the same |
| ring, on y = 100 | x = 165 to 235 | the same |
| ring, on x = 200 | y = 50 to 250 | the same |
| hole, on y = 150 | x = 180 to 220 | the same |
| hole, on x = 200 | y = 65 to 235 | the same |

## Golf notes

My Chrome does not render the official code like the target (see the end). So I compare with the version where the nested rule is at the end. It takes 114 characters too. Each variant is rendered in the same way, and its length is the one it has in the order of the official code. "The same picture" means that no pixel changes.

- One border and one radius draw two shapes. Without the radius (92 characters), there are two rectangles, and 5,119 pixels change.
- With `50%` alone (110 characters), body is 70 × 199.2px with radii of 35 and 99.6px, which fit. The ring is a tall ellipse, and 3,976 pixels change.
- With `1in` alone (110 characters), the radii are too big for the height of html, and shrink to 40px. html becomes a pill too, and 2,626 pixels change.
- `1in` doesn't follow the font. With `6em` in its place (114 characters too), it is 96px on html, but only 36.5px on body. The radii hardly shrink, the ring is a tall ellipse again, and 3,333 pixels change.
- `1in` is two characters shorter than `100px`, which changes 847 pixels.
- `5ch` is what makes the two thicknesses. With `40px` (115 characters), body is solid and 80px wide, and 8,024 pixels change. It is the same picture without the font (104 characters).
- `font` needs a name. With `font:38%` (113 characters), the declaration is ignored, and 8,024 pixels change as well. With `font-size:38%`, the same picture takes 118 characters.
- `-83%25` needs no space, thanks to the `%`. With `-100 25` (115 characters), body is 200px high, and 267 pixels change. With `-82%`, 795 pixels change, and with `-84%`, 587.
- Without the margin of body (100 characters), it takes the `110 100` of html, and 21,205 pixels change.
- The rules are nested. With `*{` and `* *{` one after the other, the same picture takes 116 characters. With `body{` for the second one, it takes 117.
- No space in `38%a`, in `-83%25` or before `#e05947`. With any one of the three, the same picture takes 115 characters.
- The margins have no unit. With `px`, the same picture takes 120 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 123 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws a big arch, cut by the bottom of the canvas, with a small red block against its right side. 21,038 pixels differ from the target.

This comes from the order of the declarations. `margin:110 100` is written after the nested rule, and it wins on body. body is then only 30 × 30px, and its margins push html down to a height of 330px. With the nested rule moved to the end, `border-radius:1in/50%;*{font:38%a;margin:-83%25`, the ellipse and the ring are back. With `!important` on the margin of body, I get the same picture.

824 pixels then differ from the target. All of them are on the curves, and the two outlines are never more than 1.2px apart. The straight sides are identical.

The thickness of the ring depends on the font. With `Arial` in place of `a`, a 0 is wider, the ring is 16px thick, and 535 pixels change.

The page must have no doctype. With one, even with the nested rule at the end, the margins without a unit are ignored, and 47,981 pixels change. Adding `px` is not enough: body is only 30px high, and 7,413 pixels change. It also needs a `height` of 169.2px, and then the picture is the same. The CSS Battle judge gives the official code a 100% match.
