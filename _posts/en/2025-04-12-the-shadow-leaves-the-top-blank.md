---
title: "The shadow leaves the top blank: a roll of tape in 131 characters"
ref: 2025-04-12
permalink: /2025/04/12/the-shadow-leaves-the-top-blank/
description: "How one box-shadow, with a second shadow hidden in the fallback of var(), draws the roll of tape of the April 12, 2025 CSS Battle target."
target: /assets/targets/2025-04-12.png
target_url: https://cssbattle.dev/play/vlaMjXUreTJvLIrZ1Vk1
colors: ["#e3cc9e", "#995757", "#ffffff", "#6c3232"]
player: selenit
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:40 50;border-radius:4cm/5vw;*{margin:10 80 190;--s:#6C3232}box-shadow:inset 0-45vw var(--s,#995757,0 0 0 1in#E3CC9E
---

The April 12 target looks like a roll of tape. On a beige background, there is a large brownish-pink cylinder, seen from slightly above. Its top is a white ellipse, with a smaller dark brown ellipse in the middle. Ilya Streltsyn draws all of it with `box-shadow`, on html and body only. An inset shadow paints the side of the cylinder and leaves the top blank. A second shadow, tucked into the fallback of a variable, paints the background.

Use **Teaching colors** to tell the shadows apart, and **Wide view** to see where their shapes go outside the canvas.

{% include animations/2025-04-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                               /* html, then body */
  margin: 40 50;                  /* html: 300 × 220px */
  border-radius: 4cm/5vw;         /* 151 and 20px, then reduced */
  * {                             /* body only */
    margin: 10 80 190;            /* 140 × 20px */
    --s: #6C3232                  /* its own shadow color */
  }
  box-shadow: inset 0-45vw        /* moved up by 180px */
    var(--s,                      /* body: --s, one shadow */
      #995757,                    /* html: end of the first shadow */
      0 0 0 1in#E3CC9E            /* html: a second one, 96px wide */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. The `<style>` tag goes into head, and neither is displayed. Two boxes are left: html and body.

`*` matches both. The nested `*` only matches what is inside html, so body is the only displayed box that gets it. Both selectors have the same weight: for the margin, the last one written wins.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window minus its margins, and body fills html minus its own.

| | x | y | size |
| --- | --- | --- | --- |
| html | 50 to 350 | 40 to 260 | 300 × 220px |
| body | 130 to 270 | 50 to 70 | 140 × 20px |

### 2. Radii that are too large

`4cm/5vw` gives a horizontal radius of 151.2px and a vertical one of 20px. Two corners side by side need 302.4px, and html is only 300px wide. The browser then shrinks all the radii of the box by the same factor, until they fit.

| | factor | radii |
| --- | --- | --- |
| html | 300 / 302.4 = 0.992 | 150 × 19.8px |
| body | 140 / 302.4 = 0.463 | 70 × 9.3px |

On both boxes, the two corners meet in the middle. The top of html is half an ellipse, and so is its bottom. Its sides are straight. body is almost an ellipse: only 1.5px of straight edge are left on each side.

### 3. The shadow paints the side

An inset shadow works like a hole. The hole has the shape of the box, and the shadow is painted everywhere in the box except in the hole. With no offset, the hole fills the box and nothing shows.

`0-45vw` moves the hole up by 45% of 400px: 180px. There is no blur and no spread. The hole of html now goes from y = -140 to y = 80. Below it, the box is painted in `#995757`.

### 4. Why the blank part is an ellipse

What is left is the part of html that is still in the hole:

- its top edge is the top of html, half an ellipse from y = 40 to y = 59.8;
- its bottom edge is the bottom of the hole, the other half, from y = 60.2 to y = 80.

Both halves are 300px wide and have the same radii. Together they make an ellipse of 300 × 40px. The offset has to be the height of html minus the height of the ellipse: 220 − 40 = 180px.

No box has a background. The white is the page itself: with a green background on html, that ellipse turns green.

### 5. A comma in the fallback

`var(--s,…)` means: the value of `--s`, or else the fallback. The fallback starts after the first comma and goes on to the closing parenthesis. The other commas are part of it. Here the parenthesis is never closed, so the fallback goes to the end of the code: `#995757,0 0 0 1in#E3CC9E`.

On html, `--s` does not exist. Once the fallback is in place, the comma separates two shadows:

- `inset 0-45vw #995757`, the side of the cylinder;
- `0 0 0 1in#E3CC9E`, an outer shadow with no offset and a spread of 96px.

The outer shadow goes 96px past html on every side, from x = -46 to x = 446 and from y = -56 to y = 356. It has round corners, but they turn outside the canvas: at x = 0, it already starts at y = -28. So the whole canvas around html is beige. An outer shadow is never painted under its own box, and the ellipse stays white.

### 6. One shadow for body

body has `--s:#6C3232`. The fallback is not used, and the second shadow goes away with it. I checked the computed values in Chrome:

| | shadows | colors |
| --- | --- | --- |
| html | 2: inset, then outer | `#995757`, `#e3cc9e` |
| body | 1: inset | `#6c3232` |

body is only 20px high. Moved up by 180px, its hole is far above it, from y = -130 to y = -110. All of body is painted in dark brown.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| cylinder, with its top | 50 to 350 | 40 to 260 | 300 × 220px |
| white ellipse | 50 to 350 | 40 to 80 | 300 × 40px |
| dark ellipse | 130 to 270 | 50 to 70 | 140 × 20px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One variable changes the color and removes a shadow. With a list of two shadows for html and `box-shadow:inset 0 1in#6C3232` for body, the same picture takes 140 characters.
- The second shadow has to be in the fallback. With the parenthesis closed right after `#995757` (132 characters), body gets the beige shadow too. It hides the top of the cylinder, and 30,424 pixels change.
- Without `--s` (119 characters), body gets both shadows of html, and 32,540 pixels change.
- The shadow comes last, so its parenthesis can stay open. It also needs no `;` before it, because a brace comes first. With the rule of body at the end, the same picture takes 132 characters.
- The margin of html has to stay before the nested rule. Placed after it (131 characters too), it also applies to body, which becomes 200 × 140px, and 29,375 pixels change.
- `4cm` is just over half of the 300px. With `3cm`, the two corners of html no longer meet, and 2,058 pixels change. With `5cm`, the ends are flatter, and 1,956 pixels change.
- `50%` is as short as `4cm`, but on body the 20px of vertical radius then set the factor: the radii are 35 × 10px, and body has a flat top and bottom. 693 pixels change.
- `1in` is one character shorter than `96px`. `1cm` is as short, but the shadow is too narrow: 18,405 pixels change.
- `5vw` is one character shorter than `20px`, and `45vw` one shorter than `180px`. Each of these gives the same picture in 132 characters.
- The third value of `margin:10 80 190` sets the height of body. With `10 80` (127 characters), body is 200px high, and 27,547 pixels change.
- The rules are nested. Side by side, with `* *{` for body, the same picture takes 134 characters.
- No space before the `-` or before the `#` of the second shadow. Each one would make 132 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 141 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 141 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,226 pixels differ from the target. If I give each pixel the closest of the four colors, 441 differ. All of those are less than 1px away from the edge of a curve. The straight sides of the cylinder are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 99,590 pixels change. Adding `px` is not enough: html is then 190px high, body is 0px high, and 17,703 pixels change. The CSS Battle judge gives the official code a 100% match.
