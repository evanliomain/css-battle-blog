---
title: "One dot, four more bumps: a yellow turtle in 135 characters"
ref: 2024-11-10
permalink: /2024/11/10/one-dot-four-more-bumps/
description: "How a single dot on a very tall line opens two boxes, and how four turns of 60 degrees spread the six bumps of the November 10, 2024 CSS Battle target."
target: /assets/targets/2024-11-10.png
target_url: https://cssbattle.dev/play/f13YsyALgghThmeRWn7W
colors: ["#eeb850", "#924a4a"]
player: gabriele19
chars: 135
score: 710.47
match: 100
code: |
  <dl><p>.<style>*{+*{margin:25 175;font:27q/979%a}rotate:60deg;border-radius:1in/56%;background:radial-gradient(4em,#EEB850,156%,#924A4A
---

The November 10 target shows a large yellow disc on a brick red background. Six round bumps stick out of it, one every 60 degrees. It looks a bit like a turtle seen from above. Gabriele draws the disc with html, and the bumps with three narrow strips, one inside the other. Each strip sticks out of the disc at both ends, and is turned 60° more than the one that holds it. Two of the strips would have no height at all, without the dot typed right after `<p>`.

Use **Teaching colors** to tell the three strips apart, and **Wide view** to see how far the yellow of a strip would go.

{% include animations/2024-11-10.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>.                        /* html > body > dl > p, and a dot in p */
<style>
* {                             /* the four boxes */
  + * {                         /* body only */
    margin: 25 175;             /* a strip of 50 × 250px */
    font: 27q / 979% a          /* 25.5px text, on a 249.8px line */
  }
  rotate: 60deg;                /* on top of the turn of the parent */
  border-radius: 1in / 56%;     /* round ends, 25 × 36.4px in the end */
  background:
    radial-gradient(
      4em,                      /* 64px on html, 102px on the others */
      #EEB850, 156%,            /* yellow: up to 99.8px, or 159.2px */
      #924A4A                   /* then red, sharp edge */
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html, head and body. dl is in body, p is in dl, and the `<style>` tag ends up in p, after the dot. head and style are not displayed. Four boxes are left: html, body, dl and p.

`*` gives all four of them the same turn, the same round corners and the same background. The nested `+*` matches an element that comes right after another one. Only body does: it follows head. So body alone gets the margins. It gets the font too, but dl and p inherit it.

### 2. html paints the disc

The background of html goes to the whole canvas. `radial-gradient(4em,…)` has a single length, so it is a circle. The font of html is 16px: the radius is 4 × 16 = 64px.

`156%`, alone between the two colors, is a color hint: it tells where the middle of the mix falls. 1.56 × 64 = 99.84px. The red has no position, so it goes to 100%. That is before the hint, so it is pushed to 156% too. The middle of the mix is then at its very end: the yellow stays flat up to 99.84px, and the red starts at once.

### 3. body, a strip of 50 × 250px

175px on each side leave 400 − 2 × 175 = 50px. The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and body fills the height of the window, minus its margins: 300 − 2 × 25 = 250px.

This only works for body. dl and p take the width of their parent, 50px, but they are only as high as what they hold.

### 4. One dot opens two boxes

`27q` is a font size of 25.51px: 1q is a quarter of a millimeter, or 0.945px. The line height is 979% of it, so 249.76px. The dot is the only text of the page, and it makes one line. So p is 249.76px high, dl wraps p, and both of them land on body.

Without the dot, I measure a height of 0 for dl and p. Only the two bumps of body are left, at the upper left and at the lower right.

dl and p also have default margins of 1em at the top and at the bottom, 25.51px here. They don't push anything at the top: in my Chrome, the three boxes start at y = 25. At the bottom, they merge with the 25px of body, and the larger one wins. The page is 300.27px high instead of 300, and the center of the disc is only 0.13px too low.

### 5. The same gradient, too large to show its edge

The three strips have the same gradient as html, but `em` follows the font:

| | 1em | 4em | 156% of it |
| --- | --- | --- | --- |
| html | 16px | 64px | 99.84px |
| body, dl, p | 25.51px | 102.05px | 159.19px |

The corners of a strip are √(25² + 125²) = 127.5px away from its center. The yellow goes further than that, so the strips are yellow all over.

### 6. Round ends

In `1in/56%`, the first value is the horizontal radius and the second one the vertical radius. `1in` is 96px, and two of them don't fit in a width of 50px. The browser then shrinks all the radii by the same factor, 50 / 192 = 0.26:

- horizontally, 96 becomes 25px, half of the width: no flat part is left at the end;
- vertically, 56% of 249.76 is 139.9px, and becomes 36.4px.

So each end is half an ellipse, 50px wide and 36.4px high. It starts 88.5px away from the center, inside the disc. The straight sides of the strips stay hidden in the yellow.

### 7. 60° more each time

`rotate` adds up from a box to the next. The three strips lie on each other, so they turn around the same point. I measure it at (200.22, 150.01).

| box | total turn | what it draws |
| --- | --- | --- |
| html | 60° | the disc |
| body | 120° | upper left and lower right bumps |
| dl | 180° | top and bottom bumps |
| p | 240° | upper right and lower left bumps |

dl has made half a turn, so it looks upright again. Between two strips, there are always 60°: three strips are enough for six bumps.

The turn of html does not turn the canvas. I tried with a background cut in two halves, red and blue: the cut stays vertical. But it does turn everything inside html.

On the target, I measure:

| | position |
| --- | --- |
| disc | x from 100 to 300, at the height of the center |
| top bump | up to y = 25 |
| bottom bump | down to y = 275 |
| side bumps | from x = 89 to x = 311 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The dot gives their height to dl and p for one character. Without it (134 characters), four bumps are missing, and 4,036 pixels change. With `*{height:250}` for the boxes inside html, in place of the dot and of `/979%`, the code takes 143 characters. 611 pixels change, all on the edges or on the dot.
- The line height is written in %, so it can touch the font name. With `250px a`, the code takes 137 characters, and 692 pixels change, on the edges or on the dot.
- `font` sets the size and the line height at once. With `font-size:27q;line-height:979%`, the same picture takes 151 characters. It needs a name, even a made-up one: without the `a` (134 characters), the whole declaration is dropped, and 5,668 pixels change.
- `+*` is two characters shorter than `body`. With `body{`, the same picture takes 137 characters. With a plain `*{` in its place (134 characters), dl and p get the margins of 175px too. They have no width left, and 4,038 pixels change.
- One `rotate` is enough for the three directions. Without it (122 characters), the three strips stay upright, one on top of the other, and 4,067 pixels change.
- html may turn with the others, since that does not show. With `*{rotate:60deg}` nested in the rule, to leave html out, the code takes 137 characters. 642 pixels change: the edges move by a fraction of a pixel, and the dot lands somewhere else.
- dl is there for its strip. Without it (131 characters), the upper right and lower left bumps are missing, and 1,988 pixels change.
- `4em` works at both scales. With `1q,#EEB850,25vw` (134 characters), the yellow stops 100px away from the center on every box. The six bumps are gone, and 5,766 pixels change.
- The font can't be much bigger: the default margins of dl and p follow it. With `font:1in/260%a` (135 characters too), they are 96px high. The page is 370.6px high, the disc moves down, and 16,933 pixels change.
- The hint saves nothing: `#EEB850 156%` has the same length, and gives the same picture. But a position is needed. Without `156%` (130 characters), the yellow fades to red, and 37,081 pixels change.
- `4em` sets the shape as well. With `circle,#EEB850 6.24em,#924A4A 0`, the same picture takes 142 characters.
- `1in/56%` counts on the browser to shrink it. With the final radii, `25px/36.42px`, the code takes 140 characters, and 63 pixels change, on the edges.
- The second radius shapes the bumps. With `1in` alone (131 characters), the ends are half discs, too blunt, and 1,283 pixels change. With `50%` (131 characters), the strips are ellipses, too pointed, and 2,827 pixels change.
- The rules are nested. With `*+*{` and `*{` side by side, the same picture takes 136 characters.
- `979%a` needs no space. With one, the same picture takes 136 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 139 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 145 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the dot stays visible: it is black on the yellow, around (216, 164), below and to the right of the center. With `color:#EEB850` added to the rule of body, 13 pixels change. The target has no dot there.

The target image is a JPEG, and its colors are slightly off: its background is mostly `#924a4b`, and its yellow `#edb850`. To compare, I give each pixel the closer of the two colors of the code. 288 pixels then differ from the target: 8 on the dot, and 280 on the edges, less than 1px away from them.

The page must have no doctype. With one, the margins without a unit are ignored, the strips are 384px wide, and 41,771 pixels change. With `px` on the margins too, only 917 pixels change, on the edges or around the dot. The CSS Battle judge gives the official code a 100% match.
