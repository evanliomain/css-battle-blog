---
title: "One margin makes a band, then a square: a diamond eye in 98 characters"
ref: 2025-01-21
permalink: /2025/01/21/one-margin-makes-a-band-then-a-square/
description: "How one margin and one outline, read with two fonts, draw the band and the diamonds of the January 21, 2025 CSS Battle target."
target: /assets/targets/2025-01-21.png
target_url: https://cssbattle.dev/play/dJMnJn8VcxOjpGcJJ97c
colors: ["#2f5a76", "#bfe33a"]
player: beo
chars: 98
score: 757.19
match: 100
code: |
  <style>*{outline:solid+5.7em#2F5A76;margin:5em.43lh;*{background:#BFE33A;rotate:45deg;font:44%/52'
---

The January 21 target shows a lime green band on a slate blue background. A thick hollow diamond, in the color of the background, cuts the band in the middle, and a lime green diamond sits at its center. It looks like an eye. Beo writes one margin and one outline, for html and for body. body has another font, so the same margin leaves a wide band on html, and almost a square on body. The lime green is not a shape: it is the canvas, seen through two empty boxes.

Use **Teaching colors** to tell the two outlines apart, and **Wide view** to see how far the one of html goes.

{% include animations/2025-01-21.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html, and body too */
  outline: solid+5.7em#2F5A76;   /* 91px on html, 40px on body */
  margin: 5em.43lh;              /* 80px and 7.74px, then 35.2px and 157.22px */
  * {                            /* body */
    background: #BFE33A;         /* goes to the whole canvas */
    rotate: 45deg;
    font: 44%/52'                /* a small em, a huge lh */
```

## How it works

### 1. The lime green is the canvas

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left. The outer `*` matches both. The nested `*` only matches what is inside html, so body.

html has no background. In that case, the background of body goes to the whole canvas, and body doesn't paint it on its own box. Without the outline, my render is a plain lime green picture.

To check, I gave html a white background. The band turns white, but the diamond at the center stays lime green: body gets its background back.

### 2. The blue around the band is an outline

The blue looks like the background, but it is painted on top. It is the outline of html. An outline is drawn around the box and takes no room.

On html, an em is 16px. `5.7em` is 91.2px, and Chrome keeps whole pixels: 91px. The room to cover is 80px at the top and at the bottom, and less than 8px on the sides. So the outline goes past the canvas everywhere. The band is html itself: an empty box, through which the canvas shows.

### 3. One margin, two shapes

`margin:5em.43lh` has two values: the first for the top and bottom, the second for the sides. `em` is the font size, and `lh` is the height of a line of text. Both depend on the box.

`font:44%/52'` gives body a font size of 44% of 16, so 7.04px, and a line height of 52 times that size, so 366.08px. The `em` gets smaller, and the `lh` gets about twenty times bigger. This is what I measure:

| | html | body, before the turn |
| --- | --- | --- |
| 1em | 16px | 7.04px |
| 1lh | 18px | 366.08px |
| top and bottom margins, `5em` | 80px | 35.2px |
| side margins, `.43lh` | 7.74px | 157.22px |
| outline, `5.7em` | 91px | 40px |
| size | 384.53 × 140px | 70.09 × 69.63px |

(0.43 × 366.08 makes 157.41px, but my Chrome gives 157.22px.)

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 80 = 140px. body fills html in the same way: 140 − 2 × 35.2 = 69.6px. In width, 384.53 − 2 × 157.22 makes 70.09px. The band has become almost a square.

### 4. The square turns

`rotate:45deg` turns body around its center, which is also the center of the canvas, (200, 150). The outline turns with it.

- The box of body is see-through. It shows the canvas: this is the lime green diamond. Its diagonal is 98.8px.
- The outline is the hollow diamond, 40px thick. It is painted over the band, which it cuts in two.

From one tip to the other, the outline is 211.9px high. The band is only 140px high. The top and bottom tips go past it, over the outline of html. They are blue on blue, so they can't be seen. With a red outline on body, they show.

### 5. Against the target

At y = 150, the middle of the band, I get:

| | computed | on the target |
| --- | --- | --- |
| band | x = 7.73 to 392.27 | x = 8 to 392 |
| hollow diamond | x = 94.03 to 305.97 | x = 94 to 306 |
| diamond at the center | x = 150.6 to 249.4 | x = 151 to 249 |

The band goes from y = 80 to y = 220 on both sides.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One margin is enough for two boxes. With `margin:80 8` on both, `margin:35 157` on body, and no more `/52`, the code takes 105 characters. 1,123 pixels change, all of them less than 1px away from the slanted edges.
- The side margins need the `lh`. With `.5em` in its place (97 characters), the side margins of body are only 3.52px. body is a strip 377px wide, which becomes a slanted band, and 14,206 pixels change.
- The top and bottom margins need the `em`. With `80px` in place of `5em` (99 characters), body has no height left, and 14,795 pixels change.
- `5.7em` has one job per box: at least 80px on html, and 40px on body. Written as `5em`, with `outline-width:40px` for body, the same picture takes 115 characters.
- The decimal is there for body. With `6em` (96 characters), its outline is 42px thick, and 1,677 pixels change. With `5em` (96 characters too), it is 35px thick, and 2,942 pixels change.
- `/52` sets the width of body. With `/51` (98 characters too), 2,200 pixels change. Without it (95 characters), a line of body is 8px high, body is a long strip, and 14,079 pixels change.
- `font` needs a font name. The lone `'` opens an empty string, and the end of the file closes it. With a letter, `52 a`, the same picture takes 99 characters. Without any name (97 characters), the browser ignores the whole `font`: body keeps the big margins and the 91px outline, and 22,274 pixels change.
- `font` sets the size and the line height together. With `font-size` and `line-height`, the same picture takes 114 characters.
- The `+` before `5.7em` is just a plus sign. A space in its place gives the same picture, in 98 characters too.
- `5em.43lh` needs no space: a unit can't contain a dot, so it stops there. With the space, the same picture takes 99 characters. It is the same count with a space before the `#` of the outline.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 100 characters.
- `rotate` is a property of its own. With `transform:rotate(45deg)`, the same picture takes 109 characters. Without any turn (85 characters), body stays straight, and 7,357 pixels change.
- Nothing is closed at the end. With `'}}</style>` instead of the last apostrophe, the same picture takes 108 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,141 pixels differ from the target. All of them are less than 1px away from the slanted edges, and for 573 of them, the difference is at most 8 levels out of 255. The straight edges of the band are identical.

`lh` depends on the default font on html. A line is 18px high there with Times, my default font, and also with Arial or Helvetica. With Georgia or Verdana, it is 19px: the side margins of html are 8.17px, body is a little narrower, and 1,390 pixels change.

The page must have no doctype. The margins have units, so they still work with one, but the boxes no longer fill the height: html is only 35px high and body 0px, and 60,436 pixels change. With `height:140px` on html and `height:69.625px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
