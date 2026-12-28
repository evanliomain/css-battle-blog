---
title: "The narrower the box, the taller the ellipse: a chess pawn in 121 characters"
ref: 2024-11-21
permalink: /2024/11/21/the-narrower-the-box-the-taller-the-ellipse/
description: "How one radial gradient, shared by html, body and an empty img, draws the head, the column and the base of the November 21, 2024 CSS Battle target."
target: /assets/targets/2024-11-21.png
target_url: https://cssbattle.dev/play/7OLsaYAEAFmhYGtQhmd6
colors: ["#f3ead2", "#63a3a0"]
player: selenit
chars: 121
score: 726.24
match: 100
code: |
  <img><style>*{background:radial-gradient(2%7q,#F3EAD2 63.6q,#63A3A0 0)0-58q;*{margin:235 35%45;*{margin:-83%10;padding:50
---

The November 21 target shows a cream shape on a teal background. It looks like a chess pawn: an ellipse for the head, a wide column, and a base that is a little wider. Ilya Streltsyn gives the same radial gradient to html, body and an empty img. In each box, it makes an ellipse with the same width, but its height depends on the box. On html, the whole ellipse shows: it is the head. In the two narrow boxes, it is so tall that only cream is left.

Use **Wide view** to see the ellipses that go past their box, and **Teaching colors** to tell the three boxes apart.

{% include animations/2024-11-21.html lang=page.lang %}

## The code, spaced out

```css
<img>                            /* no src: an empty box */
<style>
* {                              /* html, body and img */
  background:
    radial-gradient(
      2%7q,                      /* radii; html: 8 and 6.6px */
      #F3EAD2 63.6q,             /* cream up to 60.1px sideways */
      #63A3A0 0                  /* teal right after */
    )
    0-58q;                       /* the background goes up by 54.8px */
  * {                            /* body and img */
    margin: 235 35%45;           /* body: 120 × 20px, the base */
    * {                          /* img */
      margin: -83%10;            /* 99.6px higher than body */
      padding: 50                /* 100 × 100px, the column */
```

## How it works

### 1. Three boxes

The browser adds html, head and body. The `<img>` tag opens body, and the `<style>` tag comes after it, in body too. head and style are not displayed. Three boxes are left.

Each nested `*` goes one level deeper. The first one matches everything, the second one leaves html out, the third one leaves body out too. The page has no doctype, so it is in quirks mode: a margin or a padding without a unit is in pixels, and html and body fill the height they are given.

- html is 400 × 300px, the whole canvas.
- body has side margins of 35% of 400px, so 140px. It is 400 − 2 × 140 = 120px wide, and 300 − 235 − 45 = 20px high.
- img has no `src`, so it has no content. Its padding makes it 100 × 100px. With 10px on each side, it fills the 120px of body exactly.

A margin in % is counted on the width of the parent, even at the top. For img, 83% of 120px is 99.6px. The margin is negative, so img goes up by that much from the top of body: 235 − 99.6 = 135.4. It stands on the base.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 140 to 260 | 235 to 255 | 120 × 20px |
| img | 150 to 250 | 135.4 to 235.4 | 100 × 100px |

### 2. A tiny ellipse that grows

`2%7q` gives the two radii of the gradient. The first one is 2% of the width of the box: 8px on html. The second one is `7q`. A `q` is a quarter of a millimeter, 0.945px, so this is 6.6px.

The cream goes much further, up to `63.6q`, or 60.1px. A length in a gradient is counted along the horizontal radius. The height follows, in the same proportions: on html, the cream ellipse has radii of 60.1 and 49.7px.

The teal has a position of `0`. A color stop can't come before the previous one, so the browser moves it to 63.6q. The edge is sharp.

### 3. The head goes up

The gradient is centered in html, at (200, 150). `0-58q` moves the background up by 54.8px, and the center goes to y = 95.2. The ellipse goes from y = 45.5 to y = 144.9. The column covers its last 10px, cream on cream.

The background repeats, so a copy starts at y = 245.2. Its own ellipse only begins at y = 345.5, below the canvas. The bottom of the canvas just gets teal.

### 4. The same width, not the same height

The position of the cream, 63.6q, is the same in the three boxes. So are the `7q`. But `2%` gets smaller with the width of the box, and the ellipse gets taller:

| | width of the box | 2% | cream ellipse |
| --- | --- | --- | --- |
| html | 400px | 8px | 120.2 × 99.4px |
| body | 120px | 2.4px | 120.2 × 331.2px |
| img | 100px | 2px | 120.2 × 397.5px |

body is 120px wide, like the ellipse, and only 20px high. The sides of the ellipse are almost vertical there. In my render, no teal is left in body. img is narrower than its ellipse, and its ellipse is almost four times taller than the box: img is all cream too.

The background goes up by 54.8px in these two boxes as well. Copies come in from below, from y = 180.6 in img and from y = 240.2 in body. Every copy is cream all over, so the joins don't show.

### 5. On the target

| | x | y |
| --- | --- | --- |
| head, visible part | 140 to 260 | 45 to 135 |
| column | 150 to 250 | 135 to 235 |
| base | 140 to 260 | 235 to 255 |

The base is exactly as wide as the head.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient paints the three boxes, and the code never says that body and img are cream. With `background:#F3EAD2;` added to the second rule, the same picture takes 140 characters.
- The `%` is what makes this work. With `8px 7q` (123 characters), html doesn't change, but the ellipses of body and img are only 99.4px high too. The column is pinched in the middle, the base gets a small notch on each side, and 1,488 pixels change.
- `2%7q` also sets the shape of the head. With `3%7q` (121 characters too), it is only 66px high and doesn't touch the column any more: 2,812 pixels change. With one radius, `7q` (119 characters), it is a circle, and 1,868 pixels change.
- The head and the base get their width from the same number. With `60q` (119 characters), the ellipse is 113.4px wide. body is still 120px wide, but the teal shows on its sides, and 1,092 pixels change.
- Without `63.6q` (115 characters), there is no room for the cream, and the canvas is all teal: 21,348 pixels change.
- Without `0-58q` (116 characters), the head stays in the middle of the canvas, behind the column, and 7,196 pixels change.
- The copies are useful. With `no-repeat` (131 characters), the base is gone, the column is cut, the canvas is white from y = 245, and 28,868 pixels change.
- `-83%10` needs no space, thanks to the `%`. With `-100 10`, the same picture takes 122 characters. With `10` alone (117 characters), img stays inside body, which becomes 120px high, and 16,742 pixels change.
- `35%45` saves a space in the same way. With `140 45`, the same picture takes 122 characters.
- `<img>` is inline, so its top margin stays inside body. With `<p>` (119 characters), the margin goes out through the top of body, which then starts at y = 135.4 and is 219px high. 6,552 pixels change.
- The padding gives img its size. With `width:100;height:100` (131 characters), Chrome also draws the gray frame of a missing image, and 396 pixels change.
- The rules are nested. With `body{` and `img{` side by side after the first rule, the same picture takes 126 characters.
- `-58q` is one character shorter than `-55px`, which changes 168 pixels.
- No space after a `)` or before a minus sign. With `) 0-58q` or `0 -58q`, the same picture takes 122 characters.
- With `px` on the margins and the padding, the same picture takes 129 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 132 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its teal is mostly `#63a4a0`, and its cream `#f2ebd1`. To compare, I give each pixel the closer of the two colors. In my Chrome (version 159 when this was written), 86 pixels then differ from the target. All of them are on the edge of the head, less than 1px away from the ellipse. The column and the base are identical.

The page has no text, and the default font changes nothing: with a 30px monospace font on html, I get the same picture. The page does not scroll.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 14,398 pixels change. Adding `px` is not enough: body is 18px high, the column starts at y = 248.6, below the top of the base, and 14,476 pixels change. The CSS Battle judge gives the official code a 100% match.
