---
title: "Almost triple, twice: a frame crossed by a bar in 88 characters"
ref: 2025-01-04
permalink: /2025/01/04/almost-triple-twice/
description: "How one margin of -99% and one border, shared by body and an empty h2, draw the frame and the bar of the January 4, 2025 CSS Battle target."
target: /assets/targets/2025-01-04.png
target_url: https://cssbattle.dev/play/2qqET9WUPbSrnYx4fBjg
colors: ["#2f5a77", "#f3ac3c"]
player: jrojko
chars: 88
score: 772.9
match: 100
code: |
  <h2><style>*{margin:-30 173;*{margin:65-99%;background:#2F5A77;border:solid 2.5ch#F3AC3C
---

The January 4 target shows an orange frame on a slate blue background. The frame is taller than it is wide, and a long plain orange bar crosses it in the middle. Juraj Rojko writes one rule for the two shapes. body is the frame, and an empty h2 inside it is the bar. Both have a margin of -99% on the sides, which makes each box almost three times as wide as the space it is given. All it takes is an html of the right width to start with: 54px.

**Wide view** shows html go past the top and the bottom of the canvas. **Teaching colors** tell the three boxes apart.

{% include animations/2025-01-04.html lang=page.lang %}

## The code, spaced out

```css
<h2>                              /* body > h2, empty: the bar */
<style>
* {                               /* html, in the end */
  margin: -30 173;                /* 54 × 360px */
  * {                             /* body and h2 */
    margin: 65 -99%;              /* almost three times as wide */
    background: #2F5A77;          /* goes to the whole canvas */
    border: solid 2.5ch#F3AC3C    /* 20px on body, 30px on the h2 */
```

## How it works

### 1. Three boxes, one inside the other

The browser adds html, head and body. The `<style>` tag ends up inside the h2. head and style are not displayed, so three boxes are left: html, body and the h2.

The first `*` matches all of them. The nested one matches what is inside another element: body and the h2, but not html. It is more specific, so its margin wins there. This is what Chrome computes:

| | font | margin | border | background |
| --- | --- | --- | --- | --- |
| html | 16px | -30px 173px | none | none |
| body | 16px | 65px -53.45px | 20px | yes |
| h2 | 24px, bold | 65px -119.69px | 30px | yes |

And this is where the boxes are:

| | x | y | size |
| --- | --- | --- | --- |
| html | 173 to 227 | -30 to 330 | 54 × 360px |
| body | 119.55 to 280.45 | 35 to 265 | 160.9 × 230px |
| h2 | 19.86 to 380.14 | 120 to 180 | 360.3 × 60px |

### 2. Almost triple, a first time

A margin in percent is measured on the width of the parent. With -99% on each side, a box gets the width of its parent, plus 99% of it on the left, plus 99% of it on the right. That is 2.98 times the width.

html is 400 − 2 × 173 = 54px wide. So body is 54 × 2.98 = 160.9px wide. The frame of the target is 160px wide.

### 3. Almost triple, a second time

The border of body takes 20px on each side. Between them, 160.9 − 40 = 120.9px are left for the h2.

The h2 has the same margin, but it starts from this larger width: 120.9 × 2.98 = 360.3px. The bar of the target is 360px wide.

The same -99% is 53px on body and 120px on the h2. With an exact triple, it would be -100%, and html would have to be 53.33px wide. I tried it, with `-30 173.33` and `65-100%`: it gives the same picture, but it is longer. With one percent less, and html slightly wider, the edges are at most half a pixel away. Chrome paints them on whole pixels: x = 120 and 280 for the frame, x = 20 and 380 for the bar.

### 4. One border, two thicknesses

`1ch` is the width of a 0. In body, the font is 16px and a 0 is 8px wide in my Chrome: `2.5ch` is 20px.

The browser gives an h2 a font of 1.5em, so 24px. Its 0 is 12px wide, and `2.5ch` is 30px. The bold text plays no part: with `font-weight:400` on the h2, no pixel changes.

The h2 is empty, so its content is 0px high. Its top border and its bottom border touch: 30 + 30 = 60px. It is a plain bar.

### 5. The heights add up to 360px

The margin of 65px is also used on both boxes. From top to bottom, inside html:

| | height | y |
| --- | --- | --- |
| margin of body | 65px | -30 to 35 |
| border of body | 20px | 35 to 55 |
| margin of the h2 | 65px | 55 to 120 |
| h2 | 60px | 120 to 180 |
| margin of the h2 | 65px | 180 to 245 |
| border of body | 20px | 245 to 265 |
| margin of body | 65px | 265 to 330 |

The total is 360px, 60px more than the canvas. The -30px of html share the extra between the top and the bottom, and everything is centered. The border of body also keeps its margin and the one of the h2 apart. Without a border between them, the two would merge into one.

### 6. One background for the canvas

html has no background. In that case, the one of body goes to the whole canvas. body no longer paints it itself, but the inside of the frame is the canvas, so it has the same color.

The h2 has the background too, but its borders cover the whole box. With a red background on the h2, no pixel changes.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| frame | 120 to 280 | 35 to 265 |
| inside of the frame | 140 to 260 | 55 to 245 |
| bar | 20 to 380 | 120 to 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The percent gives two margins in one value. In pixels, one value can't suit both boxes: with `65-53` (87 characters), body is fine but the bar is too short, and 8,040 pixels change.
- `-99%` is one character shorter than `-100%`, and it works better with a whole number of pixels for html. With `65-100%` (89 characters), the bar is 366px wide, and 960 pixels change. With `65-98%` (88 characters), it is 354.6px wide, and 360 pixels change.
- `173` has to be exact, because each error is almost tripled twice. With `172` or `174` (88 characters each), 2,880 pixels change.
- The -30px only move the picture. With `0 173` (86 characters), the boxes have the same sizes, but they are 30px too low, and 31,200 pixels change.
- The h2 is there for its font. With `<p>` (87 characters), the bar is 40px high, and 6,400 pixels change. With `<h1>` (88 characters), it is 80px high, it makes the frame 20px higher, and 12,000 pixels change. With `<h3>` (88 characters), it is 46px high, and 4,480 pixels change.
- A p with `font:1.5em a` in a third nested rule gives the same picture, in 102 characters.
- `2.5ch` follows the font. With `20px` (87 characters), the bar is 40px high, and 6,400 pixels change. `1.25em` follows the font too, and it gives the same picture in 89 characters.
- The rules are nested. Written one after the other, with `* *{` for the second one, the same picture takes 90 characters.
- No space before the minus sign of `65-99%`, nor before the `#` of the border. Each of them would cost one character. The `#` of the background is needed: without it (87 characters), the declaration is ignored and the canvas stays white.
- The margins have no unit: quirks mode reads them as pixels. With `px`, `65px -99%` also needs its space, and the same picture takes 95 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 98 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the shapes are exactly in the right place. The only difference is the blue: `#2f5a76` in the target, `#2f5a77` in the code, one level of blue apart. With `#2F5A76` in the code, no pixel differs from the target.

The thickness of the borders depends on the default font, because of `ch`. With Arial on all the elements, the borders are 22px and 33px thick, and 7,040 pixels change.

html ends at y = 330, so the page can scroll by 30px. On a high-density screen, half pixels show: at twice the size, the frame goes from x = 119.5 to x = 280.5.

The page must have no doctype. With one, the margins without a unit are ignored, and 52,064 pixels change. With `px` added, the picture is the same with a doctype. The CSS Battle judge gives the official code a 100% match.
