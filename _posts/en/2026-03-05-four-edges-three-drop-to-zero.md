---
title: "Four edges, three drop to zero: a disc and two half rings in 117 characters"
ref: 2026-03-05
permalink: /2026/03/05/four-edges-three-drop-to-zero/
description: "How one radial gradient loses three of its four circles at font size zero: the March 5, 2026 CSS Battle target."
target: /assets/targets/2026-03-05.png
target_url: https://cssbattle.dev/play/5NCZ6KaLM6LLk4CqO6YI
colors: ["#983c50", "#000", "#fff"]
player: selenit
chars: 117
score: 731.15
match: 100
code: |
  <p>.<style>*{background:radial-gradient(1q,#000 5ch,#fff 0 4.38em,#000 0 95q,#fff 0 15ch,#983C50)fixed;p{font:0/150q'
---

The March 5 target shows a big black disc on burgundy. In the bottom half, there are two white half rings: one inside the disc, one around it. In the top half, there is only the disc. Ilya Streltsyn gives the same gradient to every element. On the paragraph that covers the top half, the font size is zero, and three of the four circles of the gradient vanish.

Use **Teaching colors** to tell apart the three elements that paint the gradient.

{% include animations/2026-03-05.html lang=page.lang %}

## The code, spaced out

```css
<p>.                         /* a paragraph with one character */
<style>
* {                          /* html, body and p */
  background: radial-gradient(
    1q,                      /* a circle with a tiny radius */
    #000 5ch,                /* black up to 40px, 0 on p */
    #fff 0 4.38em,           /* white up to 70.08px, 0 on p */
    #000 0 95q,              /* black up to 89.76px, everywhere */
    #fff 0 15ch,             /* white up to 120px, 0 on p */
    #983C50                  /* burgundy beyond */
  ) fixed;                   /* centered on the window */
  p {
    font: 0/150q '           /* size 0, line height 141.73px */
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8 levels out of 255, compared with my render of the official code.

### 1. Four circles on html

The `<style>` tag comes after the dot, inside the paragraph. So the page has three visible elements: html, body and p. `*` gives the gradient to all of them.

On html, the font is the default one. In my Chrome, it is 16px, and `1ch` is 8px. The stops are at these distances from the center:

- `5ch` = 40px;
- `4.38em` = 70.08px;
- `95q` = 89.76px;
- `15ch` = 120px.

The `0` before each second value means "start where the previous color ends". So every edge is sharp. This gives a black disc, a white ring, a black ring and a second white ring, all complete. The background of html covers the whole canvas.

### 2. A radius of 1q

The last color, `#983C50`, has no position. It then sits at 100% of the radius of the gradient. This radius is `1q`, so 0.945px. A stop cannot come before the previous one: it is pushed to 120px, and the last edge is sharp too.

The keyword `circle` does not do that. The radius goes to the farthest corner, 250px away. White then slowly fades to burgundy between 120 and 250px, and 84,581 pixels change.

### 3. body repaints the same picture

html has its own background, so the one of body stays in the box of body: from (8, 8) to (392, 292). With `fixed`, a gradient is not placed in the box of its element, but on the window. Its center is at (200, 150) for all three elements. body paints the same circles in the same place. If I remove its background, no pixel changes.

### 4. A dot that opens the paragraph

p covers the top half, and hides the rings there. It has no height of its own: its height comes from its line of text.

- `font:0/150q'` sets a font size of 0 and a line height of 150q, or 141.73px.
- The dot is there to make a line. Without it, p has a height of 0, and both rings are complete: 15,168 pixels change.
- With a font size of 0, the dot has no size. It does not show.

The default margin of p is written in `em`. With a font size of 0, it is 0. So p starts at y = 8, right at the top of body, and ends at 149.73. In my render, its last row of pixels ends at y = 150, the middle of the canvas.

p goes from x = 8 to 392. The largest ring goes from x = 80 to 320, so p covers it entirely in the top half.

### 5. Three circles at zero

On p, `1em` and `1ch` are 0. The same gradient now reads:

| | On html | On p |
| --- | --- | --- |
| `5ch` | 40px | 0 |
| `4.38em` | 70.08px | 0 |
| `95q` | 89.76px | 89.76px |
| `15ch` | 120px | 0 |

- The first black and the first white have no room left.
- The second black goes from 0 to 89.76px: it is a full disc.
- The second white ends at 0, before its own start. It is pushed to 89.76px, and takes no room.
- Burgundy starts right there.

The top half shows a black half disc on burgundy.

### 6. The two halves meet

The black disc comes from two elements: p for the top, body for the bottom. The two halves meet thanks to `fixed`. Without it, the gradient of p is centered in p, at y = 78.87. The disc goes up, p cuts it, and 12,154 pixels change.

## Golf notes

- `4.38em` has to drop to 0 on p. With `70px`, the code takes 115 characters, but a white half disc shows in the top half: 7,720 pixels change.
- The same goes for `15ch`. With `120px`, the code takes 118 characters, and the outer ring comes back at the top: 9,960 pixels change.
- `95q` has to stay the same on both. It is one character shorter than `90px`.
- `5ch` could be a fixed length, since black comes back on p anyway. With `40px`, the same picture takes 118 characters.
- `1q` is 4 characters shorter than `circle`, and it also gives the last sharp edge. With `circle` and `#983C50 0`, the same picture takes 123 characters.
- The `0` at the start of three colors avoids repeating the previous stop. With `#fff 5ch 4.38em,#000 4.38em 95q,#fff 95q 15ch`, the same picture takes 126 characters.
- `font` sets the size and the height at once. With `height:142;font:0'` and no dot, the same picture takes 122 characters.
- `150q` is one character shorter than `142px`. With `9pc`, the code takes 116 characters, but p is 144px tall: it covers 2 more rows, and 240 pixels change.
- `font` needs a family, or it is dropped. The quote opens an empty name, and the end of the code closes it. Without the quote, 15,175 pixels change.
- No space is needed between `)` and `fixed`. With one, the same picture takes 118 characters.
- The end of the code closes everything. With `'}}</style>` at the end, the same picture takes 128 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 742 pixels are more than 8 levels away from the target. They are all less than 1px away from one of the four circles. My render has only three colors, with no blended pixel on the curves, and the target has blended ones. The straight edges at y = 150 are in the same place. The CSS Battle judge gives the official code a 100% match.
