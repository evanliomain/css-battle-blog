---
title: "One shape, two letters: a d and a p in 132 characters"
lang: en
ref: 2026-12-10
permalink: /2026/12/10/one-shape-two-letters/
description: "How one border-shape path, shared by html and the body and turned around by scale:-1, draws both letters of the December 10, 2026 CSS Battle target."
target: /assets/targets/2026-12-10.png
target_url: https://cssbattle.dev/play/hfkmT2JB7j7guGAECryo
colors: ["#fade8b", "#469dba"]
player: emohdaziz
chars: 132
score: 713.68
match: 100
code: |
  <style>*{background:#fade8b;border:32Q solid#469dba;scale:-1;margin:-31;border-shape:shape(from 58%0,vline to 41%,arc to 28%41%of 1Q
---

The December 10 target shows two blue letters on pale yellow: a "d" at the top, and the same shape turned upside down, a "p", at the bottom. Mohamed Ali draws the d as a single stroke with `border-shape`: a straight line, then a half circle. One rule with no selector gives that stroke to `html` and to the `body`, and `scale:-1` turns one of them around.

Use **Wide view** to see where the two boxes and their path start, above the canvas.

{% include animations/2026-12-10.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and the body */
  background: #fade8b;           /* html: the whole canvas */
  border: 32Q solid #469dba;     /* 30px wide, and the color of the stroke */
  scale: -1;                     /* half turn around the box's center */
  margin: -31;                   /* html 462 × 362, body 464 × 364, both centered */
  border-shape: shape(
    from 58%0,                   /* top of the bar, above the canvas */
    vline to 41%,                /* down to the bottom of the bar */
    arc to 28%41% of 1Q          /* a half circle over the top, to the left */
```

## How it works

### 1. Two boxes, one rule

There is no doctype, so the page runs in quirks mode and plain numbers are pixels. The only rule is `*`, and the only elements on screen are `html` and the `body` (the `head` is not displayed).

I measured the boxes in my Chrome. `32Q` is 30.24px (1Q = 0.945px), and the border is drawn 30 wide. With its −31 margins, `html` sticks out of the 400 × 300 frame by 31 on each side: 462 × 362, from −31 to 431. Its content box, inside the border, is 402 × 302, from −1. The `body` sticks out of that box by 31 too: 464 × 364, from −32 to 432. Both boxes are centered on (200, 150), and their plain borders would sit just outside the canvas.

`html` is the root, so its background paints the whole canvas: that is the pale yellow.

### 2. The path

`border-shape` replaces the rectangle of the border with a shape. Its percentages are measured on the border box shrunk by half the border width, 15. For the `body`, that is 434 × 334, from (−17, −17).

- `from 58%0`: x = −17 + 58% × 434 = 234.72, y = −17. The path starts above the canvas.
- `vline to 41%`: a vertical line down to y = −17 + 41% × 334 = 119.94.
- `arc to 28%41%`: an arc to x = −17 + 28% × 434 = 104.52, at the same height.

The two ends of the arc are 130.2 apart. `of 1Q` asks for a radius of 0.94px, which cannot join them, so the radius is scaled up to the smallest one that can: half the gap, 65.1. The arc is a half circle centered on (169.62, 119.94). With no `cw`, it goes over the top. I checked both: `of 64.8px` gives exactly the same pixels on `html`, and adding `cw` sends the arc underneath.

### 3. The stroke

With a single shape, the border is painted as a stroke along the path, centered on it, as wide as the border (30), with flat ends. The bar goes from x = 219.72 to 249.72, and the ring from a radius of 50.1 to 80.1. That is the d. The stroke starts above the canvas, so the bar reaches the top edge.

The body's own background is clipped to the shape, closed by a straight line from the end of the arc back to the start. That leaves a thin sliver between the line and the ring, in the same yellow: it does not show. **Teaching colors** paints it green.

`html` gets the same rule, so it draws a d too. Its box is 2px smaller: bar from 219.56 to 249.56, radius 64.8, center (169.76, 120.12).

### 4. Two half turns

`scale:-1` flips a box both ways, which is a half turn around its center. Both centers are (200, 150), the center of the canvas.

- `html` turns: its d becomes the p, with the bar from 150.44 to 180.44 and the ring centered on (230.24, 179.88).
- The `body` is inside `html`, so it turns with it. Its own `scale:-1` turns it back, and its d stays at the top.

### 5. Under half a pixel

In the target, the bar of the d goes from 220 to 250 and the ring is centered on (170, 120). The body's d is 0.28px away, the p of `html` 0.44px. In my Chrome, the straight edges are blended over one pixel: 396 pixels along them are slightly off. The site scores it 100%.

## Golf notes

- No selector and no extra tag: `*` alone reaches the two boxes, and each one draws one letter.
- One path draws the bar and the ring together, as one stroke.
- `of 1Q` is the shortest radius that works: any radius too small for the gap becomes a half circle.
- No space is needed after a `%`: `58%0`, `28%41%of`.
- `32Q` is one character shorter than `30px`, and it is drawn 30 wide.
- `solid#469dba` needs no space before the `#`.
- `scale:-1` is a half turn in 8 characters. On the `body`, it undoes the turn of `html`.
- The rule and `shape(` are not closed.
