---
title: "A gradient too big for its box: an arch in 114 characters"
ref: 2025-10-27
permalink: /2025/10/27/a-gradient-too-big-for-its-box/
description: "How one gradient and a font size that is applied twice draw the arch, the half disc and the rectangle of the October 27, 2025 CSS Battle target."
target: /assets/targets/2025-10-27.png
target_url: https://cssbattle.dev/play/a4LxPSzgbqCAQnrm5RLP
colors: ["#fffce2", "#7c3219", "#c1a162"]
player: h_blierzt
chars: 114
score: 734.95
match: 100
code: |
  <stylE>*{margin:95 25 20;background:radial-gradient(1q at 50%92%,#C1A162,1em,#7C3219 0 50vh,#FE22)0-9pc;font:438%a
---

The October 27 target shows a large brown-red arch on a cream background. An ochre half disc fills its opening, and both stand on an ochre rectangle, as wide as the arch. H_Bliertz writes a single gradient for html and body. On html, it draws the arch and the half disc. On body, the font is so big that the first color of the gradient fills the whole box: that is the rectangle.

Use **Wide view** to see the copies of the background around the canvas, and **Teaching colors** to tell html, body and these copies apart.

{% include animations/2025-10-27.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                       /* html and body */
  margin: 95 25 20;       /* html: 350 × 260px, body: 300 × 70px */
  background: radial-gradient(
    1q at 50% 92%,        /* a circle, low in the box */
    #C1A162, 1em,         /* ochre up to 70px on html, 307px on body */
    #7C3219 0 50vh,       /* brown up to 150px */
    #FE22                 /* yellow, almost see-through */
  ) 0 -9pc;               /* 144px up */
  font: 438% a            /* 4.38 times the font size of the parent */
```

## How it works

### 1. Two boxes, one inside the other

The `<stylE>` tag ends up in head, which is not displayed. That leaves html and body, with the same margins: 95px at the top, 25px on each side, 20px at the bottom.

| | x | y | size |
| --- | --- | --- | --- |
| html | 25 to 375 | 95 to 355 | 350 × 260px |
| body | 50 to 350 | 190 to 260 | 300 × 70px |

The page has no doctype, so it is in quirks mode. There, both boxes fill the height, minus their margins: 300 − 95 − 20 = 185px for html, then 185 − 95 − 20 = 70px for body.

But html ends up 260px high. body is empty, and in my Chrome its top margin counts twice in the height of html: 95 + 70 + 95 = 260px. With 1px of padding at the top of body, html is 185px high. This height matters: the center of the gradient depends on it.

### 2. A font size applied twice

A font size in % is a share of the font size of the parent. The `*` gives `438%` to html, then to body:

- html: 16 × 4.38 = 70.08px;
- body: 70.08 × 4.38 = 306.95px.

So `1em` is 70px on html and 307px on body. It is the only length of the gradient that changes.

### 3. The gradient of html

`1q` is the radius of a very small circle: 0.945px. The stops are lengths, and they go far past it. The circle just keeps growing:

- ochre up to `1em`, 70px;
- brown up to `50vh`, half of the 300px of the canvas: 150px;
- `#FE22` everywhere else.

`1em` stands alone between two colors. It is a hint: it says where the middle of the blend is. The brown asks for the position 0, which is before the hint, so it moves to 70px as well. No room is left for a blend: the ochre stays plain, then the brown starts at once.

The last color has no position. It would sit at 0.945px, but a stop can't come before the one in front of it, so it moves to 150px.

`#FE22` is a yellow, `#FFEE22`, with an opacity of 13%. On the white of the page, it gives the cream.

### 4. The center goes up

`50%92%` puts the center in the middle of html, at 92% of its height: 95 + 0.92 × 260 = 334.2. That is below the canvas.

`0-9pc` reads as two values, `0` and `-9pc`. `1pc` is 16px, so the background goes up by 144px. The center gets to y = 190.2, on the top edge of body.

### 5. The background repeats

html is the root of the page, so its background covers the whole canvas. One tile is as big as html, 350 × 260px, and it repeats. The main tile goes from y = -49 to y = 211. The copies bring the cream to the sides and to the bottom.

Their circles stay out of the picture:

- on the sides, the centers are 350px away. The circles stop right at x = 0 and x = 400;
- below, the next center is at y = 450.2. Its circle starts at y = 300.2, just under the canvas.

### 6. On body, only one color

body gets the same gradient, with tiles of 300 × 70px. Here the ochre goes up to 307px. No point of a tile is more than 164px away from its center, so neither the brown nor the yellow ever shows. body is a plain ochre rectangle.

The main tile of html goes on for 21px below the top of body, and its circles too. body is painted over them and cuts them straight.

On the target, I measure:

| | x | y | painted by |
| --- | --- | --- | --- |
| arch | 50 to 350 | 40 to 190 | html |
| half disc | 130 to 270 | 120 to 190 | html |
| rectangle | 50 to 350 | 190 to 260 | body |

## Golf notes

Below, the changes are counted against my render of the official code. The cream of my Chrome varies by one level from one pixel to the next, so I count a pixel as changed when one of its channels moves by more than 2 levels out of 255. "The same picture" means that no pixel changes.

- `font:438%a` saves a second background. With one rule for both boxes and one for html, `*{margin:95 25 20;background:#C1A162}&{background:…}`, and `70px` in the gradient, the code takes 125 characters, and 20 pixels change on the curve of the half disc.
- With `70px` in place of `1em`, and no more `font` (104 characters), body shows small arches of its own, and 12,742 pixels change.
- `438%a` needs no space after the `%`. With `438% a`, the same picture takes 115 characters. The font name is needed: without it (113 characters), my Chrome drops the whole `font`, and 27,708 pixels change.
- `font` is shorter than `font-size`, even with a name. With `font-size:438%`, the same picture takes 118 characters.
- `1q` gives a circle, and a last stop that is never too far. With `circle` in its place (118 characters), `#FE22` sits in the farthest corner, the brown fades out slowly, and 63,710 pixels change. It takes `#FE22 0` to get the same picture back, in 120 characters.
- `1q` is one character shorter than `1px`, which gives the same picture in 115 characters.
- `92%` works together with `-9pc`. `bottom` is just as long as `50%92%`, but it asks for a bigger move: with `bottom` and `0-55vh`, the code takes 115 characters, the center goes up by 0.2px, and 102 pixels change.
- `0-9pc` has no space, because the minus sign starts a new number. With `0 -9pc`, the same picture takes 115 characters. With `0-144px`, it takes 116.
- The `0` has to stay. With `-9pc` alone (113 characters), the background moves to the left and not up, and 76,057 pixels change.
- The hint costs nothing: `#C1A162 1em` gives the same picture in 114 characters too. Without `1em` (110 characters), the ochre disappears, and 28,686 pixels change.
- A `0` stop saves writing the position again. With `#7C3219 1em 50vh`, the same picture takes 116 characters.
- `50vh` is one character shorter than `150px`, which gives the same picture in 115 characters.
- `#FE22` is two characters shorter than the full color. With `#FFFCE2`, the same picture takes 116 characters.
- The third value of `margin:95 25 20` sets the heights. With `95 25` (111 characters), html is only 110px high, body has no height left, and 54,518 pixels change.
- In quirks mode, the margins need no unit. With `px`, the same picture takes 120 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 123 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 417 pixels differ from the target, with the same way of counting. All of them are on the two curves, less than 1px away from the edge. On my render, the color changes there in one step, while the target has mixed colors. The straight edges are identical.

html goes down to y = 355, and its bottom margin makes the page 375px high. My renders hide the scrollbar. If yours takes up 15px on the right, html gets narrower, and 9,739 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 57,424 pixels change. Adding `px` is not enough: body no longer fills the height, it disappears, and 58,254 pixels change. The CSS Battle judge gives the official code a 100% match.
