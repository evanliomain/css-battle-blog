---
title: "Two and a half zeros: the number 500 in 139 characters"
ref: 2024-11-08
permalink: /2024/11/08/two-and-a-half-zeros/
description: "How one gradient in em, on html, body and an empty img, draws the background, the rings and the bar of the November 8, 2024 CSS Battle target."
target: /assets/targets/2024-11-08.png
target_url: https://cssbattle.dev/play/tntyBvRBBvtnvqpI1Dim
colors: ["#fade8b", "#61a74e"]
player: selenit
chars: 139
score: 706.34
match: 100
code: |
  <img><style>*{*{margin:0 5%0 80;*{padding:5%30;margin:60 0}font:5%a}background:100%/40%radial-gradient(1q,#FADE8B 19em,#61A74E 0 60px,#0000
---

The November 8 target shows the number 500 in green on a pale yellow background. The two zeros are thick rings that touch. The 5 is the right half of the same ring, under a bar. Ilya Streltsyn paints a row of rings with room for two and a half of them: the half one makes the bottom of the 5. The same gradient also gives the plain yellow of html and the green bar of an empty img, because the font is 20 times smaller at each level.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2024-11-08.html lang=page.lang %}

## The code, spaced out

```css
<img>                          /* no src: an empty box */
<style>
* {                            /* html, body and img */
  * {                          /* body and img */
    margin: 0 5%0 80;          /* body: 300 × 300px */
    * {                        /* img */
      padding: 5%30;           /* 60 × 30px, the bar */
      margin: 60 0             /* 60px down, against the left edge of body */
    }
    font: 5%a                  /* 0.8px on body, 0.04px on img */
  }
  background:
    100% / 40%                 /* tiles aligned on the right */
    radial-gradient(
      1q,                      /* a circle */
      #FADE8B 19em,            /* yellow: 304px, 15.2px, then 0.76px */
      #61A74E 0 60px,          /* green up to 60px */
      #0000                    /* transparent after that */
```

## How it works

### 1. Three boxes

The browser adds html, head and body. The `<img>` tag opens body, and the `<style>` tag comes after it, in body too. head and style are not displayed. Three boxes are left, one inside the other.

Each nested `*` goes one level deeper. The first one matches everything, the second one leaves html out, the third one leaves body out too. The page has no doctype, so it is in quirks mode: a margin or a padding without a unit is in pixels, and html and body fill the height they are given.

- html is the whole canvas.
- body has 80px on its left and 5% of 400px, so 20px, on its right.
- img has no `src`, so it has no content. Its padding gives it its size: 5% of the 300px of body, 15px, at the top and at the bottom, and 30px on each side.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 80 to 380 | 0 to 300 | 300 × 300px |
| img | 80 to 140 | 60 to 90 | 60 × 30px |

### 2. 20 times smaller at each level

The `font` declaration is in the second rule, so it applies to body and to img. A font size in % is measured on the font of the parent. html keeps the 16px of the browser, and each level takes 5% of the one above:

| | font size | `19em` |
| --- | --- | --- |
| html | 16px | 304px |
| body | 5% of 16 = 0.8px | 15.2px |
| img | 5% of 0.8 = 0.04px | 0.76px |

My Chrome reports a font size of 6px on body and on img, its minimum. The em of the gradient still follows the real size: in the computed styles, I read 304px, 15.2px and 0.76px.

`font` also needs a font name. Here it is `a`. No font has to exist under that name.

### 3. html: no room for the green

`40%` is the width of a tile: 160px on html. The height is missing, and a gradient has no size of its own, so the tile takes the full height, 300px.

The corners of this tile are 170px away from its center. The yellow goes up to 304px. It fills the whole tile, and the green never shows. The background of html goes to the whole canvas, which is all yellow.

### 4. body: a ring

On body, a tile is 40% of 300px, so 120px wide. The yellow stops at 15.2px: this is the hole. The green has two positions, `0` and `60px`. The `0` comes before 15.2px, so the browser moves it there, and the edge is sharp. The green then goes up to 60px, half the width of the tile. That is why the rings touch.

After that comes `#0000`, which is transparent. The yellow of html shows through around the rings. In the holes, body paints its own yellow.

### 5. Two and a half tiles

`100%` puts one tile against the right side of body, from x = 260 to x = 380. The background repeats to the left. A second tile goes from 140 to 260. The third one would go from 20 to 140, but body starts at x = 80: it cuts the tile right in the middle. 300 / 120 = 2.5.

The vertical position is missing, so it is centered. The centers of the rings are at y = 150.

### 6. img: the hole closes

img is 60px wide, so its tiles are 24px wide and 30px high. There is room for two and a half of them here too. Their corners are 19.2px away from the center. The green goes up to 60px and fills them.

The yellow stops at 0.76px. In my Chrome, a dot of 4 pixels is left in the middle of each whole tile, and 2 pixels in the half one. The target doesn't have these 10 pixels: its bar is plain green.

### 7. On the target

| | x | y |
| --- | --- | --- |
| bar | 80 to 140 | 60 to 90 |
| half ring | 80 to 140 | 90 to 210 |
| first zero | 140 to 260 | 90 to 210 |
| second zero | 260 to 380 | 90 to 210 |
| holes of the zeros | 185 to 215, 305 to 335 | 135 to 165 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient paints three things. With yellow on html, the gradient on body only, green on img and `4mm` for the hole, there is no font any more, but the code takes 168 characters. 30 pixels change: the 10 yellow ones of the bar turn green, and 20 are on the edges of the holes.
- The em is what makes the three sizes. With `4mm` in place of `19em` (138 characters), the radius is 15.1px everywhere. html gets rings too, on a white canvas, and 91,198 pixels change.
- The `%` makes the difference between body and img. With `font:.8px a` (142 characters), both have the same em. The holes of the bar get the radius of those of the rings, more than half a tile, and 1,610 pixels change.
- The name of the font is one character. Without it (138 characters), the declaration is not valid, everything is yellow, and 28,220 pixels change. With `font-size:5%`, the same picture takes 143 characters.
- `1q` does two jobs. It makes a circle: without it (136 characters), the rings are tall ellipses, and 62,630 pixels change. It is also a very small radius, and `#0000`, which has no position, comes at the end of it. That is before 60px, so it is moved to 60px, and the outer edge is sharp. With `circle` (143 characters), the green fades away, and 59,940 pixels change. With `circle` and `#0000 0`, the same picture takes 145 characters.
- The `0` after the green is worth its two characters. Without it (137 characters), the yellow fades into the green, and 28,120 pixels change.
- `#0000` is shorter than the yellow. With `#FADE8B` at the end, the same picture takes 141 characters. With nothing (133 characters), the green fills body, and 59,940 pixels change.
- `100%` puts the half ring on the left. With `0` (136 characters), it goes to the right, and 15,680 pixels change.
- `40%` follows the box. With `120px` (142 characters), the rings don't change, but img shows half of a 120px tile. The right corners of the bar are cut, two of its dots go away, and 26 pixels change.
- The `5%` on the right of body sets the size of the tiles too. With `0` (139 characters too), body is 320px wide and its tiles 128px. The rings no longer touch, the last one goes to x = 396, and 6,813 pixels change.
- `<img>` is inline, and its padding makes its width. With `<p>` (137 characters), the bar is as wide as body, and 7,146 pixels change. With `width:60;height:30` in place of the padding (145 characters), Chrome also draws the gray frame of a missing image, and 176 pixels change.
- A `%` ends a number, so nothing is needed after it. With spaces in `5%0`, `5%30`, `5%a` and after `40%`, the same picture takes 143 characters. `20 0 80` and `15 30` take one character more than `5%0 80` and `5%30`.
- The rules are nested. With `* *{`, `* * *{` and `*{` side by side, the same picture takes 145 characters.
- The gradient comes last, so its parenthesis stays open. With the background first, the same picture takes 140 characters.
- The margins and the padding have no unit. With `px`, the same picture takes 145 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 149 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 627 pixels differ from the target. 10 of them are the yellow pixels of the bar: with a plain green img, they go away and nothing else changes. The other 617 are on the edges of the rings and of their holes, less than 1px away from the circles. My render only has two colors, while the target has in-between shades on its curves. The straight edges are identical.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 30,060 pixels change. Adding `px` is not enough: the rings go up to y = 16, over the bar, and 36,419 pixels change. The CSS Battle judge gives the official code a 100% match.
