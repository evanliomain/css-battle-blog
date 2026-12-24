---
title: "The background is a border: an arched visor in 138 characters"
ref: 2025-12-06
permalink: /2025/12/06/the-background-is-a-border/
description: "How one border, 160px thick on html and 50px on body, draws the navy background and the curved band of the December 6, 2025 CSS Battle target."
target: /assets/targets/2025-12-06.png
target_url: https://cssbattle.dev/play/b5L7Ec46bHmIsLhI7v0Z
colors: ["#243d83", "#f0cd48"]
player: selenit
chars: 138
score: 707.36
match: 100
code: |
  <style>*{border:solid 10em#243D83;border-radius:211q;margin:-85-35;*{background:#F0CD48;margin:35-118-290;font:5px a;clip-path:inset(0%8pc
---

The December 6 target shows a yellow square with round corners, in the middle of a navy background. A navy band goes across the square, almost from side to side. Its top and bottom edges both curve upwards, like the visor of a helmet. Ilya Streltsyn draws all the navy with one border, shared by html and body. The one of html is so thick that it becomes the background. The one of body is half a ring, cut on both sides, and it makes the band.

Use **Teaching colors** to tell the two borders apart, and **Wide view** to see how far they go past the canvas.

{% include animations/2025-12-06.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body too */
  border: solid 10em#243D83;    /* 160px on html, 50px on body */
  border-radius: 211q;          /* 199.4px */
  margin: -85-35;               /* html: 470 × 470px */
  * {                           /* body */
    background: #F0CD48;        /* ends up on the whole canvas */
    margin: 35-118-290;         /* body: 386 × 405px */
    font: 5px a;                /* 10em is now 50px */
    clip-path: inset(0%8pc      /* 128px cut from the left and the right */
```

## How it works

### 1. Two boxes, one border

The page only has a `<style>` tag. The browser puts it in head, which is not displayed. Two boxes are left: html, and body inside it.

`*` matches both. The nested `*` matches what is inside html, so body. body gets the border and the radius of the first rule, and its own margin replaces the first one.

| | x | y | size | border |
| --- | --- | --- | --- | --- |
| html | -35 to 435 | -85 to 385 | 470 × 470px | 160px |
| body | 7 to 393 | 110 to 515 | 386 × 405px | 50px |

### 2. The border of html is the background

`margin:-85-35` reads as `-85 -35`: a minus sign is enough to start a new number. Negative margins make html bigger than the canvas. On the sides, 400 + 2 × 35 = 470px. The page has no doctype, so it is in quirks mode, and html also fills the height of the window: 300 + 2 × 85 = 470px.

The font of html is 16px, so `10em` is 160px. The border leaves 470 − 2 × 160 = 150px in each direction: a 150px square hole, from (125, 75) to (275, 225). Everything around it is navy.

### 3. One radius for the outside and the inside

A `q` is a quarter of a millimeter, so `211q` is 199.4px. That is the radius of the outside of html. The inside of the border has a smaller one: 199.4 − 160 = 39.4px. These are the round corners of the yellow square.

The outer curve passes very close to the corners of the canvas. In my Chrome, it misses each of them by 0.9px.

### 4. The yellow comes from body

The hole of html is see-through. When html has no background, the one of body is used for the whole canvas, and body itself no longer paints it. So the yellow is behind html, and it shows through the hole.

### 5. The box of body

`margin:35-118-290` reads as `35 -118 -290`: top, sides, bottom. body starts from the 150px hole of html:

- 35px lower than the top of the hole, at y = 110;
- 150 + 2 × 118 = 386px wide;
- 150 − 35 + 290 = 405px high, because in quirks mode body fills html too.

`font:5px a` is there for the size only, and `a` is just a font name, which the syntax requires. In body, `10em` is now 10 × 5 = 50px.

### 6. Half a ring

Two radii of 199.4px need 398.7px, and body is only 386px wide. The browser then shrinks all the radii in the same way, until they fit: 386 ÷ 2 = 193px. The top of body is a half circle, with its center at (200, 303), just below the canvas.

The border is 50px thick, so its inside has a radius of 193 − 50 = 143px. In the middle, the ring goes from y = 110 to y = 160.

### 7. The sides are cut

Without a clip, the ring crosses the whole square and also hides its left and right edges. `inset(0%8pc)` cuts nothing at the top and at the bottom, and 8pc on the sides. A `pc` is 16px, so that is 128px. body keeps 386 − 2 × 128 = 130px, from x = 135 to x = 265, and 10px of yellow stay visible on each side.

On the target, I measure:

| | x | y | |
| --- | --- | --- | --- |
| yellow square | 125 to 275 | 75 to 225 | 150 × 150px |
| band, in the middle | 200 | 110 to 160 | 50px high |
| band, at both ends | 135 and 265 | 120 to 174 | 54px high |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `10em` gives two thicknesses with a single border. `font:5px a` is shorter than a second width: with `border-width:50` instead, the same picture takes 143 characters.
- Without `font:5px a` (127 characters), the border of body is 160px thick too. The bottom of the band is lost, and 7,755 pixels change.
- The background has to be in the nested rule. In the first rule (138 characters too), html has a background as well. body then paints its own yellow, which comes out below the square, and 10,027 pixels change.
- `211q` is one character shorter than `200px`, which changes 331 pixels. `5cm` is one character shorter than `211q`, but the corners of the square get a radius of 29px, and 1,296 pixels change.
- The third value of `margin:35-118-290` makes body high enough for a half circle. With `35-118` (134 characters), body is only its two borders, 100px high, html gets 20px higher, and 9,646 pixels change.
- The minus signs replace the spaces in both margins. With the spaces, the same picture takes 141 characters.
- `0%8pc` needs no space: the `%` ends the first number. `0 8pc` gives the same picture, in 138 characters too. But the `0` and the `8` can't touch: `08pc` (137 characters) is 8pc on all four sides, the band disappears, and 6,816 pixels change.
- `8pc` is two characters shorter than `128px`: the same picture takes 140 characters with it.
- Without the `clip-path` (116 characters), the band goes across the whole square, and 2,106 pixels change.
- The rule of body is nested. Written after the first one, as `&>*{`, the same picture takes 140 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 151 characters.
- No space before the `#` of the border. With it, the same picture takes 139 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 149 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 629 pixels differ from the target:

- 336 are along the two curves of the band. The curves are at the right height in the middle, but they drop a little more on the sides: at x = 135, the band goes from 121.1 to 175.3 in my render, and from 120.1 to 174 on the target;
- 284 are along the edges of the yellow square, less than 1px away;
- 9 are in the corners of the canvas, where a bit of yellow shows outside the round corners of html.

The page must have no doctype. With one, the margins without a unit are ignored, and 31,775 pixels change. Adding `px` is not enough: html and body no longer fill the height, and 45,510 pixels change. The CSS Battle judge gives the official code a 100% match.
