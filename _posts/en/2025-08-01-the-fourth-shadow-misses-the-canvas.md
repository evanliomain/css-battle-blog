---
title: "The fourth shadow misses the canvas: a broken Z in 106 characters"
ref: 2025-08-01
permalink: /2025/08/01/the-fourth-shadow-misses-the-canvas/
description: "How two invisible boxes and one list of two shadows draw the three rectangles of the August 1, 2025 CSS Battle target."
target: /assets/targets/2025-08-01.png
target_url: https://cssbattle.dev/play/7VPDufck7QT4Zjlh4CvT
colors: ["#b6ebe7", "#3a335a"]
player: selenit
chars: 106
score: 745.65
match: 100
code: |
  <style>*{margin:30%100;box-shadow:87q 108q,-87q -108q;color:3A335A;*{background:#B6EBE7;margin:-63%82%78 0
---

The August 1 target shows three dark purple rectangles on a pale turquoise background: a wide one at the top left, a tall narrow one in the center, and a wide one at the bottom right. Together they look like a broken Z. Ilya Streltsyn gives the same two shadows to html and to body. That makes four shadows. Three of them are the rectangles, and the fourth lands just above the canvas.

Use **Wide view** to see the fourth shadow, and **Teaching colors** to tell the shadows of html from those of body.

{% include animations/2025-08-01.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                      /* html, and body too */
  margin: 30%100;        /* html: 200 × 60px, in the center */
  box-shadow:
    87q 108q,            /* 82.2px right, 102.05px down */
    -87q -108q;          /* the same, the other way */
  color: 3A335A;         /* the color of the shadows */
  * {                    /* body */
    background: #B6EBE7; /* goes to the canvas */
    margin: -63%82%78 0  /* body: 36 × 108px */
```

## How it works

### 1. html is a box in the center

The first `*` matches every element, html included. The sides are simple: 400 − 2 × 100 = 200px wide.

A margin in percent is always a share of the width, even at the top and at the bottom. For html, that is the 400px of the canvas: 30% is 120px. The page has no doctype, so it is in quirks mode, and html fills the height of the window minus its margins: 300 − 2 × 120 = 60px.

html has no background. The box is there, but it does not show.

### 2. body is narrow and tall

The second `*` is nested in the first one. It matches the elements that are inside another one: body, but not html. (head and style match too, but they are not displayed.) Its margin replaces the first one.

This time, the percentages are shares of the 200px of html:

- top: -63% of 200 is -126px, so body starts 126px above html, at y = -6;
- right: 82% of 200 is 164px, so 200 − 164 = 36px of width are left;
- bottom: 78px;
- left: 0, so body starts at the same x as html.

In quirks mode, body fills the height of html minus its own margins: 60 + 126 − 78 = 108px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 100 to 300 | 120 to 180 | 200 × 60px |
| body | 100 to 136 | -6 to 102 | 36 × 108px |

### 3. Two boxes, two shadows each

A shadow without blur is a copy of its box, moved. `1q` is a quarter of a millimeter, 0.945px. So `87q` is 82.2px and `108q` is 102.05px. The two shadows go in opposite directions.

| | x | y | |
| --- | --- | --- | --- |
| html, `87q 108q` | 182.2 to 382.2 | 222.05 to 282.05 | bottom right |
| html, `-87q -108q` | 17.8 to 217.8 | 17.95 to 77.95 | top left |
| body, `87q 108q` | 182.2 to 218.2 | 96.05 to 204.05 | center |
| body, `-87q -108q` | 17.8 to 53.8 | -108.05 to -0.05 | above the canvas |

The last one ends 0.05px above the canvas. In my render, no pixel of the first row changes color.

The four shadows never overlap. The center one crosses the box of html, but that box is see-through and painted first.

### 4. The edges line up

html and body both start at x = 100. The same shadow brings both to x = 182.2, so the center rectangle and the bottom one share their left edge. The top one ends at 217.8 and the center one at 218.2: on the target, both edges are at x = 218.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top left | 18 to 218 | 18 to 78 | 200 × 60px |
| center | 182 to 218 | 96 to 204 | 36 × 108px |
| bottom right | 182 to 382 | 222 to 282 | 200 × 60px |

There are 18px between two rectangles, above and below the center one.

### 5. The background leaves body

When html has no background, the one of body is painted on the whole canvas, and body itself stays see-through.

This matters here, because body sits across the top left rectangle, from x = 100 to x = 136. With the background moved to the first `*` (106 characters too), html gives its own to the canvas and body keeps its own. body then hides a piece of the rectangle, and 2,196 pixels change.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadows are written once for two boxes. But body needs its own margin. Without it (87 characters), body gets `30%100` as well, its size is 0 × 0, and the center rectangle disappears. 4,033 pixels change.
- The second shadow only serves html. Without it (95 characters), the top left rectangle disappears, and 12,261 pixels change.
- A shadow without a color takes the one of the text. With the color written in both shadows, and no more `color`, the same picture takes 107 characters.
- `color:3A335A` has no `#`: quirks mode accepts it there. With the `#`, the same picture takes 107 characters. The shorthand `background` does not accept it: without its `#` (105 characters), the canvas is white, and 92,773 pixels change.
- A percentage needs no space after it. `30%100` is one character shorter than `120 100`, `-63%82%` one shorter than `-126 82%`, and `82%78` one shorter than `164 78`. Each of these gives the same picture in 107 characters. With a space after the three `%`, it takes 109.
- `87q` is one character shorter than `82px`, and `108q` one shorter than `102px`. With all four in `px`, the code takes 110 characters.
- The space in `-87q -108q` has to stay. Without it (105 characters), the browser drops the whole `box-shadow`, and no rectangle is left.
- The bottom margin stops body at the right height. With 0 instead of 78 (105 characters), body is 186px high: the center rectangle touches the bottom one, the fourth shadow comes down into the canvas, and 1,679 pixels change.
- The two rules are nested. Written side by side, with `* *{` for the second one, the same picture takes 108 characters.
- The margins have no unit when they are not in percent: quirks mode reads them as pixels. With `px` on the 100 and on the 78, the same picture takes 110 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 116 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,328 pixels differ from the target. They are all on the edges of the three rectangles: 82.2px and 102.05px do not fall on whole pixels, so the edges are slightly blended. With `82px` and `102px` in place of `87q` and `108q`, no pixel differs.

The page must have no doctype. With one, the margins and the color without a `#` are ignored, and 31,084 pixels change. Adding `px` and the `#` is not enough: html and body no longer fill the height, both are 0px high, and the three rectangles disappear. The CSS Battle judge gives the official code a 100% match.
