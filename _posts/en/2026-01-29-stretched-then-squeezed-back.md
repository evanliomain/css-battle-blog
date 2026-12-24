---
title: "A square stretched, then squeezed back: a cut oval and a bar in 135 characters"
ref: 2026-01-29
permalink: /2026/01/29/stretched-then-squeezed-back/
description: "How three nested scales turn a frame and two squares into the January 29, 2026 CSS Battle target."
target: /assets/targets/2026-01-29.png
target_url: https://cssbattle.dev/play/AClobsKr9B60m6UcxfVY
colors: ["#f0cd48", "#a82828"]
player: h_blierzt
chars: 135
score: 710.47
match: 100
code: |
  <dt><style>&,dt{border:solid#A82828 84q;scale:.14.8}*{background:#F0CD48;scale:8 .4}&{border-radius:50%;border-width:63 113;scale:.45.8
---

The January 29 target shows a thick dark red oval ring on a yellow background, taller than wide. A yellow band cuts it in two, and a small dark red bar sits in the middle. H_Bliertz draws the ring with the border of html. The band is body and the bar is a `dt`. They start as two squares of the same size, one on top of the other. body gets stretched across the canvas, then the `dt` gets squeezed back.

**Teaching colors** give html, body and the `dt` a color each. **Wide view** shows how far the band goes on each side of the canvas.

{% include animations/2026-01-29.html lang=page.lang %}

## The code, spaced out

```css
<dt>                       /* an empty box in body */
<style>
&, dt {                    /* html and dt */
  border: solid #A82828 84q;
  scale: .14 .8;           /* kept by dt only */
}
* {                        /* everything */
  background: #F0CD48;     /* the canvas and the band */
  scale: 8 .4;             /* kept by body */
}
& {                        /* html */
  border-radius: 50%;      /* the oval */
  border-width: 63 113;    /* replaces the 84q */
  scale: .45 .8;           /* kept by html */
```

## How it works

### 1. Three nested boxes

The code opens a `<dt>`, and the `<style>` ends up inside it. A `<style>` is not displayed, so the `dt` is empty. That makes three visible boxes, one inside the other: html, body and `dt`.

### 2. Who keeps which scale

Each of the three rules has a `scale`, and each box keeps a different one.

- `&`, at the top level, is html. Like `*`, it weighs nothing. Between rules of the same weight, the last one wins: html keeps `.45 .8`.
- body is only matched by `*`: it gets `8 .4`.
- `dt` is a tag name, so it weighs more than `*`. The `dt` keeps `.14 .8`, even though `*` comes later.

In a list like `&,dt`, each selector keeps its own weight. The `dt` doesn't make the `&` next to it heavier.

### 3. html is a ring

The first rule gives html a solid border. The last one changes its thickness: 63px at the top and bottom, 113px on the sides. The page has no doctype, so these values need no unit.

html is 400 × 300px. The opening is 400 - 2 × 113 = 174px wide, and 300 - 2 × 63 = 174px high: a square.

With `border-radius:50%`, the outer edge becomes an oval. The radius of the opening is what is left once the border is taken off: 200 - 113 = 87px and 150 - 63 = 87px. Before the scale, the hole is a circle.

### 4. A square made of border

body has its default margin of 8px, so it is 174 - 2 × 8 = 158px wide.

`84q` is 79.4px, and the browser rounds a border down to a whole number of pixels: 79. The left and right borders of the `dt` take 79 + 79 = 158px, the whole width of body. With no content, its height is also 79 + 79 = 158px. The `dt` is a solid red square, exactly on top of body.

This height also fits html: 158px, two margins of 8px and two borders of 63px make 300px.

### 5. The scales multiply

A scaled box takes its children along. Each box scales from its own center, and the three centers are at the same point, (200, 150). So nothing moves, only the sizes change.

- html: 400 × 0.45 = 180px by 300 × 0.8 = 240px. The hole becomes 78.3 × 139.2px.
- body: 158 × 0.45 × 8 = 568.8px by 158 × 0.8 × 0.4 = 50.56px. It goes from x = -84.4 to x = 484.4, past both sides of the canvas.
- `dt`: 568.8 × 0.14 = 79.6px by 50.56 × 0.8 = 40.4px.

### 6. One yellow for the canvas and the band

`*` gives the same yellow to the three boxes.

- The background of html covers the whole canvas, not just its box. In my Chrome, a green background on html alone colors the canvas and the hole of the ring, and the scale of html doesn't shrink it.
- body is painted over the border of html. Its yellow band cuts the ring in two, and it can't be told apart from the canvas.
- The `dt` is painted over body. Its own yellow is hidden behind its border.

### 7. On the target

The ring goes from y = 30 to y = 270, and its hole from y = 80 to y = 220. The band covers y = 125 to 175. The bar goes from (160, 130) to (240, 170), so 5px of yellow are left above it and 5px below.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes that much.

- `&,dt` writes the border once for two boxes. With `border:solid#A82828` written again in the last rule, and `dt` alone in the first one, the same picture takes 153 characters.
- `&` is short, and here it also has to be light. With `html,dt` in the first rule (138 characters), html is matched by its tag name and keeps the border and the scale of that rule: 22,654 pixels change.
- The order of the last two rules matters. With `*` at the end (135 characters too), html takes `8 .4`, and 39,789 pixels change.
- `*` colors the canvas and the band at once. With `&,body` in its place, the same picture takes 140 characters.
- `.14.8` and `.45.8` need no space: a number can't have two dots, so the second dot starts a new number. With both spaces, the same picture takes 137 characters.
- `8 .4` needs its space. Without it (134 characters), `8.4` is a single number for both directions, and 22,082 pixels change.
- `border-width:63 113` has no units. With `px` on both values, the same picture takes 139 characters.
- The `border` shorthand does need a unit. With `79` instead of `84q` (134 characters), my Chrome drops the declaration, the canvas is all yellow, and 24,753 pixels change. `84q` is one character shorter than `79px`, which gives the same picture.
- `84q` fits body exactly. With `85q`, the border is 80px thick: the `dt` is 160px wide and sticks out of body on the right, html becomes 302px high, and 2,290 pixels change.
- `dt` has no margin of its own. With `p` instead (133 characters), its margin makes html 308px high, and 3,373 pixels change. With `div`, the same picture takes 137 characters.
- `solid#A82828` has no space before the `#`. With one, the same picture takes 136 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 144 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,193 pixels differ from the target by more than 8 on one channel. All of them are on edges.

- 448 are along the band and the bar. On the target, these edges fall on whole pixels. In my render, they are off by less than 0.3px: the band goes from y = 124.72 to 175.28, and the bar from x = 160.18 to 239.82 and from y = 129.78 to 170.22.
- The 745 others are on the curves of the ring. A clean drawing with the same ovals, and the band and the bar on whole pixels, still differs from the target on 743 pixels.

With a doctype, my Chrome ignores `63 113`: html keeps its 79px border, and 16,869 pixels change. With `63px 113px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
