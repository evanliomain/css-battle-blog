---
title: "The discs of html stay hidden: a navy cross with two white discs in 136 characters"
ref: 2025-04-29
permalink: /2025/04/29/the-discs-of-html-stay-hidden/
description: "How a very thick border with a pill-shaped hole, and a body with a tiled gradient, draw the April 29, 2025 CSS Battle target."
target: /assets/targets/2025-04-29.png
target_url: https://cssbattle.dev/play/Y0af1NBMZjuPEX46qo7a
colors: ["#ffffff", "#243d83", "#f7ec7d"]
player: beo
chars: 136
score: 709.43
match: 100
code: |
  <style>*{border-radius:9in;margin:80-80;background:-21q/57%radial-gradient(1q,#FFF,32q,#243D83)}&{margin:-141-11;border:solid+4cm#F7EC7D
---

The April 29 target shows a navy blue cross on a yellow background. Its four arms have round ends: it is a vertical pill crossed by a horizontal one. There is a white disc in the left arm and another in the right arm. Beo draws the yellow with a very thick border on html. The hole in that border is the vertical pill. body is the horizontal pill, in front. Both have the same gradient, but only the discs of body show.

Use **Teaching colors** to tell the border, the background and body apart, and **Wide view** to see how far html goes past the canvas.

{% include animations/2025-04-29.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  border-radius: 9in;           /* as round as possible */
  margin: 80-80;                /* for body: 280 × 120px */
  background:
    -21q / 57%                  /* tiles shifted left, 57% wide */
    radial-gradient(
      1q,                       /* one length: a circle */
      #FFF,                     /* white, from 0 */
      32q,                      /* a hint: no color of its own */
      #243D83)                  /* navy, right after 32q */
}
& {                             /* html only */
  margin: -141-11;              /* 422 × 582px, past the canvas */
  border: solid+4cm#F7EC7D      /* 151px in my Chrome */
```

## How it works

### 1. One rule for both boxes, one for html

`*` matches every element, and `&`, outside any other rule, matches html. head and style also match `*`, but they are not displayed. Two boxes are left: html and body.

Both rules set the margin of html. `*` and a top-level `&` have the same specificity, zero, so the last one wins: html gets `-141-11`, and body keeps `80-80`. A minus sign starts a new number, so no space is needed.

The page has no doctype, so it is in quirks mode. Numbers without a unit are read as pixels, and html and body fill the height they are given.

| | x | y | size |
| --- | --- | --- | --- |
| html, with its border | -11 to 411 | -141 to 441 | 422 × 582px |
| hole in the border | 140 to 260 | 10 to 290 | 120 × 280px |
| body | 60 to 340 | 90 to 210 | 280 × 120px |

### 2. The yellow is a border

4cm is 151.18px. My Chrome rounds the border down to 151px. Twice that is 302px, so the hole is 422 − 302 = 120px wide and 582 − 302 = 280px high. This is the size of the vertical pill.

The `+` is the sign of the number 4. It also separates `solid` from `4cm`, like a space would.

### 3. The hole is a pill

`9in` is 864px. This is too big for both boxes, so the browser reduces it until two corners fit side by side:

- on html, 422 / 2 = 211px;
- on body, 120 / 2 = 60px.

The inside of a border has a smaller radius: the outer one minus the thickness. For html, 211 − 151 = 60px. That is half the width of the hole, so both ends of the hole are half circles.

body is inside html, so it is painted after the border, on top of it. It sticks out of the hole by 80px on each side and makes the horizontal pill.

### 4. A gradient with no blend

In `radial-gradient(1q,…)`, `1q` is the radius of a circle, 0.945px. The white has no position, so it starts at the center. The navy has none either, so it should be at the end of the radius, at 0.945px.

Between them, `32q` stands alone between two commas. It is a color hint: it moves the middle of the blend. But a position can't be lower than the one before it, so the navy is pushed out to 32q, which is 30.24px. The hint and the navy are at the same place, and no room is left for a blend. The white stays plain up to 30.24px. If I write `#243D83 32q`, no pixel changes.

### 5. Two discs on body

In `-21q/57%`, the first value is the position and the second one the size. Each has only one value:

- the vertical position is then `center`;
- the height is then `auto`. A gradient has no height of its own, so the tile takes all of the box: 120px.

57% of 280px is 159.6px. `-21q` puts the first tile 19.84px to the left of body. Its center is at 60 − 19.84 + 79.8 = 119.96px. The next one is 159.6px further, at 279.56px. The third center would be at 439.16px, past the right edge of body. So there are exactly two discs.

On the target, the discs go from x = 90 to 150 and from x = 250 to 310, and from y = 120 to 180. Their centers are at x = 120 and x = 280.

### 6. The discs of html

html has the same gradient, but its tiles are measured on the hole, inside the border. 57% of 120px is only 68.4px. The background of html goes to the whole canvas, so there is a row of seven discs across it, the first and the last cut by the edges.

None of them shows. The border covers the background everywhere outside the hole. In the hole, the discs go from y = 120 to y = 180, and body covers everything from y = 90 to y = 210. If I make body transparent, two white discs appear in the vertical pill, and the left one is cut by the border.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient does two jobs: the navy of the vertical pill, and the horizontal pill with its discs. With the gradient on `body` only and `#243D83` on `*`, the same picture takes 160 characters.
- The two margins sit in separate rules: `80-80` goes to html too, and `&` replaces it. With the margin of body in a nested `*{…}` at the end of `&`, the same picture takes 138 characters.
- The order matters. With the `&` rule first (136 characters too), html gets `80-80` as well, and 74,498 pixels change.
- `1q` makes the gradient a circle, and the navy needs no position. Without it, `radial-gradient(#FFF 32q,#243D83 0)` saves one character (135), but the discs become ellipses. Those of html are tall enough to stick out above and below body, and 10,350 pixels change. With `circle,` in front, the same picture takes 142 characters.
- Without the hint `32q,` (132 characters), the discs are gone, and 5,816 pixels change.
- The radius must be at least 211px. `9in` is two characters shorter than `211px`. With `2in`, 192px, the ends of the hole are less round, and 1,995 pixels change.
- `4cm` is two characters shorter than `151px`, which gives the same picture in 138 characters.
- `57%` can touch the word `radial-gradient`, because the `%` ends the value. With a space there, the same picture takes 137 characters.
- `80-80` and `-141-11` need no space. With one in each, the same picture takes 138 characters.
- `solid+4cm` is as long as `solid 4cm`. With nothing between the two (135 characters), `solid4cm` is a single word, the browser drops the border, and 80,654 pixels change.
- No space before the `#` of the border. With it, the same picture takes 137 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 145 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,213 pixels differ from the target:

- 883 are on the round ends of the two pills, less than 1px away from the curve;
- 318 are on the edges of the discs, less than 1.2px away from the curve. The right disc is centered at 279.56px, not at 280px;
- 12 are in the corners of the canvas, three in each. The outside of the border is round too, with a radius of 211px, and it just misses the corners. The background of html shows there: with `background:red` on html, those pixels turn reddish.

The page must have no doctype. With one, the margins without a unit are ignored, body has no height, and 65,941 pixels change. The CSS Battle judge gives the official code a 100% match.
