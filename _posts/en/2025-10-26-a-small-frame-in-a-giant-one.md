---
title: "A small frame in a giant one: a disc in three slices in 119 characters"
ref: 2025-10-26
permalink: /2025/10/26/a-small-frame-in-a-giant-one/
description: "How one border and one line of radii, at two font sizes, draw the three coral slices of the October 26, 2025 CSS Battle target."
target: /assets/targets/2025-10-26.png
target_url: https://cssbattle.dev/play/oq2fo0yqm2f7MEQvOUoX
colors: ["#de6b67", "#3f4869"]
player: gunnar
chars: 119
score: 728.67
match: 100
code: |
  <style>*{background:#DE6B67;border:9em solid#3F4869;margin:-139-49;border-radius:16lh/18em;*{margin:70-40;font:28%/54%'
---

The October 26 target shows a coral disc cut into three slices, on a slate blue background. The slices are pulled apart, one above the other, and two slits show between them. Gunnar Bittersmann gives the same border to html and to body. On html, it is a giant frame that hides everything around the shape. On body, the text is much smaller, so the border is too: it makes the two slits.

Use **Teaching colors** to tell the two borders apart, and **Wide view** to see how far html goes past the canvas.

{% include animations/2025-10-26.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {
  background: #DE6B67;          /* the three slices */
  border: 9em solid#3F4869;     /* html: 144px, body: 40px */
  margin: -139 -49;             /* html: 498 × 578px */
  border-radius: 16lh/18em;     /* html: a circle, body: an ellipse */
  * {                           /* body */
    margin: 70 -40;             /* 290 × 150px */
    font: 28%/54% '             /* 1em = 4.48px, 1lh = 3.24px */
```

## How it works

### 1. The target is one disc

I measured the three bands. Each one is 70px high, and the two slits are 40px high. 3 × 70 = 210px, the diameter of a disc with a radius of 105px. The middle band follows the edge of that disc, centered at (200, 150), to within 0.6px. The two others are its top and bottom slices, moved 40px up and 40px down.

| | y | widest |
| --- | --- | --- |
| top slice | 5 to 75 | 101 to 299 |
| middle slice | 115 to 185 | 95 to 305 |
| bottom slice | 225 to 295 | 101 to 299 |

### 2. html is a giant frame

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. The margins are negative, so html grows:

- width: 400 + 2 × 49 = 498px;
- height: 300 + 2 × 139 = 578px.

The text of html is 16px, so `9em` is 144px. Inside the border, 498 − 2 × 144 = 210px are left for the width, and 578 − 2 × 144 = 290px for the height. This opening goes from x = 95 to x = 305, and from y = 5 to y = 295.

### 3. Radii that are too big

On html, `16lh` and `18em` are both 288px in my Chrome: a line is 18px high there. Two corners side by side would need 576px, and html is only 498px wide. The browser then shrinks all the radii by the same ratio: 288 × 498 / 576 = 249px.

The border takes 144px of that. Inside the frame, the radius is 249 − 144 = 105px, half the width of the opening. Its top and its bottom are half circles.

The background of html goes to the whole canvas, so there is coral outside the round corners too. It never shows. The outer corners are centered at (200, 110) and (200, 190), and each corner of the canvas is 228px away from the nearest center. That is less than 249px, so the border covers the whole canvas around the opening.

### 4. body is the same frame, smaller

The nested `*` only matches what is inside html. Of all that, only body is displayed. `font:28%/54%'` makes its text smaller: 28% of 16px is 4.48px. `9em` is now 40.32px, and Chrome draws a border of 40px.

body lives in the opening of html, 210 × 290px. Its own margins change that:

- width: 210 + 2 × 40 = 290px;
- height: 290 − 2 × 70 = 150px.

It goes from y = 75 to y = 225. Its top border covers y = 75 to 115, its bottom border y = 185 to 225: these are the two slits. Its left and right borders are on top of the border of html, in the same color. They don't show.

### 5. The same radii, another shape

On html, `lh` and `em` give the same radius. On body, they don't:

- `18em` = 18 × 4.48 = 80.64px;
- `16lh` = 16 × 3.24 = 51.84px.

My Chrome reports a font size of 6px on body, and a line height of 3.24px, which is 54% of 6px. `em` still counts 4.48px.

Two corners one above the other need 161.28px, and body is 150px high. The radii shrink again, to 48.2 × 75px. Without the 40px of border, 8.2 × 35px are left inside. 35px is half the height of the middle band, so each side is one tall and shallow curve, 8.2px deep. It stands in for the arc of the disc, which is 6px deep.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border and one line of radii are used by two boxes. With `border-width:5ch;border-radius:3pc/50%` on body in place of the font, and `3in` as the radius of html, it takes 138 characters, and the picture is only nearly the same: 333 pixels change a little.
- `9em` follows the font size. With `144px` (121 characters), body gets a 144px border as well, and 25,273 pixels change.
- The radius needs two units. With `18em` alone (114 characters), the ends of the middle band are half circles, and 1,694 pixels change. With `16lh` alone (114 characters), the band has straight sides and small round corners, and 668 pixels change.
- `/54%` sets the line height, only for `lh`. Without it (115 characters), the sides of the middle band curve over 79px, and 4,680 pixels change.
- `font` needs a font family. The lone `'` opens an empty name, and the end of the file closes it. Without the quote (118 characters), the browser ignores the whole `font`, and 28,351 pixels change.
- `font` sets two values at once. With `font-size:28%;line-height:54%`, the same picture takes 135 characters.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 121 characters.
- The minus signs separate the margins: `-139-49` and `70-40`. With a space in each, the same picture takes 121 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 129 characters.
- No space before the `#` of the border. With it, the same picture takes 120 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 130 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,014 pixels differ from the target. 792 of them are along the edges of the three slices. The largest gap on the middle slice is 1.75px, at its corners. On the first and last rows of the shape, where the curve is almost flat, it goes up to 4.5px sideways. The other 222 follow the outer edge of the border of body, slate on slate: they are off by one level out of 255, and the eye can't see it.

The page must have no doctype. With one, the margins without a unit are ignored, and 53,381 pixels change. Adding `px` is not enough: the middle slice is gone, and 25,227 pixels change. The CSS Battle judge gives the official code a 100% match.
