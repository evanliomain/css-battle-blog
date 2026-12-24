---
title: "Dark corners on two light frames: eight bars in 131 characters"
ref: 2025-05-26
permalink: /2025/05/26/dark-corners-on-two-light-frames/
description: "How one shadow and one dashed outline, shared by html and body, draw the eight bars of the May 26, 2025 CSS Battle target."
target: /assets/targets/2025-05-26.png
target_url: https://cssbattle.dev/play/2ZHacHNgLjfK91OZFvXX
colors: ["#196d37", "#48bf7d", "#196e38"]
player: selenit
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:25%150;outline:dashed 27q#196D37;box-shadow:0 0 0 5vw#48BF7D;*{background:#196E38;margin:0;scale:2 2 5;rotate:45deg
---

The May 26 target shows eight light green bars on a dark green background. Four small ones, two flat and two upright, sit around the empty center. Four bigger ones, tilted by 45 degrees, sit further out in the corners. Ilya Streltsyn gives the same light frame to html and to body, and covers the corners of each frame with dark dashes. body is then scaled up twice and turned by an eighth of a turn.

Use **Teaching colors** to see the dark dashes, and **Wide view** to see the ones that go past the canvas.

{% include animations/2025-05-26.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html and body */
  margin: 25%150;                  /* 100px 150px: html is 100 × 100px */
  outline: dashed 27q#196D37;      /* 25px dark dashes, on the corners */
  box-shadow: 0 0 0 5vw#48BF7D;    /* a 20px light frame */
  * {                              /* body only */
    background: #196E38;           /* goes to the whole canvas */
    margin: 0;                     /* body lies exactly on html */
    scale: 2 2 5;                  /* twice as wide, twice as high */
    rotate: 45deg
```

## How it works

### 1. Two boxes in the same place

The browser adds html, head and body. head and style are not displayed, so two boxes are left. `*` matches both of them. The nested `*` only matches what is inside another element, so body, but not html.

On html, `margin:25%150` gives 100px at the top and at the bottom, and 150px on the sides. A margin in % is a share of the width, even at the top: 25% of 400 is 100. The width left is 400 − 2 × 150 = 100px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 100 = 100px.

body has `margin:0`. In quirks mode it fills the height of html, so it is 100 × 100px too, in the same place. Both boxes have their center in the middle of the canvas, at (200, 150).

### 2. A light frame

The shadow has no offset and no blur, only a spread of `5vw`: 5% of 400px, so 20px. The browser does not paint a shadow under its own box. What is left is a frame, 20px thick, around an empty square of 100px.

### 3. Dark dashes on its corners

`27q` is 27 quarters of a millimeter, or 25.51px. Chrome keeps 25px. The outline goes around the box like the shadow, but it is painted over it, and it is 5px thicker.

Each side of the outline is 100 + 2 × 25 = 150px long. In my Chrome, a dash is twice as long as the outline is thick, so 50px. There is one on each corner, and one gap between them:

| | from | to | length |
| --- | --- | --- | --- |
| dash | 125 | 175 | 50px |
| gap | 175 | 225 | 50px |
| dash | 225 | 275 | 50px |

These are the x of the top side. The dashes are dark and cover the corners of the frame. So the light bars are not the dashes. They are the shadow, seen through the gaps: four bars, 50px long and 20px thick.

### 4. The background joins the dashes

html has no background, so the browser takes the one of body for the whole canvas. The canvas is then dark green, and the dashes can no longer be seen on it.

The code writes two greens, `#196D37` for the dashes and `#196E38` for the canvas. They are one level apart in green and in blue. On the target, I measure a third one, `#186d37`, on the whole background. Each green of the code is at most one level away from it on each channel. The light green, `#48bf7d`, is the same on both sides.

### 5. body, twice as big

body has the same shadow and the same outline, since both are written for `*`. `scale` doubles everything: the box is 200px wide, the frame 40px thick, and the bars are 100 × 40px. html does not move, because only body is scaled.

`scale` takes up to three values: width, height and depth. body is flat, so the third one makes nothing bigger: I measure a side of 200px. It does have a small effect in my Chrome, on the edges. With `2 2 1`, 1,304 pixels change, by 20 levels at most, and all of them are less than 1px away from an edge of the tilted shapes. With `2 2 2`, no pixel changes.

### 6. An eighth of a turn

`rotate:45deg` turns body around its center. Its four bars were above, below and on the sides. They go to the diagonals, and the four dark corners take their place. Those stick out of the canvas: they go from x = -12.1 to x = 412.1, and from y = -62.1 to y = 362.1.

The corners of the dashes of html reach the bars of body, by 8.6px along the diagonal. body is painted after html, so its bars stay whole.

On the target, the small bars are here:

| | x | y | size |
| --- | --- | --- | --- |
| top, bottom | 175 to 225 | 80 to 100, 200 to 220 | 50 × 20px |
| left, right | 130 to 150, 250 to 270 | 125 to 175 | 20 × 50px |

The big ones are 100 × 40px. Their long sides are 100px and 140px away from the center.

## Golf notes

The two dark greens are one level apart, so I only count a pixel as changed when a channel moves by more than 2 levels. "The same picture" means that no pixel changes at all, compared with my render of the official code.

- One shadow and one outline make the eight bars, because the outer rule is on `*`. With `&` in its place (131 characters too), only html has them. The four big bars are gone, and 16,588 pixels change.
- The rule of body is nested. Written after the first one, as `}&>*{`, it gives the same picture in 133 characters.
- `25%150` needs no space after the `%`. With `100 150`, the same picture takes 132 characters. With `25%` alone (128 characters), the side margins are 100px, html is 200px wide, and 26,850 pixels change.
- `27q` is one character shorter than `25px`, and `5vw` one shorter than `20px`. Each of these gives the same picture in 132 characters.
- The thickness sets the length of the dashes. With `26q` (131 characters), Chrome keeps 24px, and a side is 148px long. Three dashes of 48px fit in it, with two gaps of 2px. The bars are almost all covered, and 20,816 pixels change. With `28q` (131 characters), it keeps 26px. The gaps shrink to 48px, and 1,088 pixels change.
- `solid` is one character shorter than `dashed`, but it leaves no gap. All eight bars are hidden, and 20,588 pixels change.
- The background is only on body. In the outer rule (131 characters too), html has it as well and gives it to the canvas. body then paints its own, over the four small bars, and 4,000 pixels change.
- Without `margin:0` (122 characters), body gets the margins of the outer rule. It is 0px wide and 50px high, and 17,735 pixels change.
- There is no space before the `#` of the outline and of the shadow. With both spaces, the same picture takes 133 characters.
- The `150` has no unit: quirks mode reads it as pixels. With `px`, the same picture takes 133 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 141 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the four small bars are identical to the target. Around the big ones, 1,060 pixels differ by more than 2 levels, and by 54 levels at most. All of them are less than 1px away from an edge of a tilted bar. The dark green is one level off, as said above.

The page must have no doctype. With one, the `150` without a unit is ignored, and 28,581 pixels change. Adding `px` is not enough: html and body are 0px high, and 26,810 pixels change. The CSS Battle judge gives the official code a 100% match.
