---
title: "A ring with its top covered: a U between four bars in 154 characters"
ref: 2025-12-21
permalink: /2025/12/21/a-ring-with-its-top-covered/
description: "How one border on html and body, and an empty p in the background color, draw the U and the four bars of the December 21, 2025 CSS Battle target."
target: /assets/targets/2025-12-21.png
target_url: https://cssbattle.dev/play/ArcjIfPj8fkr7EX2Km56
colors: ["#2f5a76", "#f3ac3c"]
player: levito
chars: 154
score: 692.17
match: 100
code: |
  <p><style>*{background:#2F5A76}&{&,>*{border:5vw solid#F3AC3C}margin:70 90 170;border-inline:0;>*{margin:-120 60;border-radius:5ch}p{margin:-20;height:120
---

The December 21 target shows a light orange U on a slate blue background. Its two bottom corners are round. Two horizontal bars stick out on each side: the lower ones run into the U, the upper ones only touch its corners. Veit Lehmann gives the same border to html and to body. The one of html makes the bars, the one of body makes a tall ring. An empty p, in the color of the background, then hides the top of the ring.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see the part of the ring that goes past the canvas.

{% include animations/2025-12-21.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty: it will hide things */
<style>
* { background: #2F5A76 }       /* the canvas, and the color that hides */
& {                             /* html */
  &, > * {                      /* html and body, not p */
    border: 5vw solid#F3AC3C    /* 20px */
  }
  margin: 70 90 170;            /* html: 220 × 60px */
  border-inline: 0;             /* no sides on html: two bars are left */
  > * {                         /* body */
    margin: -120 60;            /* 100 × 260px, sticks out of html */
    border-radius: 5ch          /* 40px in my Chrome */
  }
  p {
    margin: -20;                /* over the borders of body */
    height: 120                 /* from y = -30 to y = 90 */
```

## How it works

### 1. Three boxes, one rule for two of them

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

Outside any other rule, `&` matches html. Inside `&{…}`:

- `&,>*` matches html and its children, so html and body;
- `>*` matches body only;
- `p` matches p, wherever it is in html.

So html and body share the border, and p has none. `5vw` is 5% of the 400px of the canvas: 20px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 310 | 70 to 130 | 220 × 60px |
| body | 150 to 250 | -30 to 230 | 100 × 260px |
| p | 150 to 250 | -30 to 90 | 100 × 120px |

### 2. html makes the bars

90px on each side leave 400 − 2 × 90 = 220px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 70 − 170 = 60px.

`border-inline:0` removes the left and right borders. It comes after the shared border, so it wins. The top border and the bottom border are left, 20px each, with 20px between them.

### 3. body makes a ring

On the sides, 220 − 2 × 60 = 100px. In quirks mode, body fills html too, minus its own margins. The margins are negative here, so they add up: 20 + 2 × 120 = 260px. body sticks out of html by 120px at the top and at the bottom, counted from the inside of the bars. It starts 30px above the canvas.

`5ch` is five times the width of a 0. In my Chrome, that is 40px. The border is 20px thick, so the inside of the ring has a radius of 40 − 20 = 20px.

### 4. p opens the ring

p is inside the borders of body, where 60px of width are left. With a margin of -20px on every side, it grows to 60 + 2 × 20 = 100px, the full width of body. It also moves up by 20px, over the top border.

With `height:120`, p goes from y = -30 to y = 90. It is painted after html and body, and it has the color of the canvas. It hides the top of the ring, and what is left is a U. p has no round corners: the two ends of the U are cut straight.

### 5. The background hides the middle of the bars

All three boxes have the same background. The one of html goes to the whole canvas. The two others hide the middle of the bars:

- p hides 100px of the top bar, from x = 150 to x = 250;
- the background of body hides the bottom bar between the two arms of the U, over 60px. With a see-through body, those 1,200 pixels turn orange.

The top bars stop at x = 150 and x = 250, at y = 90. The arms of the U start right there. The bars and the arms meet at a single point on each side.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| top bars | 90 to 150, 250 to 310 | 70 to 90 | 60 × 20px each |
| bottom bars | 90 to 150, 250 to 310 | 110 to 130 | 60 × 20px each |
| U | 150 to 250 | 90 to 230 | 100 × 140px |
| inside of the U | 170 to 230 | 90 to 210 | 60 × 120px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `&,>*` gives one border to two boxes. With the border written once for html and once for body, `border-block` on html and no more `border-inline:0`, the same picture takes 163 characters.
- p stays out of that rule. With the border on `*`, p needs a `border:0`, and the same picture takes 158 characters.
- `border-inline:0` has to come after the shared border. Placed before it (154 characters too), html gets its sides back, body is only 60px wide, and 10,942 pixels change.
- `5vw` is one character shorter than `20px`, and `5ch` one shorter than `40px`. Each of these gives the same picture in 155 characters.
- The third value of `margin:70 90 170` sets the height of html. With `70 90` (150 characters), html is 160px high, body is 100px higher too, and 9,659 pixels change.
- Without the -120px, `margin:0 60` (151 characters), body is only 120px high and p covers all of it. 12,433 pixels change.
- Without the margin of p (143 characters), p only covers the inside of the ring: its top stays visible, and 3,598 pixels change. Without the height (143 characters), p hides nothing, and 3,630 pixels change.
- Those 3,630 pixels are all that p is for. The code without p and its rule takes 127 characters.
- The rules are nested. With the four rules after `*` written side by side, `&,&>*{`, `&{`, `&>*{` and `p{`, the same picture takes 156 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 168 characters.
- No space before the `#` of the border. With it, the same picture takes 155 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 164 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 213 pixels differ from the target. All of them are on the edges of the two round corners of the U, less than 1px away from the curve. The straight edges are identical. With `40px` in place of `5ch`, the same 213 pixels differ.

The page must have no doctype. With one, the margins and the height without a unit are ignored, and 37,242 pixels change. Adding `px` is not enough: html and body no longer fill the height, body is only 120px high, and 11,579 pixels change. The CSS Battle judge gives the official code a 100% match.
