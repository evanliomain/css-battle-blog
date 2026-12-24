---
title: "Only the image keeps its shadows level: three columns on a base in 167 characters"
ref: 2025-11-01
permalink: /2025/11/01/only-the-image-keeps-its-shadows-level/
description: "How one list of three shadows on html, body and an empty img, and a font size of 0, draw the base and the three columns of the November 1, 2025 CSS Battle target."
target: /assets/targets/2025-11-01.png
target_url: https://cssbattle.dev/play/96tU27l7tvqLGeORRmq8
colors: ["#243d83", "#f0cd48"]
player: eguiluz
chars: 167
score: 681.43
match: 100
code: |
  <img><style>*{background:#243d83;margin:210 40 50;color:F0CD48;box-shadow:inset 0 2in,122Q 15ch,-122Q 15ch;*{margin:-160 140 160;*{margin:0 5-200;padding:80 15;font:0"
---

The November 1 target shows three yellow columns on a wide base, on a navy blue background. The two side columns are wider at the foot, and the middle one is wider at the top. David Eguiluz gives the same three shadows to html, to body and to an image with no source. One shadow fills each box, and the two others copy it to the left and to the right, 120px lower. On the image, a font size of 0 turns those 120px into 0.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see the two shadows that fall below the canvas.

{% include animations/2025-11-01.html lang=page.lang %}

## The code, spaced out

```css
<img>                           /* no source: only a box to fill */
<style>
* {                             /* html, body and img */
  background: #243d83;          /* the canvas */
  margin: 210 40 50;            /* html: 320 × 40px */
  color: F0CD48;                /* the color of all the shadows */
  box-shadow:
    inset 0 2in,                /* 192px: fills the box */
    122Q 15ch,                  /* a copy to the right, 115.28px away */
    -122Q 15ch;                 /* a copy to the left */
  * {                           /* body and img */
    margin: -160 140 160;       /* body: 40 × 40px, 160px higher */
    * {                         /* img */
      margin: 0 5-200;          /* centered, and takes no height */
      padding: 80 15;           /* 30 × 160px */
      font: 0"                  /* 1ch = 0 */
```

## How it works

### 1. Three boxes, one inside the other

The browser adds html, head and body, and puts the image in body. head and style are not displayed. The nested rules aim one level deeper each time: `*` matches everything, `* *` everything but html, and `* * *` matches img, not body. Here is what I measure in my Chrome:

| | x | y | size |
| --- | --- | --- | --- |
| html | 40 to 360 | 210 to 250 | 320 × 40px |
| body | 180 to 220 | 50 to 90 | 40 × 40px |
| img | 185 to 215 | 50 to 210 | 30 × 160px |

The page has no doctype, so it is in quirks mode. There, html and body fill the height they are given, minus their margins. For html, 300 − 210 − 50 = 40px. For body, the two vertical margins cancel out: 40 + 160 − 160 = 40px, but the box is 160px higher.

### 2. The inset shadow fills the boxes

An inset shadow with no blur, moved down by some distance, covers that height from the top edge of the box. `2in` is 192px. The tallest box is img, with 160px, so the shadow fills all three boxes. The navy background of body and img never shows. The one of html spreads to the whole canvas.

The shadows have no color of their own, so they take the one of the text: `F0CD48`, written once.

This gives the base (html), the head of the middle column (body) and the middle column itself (img).

### 3. Two copies, 120px lower

The two other shadows are outside the box. They have its size, and they are 122Q = 115.28px away on each side. `15ch` is fifteen times the width of a 0. On html and body, a 0 is 8px wide in my Chrome, so the copies are 120px lower.

- For body, they go from y = 170 to y = 210. These are the two feet, and they stand on the base.
- For html, they go from y = 330 to y = 370. The canvas stops at 300, so they never show.

### 4. An image that takes no room

The image has no source and no alternative text. Its box has no content, and the padding makes its size: 2 × 15 = 30px by 2 × 80 = 160px. The 5px on the left center it in the 40px of body.

It is four times as tall as body. The bottom margin of -200px keeps it from pushing: 160 − 200 is below 0. Without this margin, body and html both grow to 160px.

### 5. With no font size, no drop

img gets the same two copies. 120px lower, they would go from y = 170 to y = 330. But `font:0"` sets the font size to 0. A 0 has no width any more, and `15ch` is worth 0. The copies stay level with img, from y = 50 to y = 210. These are the two side columns.

`2in` and `122Q` do not depend on the font. The fill and the distance on the sides stay the same.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| base | 40 to 360 | 210 to 250 | 320 × 40px |
| head of the middle column | 180 to 220 | 50 to 90 | 40 × 40px |
| middle column | 185 to 215 | 90 to 210 | 30 × 120px |
| side columns | 70 to 100, 300 to 330 | 50 to 170 | 30 × 120px each |
| feet | 65 to 105, 295 to 335 | 170 to 210 | 40 × 40px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows serves three boxes. Without `font:0"` (159 characters), the copies of img are 120px too low, and 10,622 pixels change.
- The unit does the work. With `120px` in place of `15ch` (169 characters), the font no longer matters, and the same 10,622 pixels change.
- The fill needs the opposite: a unit that does not follow the font. With `12em` in place of `2in` (168 characters), it is still 192px on html and body, but 0 on img. The middle column loses its fill, and 4,800 pixels change.
- `1in` (167 characters too) is only 96px. It fills html and body, but not the last 64px of img: 1,920 pixels change. Without the inset shadow (155 characters), only the copies are left, and 18,000 pixels change.
- `font:0"` opens a string that nothing closes: the end of the file does it. With the second quote, the same picture takes 168 characters. With `font-size:0`, it takes 171.
- `color:F0CD48` is written once for three shadows. With the color in each shadow, the same picture takes 175 characters.
- In quirks mode, `color` accepts a color without its `#`. With it, the same picture takes 168 characters. `background` does not accept it: without the `#` (166 characters), the canvas is white, and 91,922 pixels change.
- The rules are nested. Written side by side, with `* *{` and `img{`, the same picture takes 171 characters.
- `<p>` is shorter than `<img>`, but it does not act the same way. With it (165 characters), body is 240px high, and 5,700 pixels change.
- Without the -200 (163 characters), body and html are 160px high, and 17,284 pixels change.
- Without the third value of `margin:-160 140 160` (163 characters), body is 360px high, and 5,704 pixels change.
- No space in `5-200`: the minus sign is enough to start a new value. With a space, the same picture takes 168 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 188 characters.
- Nothing is closed at the end. With the quote, the three braces and `</style>`, the same picture takes 179 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 720 pixels differ from the target. All of them are on the vertical edges of the side columns and of their feet. `122Q` is 115.28px, and these edges fall between two pixels. With `115px` in place of `122Q` (169 characters), no pixel differs.

The page must have no doctype. With one, the sizes without a unit are ignored, and 52,792 pixels change. Adding `px` is not enough: html and body are only 18px high, the shadows are black, and 30,008 pixels change. The CSS Battle judge gives the official code a 100% match.
