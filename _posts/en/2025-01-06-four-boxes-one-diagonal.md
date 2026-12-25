---
title: "Four boxes, one diagonal: an hourglass in 86 characters"
ref: 2025-01-06
permalink: /2025/01/06/four-boxes-one-diagonal/
description: "How five nested boxes with the same border, and one negative margin on html, draw the hourglass of the January 6, 2025 CSS Battle target."
target: /assets/targets/2025-01-06.png
target_url: https://cssbattle.dev/play/ZcozzPDt8PEqIGK0AWYb
colors: ["#b8dcf0", "#3f4869"]
player: levito
chars: 86
score: 776.23
match: 100
code: |
  <DT><P><P><STYLE>*{margin:0;border:53q solid;border-color:3F4869#B8DCF0}&{margin:-25%0
---

The January 6 target shows a slate blue hourglass on a light blue background. A large triangle points down from the top edge, another one points up from the bottom edge, and a diamond sits between their tips. Veit Lehmann draws it with five boxes and a single border rule. The boxes are nested, their borders are cut on a slant at the corners, and the cuts line up from one box to the next.

Use **Teaching colors** to tell the five boxes apart, and **Wide view** to see what goes outside the canvas.

{% include animations/2025-01-06.html lang=page.lang %}

## The code, spaced out

```css
<DT><P><P>                          /* a dt in body, two p in the dt */
<STYLE>
* {                                 /* html, body, dt and the two p */
  margin: 0;
  border: 53q solid;                /* 50.08px, drawn 50px thick */
  border-color: 3F4869#B8DCF0       /* top and bottom, then the sides */
}
& {                                 /* html */
  margin: -25%0                     /* -100px at the top and bottom */
```

## How it works

### 1. Five boxes, one rule

A p can go inside a dt. The second `<P>` closes the first one, so the two p follow each other in the dt. The `<STYLE>` tag ends up in the second p. head and style are not displayed. That leaves html, body, dt and two p, and `*` matches them all.

`53q` is 50.08px. Chrome rounds a border down to a whole number of pixels: 50px. Here are the boxes, as I measure them in Chrome:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | -100 to 400 | 400 × 500px |
| body | 50 to 350 | -50 to 350 | 300 × 400px |
| dt | 100 to 300 | 0 to 300 | 200 × 300px |
| first p | 150 to 250 | 50 to 150 | 100 × 100px |
| second p | 150 to 250 | 150 to 250 | 100 × 100px |

### 2. Borders cut on a slant

`border-color` gets two values. The first one is for the top and the bottom, the second one for the left and the right. Where two borders of different colors meet, the browser cuts the corner along a line that goes from the outer corner to the inner one. The borders have the same thickness on all sides, so this line is at 45°.

### 3. A p is four triangles

html, body and dt each take 50px on each side. 400 − 6 × 50 = 100px are left for the p. Their own borders take 2 × 50 = 100px. There is no room left inside, and no text to make them higher. Each p is a square of 100px made of four triangles: slate blue at the top and at the bottom, light blue on the left and on the right.

### 4. Four boxes on the same line

Each box starts at the inner corner of the one around it. So the cut of one goes on from the cut of the other. At the top left:

| | from | to |
| --- | --- | --- |
| html | (0, -100) | (50, -50) |
| body | (50, -50) | (100, 0) |
| dt | (100, 0) | (150, 50) |
| first p | (150, 50) | (200, 100) |

It is one straight line, 200px wide and 200px high. The same thing happens at the top right, and at the bottom with the second p. The four dark borders at the top join up into one large triangle, and so do the four at the bottom.

### 5. Move up by 100px

Without a margin on html, the picture starts at y = 0 and the first tip is at y = 200. `-25%0` moves everything up by 100px. A percentage in a margin counts on the width, even at the top and at the bottom: 25% of 400px is 100px. On the height, it would be 75px.

html is 500px high in any case. That is what its content needs: 2 × 100px for the two p, and 6 × 50px of borders.

### 6. What html and body still show

100px is exactly the top border of html plus the one of body. Both end up above the canvas. Their bottom borders are below it, from y = 300 to y = 400.

On the canvas, html and body only paint light blue: their left and right borders. I checked with other colors: each of them paints 30,000 pixels, a quarter of the canvas. With see-through borders at their top and bottom, no pixel changes.

The dark part comes from the three other boxes:

- the large triangle at the top is the top border of dt, then the one of the first p;
- the diamond is the bottom border of the first p, then the top border of the second p;
- the large triangle at the bottom is the bottom border of the second p, then the one of dt.

No box has a background. The borders cover the whole canvas: with a red background on html, no pixel changes.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top triangle | 100 to 300 | 0 to 100 |
| diamond | 150 to 250 | 100 to 200 |
| bottom triangle | 100 to 300 | 200 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The first color has no `#`: quirks mode accepts that in `border-color`. The second one has its `#`, but it saves the space between the two. `3F4869 B8DCF0` gives the same picture in 86 characters too. With both `#`, the same picture takes 87 characters. With neither `#` nor space (85 characters), the browser no longer sees two colors, and all 120,000 pixels change.
- The colors are not in `border`, which only takes one. With `border:53q solid#3F4869;border-inline-color:#B8DCF0`, the same picture takes 94 characters.
- `border-color` has to come after `border`, which resets the colors. Placed before it (86 characters too), all 120,000 pixels change.
- `53q` is one character shorter than `50px`, which gives the same picture in 87 characters. It is the right whole number: with `52q`, the borders are 49px thick and 4,878 pixels change; with `54q`, they are 51px thick and 3,275 pixels change.
- `margin:0` removes the 8px of body and the 16px of the p. Without it (77 characters), there are gaps between the boxes, and 20,038 pixels change.
- Without the rule of html (71 characters), everything is 100px lower, and 30,400 pixels change.
- `-25%0` needs no space after the `%`. `-100 0` needs one, and gives the same picture in 87 characters.
- The 0 of `-25%0` keeps html 400px wide. Without it (85 characters), html is 600px wide, and 60,600 pixels change.
- `&` comes after `*`. The two selectors have the same weight, so the last rule wins. In the other order (86 characters too), html gets `margin:0` back, and 30,400 pixels change.
- `&` matches html here, for three characters less than `html`, which gives the same picture in 89 characters.
- `<DT>` is a block that can hold a p. `<DD>` and `<H1>` give the same picture in 86 characters too, and `<DIV>` in 87. `<P>` cannot hold another p: with it (85 characters), the three p follow each other in body, and 20,400 pixels change. Without `<DT>` (82 characters), the two p are 200px wide, and 35,300 pixels change.
- With only one `<P>` (83 characters), the bottom half loses its triangles, and 25,100 pixels change.
- Nothing is closed at the end. With `}</STYLE>` added, the same picture takes 95 characters.

The tags in capitals change nothing: in lowercase, I get the same picture, in 86 characters too.

## If you try it at home

In my Chrome (version 159 when this was written), 600 pixels differ from the target. All of them are on the slanted lines. For 300 of them, the difference is a single level out of 255. The 300 others are halfway between the two colors in my render, and plain light blue or plain slate blue on the target.

The code has no text, and the font changes nothing: with a 60px monospace font everywhere, I get the same picture.

The page is 400px high, so it scrolls. If the scroll bar takes some room, 15px in my test, html is only 385px wide. Its margin is then -96.25px, and the two p are 3.75px lower.

The page must have no doctype. With one, the first color without a `#` is not accepted, and all 120,000 pixels change. With a doctype and that `#`, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
