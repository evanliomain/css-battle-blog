---
title: "p never enters the canvas: a block, a notch and a bar in 123 characters"
ref: 2025-04-03
permalink: /2025/04/03/p-never-enters-the-canvas/
description: "How html, body and an empty p, with the same shadow thrown to the left, draw the notched block and the bar of the April 3, 2025 CSS Battle target."
target: /assets/targets/2025-04-03.png
target_url: https://cssbattle.dev/play/bhYmbRSWTKErNUPeKDrb
colors: ["#f5e3b5", "#469dba"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 123
score: 723.86
match: 100
code: |
  <p><style>&{margin:90 280}*{padding:20 180;background:#F5E3B5;box-shadow:-10em 0#469DBA;+*{margin:0-220}*{border-radius:9cm
---

The April 3 target shows a blue block on a cream background, with a round bump on its left side. On its right side, a round notch holds the end of a thin bar, which runs to the edge of the canvas. James Whitehead uses three boxes, html, body and p, all with the same shadow, 160px to the left. Everything blue is a shadow. The box of p is completely off the canvas: only its shadow is visible, and this is the bar.

Use **Teaching colors** to tell the three shadows apart, and **Wide view** to see where the boxes are.

{% include animations/2025-04-03.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty: it will be the bar */
<style>
& { margin: 90 280 }            /* html: starts at x = 280 */
* {                             /* html, body and p */
  padding: 20 180;              /* makes the size of the boxes */
  background: #F5E3B5;          /* the canvas, and the ring of the notch */
  box-shadow: -10em 0#469DBA;   /* a blue copy, 160px to the left */
  + * { margin: 0-220 }         /* body: 440px wide */
  * { border-radius: 9cm        /* body and p, not html */
```

## How it works

### 1. Three boxes, one rule for all

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p. `*` gives them the same padding, background and shadow. The rest goes to some of them only:

- `&`, outside any other rule, matches html;
- `+*` matches an element that comes right after another one. Here, this is only body, after head;
- the nested `*` matches what is inside another element: body and p, but not html.

### 2. The padding makes the boxes

The margins of html take 2 × 280 = 560px, more than the 400px of the canvas. No width is left for its content. Its padding stays: 2 × 180 = 360px. So html is 360px wide, and starts at x = 280.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 90 = 120px.

body sits inside the padding of html, at x = 280 + 180 = 460, in a space 0px wide. Its margins are negative, so they make it wider: 0 + 2 × 220 = 440px. It starts at x = 460 − 220 = 240. It also fills the height that html leaves: 120 − 2 × 20 = 80px.

p sits inside the padding of body, at x = 240 + 180 = 420, where 440 − 360 = 80px are left. Its padding is wider than that, so p is 360px wide too. It is empty: its height is its padding, 2 × 20 = 40px. It keeps the default margins of a p, 16px at the top and at the bottom, but in quirks mode they take no room here.

| | x | y | size |
| --- | --- | --- | --- |
| html | 280 to 640 | 90 to 210 | 360 × 120px |
| body | 240 to 680 | 110 to 190 | 440 × 80px |
| p | 420 to 780 | 130 to 170 | 360 × 40px |

Each box is 20px shorter than the one around it, at the top and at the bottom. The canvas stops at x = 400, so p is off the canvas.

### 3. One shadow, three shapes

`-10em 0` is a sharp copy of the box, 10 × 16 = 160px to the left. A shadow is never painted under its own box.

- html: the shadow starts at x = 120, and stops at x = 280, where html starts. This is the block, 160 × 120px.
- body: the shadow starts at x = 80, and stops at body. It sticks out of the block by 40px: this is the bump.
- p: the shadow starts at x = 260, and goes on to p, after the edge of the canvas. This is the bar.

The shadow of body also covers the middle of the block. With one color per shadow, only two strips of 160 × 20px are left of the one of html, at the top and at the bottom.

### 4. The background of body makes the notch

The background of html goes to the whole canvas. body is painted after the shadow of html, with its own cream background. It hides the block from x = 240: this is the notch. Then comes the shadow of p, 20px further right, and 20px shorter at the top and at the bottom. A cream ring, 20px thick, is left around the end of the bar.

With a see-through body, the notch disappears, and 1,985 pixels change.

### 5. Round for body and p, square for html

`9cm` is 340px, much more than the boxes can take. The browser scales the radius down until two corners fit in the height: 40px for body, 20px for p. Their left and right ends become half circles, and the shadows follow. html is not inside any other element, so its corners stay square, and so do the ones of the block.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| block | 120 to 280 | 90 to 210 |
| bump | 80 to 120 | 110 to 190 |
| notch | 240 to 280 | 110 to 190 |
| bar | 260 to 400 | 130 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `<p>` tag makes the bar. Without it (120 characters), the bar disappears, and 5,459 pixels change.
- `+*{` is two characters shorter than `body{`. With `body{`, the same picture takes 125 characters.
- The margins of html need their own rule. Written in `*` (121 characters), they also go to p, which makes html and body 180px taller, and 25,459 pixels change.
- The margins of body need theirs too. With `*{margin:0-220;border-radius:9cm` for body and p (120 characters), p starts at x = 200 and its shadow at x = 40: the bar goes to the other side of the block, and 8,573 pixels change.
- With `margin:0` on body (119 characters), body starts at x = 460: the bump and the notch go away, the shadow of body makes a thicker bar from x = 300, and 8,872 pixels change.
- The 180px of the padding push body and p to the right. With `padding:20` (119 characters), html is only 40px wide, body starts at x = 80 and p at x = 100, and 29,387 pixels change.
- The background is on all three boxes. On html alone (123 characters too), the canvas stays cream, but body no longer hides the block, and 1,985 pixels change.
- `9cm` is one character shorter than `40px`, half of the height of body. With `40px`, the same picture takes 124 characters.
- Without the radius (103 characters), all the corners are square, and 1,756 pixels change.
- `-10em` is one character shorter than `-160px`. With `-160px`, the same picture takes 124 characters.
- The rules are nested. With the two inner rules written after the first one, `*+*{` and `* *{`, the same picture takes 126 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 133 characters.
- There is no space before the `#`, or before `-220`. With these two spaces, the same picture takes 125 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 368 pixels differ from the target. All of them are on the edges of the three half circles, less than 1px away from the curve. The straight edges are identical. With `40px` in place of `9cm`, the same 368 pixels differ.

The boxes go past the right side of the window, so the page can scroll sideways. My render hides the scrollbars. With scrollbars of 15px, the shapes do not move: only the two strips under the scrollbars change.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, no blue is left, and 24,799 pixels change. Adding `px` is not enough: the margins of p take room again, html is 152px high, the bar is 16px lower, and 12,333 pixels change. The CSS Battle judge gives the official code a 100% match.
