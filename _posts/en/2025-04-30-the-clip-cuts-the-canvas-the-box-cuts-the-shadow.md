---
title: "The clip cuts the canvas, the box cuts the shadow: a check mark in 108 characters"
ref: 2025-04-30
permalink: /2025/04/30/the-clip-cuts-the-canvas-the-box-cuts-the-shadow/
description: "How a clipped background and the shadow of a see-through body draw the green disc and the white check mark of the April 30, 2025 CSS Battle target."
target: /assets/targets/2025-04-30.png
target_url: https://cssbattle.dev/play/vqihWVrY7dPLskjd99mf
colors: ["#5a9f48", "#ffffff"]
player: koda_pig
chars: 108
score: 742.9
match: 100
code: |
  <style>&{background:#5A9F48;clip-path:circle(34%);*{rotate:45deg;box-shadow:5ch 5ch#fff;margin:51q 35%28%190
---

The April 30 target shows a large green disc in the middle of a white background. Inside, a bit to the right and below the center, there is a thick white check mark. koda_pig paints the whole canvas green, then keeps only a disc of it. The check mark is the shadow of body: body is see-through, but it still cuts a corner out of its own shadow. An L is left, and an eighth of a turn makes it a check mark.

Use **Teaching colors** to see body and its shadow, which is white in the real colors.

{% include animations/2025-04-30.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  background: #5A9F48;          /* goes to the whole canvas */
  clip-path: circle(34%);       /* keeps a disc, radius 120.21px */
  * {                           /* body (and head and style, not displayed) */
    rotate: 45deg;              /* around the center of body */
    box-shadow: 5ch 5ch#fff;    /* 40px and 40px in my Chrome */
    margin: 51q 35%28%190       /* 70 × 139.81px, no background */
```

## How it works

### 1. Two boxes on screen

The code has no HTML element of its own, only a `<style>` tag. The browser adds html, head and body. Outside any other rule, `&` matches html. The nested `*` matches everything inside html: head, style and body. head and style are not displayed, so only body shows the effect.

### 2. A clip on the whole canvas

The green background of html goes to the whole canvas, 400 × 300px. The `clip-path` of html cuts that green too.

In `circle(34%)`, the % is a share of the diagonal of the box divided by √2. The diagonal is 500px, so 500 ÷ √2 = 353.55px, and 34% of it is 120.21px. No position is given, so the center is the one of html: (200, 150).

Around the disc, nothing is painted. I put the solution in a frame on a red page: the outside of the disc turned red. The white around the disc is the white of the page behind.

### 3. Four margins place body

The four values go top, right, bottom, left:

| | value | in px |
| --- | --- | --- |
| top | `51q` | 48.19px |
| right | `35%` | 140px |
| bottom | `28%` | 112px |
| left | `190` | 190px |

A `q` is a quarter of a millimeter, 0.945px. In a margin, a % is always a share of the width, even for the bottom: 28% of 400px is 112px.

The page has no doctype, so it is in quirks mode. There, body fills the height of the window, minus its margins. It is 400 − 190 − 140 = 70px wide and 300 − 48.19 − 112 = 139.81px high. Before the rotation, it goes from x = 190 to x = 260, and from y = 48.19 to y = 188.

### 4. A shadow with a missing corner

`5ch` is five times the width of a 0: 40px in my Chrome. The shadow has the size of body. It is pushed 40px to the right and 40px down, with no blur.

A box shadow is never painted under its own box, even when the box is see-through. body has no background, and I still see only green in it. The part of the shadow that body covers is missing: 70 − 40 = 30px wide and 139.81 − 40 = 99.81px high. What is left is an L with two arms, both 40px thick:

- the long one is on the right, 139.81px high like body;
- the short one is at the bottom, 70px wide like body.

### 5. An eighth of a turn

`rotate:45deg` turns body around its own center, (225, 118.09). The shadow turns with it, and so does its shift. It was going right and down. It now goes straight down, by 40 × √2 = 56.57px.

In my Chrome, the corners land here:

| | body | its shadow |
| --- | --- | --- |
| top | (249.68, 43.91) | hidden by body |
| right | (299.18, 93.41) | (299.18, 149.98) |
| bottom | (200.32, 192.27) | (200.32, 248.84) |
| left | (150.82, 142.78) | (150.82, 199.34) |

The bottom corner of body is also the inner corner of the check mark. All of these points are in the disc, so the clip does not cut the check mark.

On the target, the disc goes from x = 80 to x = 320 and from y = 30 to y = 270. The two arms of the check mark are 140px and 70px long, and 40px thick.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The rule of body is nested in the one of html. Side by side, with `& *` as the second selector, the same picture takes 110 characters. A plain `*` there gives 108 characters too, but it also matches html: the disc shrinks and moves, and 35,014 pixels change.
- `34%` is one character shorter than `30vw`. With `30vw` (109 characters), the radius is 120px instead of 120.21px, and 1,045 pixels change, all on the edge of the disc.
- After a `%`, no space is needed. With `140 112` in place of `35%28%`, the same picture takes 110 characters.
- The fourth margin has to be there. Without it (105 characters), the left margin copies the right one, 140px. body is then 120px wide, the short arm gets too long, and 6,300 pixels change.
- `5ch` is one character shorter than `40px`. With `40px` twice, the same picture takes 110 characters.
- `rotate` is a property of its own. With `transform:rotate(45deg)`, the same picture takes 119 characters. Without any rotation (95 characters), the L stands upright, and 9,883 pixels change.
- The shadow does the whole check mark. Without it (85 characters), the disc is plain, and 6,926 pixels change.
- The clip does the whole disc. Without it (86 characters), the canvas stays green up to its edges, and 75,090 pixels change.
- The left margin has no unit: quirks mode reads it as pixels. With `190px`, the same picture takes 110 characters.
- No space before the `#` of the shadow. With it, the same picture takes 109 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 118 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,259 pixels differ from the target. 905 are on the edge of the disc, less than 1px away from the circle. The other 354 are on the edges of the check mark, less than 1px away too. The rest is identical.

The page must have no doctype. With one, the margin without a unit is not valid and the check mark disappears: 39,231 pixels change. Adding `px` is not enough: body is then 0px high, there is still no check mark, and 30,197 pixels change. The CSS Battle judge gives the official code a 100% match.
