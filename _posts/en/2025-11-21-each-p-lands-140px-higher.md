---
title: "Each p lands 140px higher: seven pills in 133 characters"
ref: 2025-11-21
permalink: /2025/11/21/each-p-lands-140px-higher/
description: "How three empty p, pulled up by a negative margin, and three shadows each draw the seven pills of the November 21, 2025 CSS Battle target."
target: /assets/targets/2025-11-21.png
target_url: https://cssbattle.dev/play/PFs2OfTjQUUy6j3zN2qv
colors: ["#a455d9", "#c899e8"]
player: eguiluz
chars: 133
score: 712.6
match: 100
code: |
  <p><p><p><style>*{background:#a455d9;margin:54 50-314;p{height:120;border-radius:1in;color:#fff6;box-shadow:0 129Q,30vw 2in,-30vw 2in
---

The November 21 target shows seven lilac pills on a purple background, in three columns. There are two whole pills on each side. The three of the middle column are shifted by half a step, so the edges of the canvas cut the first and the last. David Eguiluz stacks three empty p from the bottom to the top, with a big negative margin. Each p has three shadows. The p cannot be seen: all the pills are shadows.

Use **Teaching colors** to see which p makes which pill, and **Wide view** to see the third p and the two pills that fall outside the canvas.

{% include animations/2025-11-21.html lang=page.lang %}

## The code, spaced out

```css
<p><p><p>                     /* three boxes, one after the other in body */
<style>
* {                           /* html, body and the three p */
  background: #a455d9;        /* the canvas, and the boxes that must not show */
  margin: 54 50 -314;         /* 54px at the top, 50px on the sides, -314px at the bottom */
  p {
    height: 120;              /* 100 × 120px */
    border-radius: 1in;       /* 96px, brought down to 50px */
    color: #fff6;             /* white at 40%, for the shadows */
    box-shadow:               /* no color: the text color is used */
      0 129Q,                 /* middle column, 121.89px down */
      30vw 2in,               /* right column: 120px right, 192px down */
      -30vw 2in               /* left column: 120px left, 192px down */
```

## How it works

### 1. One margin on three levels

The browser adds html, head and body. A new `<p>` closes the one before, so the three p follow each other in body. The `<style>` tag ends up in the third p. It is not displayed, and the three p are empty.

`*` gives the same margin to html, body and p. On the sides, it adds up: 400 − 6 × 50 = 100px of width for p, from x = 150 to x = 250.

At the top, html is 54px down. Then the top margins of body and of the first p collapse into a single one of 54px. So the first p starts at y = 54 + 54 = 108.

The page has no doctype, so it is in quirks mode. There, a margin or a height without a unit is read as pixels.

### 2. Each p goes up

Between two p, the bottom margin of the first one (-314px) and the top margin of the next one (54px) collapse too. When one is negative, they are added: 54 − 314 = -260px. The first p is 120px high, so the next one starts 120 − 260 = -140px away, which means 140px higher.

| | x | y |
| --- | --- | --- |
| first p | 150 to 250 | 108 to 228 |
| second p | 150 to 250 | -32 to 88 |
| third p | 150 to 250 | -172 to -52 |

The third p is entirely outside the canvas.

### 3. A radius that is too big

`1in` is 96px. Two round corners of 96px do not fit on a side of 100px, so the browser scales them down to 50px. The top and the bottom are half circles, with 20px of straight side between them.

### 4. Nine shadows, seven pills

With no blur and no spread, a shadow is a copy of the box. Each p casts three:

| | middle | sides |
| --- | --- | --- |
| offset | 0, 121.89px | ±120px, 192px |
| first p | y = 229.89 to 349.89 | y = 300 to 420 |
| second p | y = 89.89 to 209.89 | y = 160 to 280 |
| third p | y = -50.11 to 69.89 | y = 20 to 140 |

The two side shadows of the first p start exactly at the bottom of the canvas: they are never seen. Seven shadows are left.

The offsets make the shift between the columns: 192 − 121.89 = 70.11px, about half of the 140px step.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| side pills, top | 30 to 130, 270 to 370 | 20 to 140 | 100 × 120px each |
| side pills, bottom | 30 to 130, 270 to 370 | 160 to 280 | 100 × 120px each |
| middle, top | 150 to 250 | 0 to 70 | 100 × 70px |
| middle | 150 to 250 | 90 to 210 | 100 × 120px |
| middle, bottom | 150 to 250 | 230 to 300 | 100 × 70px |

### 5. Why the p go up

The p have the purple of the canvas, so they do not show on it. But a purple box could hide a pill. The middle shadow of the second p lands on the box of the first p, and the one of the third p lands on the box of the second.

The p are painted in the order of the code. The shadow of the second p comes after the box of the first one, so it goes on top. I put the same three boxes in the opposite order, the first p at the top: two middle pills are then almost entirely covered, and 14,163 pixels change.

### 6. 40% white makes the lilac

The shadows have no color in the code, so they take the text color. `#fff6` is short for `#ffffff66`, white at 40%. Over `#a455d9`, it gives `#c899e8`, the lilac I measure on the target. No shadow covers another one, so the seven pills have the same lilac.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The margin is written once for html, body and p. With a margin on p only, `margin:108 142-368` (body then keeps its own 8px), the same picture takes 135 characters.
- Without the `-314` (129 characters), the p go down instead of up. Only the pill of the first p is left, the second p hides a part of it, and 57,110 pixels change.
- Each `<p>` is 3 characters. With two of them (130 characters), the three pills of the third p are missing, and 26,008 pixels change.
- The color is written once, in `color`. With `#fff6` in each shadow, the same picture takes 136 characters.
- `#fff6` is two characters shorter than `#c899e8`. With the opaque color, the code takes 135 characters, and 1,523 pixels change, by one level per channel at most.
- `129Q` is one character shorter than `122px`. With `122px`, the code takes 134 characters, and 376 pixels change.
- `2in` is two characters shorter than `192px`, and it is there twice: with `192px`, the same picture takes 137 characters. `30vw` is one shorter than `120px`: with `120px`, the same picture takes 135 characters.
- `1in` is one character shorter than `50px`. With `50px`, the same picture takes 134 characters.
- No space is needed before a minus sign: `50-314` is two values. With the space, the same picture takes 134 characters.
- The margins and the height have no unit. With `px`, the same picture takes 142 characters: the space before `-314px` is then needed too.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 143 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,459 pixels differ from the target. Of these, 2,193 are less than 1px away from the outline of a pill. The 266 others differ by a single level per channel. They are a trace of the outline of the first two p, in the middle column: with `p{background:0 0}` added, they are all gone.

The page must have no doctype. With one, the margins and the height without a unit are ignored, no pill is left, and 62,194 pixels change. With a doctype and `px`, I get the same picture as with the official code. The CSS Battle judge gives the official code a 100% match.
