---
title: "The same -5em goes up, then down: three columns and three discs in 144 characters"
ref: 2025-11-06
permalink: /2025/11/06/the-same-5em-goes-up-then-down/
description: "How one list of three shadows, shared by html and body, and a negative scale draw the three yellow columns of the November 6, 2025 CSS Battle target."
target: /assets/targets/2025-11-06.png
target_url: https://cssbattle.dev/play/9HjbFREQJgvRpVEv1XJD
colors: ["#556d7f", "#ebcb58"]
player: gunnar
chars: 144
score: 701.39
match: 100
code: |
  <style>*{background:#556D7F;color:EBCB58;margin:115 97%35-88;box-shadow:8em 0,252q -5em,368q 0;*{border-radius:50%;scale:1-1.61;margin:-61 0 148
---

The November 6 target shows three yellow columns on a grey-blue background. On the left and on the right, a rectangle has a disc above it. In the middle, it is the other way around: the rectangle is above the disc. Gunnar Bittersmann gives the same three shadows to html and to body. Those of html make the rectangles, those of body make the discs. A negative scale flips body, so the same `-5em` goes up for html and down for body.

Use **Teaching colors** to tell html and body apart, and **Wide view** to see the two boxes parked on the left.

{% include animations/2025-11-06.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  background: #556D7F;          /* the canvas, and the two boxes */
  color: EBCB58;                /* the color of the shadows */
  margin: 115 97%35-88;         /* html: 100 × 150px, on the left */
  box-shadow:
    8em 0,                      /* left column */
    252q -5em,                  /* middle column, 80px higher */
    368q 0;                     /* right column */
  * {                           /* body */
    border-radius: 50%;         /* rectangles become ellipses */
    scale: 1-1.61;              /* taller, and upside down */
    margin: -61 0 148           /* 100 × 63px before the scale */
```

## How it works

### 1. html is parked on the left

The page has no doctype, so it is in quirks mode. There, a margin without a unit is in pixels, and html fills the height of the window, minus its margins.

- **Width**: 97% of 400px is a right margin of 388px. The left margin is -88px. 400 − 388 + 88 = 100px are left.
- **Height**: 300 − 115 − 35 = 150px.

html goes from x = -88 to x = 12. Its last 12 pixels are on the canvas, but they do not show: the background of html goes to the whole canvas, so html has the same color as what is around it.

### 2. Three shadows make the rectangles

No shadow has a color, so they all take the one of the text: `EBCB58`, yellow. They have no blur, so they are plain copies of the box, 100 × 150px.

| shadow | offset | x | y |
| --- | --- | --- | --- |
| `8em 0` | 128px | 40 to 140 | 115 to 265 |
| `252q -5em` | 238.11px, -80px | 150.11 to 250.11 | 35 to 185 |
| `368q 0` | 347.72px | 259.72 to 359.72 | 115 to 265 |

1em is 16px, and 1q is 0.945px.

### 3. body gets the same shadows

The `*` rule matches html and body, so body has the same list of shadows. The nested rule only gives it a round shape, a scale and other margins.

The side margins of body are 0, so it has the 100px of html. In quirks mode, body fills the height of html too, minus its own margins: 150 + 61 − 148 = 63px. It goes from y = 54 to y = 117.

With `border-radius:50%`, body is an ellipse of 100 × 63px, and so are its three shadows.

### 4. The scale makes the discs

`scale:1-1.61` reads as two values: 1 for the width, -1.61 for the height. The height becomes 63 × 1.61 = 101.43px. The shapes are not perfect circles: they are 1.43px taller than wide.

The scale works from the center of body, at y = 85.5. body goes from y = 34.78 to y = 136.21.

### 5. The minus sign sends one disc down

The scale is applied to body with its shadows, so it also changes their offsets. For the first and the third shadow, the vertical offset is 0, and nothing moves. For the second one, -80 × -1.61 = +128.8px. It goes down instead of up.

| disc | x | y |
| --- | --- | --- |
| left | 40 to 140 | 34.78 to 136.21 |
| middle | 150.11 to 250.11 | 163.58 to 265.01 |
| right | 259.72 to 359.72 | 34.78 to 136.21 |

### 6. The discs overlap the rectangles

body is painted after html, so the discs are on top. On the left and on the right, the last 21.21px of the disc are over the rectangle. In the middle, the first 21.42px of the disc are over the rectangle. Everything is the same yellow, so the shapes merge.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left column | 40 to 140 | 35 to 265, rectangle from 115 |
| middle column | 150 to 250 | 35 to 265, rectangle down to 185 |
| right column | 260 to 360 | 35 to 265, rectangle from 115 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows makes six shapes. With a second list for body, `8em 0,252q 8em,368q 0`, and `margin:-80 0 130` in place of the scale, the code takes 164 characters, and 1,481 pixels change.
- The minus sign takes the place of a space, so the flip is free. `scale:1 1.61` also takes 144 characters, but the middle disc goes up, almost entirely off canvas, and 7,219 pixels change.
- `1.6` would save one character (143), but the middle disc then stops at y = 263.9. The target edge is at 265, and 1,177 pixels change.
- The color is written once, in `color`. With the color in each shadow, the same picture takes 152 characters.
- In quirks mode, `color` accepts a hex color without its `#`. With it, the same picture takes 145 characters. The `background` shorthand does not: without its `#` (143 characters), the canvas turns white.
- `97%35-88` needs no space at all: a `%` and a minus sign are enough to separate the values. With both spaces, the same picture takes 146 characters. `388` is as long as `97%`, but it needs a space before `35`: 145 characters.
- `252q` and `368q` are each one character shorter than `238px` and `348px`. With these two values in pixels, the code takes 146 characters, and 1,355 pixels change, because the columns move by less than 0.3px.
- `8em` is two characters shorter than `128px`, and `-5em` one shorter than `-80px`. Each of these gives the same picture, in 146 and 145 characters.
- The rule of body is nested in the first one. With `}* *{` in place of `;*{`, the same picture takes 146 characters.
- Without the `148` (140 characters), body is much too tall, and 18,873 pixels change.
- The margins have no unit. With `px`, the same picture takes 155 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 154 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,651 pixels differ from the target. They are in three places:

- 652 are on the vertical edges of the middle and right columns, which do not fall on whole pixels;
- 945 are less than 2px away from the edge of a disc;
- 54 are on the edge of body, on the left. The difference is at most 3 levels out of 255.

With `238px` and `348px`, 1,054 pixels still differ.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 65,959 pixels change. Adding `px` and the `#` is not enough: html is only 87px high, body has no height, and 39,819 pixels change. The CSS Battle judge gives the official code a 100% match.
