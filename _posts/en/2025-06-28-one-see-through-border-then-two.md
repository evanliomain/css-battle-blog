---
title: "One see-through border, then two: three shades of teal in 137 characters"
ref: 2025-06-28
permalink: /2025/06/28/one-see-through-border-then-two/
description: "How three nested boxes with nothing but borders, and two colors in the code, draw the three shades of the June 28, 2025 CSS Battle target."
target: /assets/targets/2025-06-28.png
target_url: https://cssbattle.dev/play/b1PeaEWCOZkzMahgYXYA
colors: ["#9cbbc2", "#749faa", "#5a8d9a"]
player: gunnar
chars: 137
score: 708.39
match: 100
code: |
  <p><style>*{margin:80 30;border:48q solid;color:#5A8D9A99;*{margin:-125 45;border-width:125 0;p{height:50;color:5A8D9A;margin-inline:50%0
---

The June 28 target shows teal bands on a white background. A light frame, wider than tall, is crossed by two vertical bands that touch: a light one on the left, a dark one on the right. Where the light band covers the frame, the shade is darker. A white rectangle cuts everything in the middle. Gunnar Bittersmann draws all of it with the borders of html, body and p. The borders of html and body are translucent, so they get darker where they overlap.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2025-06-28.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty */
<style>
* {                             /* html, body and p */
  margin: 80 30;                /* only html keeps it: 340 × 140px */
  border: 48q solid;            /* 45px in my Chrome, in the text color */
  color: #5A8D9A99;             /* translucent: 60% */
  * {                           /* body and p */
    margin: -125 45;            /* body: 160 × 300px */
    border-width: 125 0;        /* two blocks of 125px, no sides */
    p {
      height: 50;               /* the gap between the two blocks */
      color: 5A8D9A;            /* the same color, but opaque */
      margin-inline: 50% 0      /* the right half of body */
```

## How it works

### 1. Three boxes, one inside the other

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left: html, body and p.

The first `*` matches all of them. The second one is nested in the first, so it needs a parent: it matches body and p, but not html. No box has a background. Everything on screen is a border.

| | x | y | size | borders |
| --- | --- | --- | --- | --- |
| html | 30 to 370 | 80 to 220 | 340 × 140px | 45px all around |
| body | 120 to 280 | 0 to 300 | 160 × 300px | 125px at the top and bottom |
| p | 200 to 280 | 0 to 300 | 80 × 300px | 125px at the top and bottom |

### 2. html makes the frame

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read as pixels, and html fills the height of the window, minus its margins: 300 − 2 × 80 = 140px. For the width, 400 − 2 × 30 = 340px.

`1q` is a quarter of a millimeter, about 0.945px, so `48q` is 45.35px. My Chrome draws a border of 45px. The inside of the frame is 340 − 90 = 250px wide and 140 − 90 = 50px high. It is the white rectangle.

### 3. body makes two blocks

On the sides, 250 − 2 × 45 = 160px. The vertical margins are negative, so they add up: 50 + 2 × 125 = 300px. body goes from the top to the bottom of the canvas.

`border-width:125 0` removes the side borders. It leaves 125px of border at the top, 125px at the bottom, and 300 − 250 = 50px of empty space in between. This gap is at the same height as the inside of html, from y = 125 to y = 175, so the white rectangle stays white.

### 4. p takes the right half

p follows the same rule as body, inside body. It moves up by 125px too, and it has the same two blocks. With `height:50`, its gap falls on the one of body.

`margin-inline` replaces the left and right margins only. `50%` is half the width of body: 80px on the left, and 0 on the right. p goes from x = 200 to x = 280.

### 5. Two colors in the code, three shades on screen

`border:48q solid` gives no color, so each border takes the text color of its box.

In `#5A8D9A99`, the last two digits are the opacity: 99 in hexadecimal is 153, and 153 / 255 = 60%. The rest lets the layer below show through. For the red channel, which is 90 in this color:

- one border on white: 60% × 90 + 40% × 255 = 156, which is `9c`;
- a second one on top: 60% × 90 + 40% × 156 = 116.4, and `74` is 116.

p has `5A8D9A`, without the `99`. It is opaque and painted last: it hides the borders of html and body, and its shade is the same everywhere.

On the target, I measure:

| shade | where | pixels |
| --- | --- | --- |
| `#9cbbc2` | html alone, or body alone | 33,500 |
| `#749faa` | body over html | 7,200 |
| `#5a8d9a` | p | 20,000 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The two characters of `99` make two of the three shades. Without them (135 characters), everything has the color of p, and 40,700 pixels change.
- `5A8D9A` has no `#`: quirks mode accepts it for `color`. With the `#`, the same picture takes 138 characters. The other color keeps its `#`, because it has eight digits. Without it (136 characters), the declaration is ignored, the borders of html and body turn black, and 40,700 pixels change.
- The color is in `color`, not in `border`. With `border:48q solid#5A8D9A99` (130 characters), the `color` of p no longer changes its border: p is translucent, and 20,000 pixels change. With `border-color:5A8D9A` on p in place of `color`, the same picture is back at 137 characters.
- `margin-inline` keeps the -125px of the shared rule. With `margin:-125 0-125 50%`, the same picture takes 140 characters.
- `50%` is also there for its unit. With `80 0` (137 characters too), my Chrome ignores the declaration: a number without a unit works in `margin`, not in `margin-inline`. p goes back to the middle of body, and 20,000 pixels change. With `5pc 0`, which is 80px, the same picture takes 138 characters.
- No space after the `%`. With `50% 0`, the same picture takes 138 characters.
- With `margin-left:50%` (134 characters), p keeps its right margin of 45px. It is only 35px wide, and 11,250 pixels change.
- Without `height:50` (127 characters), the two blocks of p touch: it is 250px high, and 8,000 pixels change.
- `48q` is one character shorter than `45px`, for the same picture.
- The rules are nested. With `*{`, `* *{` and `p{` written side by side, the same picture takes 139 characters.
- The margins, the thick borders and the height have no unit. With `px`, the same picture takes 149 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 148 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every shape is in the right place, and two of the three shades are identical to the target. The third one is one step away: where body covers html, I get `#74a0aa` instead of `#749faa`. The green channel is 160 instead of 159, on those 7,200 pixels.

The page must have no doctype. With one, the numbers without a unit and the color without a `#` are ignored, and 83,656 pixels change. With a doctype, `px` everywhere and the missing `#`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
