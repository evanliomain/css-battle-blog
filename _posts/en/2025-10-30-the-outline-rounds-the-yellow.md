---
title: "The outline rounds the yellow: two pills in 129 characters"
ref: 2025-10-30
permalink: /2025/10/30/the-outline-rounds-the-yellow/
description: "How one outline on html and body, and a yellow top border on body, draw the two crossed pills of the October 30, 2025 CSS Battle target."
target: /assets/targets/2025-10-30.png
target_url: https://cssbattle.dev/play/8SRTkAguDNQ3qvVK322W
colors: ["#fade8b", "#00b1d4", "#000000"]
player: kieron
chars: 129
score: 716.98
match: 100
code: |
  <style>*{margin:26 26 226;border-radius:9lh;outline:4vw solid;*{border-top:53Q solid#fade8b;background:#00b1d4;margin:0 300-200 0
---

The October 30 target shows two pills with a thick black outline, one lying down and one standing, on a cyan background. They share their top left end, and that shared part is filled with pale yellow. Kieron uses no tag but `<style>`: html is the lying pill, body is the standing one, and the yellow is the top border of body. That border ends in a straight line. The outline of html goes over it and rounds its last corner.

Use **Teaching colors** to tell the two outlines apart.

{% include animations/2025-10-30.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html and body */
  margin: 26 26 226;               /* html: 348 × 48px */
  border-radius: 9lh;              /* too big on purpose: 24px is used */
  outline: 4vw solid;              /* 16px, black, outside the box */
  * {                              /* body only */
    border-top: 53Q solid#fade8b;  /* the yellow: 50px */
    background: #00b1d4;           /* goes to the whole canvas */
    margin: 0 300-200 0            /* body: 48 × 248px */
```

## How it works

### 1. Two rules, two boxes

The browser adds html, head and body. head and style are not displayed, so two boxes are left: body inside html.

`*` matches both. The `*` nested inside it matches what is inside another element, so html is out, and only body is left. body gets the radius and the outline of the first rule, and its own margins replace the ones of that rule.

| | x | y | size |
| --- | --- | --- | --- |
| html | 26 to 374 | 26 to 74 | 348 × 48px |
| body | 26 to 74 | 26 to 274 | 48 × 248px |

### 2. The margins make the L

`margin:26 26 226` is 26px at the top, 26px on each side and 226px at the bottom. The width of html is 400 − 2 × 26 = 348px. The page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins: 300 − 26 − 226 = 48px.

In quirks mode, body fills html too, minus its own margins. `0 300-200 0` is 0 at the top, 300px on the right, -200px at the bottom and 0 on the left:

- the width is 348 − 300 = 48px;
- the negative margin adds to the height: 48 + 200 = 248px.

Both boxes start at (26, 26), and both are 48px thick.

### 3. A radius that is too big

`9lh` is nine times the height of a line, 162px in my Chrome. The boxes are only 48px thick. The browser scales a radius down until two corners fit on the same side, which leaves 48 ÷ 2 = 24px. Each end is a half circle, on both boxes.

### 4. One outline for both

`4vw` is 4% of the 400px of the canvas: 16px. The outline has no color, so it takes the text color, black. It follows the round corners, and it is drawn outside the box. The outer radius is 24 + 16 = 40px.

| | x | y | size with the outline |
| --- | --- | --- | --- |
| lying pill | 10 to 390 | 10 to 90 | 380 × 80px |
| standing pill | 10 to 90 | 10 to 290 | 80 × 280px |

These are the edges I measure on the target.

### 5. The yellow is a border

The outline leaves the borders free. The top border of body fills the start of its box. `53Q` is 50.08px, and Chrome draws 50px, from y = 26 to y = 76. The two top corners follow the radius of body. The bottom of the border is a straight line: it stops well before the round end of body.

On the target, the yellow goes from x = 26 to x = 74 and from y = 26 to y = 74. Three of its corners are round, and the one at the bottom right is square.

### 6. The outline of html goes on top

I gave the two outlines different colors: wherever they cross, the one of html is on top, even though html is the parent. It is also drawn over the border of body. It hides the last 2px of the yellow, and it cuts its bottom left corner along the round end of the lying pill. That is the third round corner.

### 7. The background goes to the canvas

html has no background. In that case, the background of body is used for the whole canvas. The inside of both pills is the canvas, seen through html and under body.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `outline` and one `border-radius` serve both boxes. With the outline written a second time for body, the same picture takes 147 characters.
- The rules are nested. With `* *{` as a separate rule after the first one, the same picture takes 131 characters.
- `9lh` only has to be 24px or more. With `24px`, the same picture takes 130 characters. With `23px`, 856 pixels change.
- `4vw` is one character shorter than `16px`, and `53Q` one shorter than `50px`. Each of these gives the same picture in 130 characters.
- The height of the yellow has some room, because its end is under the outline. `48px` and `55px` both give the same picture. With `47px`, 30 pixels change along its bottom edge.
- The outline has no color. With `#000` added, the same picture takes 133 characters.
- The third value of `margin:26 26 226` sets the height of html. With `margin:26` (122 characters), html is 248px high, body 448px, and 21,480 pixels change.
- The -200px makes the standing pill. With `margin:0 300 0 0` (127 characters), body is only 50px high, and 9,016 pixels change.
- The last 0 of `0 300-200 0` is needed. Without it (127 characters), the left margin is 300px too, body has no width left, and 17,967 pixels change.
- The minus sign separates `300` from `-200`, and `#` separates `solid` from the color. One space in either place gives the same picture in 130 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 140 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 139 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 726 pixels differ from the target. All of them are on the edges of the round ends, less than 1px away from the curve. The straight edges are identical. With `24px` in place of `9lh`, the same 726 pixels differ.

The page must have no doctype. With one, the margins without a unit are ignored, and 37,107 pixels change. Adding `px` is not enough: html and body no longer fill the height, body is only 50px high, and 18,726 pixels change. The CSS Battle judge gives the official code a 100% match.
