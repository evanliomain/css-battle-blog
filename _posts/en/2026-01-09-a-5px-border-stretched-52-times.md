---
title: "A 5px border stretched 52 times: two navy blocks in 101 characters"
ref: 2026-01-09
permalink: /2026/01/09/a-5px-border-stretched-52-times/
description: "How two tiny boxes with the same border, stretched by a single scale, draw the January 9, 2026 CSS Battle target."
target: /assets/targets/2026-01-09.png
target_url: https://cssbattle.dev/play/ovIjmZr8PqZQPyBINrTa
colors: ["#2b2a4a", "#ede4df"]
player: emohdaziz
chars: 101
score: 752.75
match: 100
code: |
  <style>&{scale:52 5}*{border:6Q solid#2b2a4a;margin:2-41 257 427;*{background:#7312;margin:46 4-99-13
---

The January 9 target shows two large navy blocks on a light beige background, one at the top and one at the bottom. A thin band leaves the top block to the right, and another leaves the bottom block to the left. Mohamed Ali draws all of it with one border, 5px thick, on two tiny boxes: html and body. A single `scale` makes them 52 times wider and 5 times taller. The vertical borders become the blocks, and the horizontal ones become the bands.

**Wide view** shows the two boxes, which go far past the canvas. **Teaching colors** separate the borders.

{% include animations/2026-01-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                            /* html */
  scale: 52 5;                 /* 52 times wider, 5 times taller */
}
* {                            /* html and body */
  border: 6Q solid #2b2a4a;    /* 5px once rounded: blocks and bands */
  margin: 2 -41 257 427;       /* html: 14 × 41px */
  * {                          /* body */
    background: #7312;         /* the beige of the whole canvas */
    margin: 46 4 -99 -13;      /* body: 13 × 84px */
```

## How it works

### 1. Two boxes, three rules

Only html and body are displayed: head and style are not. `&`, outside any other rule, matches html. `*` matches both boxes. The second `*` is nested in the first one, so it needs an element inside another one: it matches body, but not html.

body gets both `margin` declarations. The two rules weigh the same, so the last one wins. The border has no rival, and both boxes keep it.

### 2. html: 14 × 41px

The page has no doctype, so it is in quirks mode. There, the margins need no unit, and html fills the height of the window minus its margins:

- width: 400 − 427 + 41 = 14px. The negative right margin makes room for the box;
- height: 300 − 2 − 257 = 41px.

`6Q` is 5.67px, and my Chrome rounds this border down to 5px. Two borders of 5px leave a gap of 4 × 31px in the middle.

### 3. body: 13 × 84px

body starts from this gap of 4 × 31px, and its negative margins make it larger:

- width: 4 − 4 + 13 = 13px;
- height: 31 − 46 + 99 = 84px. In quirks mode, body fills the height of html.

Before the scale, I measure:

| | x | y | width | height |
| --- | --- | --- | --- | --- |
| html | 427 | 2 | 14px | 41px |
| body | 419 | 53 | 13px | 84px |

At this point, both boxes are outside the canvas, to its right.

### 4. One stretch for both

`scale:52 5` is on html. It works around the center of its box, at (434, 22.5). body is inside html, so it is stretched too, around the same point. After the scale, I measure:

| | x | y | width | height |
| --- | --- | --- | --- | --- |
| html | 70 to 798 | −80 to 125 | 728px | 205px |
| body | −346 to 330 | 175 to 595 | 676px | 420px |

The borders are stretched like the rest. A vertical border goes from 5px to 5 × 52 = 260px wide. A horizontal one goes from 5px to 5 × 5 = 25px high.

### 5. A block and a band per box

On the canvas, each box shows two of its borders:

| | block, x 70 to 330 | band |
| --- | --- | --- |
| html | left border, y 0 to 125 | bottom border, x 330 to 400, y 100 to 125 |
| body | right border, y 175 to 300 | top border, x 0 to 70, y 175 to 200 |

The two borders of a box meet in a corner, along a diagonal. They have the same color, so it doesn't show. The other borders are outside the canvas.

The two shapes don't overlap: a strip 50px high is left between them. Turned by 180° around the center of the canvas, one lands exactly on the other.

### 6. A brown that turns beige

html has no background. So the background of body goes to the whole canvas, and the scale doesn't show on a plain color. The middle of both boxes has no color of its own: the canvas is visible there.

`#7312` is short for `#77331122`, a brown with an opacity of 34 / 255, or 13%. Over the white of the page, I measure `#ede4df`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border for two boxes. With everything for html in the `&` rule, and `border:inherit` for body, the same picture takes 114 characters.
- The second `*` is nested. With a separate `&>*` rule, the same picture takes 103 characters.
- `scale` needs its own rule. In the `*` rule, it saves 2 characters, but body is then stretched twice, and 34,700 pixels change.
- `scale:52 5` instead of `transform:scale(52,5)`: with `transform`, the same picture takes 112 characters.
- `6Q` is one character shorter than `5px`, for the same picture. `5Q` and `7Q` don't work: they give borders of 4px and 6px, and 26,360 and 13,940 pixels change.
- `#7312` is 5 characters, and the opaque `#ede4df` is 7. With it, the same picture takes 103 characters.
- The background is in the inner rule. In the outer one, the length is the same, but body also paints its own box, over the canvas. The beige is then darker in the gap of body, and 7,000 pixels change.
- No unit in the margins. With `px`, the same picture takes 120 characters.
- No space before a `#` or a minus sign. With these four spaces, the same picture takes 105 characters.
- `&` instead of `html`: with `html`, the same picture takes 104 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 111 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge falls on the same pixel as in the target. The target is a JPEG image, and its colors are not perfectly flat: 1,632 pixels differ from my render by more than 8 levels on a channel, all of them within 8px of an edge. The navy is the same. The beige is one level away on each channel: `#ede4df` in my render, `#ece3de` in most of the target.

The stretched boxes go past the window, so hide the scrollbars: when they are visible, 55,380 pixels change. The page must also have no doctype. With one, and with units in the margins, html and body are only 10px high before the scale, and 52,920 pixels change. The CSS Battle judge gives the official code a 100% match.
