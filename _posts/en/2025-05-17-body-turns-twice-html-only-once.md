---
title: "body turns twice, html only once: a dark cross on yellow steps in 125 characters"
ref: 2025-05-17
permalink: /2025/05/17/body-turns-twice-html-only-once/
description: "How the same two dashed borders, turned once on html and twice on body, draw the cross and the yellow steps of the May 17, 2025 CSS Battle target."
target: /assets/targets/2025-05-17.png
target_url: https://cssbattle.dev/play/0nqNpNdB9PWRtApFDCX3
colors: ["#eac049", "#282828", "#51a499"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>*{border-block:5ch dashed#EAC049;margin:-40 0;background:#282828;rotate:90deg}&{margin:90 100;outline:solid 3in#51A499
---

The May 17 target shows a thin dark cross on a turquoise background. A yellow block with one step fills each of its four corners. Ilya Streltsyn gives the same two dashed borders to html and to body, and the same quarter turn. body is inside html, so it turns twice: one box ends up upright, the other one flat. The dark cross is what the dashes leave free.

Use **Teaching colors** to tell the dashes of html from those of body.

{% include animations/2025-05-17.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                 /* html and body */
  border-block: 5ch dashed#EAC049;  /* top and bottom, 40px in my Chrome */
  margin: -40 0;                    /* for body only: over the borders of html */
  background: #282828;              /* the canvas, and the inside of body */
  rotate: 90deg                     /* html: 90deg, body: 90 + 90 = 180deg */
}
& {                                 /* html */
  margin: 90 100;                   /* 200 × 120px */
  outline: solid 3in#51A499         /* 288px: covers the rest of the canvas */
```

## How it works

### 1. A box in the center

`*` matches html and body. `&`, outside any other rule, matches html only. Its rule comes second, so its margins replace the -40px on html.

100px on each side leave 400 − 2 × 100 = 200px. For the height, the page has no doctype, so it is in quirks mode, where html fills the window minus its margins: 300 − 2 × 90 = 120px.

### 2. Two dashes per border

`border-block` draws the top and the bottom borders. `5ch` is five times the width of a 0: 40px in my Chrome.

There, each dash is twice as long as the border is thick: 80px. Two dashes fit in the 200px of the box, one at each end, and the gap between them takes the rest: 200 − 2 × 80 = 40px.

This leaves a dark cross inside a single box: 40px between the two borders, and 40px between the two dashes.

### 3. body covers html

Between its borders, html is 120 − 2 × 40 = 40px high. body has a margin of -40px at the top and at the bottom, so it grows to 40 + 2 × 40 = 120px. It has exactly the size and the place of html, borders included.

### 4. One turn for html, two for body

`rotate:90deg` turns a box around its center, along with everything inside it. The rule is on `*`, so html gets it, and body gets it too.

- html turns by 90deg: it stands upright.
- body follows html, then adds its own 90deg: 180deg in total. It lies flat again, and looks just as it did before any turn.

| | x | y | size on screen |
| --- | --- | --- | --- |
| html | 140 to 260 | 50 to 250 | 120 × 200px |
| body | 100 to 300 | 90 to 210 | 200 × 120px |

The two boxes have the same center, (200, 150), and cross each other. body is painted on top. The dashes of html stick out by 40px at the top and at the bottom, and make the small upper and lower steps, 40 × 40px each. The dashes of body make the wide ones, 80 × 40px each.

### 5. An outline for the background

The background of html goes to the whole canvas, so at this point everything around the dashes is dark. The outline of html covers it. `3in` is 288px, and html starts 140px from the left and right edges of the canvas, so nothing dark is left there.

The outline stays outside the box of html, so it does not touch its dashes. It does not hide body either: body is painted over it, and its two ends stay visible.

### 6. Where the dark cross comes from

The cross is made of two dark parts:

- the top and bottom ends, 40 × 40px each, are the canvas, seen through html;
- everything else is the background of body.

The background of body really counts at the left and right ends, where the outline is behind it. With a see-through body, these two ends turn turquoise, and 3,200 pixels change.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule on `*` draws both boxes. With the border, the background and the turn written once for html and once for body, the same picture takes 188 characters.
- One `rotate:90deg` is enough for both, because the turns add up. With the turn on html only (125 characters too), body stays exactly over html, and 9,600 pixels change. With the turn on body only, through a nested `*{rotate:90deg`, the same picture takes 127 characters.
- The outline is in the rule of html only. Placed in the rule of `*` (125 characters too), body gets one as well, which covers the ends of html, and 9,600 pixels change.
- The order of the two rules matters. With the rule of `&` first (125 characters too), html takes the margins of `*`, and the whole canvas is dark.
- `border-block` gives no border to the sides. With `border` and then `border-inline:0`, the same picture takes 135 characters.
- The margin of body cannot go. Without it (112 characters), body gets the default margin of 8px and is only 80px high, html grows to 176px, and 23,840 pixels change.
- `5ch` is one character shorter than `40px`, which gives the same picture in 126 characters.
- The outline needs 140px on the left and on the right. `3in` is two characters shorter than `140px`, which gives the same picture in 127 characters. `1in` is too small: two dark bands stay at the sides, and 26,400 pixels change.
- `&` is three characters shorter than `html`: the same picture takes 128 characters with it.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 131 characters.
- No space before the `#` of a color. Each one would cost a character: 126.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 134 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives the target exactly: 0 pixels differ.

The page must have no doctype. With one, the margins without a unit are ignored, and 49,936 pixels change. Adding `px` is not enough: html and body no longer fill the height, they are only 80px high, and 21,600 pixels change. The CSS Battle judge gives the official code a 100% match.
