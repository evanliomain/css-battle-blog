---
title: "One corner per box: a square cut by a cross in 132 characters"
ref: 2025-11-13
permalink: /2025/11/13/one-corner-per-box/
description: "How four boxes with no size, three shadows and one quarter turn per box draw the November 13, 2025 CSS Battle target."
target: /assets/targets/2025-11-13.png
target_url: https://cssbattle.dev/play/nCqCtEkddTqOjBVcC6gi
colors: ["#cf6939", "#d06838", "#f8b142", "#264629"]
player: selenit
chars: 132
score: 713.68
match: 100
code: |
  <dl><p><style>*{margin:37.5%50%;box-shadow:0 0 0 32q#CF6939,5ch 5ch 0 32q#b43a,64q 64q 0 50px#F8B142;background:#264629;rotate:90deg
---

The November 13 target shows a large yellow-orange square on a dark green background, with a smaller brown-orange square at its center. A green cross cuts both of them into four corners, and a small brown square covers the middle of the cross. Ilya Streltsyn puts four boxes with no size on the same point, in the middle of the canvas. They all have the same three shadows, and each box is a quarter turn further than its parent. Each one draws one corner.

Use **Teaching colors** to see which box draws which corner.

{% include animations/2025-11-13.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                      /* two boxes, inside html and body */
<style>
* {                          /* the same rule for the four boxes */
  margin: 37.5%50%;          /* html: a point in the middle */
  box-shadow:
    0 0 0 32q#CF6939,        /* on top: the center square */
    5ch 5ch 0 32q#b43a,      /* the brown part, see-through */
    64q 64q 0 50px#F8B142;   /* at the bottom: the yellow square */
  background: #264629;       /* the canvas */
  rotate: 90deg              /* one more quarter turn per box */
```

## How it works

### 1. Four boxes, one point

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so four boxes are left, one inside the other: html, body, dl and p.

A margin in % counts from the width of the parent, for the top and the bottom too. For html, that is the 400px of the canvas:

- 37.5% of 400 = 150px at the top and at the bottom, so 300 − 2 × 150 = 0px of height;
- 50% of 400 = 200px on each side, so 400 − 2 × 200 = 0px of width.

html is a point at (200, 150). body, dl and p have the same margins, but their parent is 0px wide. 37.5% and 50% of 0 are 0px. In my Chrome, the four boxes measure 0 × 0px, and they are all at (200, 150).

### 2. Three shadows, three squares

A shadow has the shape of its box, plus its spread on each side. Here the box is a point, so each shadow is a square, twice as wide as its spread. `1q` is a quarter of a millimeter, about 0.945px.

| | offset, right and down | spread | square |
| --- | --- | --- | --- |
| `0 0 0 32q` | 0px | 30.24px | 60.47px |
| `5ch 5ch 0 32q` | 40px | 30.24px | 60.47px |
| `64q 64q 0 50px` | 60.47px | 50px | 100px |

`5ch` is five times the width of a 0: 40px in my Chrome. The first shadow of the list is painted on top, the last one at the bottom. So the second square goes over the yellow one, near the center, and leaves a yellow L around it.

### 3. A see-through red that looks brown

`#b43a` is short for `#bb4433aa`: a red with an opacity of 170/255, about 67%. Over the yellow `#f8b142`, it gives `#d06838` in my Chrome. The center square is `#cf6939`. The two browns differ by one unit in each channel.

### 4. One quarter turn per box

`rotate:90deg` turns each box around its center, which is the same point for all four. The shadows turn with their box. A box inside another one also gets the turns of its parent, so they add up:

| | total turn | corner |
| --- | --- | --- |
| html | 90° | bottom left |
| body | 180° | top left |
| dl | 270° | top right |
| p | 360° | bottom right |

I checked it by keeping the shadows of one box at a time.

### 5. The cross is what is left

The yellow square starts at 60.47 − 50 = 10.47px from the center, in both directions. The brown one starts at 40 − 30.24 = 9.76px. Nothing is painted closer to the two axes, except the center squares. So between two neighbors, a strip of canvas is left: 20.94px wide between the yellow parts, 19.53px between the brown ones.

The center square does not move when it turns by a quarter. The four boxes paint it in the same place. Each box is painted after its parent, so the one of p goes over everything else. It covers the middle of the cross.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| yellow square | 90 to 310 | 40 to 260 |
| brown square | 130 to 270 | 80 to 220 |
| center square | 170 to 230 | 120 to 180 |
| vertical strip | 190 to 210 | 40 to 120, 180 to 260 |
| horizontal strip | 90 to 170, 230 to 310 | 140 to 160 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule draws everything. The background is only useful on html, but it can stay in `*`: the other boxes have no size, so they have nothing to fill. In its own rule, `&{background:#264629}*{`, the same picture takes 134 characters.
- The margins are in % so that they only count once. With `150 200` (131 characters), body, dl and p get real margins too. The four boxes are no longer on the same point, and 57,209 pixels change.
- The two tags have to be one inside the other. `<p><p>` (131 characters) gives two p side by side in body, with the same total turn. They both draw the top right corner, the bottom right one is missing, and 10,327 pixels change.
- Without the rotation (119 characters), the four boxes draw the same corner, at the bottom right. 30,092 pixels change.
- `#b43a` is 5 characters long, and `#CF6939` is 7. With `#CF6939` twice, the code takes 134 characters. Without the final `a`, `#b43` (131 characters) is a plain red, too dark: 13,612 pixels change.
- The order of the shadows matters. With the yellow one before the see-through one (132 characters too), it hides most of it, and 13,284 pixels change.
- `5ch` is one character shorter than `40px`. With `40px 40px`, the same picture takes 134 characters.
- `32q` and `64q` are also one character shorter than `30px` and `60px`, for less than 0.5px of difference. Each of them is written twice: with `30px` or with `60px`, the code takes 134 characters.
- `rotate:90deg` is shorter than `transform:rotate(90deg)`. With it, the same picture takes 143 characters.
- No space after the first `%`: with one, the same picture takes 133 characters. No space before the `#` of the three shadows: with them, 135 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 141 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 39,604 pixels differ from the target, for two reasons:

- 37,128 of them are flat color, almost the same. The yellow of the target is `#f8b140`, two units away from `#f8b142` in the blue channel. The brown is `#cf6939` everywhere, one unit per channel away from `#d06838`.
- The 2,476 others are on the edges of the squares, which fall less than 0.5px away from those of the target.

With `30px`, `40px` and `60px`, and with the two colors of the target written in full, no pixel differs. That code takes 140 characters. The CSS Battle judge gives the official code a 100% match.
