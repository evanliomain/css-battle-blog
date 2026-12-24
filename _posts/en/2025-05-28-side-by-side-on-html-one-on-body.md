---
title: "Side by side on html, one on top of the other on body: three blocks in 125 characters"
ref: 2025-05-28
permalink: /2025/05/28/side-by-side-on-html-one-on-body/
description: "How the same five shadows on html and body, and a font size of 0, draw the three stepped blocks of the May 28, 2025 CSS Battle target."
target: /assets/targets/2025-05-28.png
target_url: https://cssbattle.dev/play/qGccN77CCxzVGWGbzh0Q
colors: ["#6592cf", "#eeb850"]
player: gunnar
chars: 125
score: 721.52
match: 100
code: |
  <style>*{color:EEB850;margin:-82 165 302;box-shadow:0 97q,-6.9ch 2in,6.9ch 2in,0 309q,0 0 0 99em#6592CF;*{margin:5-55;font:0'
---

The May 28 target shows three yellow-orange blocks stacked in a column on a blue background. In the top and bottom ones, the center sticks out a little at the top and at the bottom. In the middle one, it is the center that is a little shorter. Gunnar Bittersmann gives the same five shadows to html and to body, and parks both boxes above the canvas. A font size of 0 on body then moves two of its shadows together and removes a third one.

Use **Teaching colors** to tell the copies of html from the ones of body, and **Wide view** to see the two boxes above the canvas.

{% include animations/2025-05-28.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body too */
  color: EEB850;                /* the yellow-orange, without its # */
  margin: -82 165 302;          /* html: 70 × 80px, above the canvas */
  box-shadow:
    0 97q,                      /* 91.7px down: top block */
    -6.9ch 2in,                 /* 55.2px to the left, or 0 on body */
    6.9ch 2in,                  /* 55.2px to the right, or 0 on body */
    0 309q,                     /* 292px down: bottom block */
    0 0 0 99em#6592CF;          /* the background, or nothing on body */
  * {                           /* body */
    margin: 5-55;               /* 180 × 70px */
    font: 0'                    /* font size 0, so ch and em are 0 */
```

## How it works

### 1. Two boxes above the canvas

The browser adds html, head and body, and puts the style tag in head. Neither head nor `<style>` is displayed. Two boxes are left: html and body.

`*` matches both of them. The `*` inside the rule only matches what is inside html, so body. body gets the color and the shadows of html, with its own margins and its own font.

165px on each side leave 400 − 2 × 165 = 70px for the width of html. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 + 82 − 302 = 80px. With -82px at the top, the box ends 2px above the canvas.

`5-55` reads as two values, 5 and -55. body gets 5px at the top and at the bottom, and -55px on the sides. In quirks mode, it fills the height of html too. So it is 70 + 2 × 55 = 180px wide and 80 − 2 × 5 = 70px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 165 to 235 | -82 to -2 | 70 × 80px |
| body | 110 to 290 | -77 to -7 | 180 × 70px |

### 2. Four yellow copies of html

The first four shadows have no blur and no spread. Each one is an exact copy of the box. They have no color either, so they take the one of the text, `color:EEB850`.

- `0 97q` goes 91.7px down. A `q` is a quarter of a millimeter, 0.945px.
- `-6.9ch 2in` and `6.9ch 2in` go 192px down, and 55.2px to the left and to the right. On html, the font size is 16px, and in my Chrome a 0 is 8px wide: 6.9 × 8 = 55.2px.
- `0 309q` goes 292px down.

This gives one copy at the top, two side by side in the middle, and one at the bottom.

### 3. The fifth shadow is the background

`0 0 0 99em#6592CF` doesn't move. It has a spread of 99 × 16 = 1584px on each side, which is enough to paint the whole canvas in blue.

It is the last one in the list, and the first shadow of a list is painted on top. So the blue goes under the four yellow copies.

A shadow is not painted under its own box, and html has no background. This is one reason to keep the box off the canvas. With html moved down by 100px, `margin:18 165 202`, a white hole of 70 × 80px shows up.

### 4. A font size of 0 on body

`font:0'` gives body a font size of 0. The font shorthand also needs a family name, and the quote opens one that is never closed. With this font, `1ch` and `1em` are both 0. The same five shadows now give something else:

| | on html | on body |
| --- | --- | --- |
| `0 97q` | 91.7px down | 91.7px down |
| `-6.9ch 2in` | 55.2px left, 192px down | 192px down |
| `6.9ch 2in` | 55.2px right, 192px down | 192px down |
| `0 309q` | 292px down | 292px down |
| `0 0 0 99em` | 1584px of spread | no spread |

The two middle copies of body land in the same place, in the center. The blue one stays the size of its box, above the canvas.

That last point matters. The shadows of body are painted over the ones of html. If body kept its 16px font, its blue would cover the four copies of html, and its middle block would be 180 + 2 × 55.2 = 290.4px wide.

### 5. Three blocks

The copies of body are 180 × 70px and the ones of html 70 × 80px. They share the same center line, so html sticks out by 5px at the top and at the bottom.

At the top and at the bottom of the canvas, there is one copy of html, in the center of the block. In the middle, there are two, one at each end. They leave 180 − 2 × 70 = 40px between them, where only the copy of body shows.

On the target, I measure:

| Block | from body | from html |
| --- | --- | --- |
| top | x 110 to 290, y 15 to 85 | x 165 to 235, y 10 to 90 |
| middle | x 110 to 290, y 115 to 185 | x 110 to 180 and 220 to 290, y 110 to 190 |
| bottom | x 110 to 290, y 215 to 285 | x 165 to 235, y 210 to 290 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `font:0'` replaces a second list of shadows. With `box-shadow:0 97q,0 2in,0 309q` written for body in its place, the same picture takes 147 characters.
- Without `font:0'` and its semicolon (117 characters), the blue of body covers the copies of html, the middle block gets too wide, and 11,010 pixels change.
- The quote is needed. With `font:0` (124 characters), the declaration is ignored, and the same 11,010 pixels change. `font:0 a` gives the same picture in 126 characters, and `font-size:0` in 129.
- The middle shadows need a unit that follows the font. With `55px` in place of `6.9ch` (123 characters), they don't meet in the center on body, and 7,740 pixels change. With `3.45em`, the same picture takes 127 characters.
- The decimal of `6.9ch` counts. With `7ch` (121 characters), the ends of the middle block go 1px too far on each side where html draws them, and 180 pixels change.
- The spread needs such a unit too. With `4in` (124 characters), it is still there on body: the copies of html are hidden, and 3,240 pixels change.
- `9em` (124 characters) is only 144px. The blue only covers a part of the canvas, and 47,614 pixels change.
- The blue has to be last. Written first (125 characters too), it covers the copies of html, and 3,240 pixels change.
- The blue shadow is one character shorter than `background:#6592CF`, which gives the same picture in 126 characters.
- The third value of `margin:-82 165 302` sets the height. With `-82 165` (121 characters), html is 464px high. It crosses the whole canvas and leaves a white hole there, and 33,540 pixels change.
- `color` feeds four shadows. With `#EEB850` written in each of them instead, the same picture takes 140 characters.
- In `color`, quirks mode accepts the value without its `#`. With the `#`, the same picture takes 126 characters. In `box-shadow`, the `#` can't go. With a space in its place (125 characters too), the whole declaration is ignored, and the canvas is white.
- `2in` is two characters shorter than `192px`, and it is written twice. With `192px`, the same picture takes 129 characters.
- `97q` and `309q` are one character shorter than `92px` and `292px`. With `92px` (126 characters), the top block moves by less than 0.4px, and 430 pixels change slightly.
- `5-55` needs no space before the minus sign, and `99em#6592CF` none before the `#`. With either one, the same picture takes 126 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 136 characters.
- The rules are nested. With the second one written after the first, `}*>*{`, the same picture takes 127 characters.
- Nothing is closed at the end. With `'}}</style>` in place of the last quote, the same picture takes 135 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,110 pixels differ from the target. All of them are on the edges of the blocks. `97q`, `309q` and `6.9ch` don't fall on whole pixels, so Chrome mixes the two colors along these edges, which are less than 0.4px away from the ones of the target. With `92px`, `292px` and `55px` for html, and `0 92px,0 2in,0 292px` for body, no pixel differs. The animation shows the shapes where the target has them.

The page must have no doctype. With one, the margins without a unit are ignored, and so is the color without a `#`. Two black bars cross a blue page, with a third one at the bottom and a white one at the top, and 54,720 pixels change. Adding `px` and the `#` is not enough: html is only 5px high and body has no height, and 39,710 pixels change. With heights of 80px and 70px added as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
