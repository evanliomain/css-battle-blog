---
title: "Four points for six corners: a thick arrow in 106 characters"
ref: 2025-02-01
permalink: /2025/02/01/four-points-for-six-corners/
description: "How a zoomed body and a clip-path with only four points, two of them thousands of pixels away, draw the thick arrow of the February 1, 2025 CSS Battle target."
target: /assets/targets/2025-02-01.png
target_url: https://cssbattle.dev/play/u9v0G8SKtJFl8BT8msRT
colors: ["#ebe77e", "#de817e"]
player: beo
chars: 106
score: 745.65
match: 100
code: |
  <style>*{background:#EBE77E;*{background:#DE817E;zoom:10;clip-path:polygon(4%50%,3e3%-880q,71%50%,3e3%890q
---

The February 1 target shows a thick salmon pink arrow on a pale yellow background. It points to the left, and has a V-shaped notch on the right. This shape has six corners, but Beo cuts it with only four points. Two of them are thousands of pixels outside the canvas. The top and bottom of the arrow are not in the polygon at all: they are the edges of body.

Use **Teaching colors** to tell body and the polygon apart, and **Wide view** to see where the polygon goes outside the canvas.

{% include animations/2025-02-01.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                           /* html and body */
  background: #EBE77E;        /* pale yellow, for the canvas */
  * {                         /* body only */
    background: #DE817E;      /* salmon pink */
    zoom: 10;                 /* also turns its 8px margin into 80px */
    clip-path: polygon(
      4%50%,                  /* 1: the tip, (89.6, 150) */
      3e3%-880q,              /* 2: far to the upper right */
      71%50%,                 /* 3: the notch, (250.4, 150) */
      3e3%890q                /* 4: far to the lower right */
```

## How it works

### 1. Two boxes

The code is a single `<style>` tag. The browser adds html, head and body, and puts the tag in head. head and style are not displayed, so two boxes are left: html and body.

The first `*` matches both. The nested `*` matches what is inside another element: of the two, only body. So html is yellow and body is pink. The background of html goes to the whole canvas.

### 2. A margin nobody wrote

There is no margin in the code, but the browser gives body one by default: 8px on each side. `zoom:10` enlarges body, and its margin too: 8 × 10 = 80px.

The size of body is not multiplied by ten, because it is not set anywhere. body takes the room that is left. In width, that is 400 − 2 × 80 = 240px. In height, it works because the page has no doctype, so it is in quirks mode: body fills the height of the window, minus its margins. That is 300 − 2 × 80 = 140px.

body goes from x = 80 to x = 320, and from y = 80 to y = 220. On the target, the arrow goes from y = 80 to y = 220 too.

### 3. The four points

`clip-path` keeps what is inside the polygon. The percentages are those of body, 240 × 140px, and the lengths are multiplied by the zoom. `1q` is a quarter of a millimeter, 0.945px, so `880q` becomes 8,315px and `890q` becomes 8,409px. `3e3%` is 3,000%: 30 times the width of body, 7,200px.

| point | from the corner of body | on the canvas |
| --- | --- | --- |
| 1: `4%50%` | (9.6, 70) | (89.6, 150) |
| 2: `3e3%-880q` | (7,200, -8,315) | (7,280, -8,235) |
| 3: `71%50%` | (170.4, 70) | (250.4, 150) |
| 4: `3e3%890q` | (7,200, 8,409) | (7,280, 8,489) |

Points 1 and 3 are the tip and the notch. They are halfway down body, 160.8px apart.

### 4. Two sides that look parallel

The upper side of the tip and the upper side of the notch both go to point 2. So they are not parallel: they meet there. But the point is so far away that it can't be seen on the arrow. The two sides are 160.8px apart at y = 150, and 159.5px apart at y = 80, measured along the horizontal.

Point 4 does the same at the bottom. The polygon is made of two long bands that share the line between the tip and the notch.

### 5. body cuts the bands

The bands go on far beyond the canvas, but body has nothing to paint outside its box. So the arrow stops at y = 80 and at y = 220. These two cuts are its flat edges. They also give the four corners that are not in the polygon:

| | left | right |
| --- | --- | --- |
| y = 80 | x = 149.6 | x = 309.1 |
| y = 220 | x = 149.9 | x = 309.4 |

### 6. Why 880 and 890

The vertical distances start from the top of body, not from its middle, where the tip is. The middle is 70px lower. From there, point 2 is 8,315 + 70 = 8,385px up, and point 4 is 8,409 − 70 = 8,339px down.

So the bottom number has to be a bit bigger to get the same slope. It is not exactly the same: the bottom corners are 0.3px further to the right than the top ones.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Two far points replace four corners. With the six corners written one by one, `4%50%,29%0,95%0,71%50%,95%100%,29%100%`, the code takes 113 characters, and 412 pixels change, all along the slanted sides.
- `zoom:10` is two characters shorter than `margin:80`. It also makes the lengths ten times bigger. With `margin:80`, they become `-88e2q` and `89e2q`, and the same picture takes 110 characters.
- Without the zoom (98 characters), body keeps a margin of 8px. The arrow is much bigger, and 24,675 pixels change.
- The far points need to be far. With points ten times closer, `3e2%-88q` and `3e2%89q` (104 characters), the sides visibly come together, and 1,566 pixels change.
- `-880q` and `890q` each have their own number. With 880 on both sides (106 characters too), 233 pixels change, and with 890 on both sides, 219.
- `-6e3%` and `6e3%` are as long as `-880q` and `890q`. They move both far points up a little, and 373 pixels change.
- `q` is one character shorter than `px`. With `-831px` and `841px`, the code takes 108 characters, and 108 pixels change, because these numbers are rounded.
- `3e3%` is one character shorter than `3000%`. With `3000%` twice, the same picture takes 108 characters.
- Without the third point (99 characters), there is no notch, and 5,860 pixels change.
- The background of html does more than color the canvas. Without it (87 characters), the one of body goes to the canvas instead, and the polygon does not cut it. Everything is pink, and 97,770 pixels change.
- There is no space inside the points: a `%` can touch the next number or the minus sign. With the four spaces, the same picture takes 110 characters.
- The second rule is nested. Written after the first one, as `}* *{`, the same picture takes 108 characters.
- Nothing is closed at the end, not even the polygon. With `)}}</style>` added, the same picture takes 117 characters.

## If you try it at home

The target is a JPEG image, so its colors vary a little around the arrow, and its flat colors are one level away from the code on the green channel. In my Chrome (version 159 when this was written), 1,139 pixels differ from the target by more than 10 levels out of 255. All of them are less than 8px away from the edges of the arrow.

To compare the shapes, I fitted a line on each slanted side of the target. At y = 80 and y = 220, these lines are less than 0.5px away from mine. At the notch, the gap goes up to 0.9px. The flat edges are in the same place.

The page must have no doctype. With one, body has no height: the arrow disappears, and 22,610 pixels change. The CSS Battle judge gives the official code a 100% match.
