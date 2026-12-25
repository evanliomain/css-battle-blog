---
title: "Margins that only count once: three pink Ls in 104 characters"
ref: 2025-02-28
permalink: /2025/02/28/margins-that-only-count-once/
description: "How margins in percent place html, then drop to 0 for body and p, and set the three pink Ls of the February 28, 2025 CSS Battle target corner to corner."
target: /assets/targets/2025-02-28.png
target_url: https://cssbattle.dev/play/gqN2oDmYNKih3WblYfrI
colors: ["#de817e", "#ebe77e"]
player: levito
chars: 104
score: 748.45
match: 100
code: |
  <p><style>*{height:0;margin:0 55%0 27.5%;padding:80 0 0 80;box-shadow:-32q 32q#DE817E;background:#EBE77E
---

The February 28 target shows three salmon pink Ls on a light yellow background. They go down like stairs, from the top left to the bottom right, and each one touches the next by a corner. Veit Lehmann draws them with a single rule for html, body and p. The margins are in percent: they place html, then they are worth 0 for the two other boxes. Each box starts at the bottom right corner of the one before, and its shadow draws an L.

**Wide view** shows where the boxes would go with margins in pixels. **Teaching colors** give each box its own color.

{% include animations/2025-02-28.html lang=page.lang %}

## The code, spaced out

```css
<p>                               /* the third box, inside body */
<style>
* {                               /* html, body and p, all the same */
  height: 0;                      /* no stretching */
  margin: 0 55% 0 27.5%;          /* html: 220px right, 110px left */
  padding: 80 0 0 80;             /* top and left only */
  box-shadow: -32q 32q #DE817E;   /* the pink */
  background: #EBE77E             /* the yellow */
```

## How it works

### 1. One rule, three boxes on screen

`*` matches every element of the page. The browser has added html, head and body to the code, and the style tag is inside the p. head and style get the rule too, but they keep their `display:none`. Only html, body and p are drawn, each one inside the one before.

| | x | y | size |
| --- | --- | --- | --- |
| html | 110 to 190 | 0 to 80 | 80 × 80px |
| body | 190 to 270 | 80 to 160 | 80 × 80px |
| p | 270 to 350 | 160 to 240 | 80 × 80px |

### 2. html has no room for its content

A margin in percent is a share of the width of the parent's content. html has no parent, so it uses the canvas: 400px. `27.5%` is 110px on the left, and `55%` is 220px on the right.

400 − 110 − 220 = 70px are left. The left padding alone needs 80px. The content of html is therefore 0px wide, and its box is exactly as wide as the padding: 80px.

### 3. The padding makes the stairs

The padding is only at the top and on the left. The content comes after it, so it sits in the bottom right corner of the box: the point (190, 80) for html.

That is where body starts. body has the same padding, so p starts at the bottom right corner of body, at (270, 160). At each level, the box moves 80px to the right and 80px down.

### 4. The margins vanish after html

body gets the same margins, but the content of html is 0px wide. 27.5% of 0 is 0, and so is 55% of 0. It is the same for p, in a body with a content of 0px.

So the 110px on the left are only counted once. With the same margins in pixels, `margin:0 220 0 110`, body would start at x = 300, and p at x = 490, outside the canvas.

### 5. height:0 stops the stretching

The page has no doctype. In this quirks mode, html fills the height of the canvas, and body fills the content of html. Without `height:0`, html is 300px high and body 300 − 80 = 220px. Their shadows get longer too. p does not stretch: its box stays 80px high.

With `height:0`, only the 80px of the top padding are left in each box.

### 6. A square of shadow, minus a corner

`32q` is 30.24px, because a `q` is a quarter of a millimeter. The shadow of each box is an 80px square, moved 30.24px to the left and 30.24px down.

The browser does not paint a shadow under its own box. The part under the box is a square of 49.76px, and it is missing. The rest is an L.

The background of html covers the whole canvas, but the cut still follows its box. The boxes of body and p are yellow on yellow. With no background on them, no pixel changes: the cut does not come from the color.

No box covers the L of another one. On the target, I measure:

| | x | y | arm |
| --- | --- | --- | --- |
| top L | 80 to 160 | 30 to 110 | 30px |
| middle L | 160 to 240 | 110 to 190 | 30px |
| bottom L | 240 to 320 | 190 to 270 | 30px |

## Golf notes

The pixel counts below compare each variant with my render of the official code. "Same picture" means 0 pixels.

- The percentages remove the need for a second rule. `margin:0 220 0 110` takes 103 characters, one less, but body and p move away and 12,181 pixels change.
- The right margin has to leave 80px at most. `53%` or `99%` gives the same picture as `55%`. With `52%`, the content of html is 2px wide, the margins of body are no longer 0, and 637 pixels change.
- With the same margin on both sides, `margin:0 27.5%` (99 characters), html is 180px wide and 11,039 pixels change.
- The `.5` puts html at 110px. With `28%` (102 characters), it starts at 112px and 1,302 pixels change.
- The four values of the padding put the content in a corner. With `padding:40` (97 characters), the boxes are still 80px wide, but each one starts in the middle of the one before. The Ls overlap and 6,292 pixels change.
- `height:0` costs 9 characters. Without it (95 characters), the first two Ls stretch and 12,400 pixels change. html is not the only one that needs it: with `}&{height:0` at the end instead (106 characters), body is 160px high and 5,611 pixels change.
- The p costs 3 characters and brings the third L. Without it (101 characters), 4,061 pixels change.
- `32q` saves one character over `30px`, twice. With `-30px 30px` (106 characters), 661 pixels change, all along the outer edges of the Ls.
- Only html needs the background, but a rule just for it, `}&{background:#EBE77E`, makes 106 characters for the same picture.
- The padding has no unit, which quirks mode accepts. With `px`, the same picture takes 108 characters.
- There is no space after `55%`, and none before the `#` of the shadow. Each one would add a character for the same picture.
- The rule and the style tag stay open. With `}</style>`, the same picture takes 113 characters.

## If you try it at home

The target file is a JPEG. Its two flat colors are `#de807e` and `#ebe67e`, one level of green below the colors of the code. Around the Ls, 3,840 pixels are neither of the two, all of them within 6px of an edge.

So in my Chrome (version 159 when this was written), none of the 120,000 pixels has exactly the color of the target. Most are one level away, and 3,908 differ by more than that. The extra 0.24px of `32q` plays a part: it leaves a faint line on the left and at the bottom of each L, and slightly lighter pixels at the top and on the right. With `30px`, the edges fall on whole pixels and 3,594 pixels differ by more than one level.

Two things can change the picture:

- With a doctype, the padding without a unit is ignored. The boxes are 0px high, there are no shadows, and the page is all yellow. With a doctype and `px`, the picture is the same again.
- The right margin of html goes past the canvas: 110 + 80 + 220 = 410px. I hide the scrollbars in my renders. When they are shown, a horizontal bar covers the bottom 15px.

The CSS Battle judge gives the official code a 100% match.
