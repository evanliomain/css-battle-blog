---
title: "html and two links, one rule: two arches under a bar in 117 characters"
ref: 2026-03-03
permalink: /2026/03/03/html-and-two-links-one-rule/
description: "How html and two empty links share the same border and the same padding: the March 3, 2026 CSS Battle target."
target: /assets/targets/2026-03-03.png
target_url: https://cssbattle.dev/play/cn7qH7suFmWNn5sBgqmt
colors: ["#3c8b98", "#f4da64"]
player: eguiluz
chars: 117
score: 731.15
match: 100
code: |
  <a><a><style>&,a{background:#3c8b98;border:5ch solid#f4da64;margin:0-670;border-radius:29%;padding:180;*{margin:60 70
---

The March 3 target shows a yellow bar at the top of a blue-green canvas. Below it, there are two yellow arches, cut by the left and right edges. David Eguiluz draws everything with one rule, shared by html and two empty links. The top border of html is the bar, and the border of each link is an arch.

**Wide view** shows the whole boxes: they are mostly outside the canvas. **Teaching colors** tell the three borders apart.

{% include animations/2026-03-03.html lang=page.lang %}

## The code, spaced out

```css
<a><a>                        /* two empty links, side by side */
<style>
&, a {                        /* html and the links */
  background: #3c8b98;        /* blue-green */
  border: 5ch solid #f4da64;  /* 40px, yellow */
  margin: 0 -670;             /* html only: 1740px wide */
  border-radius: 29%;         /* round corners, off canvas for html */
  padding: 180;               /* moves body down, makes the links grow */
  * {                         /* body and the links */
    margin: 60 70;
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8 levels out of 255, compared with my render of the official code.

### 1. Two links, not one inside the other

A link cannot contain another link. So the second `<a>` closes the first one, and the two links are siblings in body. The first one is empty. The second one only contains the `<style>`, which is not displayed. So both links are empty on screen.

### 2. A bar that is html's border

`&`, outside any other rule, is the root of the page: html. Its margins of -670px on the left and on the right push its sides outside the canvas. It goes from x = -670 to 1070, so it is 1740px wide.

`5ch` is five times the width of a `0`. In my Chrome, a `0` is 8px wide with the default font, so the border is 40px. Only its top side crosses the canvas, from y = 0 to 40. With a red border on html, 16,000 pixels change: 400 × 40.

html has round corners too. But 29% of 1740 is 504.6px, so the curves stop at x = -165.4 on the left, and start at x = 565.4 on the right. On the canvas, the bar is straight.

The background of html also becomes the background of the whole canvas.

### 3. One margin for body, another for the links

The links match two rules: `&,a`, with `margin:0-670`, and the nested `*`, with `margin:60 70`. The nested one wins. A nested rule takes the weight of the heaviest selector in the parent list, here `a`. So `*` weighs as much as `a`, and it comes later.

I checked it by moving the rule out, as `}& *{margin:60 70`. There, `&` weighs nothing. The links keep their -670px, both arches leave the canvas, and 22,903 pixels change.

body gets `60 70` too. html does not: `*` only matches what is inside html.

### 4. The padding goes down, then back up

The links are inline. body puts them on a line of text, which is 18px high in my Chrome.

- html takes 40px of border and 180px of padding, then body has a margin of 60px. The line starts at y = 40 + 180 + 60 = 280.
- The padding and the border of an inline box do not move the line. They spill over it, up and down. So each link goes back up by 180 + 40 = 220px, and starts at y = 60.

The two 220px cancel out. What is left is the 60px margin of body. The vertical margin of the links does nothing, because a link is inline: with `margin:0 70` on them, no pixel changes.

### 5. Two boxes of 440 × 458px

An empty link has no width of its own. Its padding and its border make 2 × (180 + 40) = 440px. The height is 18 + 440 = 458px.

| Box | Left | Right | Top | Bottom |
| --- | --- | --- | --- | --- |
| html | -670 | 1070 | 0 | 578 |
| body | -380 | 780 | 280 | 298 |
| first link | -310 | 130 | 60 | 518 |
| second link | 270 | 710 | 60 | 518 |

Between the two links, there are 70 + 70 = 140px. With their margins, they take 2 × 580 = 1160px, exactly the width of body. So the pair is centered on the canvas.

### 6. Arches cut by the canvas

A radius of 29% is based on each side of the box: 127.6px wide and 132.82px high. Inside the border, 40px less: 87.6 × 92.82px. Each curve ends at y = 192.82, then the sides go straight down.

The canvas only shows the right part of the first link, and the left part of the second one. The bottoms are at y = 518, far below the edge.

The links have the same blue-green background as html, so the inside of the arches looks like the rest of the canvas. No box covers another border: the links stay inside the border of html.

## Golf notes

- `&,a` writes the border and the padding once for three boxes. With `a` in a rule of its own, even without a background, the same picture takes 153 characters.
- `<a><a>` needs no closing tag. With `<b></b><b>` and `&,b`, the same picture takes 121 characters. `<p><p>` is as short as `<a><a>`, but a paragraph is a block, and 27,703 pixels change.
- The nested `*` sets the margin of body and of the links together. In a rule outside, `}body,a{margin:60 70`, the same picture takes 122 characters.
- `5ch` is one character shorter than `40px`. With `40px`, the same picture takes 118 characters.
- `0-670` needs no space: the minus sign starts a new number. `solid#f4da64` needs none either. With both spaces, the same picture takes 119 characters.
- `29%` is a short way to get close to the curves. With `28%` or `30%`, my render is farther from the target: 1,129 and 1,600 different pixels, instead of 731.
- Margins and padding without a unit are in pixels in quirks mode, and the code has no doctype.
- `&` is 3 characters shorter than `html`. `*` instead of `&,a` saves 2 characters, but body then gets a border and a padding too, and 27,725 pixels change.
- The end of the code closes everything. With `}}</style>` at the end, the same picture takes 127 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 731 pixels are different from the target. They are all on the edges of the curves, between y = 60 and y = 192. The bar and the straight sides are identical. In the target, the curves are closer to arcs of a circle, with radii of 130 and 90px. The curves of the code are slightly taller than wide. The CSS Battle judge gives the official code a 100% match.
