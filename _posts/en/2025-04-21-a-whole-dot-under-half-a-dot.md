---
title: "A whole dot under half a dot: a split disc and two stairs in 161 characters"
ref: 2025-04-21
permalink: /2025/04/21/a-whole-dot-under-half-a-dot/
description: "How one rule shared by html and body, with a dotted border and two shadows, draws the split disc and the two stairs of the April 21, 2025 CSS Battle target."
target: /assets/targets/2025-04-21.png
target_url: https://cssbattle.dev/play/2bjxfcxW3YM3oVfceAZu
colors: ["#4c455b", "#d96c7b", "#8ab8b6"]
player: selenit
chars: 161
score: 686.23
match: 100
code: |
  .<style>*{background:#4C455B;color:D96C7B;border-right:40vw dotted;margin:70 30%150;box-shadow:-64q 0,-50vh -53q 0-11q;*{margin:80 0-80;scale:-1-1 2;color:8AB8B6
---

The April 21 target shows a disc cut in two on a dark purple-gray background: pink at the top, light teal at the bottom. A pink block shaped like stairs touches it on the left. The same block, teal and turned by half a turn, touches it on the right. Ilya Streltsyn gives html and body the same rule: a dotted border so thick that it holds a single round dot, and two shadows for the stairs. body is then turned by half a turn, and its half dot covers the bottom of the dot of html.

Use **Teaching colors** to tell the two shadows apart, and **Wide view** to see where they go past the canvas.

{% include animations/2025-04-21.html lang=page.lang %}

## The code, spaced out

```css
.                               /* a text dot, so that body is not empty */
<style>
* {                             /* html and body */
  background: #4C455B;          /* the canvas */
  color: D96C7B;                /* pink, for the border and the shadows */
  border-right: 40vw dotted;    /* 160px: a single round dot */
  margin: 70 30%150;            /* html: 160 × 80px */
  box-shadow:
    -64q 0,                     /* the bottom step: 60.5px to the left */
    -50vh -53q 0-11q;           /* the top step: further, higher, smaller */
  * {                           /* body */
    margin: 80 0-80;            /* same size as html, right below */
    scale: -1-1 2;              /* half a turn */
    color: 8AB8B6               /* teal */
```

## How it works

### 1. One rule, two boxes

The code starts with a text dot. The browser puts it in body, and the `<style>` tag after it, in body too. head and style are not displayed, so two boxes are left: html and body.

- The first `*` matches all the elements.
- The second one, inside, matches the elements that are inside another one. It matches body, but not html.

body gets both rules. The inner one comes last, so its margin and its color win. The border and the shadows stay the same.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is in pixels, and a color can lose its `#`. html also fills the height of the window, minus its margins.

- html: `30%` is 120px on each side. 400 − 2 × 120 = 160px wide, and 300 − 70 − 150 = 80px high.
- body: `80 0-80` puts it 80px lower. The -80px at the bottom cancels the 80px at the top, so html keeps its height: 80 + 80 − 80 = 80px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 120 to 280 | 70 to 150 | 160 × 80px |
| body | 120 to 280 | 150 to 230 | 160 × 80px |

The border on the right is `40vw`, or 160px. It takes the full width: the content of both boxes is 0px wide.

### 2. A border with a single dot

The dots of a `dotted` border are as wide as the border. Here, that is 160px. The border is only 80px long, and Chrome draws a single dot in it. It starts at the top of the box, so its center is 80px lower, at the bottom edge of html: (200,150).

The dot is twice as tall as html, and nothing cuts it there. With body hidden, I see a full pink disc, from y = 70 to y = 230. That is the disc of the target, with one color only.

### 3. Two shadows make the stairs

A shadow is a copy of the box, not of the dot. Without a color, it takes the one of the text, just like the border.

- `-64q 0` moves the first one by 60.5px to the left. 1q is a quarter of a millimeter, or 0.945px.
- `-50vh -53q 0-11q` holds four values: 150px to the left, 50.1px up, no blur, and a spread of -10.4px. The second shadow loses 10.4px on each side, and is 139.2 × 59.2px.

| | x | y |
| --- | --- | --- |
| 1st shadow, visible part | 59.5 to 120 | 70 to 150 |
| 2nd shadow | -19.6 to 119.6 | 30.3 to 89.5 |

A shadow is never painted under its own box. The first one stops at x = 120, the left edge of html, so the corners around the disc keep the color of the background. Together, the two shadows make the stairs.

### 4. body does the same, then turns

body has the same border and the same shadows, 80px lower, in teal. Its dot has its center at (200,230).

`scale:-1-1` flips body on both axes, which is half a turn. body turns around its own center, (200,190):

- the box stays in place;
- the stairs go from the left to the right;
- the center of the dot goes from (200,230) to (200,150), the same as the one of html.

The third value, `2`, is for the z axis. body is flat, so nothing moves on that axis. In my Chrome, it still has an effect on the dot. Without the half turn, `scale:1 1 2` cuts it at the bottom edge of body, at y = 230, while `scale:1` lets it go down to y = 255. With the half turn, the dot is cut at the edge of body with a third value of 1 too. The curve is only smoothed in a slightly different way: 239 pixels change, by 30 levels out of 255 at most.

### 5. Pink at the top, teal at the bottom

So the two dots share the same center, but not the same height. The one of html is whole. Of the one of body, only the half inside its box is painted, from y = 150 to y = 230.

body is painted after html. Its half dot exactly covers the bottom of the pink dot, and the top stays pink. The background of body hides what is left of the pink on the edge of the curve. With a see-through body, 306 pixels change, almost all of them on that curve.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| disc | 120 to 280 | 70 to 230, cut at 150 |
| pink stairs, top step | 0 to 120 | 30 to 90 |
| pink stairs, bottom step | 60 to 120 | 90 to 150 |
| teal stairs, top step | 280 to 340 | 150 to 210 |
| teal stairs, bottom step | 280 to 400 | 210 to 270 |

### 6. What the text dot is for

Without the text dot, body is empty. In my Chrome, body stays in place, but html becomes 160px high, as if the -80px no longer counted. The shadows of html follow: the pink stairs go down by 80px more.

The text dot itself is visible in my Chrome. body turns it over with everything else, and it ends up at the bottom right of its box, around (277,216). It is teal, and covers 7 pixels.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The text dot takes one character. Without it (160 characters), html is 160px high, and 9,802 pixels change. With the letter `a` in its place (161 characters too), html keeps its height, but the letter is bigger and 48 pixels change.
- One rule draws both halves. body only needs a margin, a half turn and a color.
- One `color` paints the border and the two shadows. Without the second one (148 characters), the bottom half and the stairs on the right are pink, and 21,039 pixels change.
- `dotted` gives the round shape. With `solid` (160 characters), the disc is a rectangle, and 5,842 pixels change.
- The spread shortens the second shadow. Without `0-11q` (155 characters), it goes past the left edge of html, and 5,298 pixels change.
- Each shadow makes its own step. Without the first one (154 characters), 7,518 pixels change. Without the second one (144 characters), 12,000 pixels change.
- Without the half turn (148 characters), the teal stairs stay on the left, the teal dot is the wrong way up, and 30,357 pixels change. With `rotate:180deg` (162 characters), the shapes are at the same place, and 239 pixels change slightly on the curve and on the text dot.
- The last value of `margin:70 30%150` sets the height. With `70 30%` (158 characters), html and body are 160px high, and 27,883 pixels change.
- The -80px of body keeps html small. With `margin:80 0` (158 characters), html is 178px high, body only 18px, and 30,726 pixels change.
- `40vw`, `30%` and `-50vh` are one character shorter than `160px`, `120` with its space, and `-150px`. Each of these gives the same picture in 162 characters.
- `64q`, `53q` and `11q` are one character shorter each than `60px`, `50px` and `10px`. With the four values of the shadows in `px`, the code takes 165 characters, the edges fall on whole pixels, and 596 pixels change.
- No space before a `-`, nor after a `%`. With one in `0 -11q`, `0 -80`, `-1 -1` or `30% 150`, the same picture takes 162 characters each time.
- The two rules are nested. Side by side, with `* *{`, the same picture takes 163 characters.
- The margins have no unit: with `px`, the same picture takes 169 characters. The two text colors have no `#`: with it, the same picture takes 163 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 171 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,192 pixels differ from the target:

- 596 are on the straight edges of the stairs. The q values put them less than 0.5px away from the target;
- 589 are on the curve of the disc, less than 1px away;
- 7 are the text dot, which the target does not have.

The page must have no doctype. With one, the margins without a unit and the colors without a `#` are ignored, and 62,723 pixels change. Adding `px` and `#` is not enough: html and body no longer fill the height, they are only 18px high, and 28,551 pixels change. The CSS Battle judge gives the official code a 100% match.
