---
title: "Only the middle one is flipped: three red Ls in 117 characters"
ref: 2025-06-27
permalink: /2025/06/27/only-the-middle-one-is-flipped/
description: "How html, body and p, with one shadow and one mirror, draw the three red Ls of the June 27, 2025 CSS Battle target."
target: /assets/targets/2025-06-27.png
target_url: https://cssbattle.dev/play/0jHOqAnxfqpeKfqeWDnU
colors: ["#394257", "#d24345"]
player: ludvig
chars: 117
score: 731.15
match: 100
code: |
  <p><STYLE>*{background:#394257;margin:15%40%30%120;box-shadow:-5ch -5ch#D44E;padding:60;*{scale:-1 1;margin:20-20-140
---

The June 27 target shows three red Ls of the same size on a dark blue-gray background. One is at the top left, one is lower on the right, and the last one goes down to the bottom edge, on the left. The middle one is flipped. Ludvig draws them with three boxes, html, body and p, which share one shadow. Each box cuts a square out of its own shadow, and an L is left. A mirror flips body, and a second one turns p back.

Use **Teaching colors** to see which box makes which L, and **Wide view** to see the box of p go past the canvas.

{% include animations/2025-06-27.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty */
<STYLE>
* {                             /* html, body and p */
  background: #394257;          /* the canvas */
  margin: 15%40%30%120;         /* html: 60, 160, 120 and 120px */
  box-shadow: -5ch -5ch#D44E;   /* 40px left, 40px up in my Chrome */
  padding: 60;                  /* boxes of 120 × 120px */
  * {                           /* body and p */
    scale: -1 1;                /* a left-right mirror */
    margin: 20-20-140           /* 20px, -20px on the sides, -140px */
```

## How it works

### 1. Three empty squares

The browser adds html, head and body. The `<STYLE>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. The percentages of a margin are always taken from the width, 400px here, even for the top and the bottom:

- width: 400 − 120 − 160 = 120px;
- height: 300 − 60 − 120 = 120px.

The padding takes 60 + 60 = 120px in each direction. Nothing is left for the inside: its size is 0 × 0px. In my Chrome, body and p have an inside of 0 × 0px too, so all three boxes are 120px squares.

| | x | y | size |
| --- | --- | --- | --- |
| html | 120 to 240 | 60 to 180 | 120 × 120px |
| body | 160 to 280 | 140 to 260 | 120 × 120px |
| p | 120 to 240 | 220 to 340 | 120 × 120px |

### 2. A box that cuts its own shadow

`5ch` is five times the width of a 0. In my Chrome, that is 40px. The shadow is a 120px square too, moved 40px to the left and 40px up.

An outer shadow is never painted under its own box, even if the box is see-through. When I give the background to html only, and leave body and p transparent, no pixel changes. The box takes a square of 120 − 40 = 80px out of its shadow. What is left is an L with arms 40px thick.

### 3. Boxes that take no height

The inside of html is a single point, at (180, 120). body starts from there. Its margin of -20px puts its left side at x = 160, and its margin of 20px puts its top at y = 140.

The third value, -140px, is the bottom margin. body then takes 20 + 120 − 140 = 0px of height in html, so html stays 120px high. The same goes for p in body.

### 4. One mirror, then two

`scale:-1 1` turns the width into its opposite: it is a left-right mirror, around the middle of the box. The nested `*` gives it to body and to p, not to html.

- html has no mirror. Its L has its corner at the top left.
- body is flipped around x = 220. Its box does not move, but its shadow goes from the left to the right. The corner of its L is at the top right.
- p is inside body. The mirror of body takes it along: its box goes from x = 200 to x = 120. Its own mirror comes on top. Two mirrors cancel out, so its L has the same direction as the one of html.

Without any mirror (106 characters), the three Ls all point the same way and go down to the right like stairs: 22,400 pixels change.

On the target, I measure:

| L of | x | y | size |
| --- | --- | --- | --- |
| html | 80 to 200 | 20 to 140 | 120 × 120px |
| body | 200 to 320 | 100 to 220 | 120 × 120px |
| p | 80 to 200 | 180 to 300 | 120 × 120px |

### 5. A red that lets the blue through

`#D44E` has four digits. The last one is the opacity: E is 14 out of 15, about 93%. On this background, my Chrome shows `#d24345`. Without the E, `#D44` gives `#dd4444`, and all 24,000 red pixels change.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One shadow is written for three boxes. Without p (114 characters), the third L is missing, and 8,000 pixels change.
- The mirror is written once, for body and p. With a mirror on body only, in its own rule (122 characters), the third L is flipped too: 12,800 pixels change.
- `scale:-1 1` is short. With `transform:scaleX(-1)`, the same picture takes 127 characters.
- `#D44E` makes a six-digit color in five characters. With `#D24345`, the same picture takes 119 characters.
- A percent sign needs no space after it. With `margin:60 160 120 120`, the same picture takes 119 characters.
- The minus signs of `20-20-140` separate the values. With a space before the first one, the same picture takes 118 characters.
- `5ch` is one character shorter than `40px`, and it is there twice. With `40px`, the same picture takes 119 characters.
- Without the -140px (113 characters), html is 440px high and body 280px. The vertical arms of their Ls run down to the bottom of the canvas, and 9,600 pixels change.
- With 0 in place of the -20px (116 characters), the middle L is 20px too far to the right, and p does not move: 4,800 pixels change.
- The second rule is nested. Written after the first one, as `}* *{`, the same picture takes 119 characters.
- The other sizes have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 129 characters.
- No space before the `#` of the shadow. With it, the same picture takes 118 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 127 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is `#3a4257`, not `#394257`. In my Chrome (version 159 when this was written), no channel is more than 7 levels out of 255 away from the target. When I give each pixel to the closer of the two colors, no pixel differs.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and no red is left: 24,000 pixels change. With a doctype and `px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
