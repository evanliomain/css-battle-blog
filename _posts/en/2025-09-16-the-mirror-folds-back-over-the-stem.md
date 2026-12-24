---
title: "The mirror folds back over the stem: a balance in 166 characters"
ref: 2025-09-16
permalink: /2025/09/16/the-mirror-folds-back-over-the-stem/
description: "How three bordered boxes and a mirror image that overlaps its original draw the balance of the September 16, 2025 CSS Battle target."
target: /assets/targets/2025-09-16.png
target_url: https://cssbattle.dev/play/3EpeZDvdlN0EBthTnoNu
colors: ["#152844", "#a34f46", "#fff"]
player: koenh
chars: 166
score: 682.21
match: 100
code: |
  <p><style>*{background:#152844;color:A34F46;border:32q solid;margin:0 130;*{margin:105-140-60 25;-webkit-box-reflect:left -32q;border-right:0;p{color:fff;margin:0 135
---

The September 16 target shows a brown-red balance on a midnight blue background. A rectangular loop stands on a long horizontal bar. A stem goes down from the middle of the bar and leaves at the bottom. A small white rectangle hangs under each end of the bar. KoenH draws the loop with the border of html, and only the right half of the rest with body and p. A mirror image makes the left half. It overlaps body by the width of the stem, so the two stems become one.

Use **Teaching colors** to tell body from its mirror image, and **Wide view** to see the border that stays below the canvas.

{% include animations/2025-09-16.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* body > p, empty: the white rectangle */
<style>
* {
  background: #152844;              /* the canvas, and what hides html */
  color: A34F46;                    /* the borders take this color */
  border: 32q solid;                /* 30px in my Chrome */
  margin: 0 130;                    /* html: 140 × 300px */
  * {                               /* body and p */
    margin: 105 -140 -60 25;        /* body: 195 × 195px, sticks out of html */
    -webkit-box-reflect: left -32q; /* a mirror image, over the stem */
    border-right: 0;                /* open on the right */
    p {
      color: fff;                   /* white borders */
      margin: 0 135                 /* no width left inside */
```

## How it works

### 1. Three boxes in a row

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed. Three boxes are left, one inside the other: html, body and p.

The first `*` matches all three. The nested `*` needs a parent, so it leaves html out. The last rule is for p only.

| | x | y | size |
| --- | --- | --- | --- |
| html | 130 to 270 | 0 to 300 | 140 × 300px |
| body | 185 to 380 | 135 to 330 | 195 × 195px |
| p | 350 to 380 | 165 to 225 | 30 × 60px |

### 2. html makes the loop

130px on each side leave 400 − 2 × 130 = 140px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window: 300px.

1q is a quarter of a millimeter, so `32q` is about 30.24px. My Chrome draws a border of 30px. The inside of html is 80 × 240px, from (160, 30) to (240, 270).

### 3. body makes the bar and the stem

The four margins of body are all different. They start from the inside of html:

| margin | value | edge of body |
| --- | --- | --- |
| top | 105 | 30 + 105 = 135 |
| right | -140 | 240 + 140 = 380 |
| bottom | -60 | 270 + 60 = 330 |
| left | 25 | 160 + 25 = 185 |

In quirks mode, body fills the height of html too, minus its own margins. That is why the -60 pushes its bottom down.

`border-right:0` opens the box. The top border is the right half of the bar. The left border is the stem. The bottom border starts at y = 300: it is just below the canvas.

### 4. p is only made of borders

Inside body, there are 165px of width left. The margins of p ask for 2 × 135 = 270px. Nothing is left for the content, so its width is 0. p has no text and no height either.

Its borders remain. The left one is 30px wide. The top one and the bottom one are 30px high each. That is a full rectangle of 30 × 60px, right under the bar. Its left edge is at 215 + 135 = 350.

The border of `*` has no color of its own, so it takes the `color` of each box. With `color:fff`, the borders of p are white.

### 5. A mirror image that overlaps

`-webkit-box-reflect:left` adds a mirror image of body, with p in it, right on its left. It would go from 185 − 195 = -10 to 185. The bar would be cut by the edge of the canvas, and the two stems would sit side by side, 60px wide.

The second value is the gap between the box and its image. Here it is negative: `-32q` moves the image 30.24px back to the right. It now goes from 20.24 to 215.24. Its stem lands on the stem of body, and there is a single one, from x = 185 to x = 215.

p matches the nested `*`, so it has a mirror image too. It is 30px wide and its image comes back by 30.24px: the image lands on p itself. With `left` alone on p, the image sits next to p, and each white rectangle is 60px wide.

### 6. The background hides the rest of html

The frame of html goes down to the bottom of the canvas. body and its mirror image are painted over it, with the color of the canvas. From y = 165 down, they hide the two sides and the bottom of the frame. With a see-through body, the frame shows again behind the stem.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| loop, above the bar | 130 to 270 | 0 to 135 | 140 × 135px |
| inside of the loop | 160 to 240 | 30 to 135 | 80 × 105px |
| bar | 20 to 380 | 135 to 165 | 360 × 30px |
| stem | 185 to 215 | 165 to 300 | 30 × 135px |
| white rectangles | 20 to 50, 350 to 380 | 165 to 225 | 30 × 60px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The reflection draws the whole left half for 30 characters. Without it (136 characters), the left half of the bar and the left white rectangle are gone, the frame of html shows again on the left, and 10,830 pixels change.
- The gap takes 5 characters, the space included. Without it, `left` alone (161 characters), the stem is 60px wide, and 7,860 pixels change.
- The border has no color, so `color` is enough to turn p white. With `#A34F46` in the border and `border-color:#fff` on p, the same picture takes 168 characters.
- `margin:0 135` gives p the same margin on both sides, and the right one changes nothing here. With `0 0 0 135`, the same picture takes 170 characters.
- p needs its own margin. Without it (153 characters), p takes the margins of body: it is 280px wide and starts at y = 270. A white band crosses the bottom of the canvas, and 15,780 pixels change.
- `border-right:0` works for body and for p. Without it (151 characters), a new brown-red stem shows under each end of the bar, p is 60px wide, and 10,695 pixels change.
- The -60 takes the bottom border of body out of the canvas. With a 0 (165 characters), that border crosses the picture from y = 240 to y = 270, and 13,200 pixels change.
- `32q` is one character shorter than `30px`. With `30px` in the border, the same picture takes 167 characters.
- Quirks mode also accepts colors without a `#`. With both `#`, the same picture takes 168 characters. The one of `background` has to stay: this property does not accept a color without it.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 180 characters.
- No space before the minus signs in `105-140-60 25`. With them, the same picture takes 168 characters.
- The rules are nested. With `*{`, `* *{` and `p{` side by side, the same picture takes 168 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 177 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 270 pixels differ from the target. They are in four columns, each 1px wide, at x = 19, 20, 50 and 380. They come from the 0.24px of the mirror image: with `left -30px` in place of `left -32q`, no pixel differs.

The page must have no doctype. With one, the margins without a unit and the colors without a `#` are ignored, and 83,520 pixels change. Adding `px` and `#` is not enough: html is only 225px high and body 120px, the bottom border of body shows, and 11,250 pixels change. The CSS Battle judge gives the official code a 100% match.
