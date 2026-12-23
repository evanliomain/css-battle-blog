---
title: "A size that carries a color: a cross of dots in 152 characters"
ref: 2026-03-21
permalink: /2026/03/21/a-size-that-carries-a-color/
description: "How one background, with a variable that holds a size and sometimes a color, makes the March 21, 2026 CSS Battle target: a cross of white dots around a dark bar."
target: /assets/targets/2026-03-21.png
target_url: https://cssbattle.dev/play/H75r3Iu4y6YngxKQB9u5
colors: ["#983c50", "#fff", "#3d101a"]
player: selenit
chars: 152
score: 693.95
match: 100
code: |
  <dl><p><style>*{rotate:90deg;+*{margin:135 60;--s:5ch}p{height:30;margin:85;--s:0#3D101A}background:radial-gradient(1q,#fff 5vh,#0000)0/var(--s,0#983C50
---

The March 21 target shows a cross of ten white dots on burgundy, with a dark bar in the middle. Ilya Streltsyn writes a single background for the whole page. The size of its image is in a variable. For two boxes, this variable holds the size of a tile, and they get rows of dots. For the two others, it holds a size of zero followed by a color, and they are just filled. The same quarter turn, given to every box, then makes the cross.

Use **Teaching colors** to tell the dots of body from those of the dl, and **Wide view** to see html turn beyond the canvas.

{% include animations/2026-03-21.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>
<style>
* {                          /* html, body, dl and p */
  rotate: 90deg;             /* the turns add up */
  + * {                      /* body, which comes after head */
    margin: 135 60;          /* 280 × 30px */
    --s: 5ch;                /* tiles of 40px, for dl too */
  }
  p {
    height: 30;
    margin: 85;              /* 110px wide */
    --s: 0#3D101A;           /* no image, a dark color */
  }
  background:
    radial-gradient(1q, #fff 5vh, #0000)    /* a white dot, 15px in radius */
    0 / var(--s, 0#983C50    /* html: no image, burgundy */
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html, head and body by itself. The dl goes in body, the p in the dl, and the `<style>` in the p. head and `<style>` are not displayed, so four boxes remain: html, body, dl and p.

`+*` matches an element that comes right after another one, inside the same parent. body comes after head. The dl, the p and the `<style>` are each the first element of their parent. So `+*` matches body only.

### 2. Three bars in the same place

CSS Battle pages have no doctype, so they are in quirks mode, where a margin without a unit is in px, and body fills the height of the page.

- body has margins of 135px and 60px. It is 400 − 120 = 280px wide and 300 − 270 = 30px high.
- The dl is as wide as body. Its height comes from the p, 30px. It covers body exactly.
- The p has 85px of margin on each side: 280 − 170 = 110px wide, and 30px high.

The top margins of the dl and the p do not push anything down. They merge with the one of body, which is larger. So the three boxes share the same center, (200, 150), the center of the canvas.

### 3. A dot with a sharp edge

`radial-gradient(1q,…)` is a circle with a radius of 1q, less than 1px. The white stops at `5vh`, which is 15px here, far beyond this radius. The transparent color has no position, so it should start at the end of the circle, before the white stops. A color stop cannot come before the previous one, so the browser moves it to 15px too. Both are at the same place: the disc is white up to 15px, then transparent at once.

### 4. A size, or a size and a color

In `background`, what follows the `/` is the size of the image. Here it is `var(--s,0#983C50`: the value of `--s`, or `0#983C50` when it does not exist. A variable is not limited to one value. It is pasted as it is, and may bring a color along with the size.

- **body** has `--s:5ch`. One `ch` is the width of the digit 0, 8px here, so the tiles are 40px wide. Their height is the one of the box, 30px. In 280px there are exactly 7 tiles, so 7 dots of 30px in diameter, with 10px between them.
- **The dl** has no `--s` of its own. A variable is inherited, so it gets `5ch` from body, and 7 dots too.
- **The p** has `--s:0#3D101A`. An image of size 0 is not drawn. Only the dark color is left.
- **html** has no `--s`, and nothing to inherit it from. It takes the fallback: no image, and the burgundy color. As html is the root of the page, this color goes to the whole canvas.

### 5. The turns add up

Every box turns by 90° around its own center, and takes its children with it. The four centers are the same, so nothing moves away.

- html turns by 90°. Its color already covers the canvas, so this does not show.
- body is at 180°: horizontal, with its dots at x = 80, 120, 160, 200, 240, 280 and 320.
- The dl is at 270°: vertical, with its dots at y = 30, 70, 110, 150, 190, 230 and 270.
- The p is at 360°: horizontal again, from x = 145 to 255 and from y = 135 to 165.

The p is painted last. It hides three dots of body and the middle one of the dl. Out of 14 dots, 10 are left.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The variable saves repeating `background`. One way without it is a burgundy background in `*`, the dots in a nested `*`, and the dark color in `p`: the same picture takes 158 characters.
- `background` comes last, after the nested rules. It still belongs to `*`, and the nested rules do not set any background, so nothing competes with it. At the end of the code, the two closing parts `)` and `}` can be left out. With `background` right after `rotate`, the same picture takes 153 characters.
- `+*` is two characters shorter than `body`, which takes 154 for the same picture. With `*` alone (151 characters), the dl gets the margins too. It is only 160px wide, the p has no width left, and 8,120 pixels change.
- html has to turn too. If only the boxes inside it do, with `*{rotate:90deg}` as a nested rule (154 characters), the cross lies on its side, with the bar upright: 4,800 pixels change. Without any `rotate` (139 characters), everything stays in one row: 4,296 pixels change.
- The dl is there for the column. Without it (148 characters), one row of dots is missing and the bar is upright: 7,664 pixels change. A second `<p>` does not work, as a p cannot contain another one: the first is closed, and with `<p><p>` (151 characters) 16,134 pixels change.
- `height:30` gives its height to the p, and to the dl around it. Without it (142 characters), the bar and the column disappear: 7,596 pixels change.
- `margin:85` sets four margins, but only the left and right ones matter. `margin:0 85` gives the same picture in 154 characters.
- `1q` is the shortest way I know to ask for a circle. Without it (149 characters), the gradient is an ellipse, wider than it is high, fading to the corners of the tile: 6,890 pixels change. With `circle`, the transparent color also needs a position, `#0000 0`, and the same picture takes 158 characters.
- `5ch` and `5vh` each save one character over `40px` and `15px`, which take 153 for the same picture.
- No space is needed before a `#`: with `0 #3D101A`, the same picture takes 153 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 162 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the ten dots and the bar are where the target has them, but the edges of the dots are not smoothed. 470 pixels differ from the target by more than 8 in one channel, up to 195. They are all within 1px of the edge of a dot. Chrome 143, 151 and 160 give exactly the same picture as my Chrome. The CSS Battle judge gives the official code a 100% match.
