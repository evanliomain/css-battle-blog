---
title: "Half a gradient in a variable: three pills in 168 characters"
ref: 2025-09-14
permalink: /2025/09/14/half-a-gradient-in-a-variable/
description: "How one radial gradient with its colors in a variable draws the cream canvas, the three pills and their nine discs of the September 14, 2025 CSS Battle target."
target: /assets/targets/2025-09-14.png
target_url: https://cssbattle.dev/play/8Y18ZBfe1ZMUo5dnVEsR
colors: ["#fffbda", "#30383f", "#d96c7b"]
player: pinpal
chars: 168
score: 680.66
match: 100
code: |
  <p><p m><p><style>*{background:radial-gradient(1q,var(--c,#FFFBDA))50%/39%;[m]{--c:#30383F 5vw,#D96C7B}p{--c:#D96C7B 5vw,#30383F;height:84;clip-path:inset(3vw round 9in
---

The September 14 target shows three horizontal pills on a cream background, one above the other: black, pink, black. Each pill carries three discs of the other color. PINPAL writes a single radial gradient for the whole page, with a hole in it: its colors come from a variable. The variable holds two colors on the pills, swapped on the middle one. On html and body it is not set, and a single color takes its place: that is the cream.

Use **Teaching colors** to see what `clip-path` cuts away, and **Wide view** to see the background tiles that go past the canvas.

{% include animations/2025-09-14.html lang=page.lang %}

## The code, spaced out

```css
<p><p m><p>                       /* three empty p, the second one is marked */
<style>
* {                               /* html, body and the three p */
  background:
    radial-gradient(1q, var(--c, #FFFBDA))  /* flat cream without --c */
    50% / 39%;                    /* centered, tiles of 39% of the width */
  [m] {                           /* the middle p */
    --c: #30383F 5vw, #D96C7B     /* black disc on pink */
  }
  p {                             /* the three p */
    --c: #D96C7B 5vw, #30383F;    /* pink disc on black */
    height: 84;                   /* boxes of 384 × 84px */
    clip-path: inset(3vw round 9in  /* 12px less all around, round ends */
```

## How it works

### 1. A variable can hold a piece of a gradient

`var()` does not have to stand for a single value. Here, `--c` holds the end of the list written inside `radial-gradient()`: a color, a length, a comma and another color. On a p, the browser reads:

`radial-gradient(1q,#D96C7B 5vw,#30383F)`

html and body have no `--c`. There, `var(--c,#FFFBDA)` gives the value after the comma, and the gradient is `radial-gradient(1q,#FFFBDA)`. My Chrome accepts a gradient with one color: it is flat. The background of html goes to the whole canvas, which turns cream.

Without this fallback, the computed background of html and body is `none`. The canvas stays white, and 57,900 pixels change.

### 2. A sharp disc

`1q` is the radius of the gradient, a quarter of a millimeter, about 0.945px. A single length makes a circle.

The first color stops at `5vw`, 5% of 400px: 20px. That is already past the radius. The second color has no position, so it would go to the end of the radius, `1q`. A stop cannot come before the previous one: it is moved to 20px too. The two colors meet at the same place, and the edge is sharp. The disc is 40px wide.

### 3. The middle p swaps the colors

The second p matches both `[m]` and `p`, and both rules set `--c`. The rule of `p` comes last, but it does not win. An attribute selector weighs more than a tag name.

The two rules are nested in `*`. That adds no weight, because `*` weighs nothing. I checked with `:where([m])`, which weighs nothing either: this time `p` wins, and the middle pill is black like the others.

The middle p still takes its height and its `clip-path` from the rule of `p`. Only `--c` is different.

### 4. Three boxes, one every 100px

The p are empty, so `height:84` gives them their height. body has its default margin of 8px, which leaves a width of 400 − 2 × 8 = 384px.

By default, a p has a margin of 16px at the top and at the bottom. Between two p, these margins collapse: 16px are left, not 32px. So a p starts every 84 + 16 = 100px.

| | x | y | size |
| --- | --- | --- | --- |
| first p | 8 to 392 | 8 to 92 | 384 × 84px |
| second p | 8 to 392 | 108 to 192 | 384 × 84px |
| third p | 8 to 392 | 208 to 292 | 384 × 84px |

The first p starts at y = 8, right at the top of body. The page has no doctype, so it is in quirks mode, and the 16px above the first p do not count. With a doctype, it starts at y = 16.

### 5. Three discs with one tile

`39%` is the width of a tile: 39% of 384 is 149.76px. The gradient has no height of its own, so the tile is as high as the p, 84px.

With `50%`, one tile is centered in the p, at x = 200. The background repeats, and the next discs are centered 149.76px further on each side, at x = 50.24 and x = 349.76.

The outer tiles are cut by the edges of the p: the left one would start at x = -24.64. Their discs are whole, since they start at x = 30.24.

### 6. clip-path makes the pills

The boxes are bigger than the pills. `inset(3vw` cuts 3% of 400px, 12px, on each of the four sides. What is left is 360 × 60px. The boxes keep their size and their place, and so do the discs.

`round 9in` rounds the corners of what is left. 9in is 864px, but the visible part is only 60px high. Two corners on top of each other have to share these 60px, so the browser shrinks the radius to 30px. I checked: with `30px` in place of `9in`, no pixel changes.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| pills | 20 to 380 | 20 to 80, 120 to 180, 220 to 280 |
| discs | 30 to 70, 180 to 220, 330 to 370 | 30 to 70, 130 to 170, 230 to 270 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids writing the gradient twice. With a cream background on `*`, a full gradient on `p` and a `background-image` on `[m]`, the same picture takes 199 characters.
- The fallback is shorter than a declaration. With `--c:#FFFBDA` in the rule of `*` and a plain `var(--c)`, the same picture takes 172 characters.
- `[m]` wins wherever it is, so it can come first. That leaves the rule of `p` at the end, where neither its parenthesis nor its brace has to be closed. With the two rules the other way round, the same picture takes 169 characters.
- The attribute is needed. With three plain p (166 characters), the middle pill looks like the others, and 20,910 pixels change.
- `1q` makes a circle and a sharp edge. Without it (165 characters), the gradient is an ellipse that fades from one color to the other, and 56,367 pixels change. With `circle` and a ` 0` after the last color of each list, the same picture takes 176 characters.
- `39%` is one character shorter than `50vh`, which is 150px. With `50vh`, the outer discs move by 0.24px, and 732 pixels change.
- Without `50%/39%` (161 characters), only the middle disc of each pill is left, and 8,299 pixels change.
- `50%` centers the tiles. With `0` (166 characters), the discs move 32.64px to the right, the last one is cut, and 18,762 pixels change.
- `clip-path` keeps the default margins and works with the 384px of the p. With `height:60;margin:20 12 40;border-radius:9in` and `41.6%` as the width of the tiles, the same picture takes 174 characters.
- `5vw`, `3vw` and `9in` are each one character shorter than `20px`, `12px` and `30px`. `5vw` is written twice: with `20px`, the same picture takes 170 characters. With `12px` or with `30px`, it takes 169.
- Without ` round 9in` (158 characters), the pills are rectangles, and 2,724 pixels change.
- Without the height (158 characters), the p are 0px high. The canvas is all cream, and 62,730 pixels change.
- The height has no unit: quirks mode reads it as pixels. With `px`, the same picture takes 170 characters.
- No space after the parenthesis of the gradient. With it, the same picture takes 169 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 179 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,709 pixels differ from the target. 665 of them are on the round ends of the pills and 1,044 on the edges of the discs, less than 1px away from the ideal circles. The long straight edges of the pills are identical.

The page is 308px high, 8px more than the canvas, so a scrollbar can show up. If it takes 15px of width, as in one of my tests, the p are only 369px wide. Hide it before you compare.

The page must have no doctype. With one, the height without a unit is ignored, and the canvas is all cream. Adding `px` is not enough: everything is 8px lower, and 24,282 pixels change. The CSS Battle judge gives the official code a 100% match.
