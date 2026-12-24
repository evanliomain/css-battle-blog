---
title: "Two frames over one disc: two quarters and two squares in 134 characters"
ref: 2025-12-27
permalink: /2025/12/27/two-frames-over-one-disc/
description: "How two thick borders hide two quarters of a disc and frame two squares in the December 27, 2025 CSS Battle target, with one gradient on html, body and p."
target: /assets/targets/2025-12-27.png
target_url: https://cssbattle.dev/play/O47azlJODGEJJ1RdNUfo
colors: ["#f9ddc6", "#594c94"]
player: emohdaziz
chars: 134
score: 711.53
match: 100
code: |
  <p><stYle>*{border:5vw solid#f9ddc6;*{margin:36%50%30 80;padding:30;*{margin:-150 50}}background:radial-gradient(1Q,#594c94 60px,#e955
---

The December 27 target shows two purple quarter discs and two purple squares on a peach background. The quarters touch at the center of the canvas. Mohamed Ali puts the same gradient, a disc, on html, body and one paragraph. html shows the disc. body and p each hide a quarter of it with a thick border in the color of the background, and show a square in the middle.

Use **Teaching colors** to see the two frames: in the real picture, they blend into the background.

{% include animations/2025-12-27.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* one empty paragraph */
<stYle>
* {                                 /* html, body and p */
  border: 5vw solid #f9ddc6;        /* 20px, the peach of the background */
  * {                               /* body and p */
    margin: 36% 50% 30 80;          /* places body */
    padding: 30;                    /* a 60px square inside */
    * {                             /* p only */
      margin: -150 50;              /* places p */
    }
  }
  background: radial-gradient(1Q, #594c94 60px, #e955
                                    /* a disc of radius 60px */
```

## How it works

### 1. Three boxes, one style

The page shows three elements: html, body, and one p in body. The `<stYle>` tag ends up inside the p, but it is not displayed. HTML ignores the case of tag names, so it is a normal `<style>` tag.

The rules are nested, and each level asks for one more parent:

- the outer `*` matches html, body and p. It gives them the border and the background;
- the second `*` matches body and p. It gives them the padding and a margin;
- the third `*` matches p only. Its margin replaces the one above.

The background is written after the nested rules. It still belongs to the outer `*`: I checked that the three boxes get it.

I measure these boxes:

| | x | y | with its border | inside the border |
| --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300 | 360 × 260 |
| body | 100 to 200 | 149.6 to 250 | 100 × 100.4 | 60 × 60.4 |
| p | 200 to 300 | 49.6 to 149.6 | 100 × 100 | 60 × 60 |

On the screen, the edges land on whole pixels: 149.6 is drawn at 150, and 49.6 at 50.

### 2. A disc from a tiny gradient

`radial-gradient(1Q,…)` is a circle with a radius of 1Q, less than one pixel. The purple goes up to `60px`, far beyond that size. The second color has no position, so it should come at the end of the circle, at 1Q. A stop can't come before the previous one, so it is moved to 60px too. The two colors meet at the same place, and the edge is sharp: a disc with a radius of 60px.

The gradient is centered in the box, inside the border. For html, the center is at x = 200, y = 150: the middle of the canvas.

### 3. body hides the bottom left quarter

body sits inside the border of html, in a space of 360 × 260px that starts at x = 20, y = 20. Percentages in margins are counted on the width, 360px, even for the top margin.

- At the top, `36%` is 129.6px: body starts at 20 + 129.6 = 149.6.
- On the left, `80` puts its edge at 20 + 80 = 100.
- On the right, `50%` is 180px: its edge is at 380 − 180 = 200.
- At the bottom, `30` puts its edge at 280 − 30 = 250. The page has no doctype, and in this mode body fills the height of html.

So the top right corner of body is at the center of the disc. Its border is 20px thick and peach, and it covers the bottom left quarter.

### 4. Why the squares are full

body has the same gradient, so there is also a disc in its middle. But only a square of 60px is left inside the border. Its corners are less than 43px from its center, and the disc goes up to 60px. The whole square is purple.

### 5. p hides the top right quarter

The border and the padding take all the room in body. Nothing is left for its content: a point at x = 150, and p starts from there, at y = 199.6.

- The top margin of -150 pulls p up to y = 49.6.
- The left margin of 50 pushes it to x = 200.
- Its width is only its border and its padding: 2 × (20 + 30) = 100px.

p goes from (200, 49.6) to (300, 149.6). Its bottom left corner is at the center of the disc too. It covers the top right quarter, and it has its own purple square.

The first disc keeps two quarters: the top left one and the bottom right one.

### 6. A translucent peach

Around the disc, the gradient of html paints `#e955`. This is the orange `#ee9955` with an opacity of one third. The background of html covers the whole canvas, and there is only white below. Orange at one third over white gives the same peach as the border.

In body and p, this color never shows: the disc fills everything inside the border.

## Golf notes

Below, a pixel "changes" when one of its color components moves by more than 8 levels, compared with my render of the official code. "The same picture" means that nothing moves at all.

- One paragraph is enough, because html and body are free. Without `<p>` (131 characters), the second square is gone, the top right quarter comes back, and 4,686 pixels change.
- `1Q` does two jobs: it makes the gradient round, and it makes the edge sharp. With `circle` and `#e955 0`, the same picture takes 140 characters. With `#e955 0` and no size at all (133 characters), the disc of html becomes a flat ellipse, and 1,572 pixels change.
- `#e955` is two characters shorter than `#f9ddc6`. With `#f9ddc6` twice, the code takes 136 characters, and no pixel moves by more than one level. With `#e95`, which is opaque (133 characters), the background turns orange inside the border of html, and 67,948 pixels change.
- `36%50%30 80` needs only one space, because none is needed after a `%`. With `130 180 30 80`, the same picture takes 136 characters.
- `padding:30` makes the squares without any width or height. With `margin:36%80 0;width:60;height:60` for body and `margin:-120 80` for p, the same picture takes 138 characters.
- Without the padding (123 characters), p is only its border, 40px wide, and it sits at the wrong place. The second square is missing, the top right quarter comes back, and 4,686 pixels change.
- `5vw` is one character shorter than `20px`. With `20px`, the same picture takes 135 characters.
- No unit in the other margins and in the padding: without a doctype, they are read as pixels. With `px`, the same picture takes 144 characters.
- The rules are nested. With three separate rules, `*>*{…}p{…}*{…`, the same picture takes 135 characters.
- The gradient comes last, so nothing is closed at the end, not even its parenthesis. With `)}</style>` added, the same picture takes 144 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the straight edges fall on the same pixels as in the target. The target file I have is a JPEG, though, with noise around the shapes. Its background is `#f9ddc7`, one level away from the color of the code. In all, 109,799 pixels differ from my render, but only 1,375 differ by more than 8 levels, and all of them are less than 9px from an edge. The largest gap is 163 levels, on the curved edge of the top left quarter: this edge is softened in the target, and it goes in hard steps in my render.

The page must have no doctype. With one, the numbers without a unit are ignored, and 23,762 pixels change. With the `px` added as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
