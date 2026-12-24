---
title: "The ring fills up when the font is 0: a bar, a block and two arches in 151 characters"
ref: 2025-08-18
permalink: /2025/08/18/the-ring-fills-up-when-the-font-is-0/
description: "How one gradient, read with two font sizes, draws the bar, the block and the two half rings of the August 18, 2025 CSS Battle target."
target: /assets/targets/2025-08-18.png
target_url: https://cssbattle.dev/play/Bk5hytqhhsXsuac7U51B
colors: ["#e8ad6d", "#3b240c"]
player: selenit
chars: 151
score: 694.85
match: 100
code: |
  .<p>.<style>*{background:radial-gradient(1q at bottom,#E8AD6D 2.5ch,#3B240C 0 2.8lh,#E8AD6D)9%-95q/45%;*{margin:40%170;*{margin:-120-110-70}font:0/53q'
---

The August 18 target shows dark brown shapes on a sandy orange background: a wide bar, and below it a row with two half rings around a small block. Ilya Streltsyn gives the same gradient to html, body and p. On html, it draws half rings. On body and p, the font size is 0 and the line height is large: the hole of the ring closes, its outer edge goes far away, and the box is filled with brown.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see the tiles that go past the canvas.

{% include animations/2025-08-18.html lang=page.lang %}

## The code, spaced out

```css
.                               /* text in body: one line */
<p>.                            /* text in p: one line */
<style>
* {                             /* html, body and p */
  background:
    radial-gradient(1q at bottom,
      #E8AD6D 2.5ch,            /* the hole: 20px on html, 0 on body and p */
      #3B240C 0 2.8lh,          /* the ring: up to 50.4px, or 140.22px */
      #E8AD6D)
    9%-95q/45%;                 /* position / width of a tile */
  * {                           /* body and p */
    margin: 40%170;             /* for body: 160px and 170px */
    * {
      margin: -120-110-70       /* p: wider, higher */
    }
    font: 0/53q'                /* body and p: ch = 0, lh = 50.08px */
```

## How it works

### 1. Three boxes, one gradient

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p. All three get the background.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 170 to 230 | 160 to 210 | 60 × 50px |
| p | 60 to 340 | 90 to 140 | 280 × 50px |

p really starts at y = 90.08 and is 50.08px high. In my Chrome, it is painted from 90 to 140.

### 2. On html, a half ring per tile

html keeps the default font. In my Chrome, a `ch` is 8px and a `lh` is 18px there. So `2.5ch` is 20px and `2.8lh` is 50.4px. From the center, the gradient is orange up to 20px, brown up to 50.4px, then orange again. The `0` after `#3B240C` stands for "right where the last color stopped": the edge is sharp.

The last color has no position, so it goes to the end of the gradient. The size of the circle is `1q`, less than 1px. An end at 1px would come before 50.4px, so the browser moves it to 50.4px. The outer edge is sharp too.

A tile takes `45%` of the width: 180px. It is as high as html: 300px. The center is at the middle of the bottom, so each tile only shows the top half of the ring.

### 3. The tiles move

- `9%` applies to the free width: 9% of 400 − 180 is 19.8px. The centers are at x = 109.8 and x = 289.8.
- `-95q` is -89.76px. The bottom of the tiles goes up to y = 210.24.

The next tiles start right there. Their own rings are centered 300px lower, far below the canvas. Nothing else shows under the half rings.

### 4. On body and p, no ring

`font:0/53q'` gives body and p a font size of 0. One `ch` is then 0, and so is `2.5ch`: the hole is gone. The line height is 53q, or 50.08px. One `lh` follows it, and `2.8lh` is now 140.22px.

On p, a tile is 45% of 280px wide, 126px, and 50.08px high. From the middle of the bottom, its furthest corner is 80.49px away. The brown disc covers all of it. The tiles of body are smaller still. Both boxes are filled with brown, wherever the tiles start.

### 5. A period in body, a period in p

At a font size of 0, the periods do not show. But each one makes a line, 50.08px high.

- The one in p gives p its height.
- The one in body keeps the margins apart. Without it, the top margin of p merges with the one of body: 160 − 120 = 40, and both boxes start at y = 40.

### 6. The margins

For body, `40%` is 40% of the 400px of width: 160px at the top. The 170px on each side leave a width of 60px.

p comes after the line of body. Without margins, it would start at y = 210.08. The -120px move it up to 90.08, and the -110px on each side widen it to 60 + 2 × 110 = 280px.

The -70px are for body. The page has no doctype, so it is in quirks mode, and body fills the height of html, minus its margins. The bottom margin of p merges with the one of body: 160 − 70 = 90px. What is left is 300 − 160 − 90 = 50px.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| bar | 60 to 340 | 90 to 140 | 280 × 50px |
| half rings | 60 to 160, 240 to 340 | 160 to 210 | 100 × 50px each |
| holes | 90 to 130, 270 to 310 | 190 to 210 | 40 × 20px each |
| block | 170 to 230 | 160 to 210 | 60 × 50px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient does three jobs. With a second background for body and p, `background:#3B240C;`, and `5vw` in place of `2.5ch`, the same picture takes 168 characters.
- `ch` has to follow the font. `5vw` is also 20px and saves 2 characters (149), but light half discs appear in body and p: 2,546 pixels change.
- The same goes for `lh`. With `53q` (149 characters), the disc is too small to fill the tiles of p, and 6,810 pixels change.
- Without `1q `, the code takes 148 characters. The circle then goes to the furthest corner, the last color fades in slowly, and 97,234 pixels change.
- `bottom` is a full position: the browser adds the horizontal center. With `50%100%`, the same picture takes 152 characters.
- `45%` is two characters shorter than `180px`. The height of the tile can stay out: it is the one of the box.
- `40%170` needs no space after the `%`, and `-120-110-70` needs none before the minus signs. With `40% 170`, the same picture takes 152 characters. With `-120 -110 -70`, it takes 153.
- The font comes last. Its opening quote is enough: the end of the code closes the string. With the font first in its rule, `font:0/53q'';`, the same picture takes 152 characters.
- The margins cannot be swapped the same way. With `margin:40%170` after the inner rule (151 characters too), it also wins on p, and 25,494 pixels change.
- The rules are nested. With `*{`, `* *{` and `p{` side by side, the same picture takes 154 characters.
- With a bottom margin of 0 for p, `-120-110 0` (150 characters), body has no height left, html grows to 320px, and 11,512 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 161 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 162 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 698 pixels differ from the target. 124 of them are in the row y = 210: the tiles end at 210.24, and a light brown line shows under the half rings. The 574 others are along the curves, less than 1.4px away. The bar and the block are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 56,625 pixels change. Adding `px` is not enough: html is only 250px high, body has no height left, and 12,988 pixels change. The CSS Battle judge gives the official code a 100% match.
