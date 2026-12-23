---
title: "Three borders, one 7em: a pixel diamond in 96 characters"
ref: 2026-03-10
permalink: /2026/03/10/three-borders-one-7em/
description: "How one dashed border, given to html, body and h1 at three font sizes, leaves a white pixel diamond on blue: the March 10, 2026 CSS Battle target."
target: /assets/targets/2026-03-10.png
target_url: https://cssbattle.dev/play/1cMzN7xLDRYLfZQf5QBh
colors: ["#243d83"]
player: selenit
chars: 96
score: 760.21
match: 100
code: |
  <h1>.<style>*{border:dashed 7em#243D83;margin:-52-2;+*{margin:-10;*{margin:-70-150}font:36%/8.7'
---

The March 10 target shows a white pixel diamond in the middle of a navy blue background, with a square tip on each side. Ilya Streltsyn never draws the diamond. The code writes one dashed border, `7em` thick, and gives it to html, body and h1. Each box has its own font size, so each border has its own thickness and its own dashes. The diamond is what the three borders leave white.

Use **Wide view** to see the boxes that go past the canvas, and **Teaching colors** to tell the three borders apart.

{% include animations/2026-03-10.html lang=page.lang %}

## The code, spaced out

```css
<h1>.                              /* a box inside body, with one character */
<style>
* {                                /* html, body, h1 */
  border: dashed 7em #243D83;      /* 112px, 40px, 80px */
  margin: -52 -2;                  /* only html keeps it */
  + * {                            /* body, which comes after head */
    margin: -10;
    * {                            /* h1 */
      margin: -70 -150
    }
    font: 36%/8.7 '                /* back in body: font size and line height */
```

## How it works

### 1. Who gets what

The browser adds html, `<head>` and body around the code. `<head>` and `<style>` also match some of the selectors, but they are not displayed.

- `*` matches html, body and h1. All three get the border.
- `+*`, inside it, is `*+*`: an element right after a sibling. body comes after `<head>`, so it matches. h1 is the first child of body, so it doesn't.
- The last `*` is `*+* *`: what is inside body. That is h1.

A `*` weighs nothing, so these selectors all have the same weight. The last rule wins: `-10` replaces `-52-2` on body, and `-70-150` replaces it on h1.

The `}` closes the rule of h1. So `font` belongs to the rule of body, and h1 only inherits from it.

### 2. One 7em, three thicknesses

An em is the font size of the element. The three boxes don't have the same one:

| | Font size | `7em` | Border drawn |
| --- | --- | --- | --- |
| html | 16px, the default | 112px | 112px |
| body | 36% of 16px: 5.76px | 40.32px | 40px |
| h1 | twice the one of body: 11.52px | 80.64px | 80px |

The code never says that h1 is twice as large. It is the browser's default style for `<h1>`. The decimals disappear because Chrome rounds the thickness of a border down to a whole pixel.

### 3. html: a solid frame

CSS Battle pages have no doctype. A plain number then counts as px in `margin`, and html fills the height of the page. With margins of −52px and −2px, html is 300 + 2 × 52 = 404px high and 400 + 2 × 2 = 404px wide. It is a square.

In Chrome, a dash this thick is twice as long as the border is thick: here, 224px. Two of them don't fit on 404px, so the four sides are solid. The border leaves a square window of 180px, from x = 110 to 290 and from y = 60 to 240.

### 4. body: two dashes per side

body starts from the window of html, and its margins of −10px push it out by 10px on each side. It is 200 × 200px, from (100, 50) to (300, 250).

Its dashes are 80px long. Each side holds two of them, one at each end, with a gap of 40px in the middle. The dashes meet at the corners, so body draws four L shapes.

### 5. h1: two brackets

h1 starts from the content of body, a square of 120px, from (140, 90) to (260, 210). Its side margins of −150px make it 420px wide, from x = −10 to 410. Its top margin of −70px moves its top edge up to y = 20.

Its dashes are 160px long. At the top and at the bottom, two dashes leave a gap of 100px. The left and right sides are 260px high, too short for two dashes: they are solid. So h1 draws two brackets, open toward the middle.

### 6. A dot for the height

A negative margin makes a box wider, but not higher when its height comes from its content. The height of h1 is therefore its two borders, plus its text: a single dot.

`/8.7` is the line height: 8.7 times the font size. h1 inherits the number 8.7, not a length, so it applies it to its own font: 8.7 × 11.52 = 100.2px. h1 is 260.2px high, from y = 20 to y = 280. It is centered on the canvas.

### 7. What stays white

A pixel is white when none of the three borders covers it. From top to center:

| Rows | White width | What sets it |
| --- | --- | --- |
| 60 to 90 | 40px | the gap between the dashes of body |
| 90 to 100 | 100px | the gap between the dashes of h1 |
| 100 to 130 | 120px | the inside of the border of body |
| 130 to 170 | 180px | the window of html, through the side gaps of body |

The three boxes are centered, so the bottom half is the same, upside down.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The `em` lets one border do the work of three. With pixels, body needs `border-width:40` and h1 needs `border-width:80`: the same picture takes 130 characters.
- `<h1>` brings the double font. With `<p>` (95 characters), the font of the box is the one of body, its border is only 40px thick, and 5,246 pixels change.
- The dot gives h1 its height. Without it (95 characters), h1 is only 160px high, and 4,204 pixels change.
- `font` sets the size and the line height at once. With `font-size:36%;line-height:8.7`, the same picture takes 112 characters.
- `font` needs a font name. A lone `'` opens a string, and the end of the code closes it, empty. With a name, `font:36%/8.7 a`, the space comes back and the same picture takes 97 characters.
- That is why `font` comes last. Written before the rule of h1, its string has to be closed: with `font:36%/8.7'';*{margin:-70-150`, the same picture takes 97 characters.
- The `}` before `font` can't be a `;`. The length is the same, but the font would go to h1 and no longer to body, whose border would be 112px thick: 18,806 pixels change.
- `+*{` is two characters shorter than `body{`, which gives the same picture in 98 characters. Without the `+` (95 characters), h1 gets the 36% too, on top of the one of body. Its border is only 14px thick, and 930 pixels change.
- The dashes make the steps. With `solid` (95 characters), only a white rectangle of 120 × 100px is left, and 6,800 pixels change.
- No space is needed before a `#` or a minus sign. With `7em #243D83`, `-52 -2` and `-70 -150`, the same picture takes 99 characters.
- The margins need no unit. With `-52px -2px`, `-10px` and `-70px -150px`, the same picture takes 108 characters. With `<!DOCTYPE html>` in front of the official code, 34,940 pixels change.
- The end of the code closes everything. With `''}}</style>`, the same picture takes 107 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the diamond is exactly the one of the target. Only the dot is extra: it shows as a tiny black mark on the blue, on the left, around (72, 153), and 8 pixels are not identical to the target. When I make the text transparent, no pixel differs. The CSS Battle judge gives the official code a 100% match.
