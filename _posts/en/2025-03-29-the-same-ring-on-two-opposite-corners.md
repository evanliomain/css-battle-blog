---
title: "The same ring on two opposite corners: a notched rectangle in 122 characters"
ref: 2025-03-29
permalink: /2025/03/29/the-same-ring-on-two-opposite-corners/
description: "How one background and one border on three boxes draw the notched rectangle and the two quarter discs of the March 29, 2025 CSS Battle target."
target: /assets/targets/2025-03-29.png
target_url: https://cssbattle.dev/play/uUJE8UIv4pcAQOiQVEJL
colors: ["#6592cf", "#ffc"]
player: selenit
chars: 122
score: 725.05
match: 100
code: |
  <p><style>*{background:#6592CF;border:solid 64q#ffc;*{border-radius:2in;margin:43%220-180-180;*{padding:60;margin:-360 340
---

The March 29 target shows a large blue rectangle on a pale yellow background. Its top right and bottom left corners are cut by an arc that curves inwards. A blue quarter disc sits in each of the two corners of the canvas next to them. Ilya Streltsyn gives the same background and the same border to html, body and p. On html, they make the frame and the rectangle. On body and p, they make two big rings around a blue disc, each one centered on a corner of the canvas.

Use **Teaching colors** to see where the rings go: most of what shows of them is pale yellow on pale yellow. **Wide view** shows them whole.

{% include animations/2025-03-29.html lang=page.lang %}

## The code, spaced out

```css
<p>                              /* one more box, inside body */
<style>
* {                              /* html, body and p */
  background: #6592CF;           /* the canvas, and the two discs */
  border: solid 64q#ffc;         /* 60px: the frame, and the two rings */
  * {                            /* body and p */
    border-radius: 2in;          /* more than half the box: a circle */
    margin: 43%220-180-180;      /* body: centered on the bottom left corner */
    * {                          /* p */
      padding: 60;               /* 240 × 240px with the borders */
      margin: -360 340           /* centered on the top right corner */
```

## How it works

### 1. Three boxes, three levels of `*`

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

Each nested `*` starts one level further down:

- the first one matches everything, so the three boxes get the background and the border;
- the second one only matches what is inside html: body and p get the radius;
- the third one only matches what is inside body: p gets the padding, and its own margin replaces the one of the second level.

These are the boxes I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | -120 to 120 | 180.39 to 420 | 240 × 239.61px |
| p | 280 to 520 | -119.61 to 120.39 | 240 × 240px |

### 2. html is the frame

1q is a quarter of a millimeter, about 0.945px. `64q` is 60.47px, and Chrome rounds a border down to whole pixels: 60px.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window. Its borders are part of these 300px, so 280 × 180px are left inside. The background of html goes to the whole canvas, and the pale border covers its edge. The blue rectangle is what is left in the middle.

### 3. body is centered on the bottom left corner

The four values of `margin:43%220-180-180` are the top, the right, the bottom and the left:

- the two -180px pull body to the left and downwards. From the inside of the frame, at x = 60, it goes to x = -120;
- for the width, 280 − 220 + 180 = 240px;
- a margin in percent counts on the width of the parent, even at the top: 43% of 280px is 120.4px. body starts at y = 180.39;
- for the height, quirks mode helps again: body fills html, minus its margins. 180 − 120.39 + 180 = 239.61px.

The box has 0.39px less in height than in width. It does not show: with a margin of exactly 120px, no pixel changes.

`2in` is 192px. Two such corners do not fit on one side of 240px, so the browser reduces them until they do: 120px, half the side. The border becomes a ring with an outer radius of 120px and an inner radius of 60px. The background fills the hole: a blue disc. Its center is the corner of the canvas, so only a quarter of it shows.

### 4. p is centered on the top right corner

p is empty. Its side margins ask for 2 × 340px in a parent whose content is only 120px wide, so its own content is 0px wide. Its size comes from its padding and its borders: 60 + 60 + 60 + 60 = 240px, both ways. That gives the same ring as body.

p starts from the inside of the border of body, at x = -60 and y = 240.39. With its margins:

- -60 + 340 = 280, so it goes from x = 280 to x = 520;
- 240.39 − 360 = -119.61, so it goes from y = -119.61 to y = 120.39.

### 5. The rings cut the rectangle

body and p are painted after html, so each ring goes over one corner of the rectangle. In my render, 2,329 pixels of the rectangle change because of the two rings.

The rest of what the canvas shows of the rings falls on the border of html, which has the same color. You cannot tell them apart. All you see is the two arcs in the rectangle and the two quarter discs. The two rings do not touch each other: one ends at x = 120, the other starts at x = 280.

On the target, I measure:

| | position |
| --- | --- |
| rectangle | x from 60 to 340, y from 60 to 240 |
| arcs | radius of 120px, centered on (400, 0) and (0, 300) |
| quarter discs | radius of 60px, same centers |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One background and one border serve three boxes. With the background on html only, in a separate `&{…}` rule (124 characters), the two quarter discs disappear and 5,771 pixels change.
- The rules are nested. With `*{`, `* *{` and `p{` written side by side, the same picture takes 124 characters.
- The second `*` also matches p, which takes its radius from there. With `body` in its place (125 characters), the box of p has square corners, and 3,360 pixels change.
- `2in` is a short way to say "at least 120px". With `120px`, the same picture takes 124 characters. `1in` is too small: 96px, and 2,709 pixels change.
- `43%` is as long as `120`, but the `%` needs no space after it. With `120 220`, the same picture takes 123 characters.
- `64q` is one character shorter than `60px`, which gives the same picture in 123 characters. The value has to be right: `63q` makes a border of 59px and 1,543 pixels change, `65q` one of 61px and 1,649 pixels change.
- `padding:60` gives p its width and its height at once. With `width:120;height:120`, the same picture takes 132 characters. Without the padding (111 characters), p is only 120px wide, its center is off the canvas, and 4,133 pixels change.
- Two values are enough for the margin of p. With `-360 0 0 340`, the same picture takes 126 characters.
- No unit on the margins and the padding: quirks mode reads them as pixels. It also lets `220-180-180` do without spaces. With `px`, `220px-180px-180px` would be read as a single value, so the spaces have to come back, and the same picture takes 136 characters.
- No space before the `#` of the border. With it, the same picture takes 123 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 66,375 pixels differ from the target. 65,955 of them are plain yellow, and the only difference is the `#ffffcc` of the code against the `#ffffcd` of the target. The eye cannot see it. The other 420 are along the arcs of the rings, less than 1px away from them. The straight edges of the rectangle are in the right place.

Hide the scrollbars: p goes past the right side of the canvas, and body past the bottom. With visible scrollbars of 15px, html is only 385 × 285px, and the rectangle 265 × 165px.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 48,034 pixels change. Adding `px` is not enough: html is only 180.39px high, body only 120px, and 42,719 pixels change. The CSS Battle judge gives the official code a 100% match.
