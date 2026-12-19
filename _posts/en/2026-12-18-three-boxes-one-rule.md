---
title: "Three boxes, one rule: a rounded cross in 128 characters"
lang: en
ref: 2026-12-18
permalink: /2026/12/18/three-boxes-one-rule/
description: "How one border, one radius and one rotation, shared by html, the body and a paragraph, draw the December 18, 2026 CSS Battle target: a cream cross with rounded arms on red, with a small notch on each side of the neck."
target: /assets/targets/2026-12-18.png
target_url: https://cssbattle.dev/play/2GK2p0JXjUkAQrbgcPMv
colors: ["#d62828", "#fdf0d5"]
player: emohdaziz
chars: 128
score: 718.1
match: 100
code: |
  <p>.<style>&,&>*{border:12em solid#d62828;margin:-77}*{background:#fdf0d5;border-radius:3in;rotate:90deg;*{margin:0;font:.9Q/59"
---

The December 18 target is a cream cross on a red background: a vertical pill of 70 × 170, a horizontal pill of 150 × 50, and a 10px notch on each side of the vertical bar, just above and below the horizontal one. Mohamed Ali draws it with three boxes that share one rule: the hole inside the border of `html`, the `body`, and a one-line paragraph.

**Wide view** shows the red ring around the canvas, and **teaching colors** tell the three boxes apart.

{% include animations/2026-12-18.html lang=page.lang %}

## The code, spaced out

```css
<p>.                              /* a paragraph with one line of text */
<style>
&, & > * {                        /* html and the body */
  border: 12em solid #d62828;     /* 192px on html (16px font), 10px on the body (0.85px font) */
  margin: -77;                    /* html: leaves a 170 × 70 hole */
}
* {                               /* html, the body and the p */
  background: #fdf0d5;            /* html's goes to the canvas */
  border-radius: 3in;             /* pills */
  rotate: 90deg;                  /* 90° on html, 180° on the body, 270° on the p */
  * {                             /* the body and the p */
    margin: 0;                    /* cancels the -77 of the body */
    font: .9Q / 59 "";            /* 0.85px font, line height 50.2px */
  }
}
```

## How it works

### 1. The hole in html

The page has no doctype, so it runs in quirks mode, where `html` fills the height of the canvas. `&` is `html`. Its font is 16px, so `12em` is a 192px border, and `margin:-77` pushes the border box out of the canvas: it measures 554 × 454 at (−77, −77) and covers all of it in red. What is left inside the border is a content box of 400 + 154 − 384 = 170 wide and 300 + 154 − 384 = 70 tall, at (115, 115), centered on (200, 150).

`html` has a background, but a background on `html` is not painted on its box: it goes to the canvas. So the hole shows cream. `border-radius:3in` is far bigger than the box, so the inner edge of the border is a pill.

### 2. One rotation, three boxes

`rotate:90deg` is on `*`, so it reaches `html`, the `body` and the `p`. `html` turns around its center, (200, 150), which is also the center of the hole: it becomes 70 × 170, with x from 165 to 235 and y from 65 to 235. That is the vertical bar of the cross.

### 3. The body: the same border, 10px thick

`&>*` also targets the `body` (and the invisible head), so the `body` gets the same border and margin. But the nested rule `* *{margin:0;font:.9Q/59""}` sets its font to `.9Q`, which is 0.85px, so `12em` is only 10px. The same rule sets `margin:0` and wins over `-77`: I checked that without it the `body` is 324 × 224.

In quirks mode the `body` fills the content box of `html`: 170 × 70 at (115, 115), with a content of 150 × 50. It is cream and rounded by `3in`: a pill of 150 × 50 inside a red ring of 10px.

### 4. The body turns too

The `body` also turns 90° inside `html`: 180° in all, so its box lies flat. The 150 × 50 pill, x from 125 to 275 and y from 125 to 175, is the horizontal bar. Its red ring crosses the vertical bar at y from 115 to 125 and from 175 to 185, and cuts it in three pieces.

### 5. The paragraph gives the neck back

`<p>.` is a paragraph with one line of text. The line height `59` is a number, so it is 59 × 0.85 = 50.2px: the `p` is 150 wide, as wide as the content of the `body`, and 49.8 tall. It is cream and rounded too, and it turns 270° in all: a vertical pill of 49.8 × 150 at x from 175 to 225 and y from 75 to 225. It is painted after the ring, so it covers the red strips, but only over 50 pixels. On each side 10 pixels of red remain: the notches of the target. Without `<p>.`, the neck stays red and about 950 pixels are wrong.

## Golf notes

- One rule, `&,&>*`, gives the border to `html` and the `body`.
- `12em` is two widths in one value: 192px on `html`, 10px on the `body`, because `font:.9Q` makes the `body`'s `em` tiny.
- `font:.9Q/59"` does two jobs: the small font for the `body`'s border, and the line height that gives the `p` its height. The quote left open is the font family, an empty string, and the declaration stays valid.
- One `rotate:90deg` and one `border-radius:3in` on `*` serve the three boxes. The three angles come from nesting: 90°, 180°, 270°.
- The red and the cream are written once each: the cream of `html` goes to the canvas, and the `body` and the `p` get it from the same declaration.
- The code ends inside the last declaration: no closing braces.

The official code gives the same picture in my local Chrome, with a few edge pixels less than 0.2 px away from the target's.
