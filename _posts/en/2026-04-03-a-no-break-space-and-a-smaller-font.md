---
title: "A no-break space and a smaller font: an info icon in 129 characters"
ref: 2026-04-03
permalink: /2026/04/03/a-no-break-space-and-a-smaller-font/
description: "How one border in ch, two font sizes and an invisible character draw an i in a ring in the April 3, 2026 CSS Battle target."
target: /assets/targets/2026-04-03.png
target_url: https://cssbattle.dev/play/GEjs2M9Taj3W2LsuGRHO
colors: ["#262d80", "#8bb248"]
player: emohdaziz
chars: 129
score: 716.98
match: 100
code: |
  <p> <p><style>* *{background:#262d80;border:3.8ch solid#8bb248;margin:25 75;+*{border-radius:2in}p{margin:70 75-220;font:8pt/63Q"
---

The April 3 target is an information icon: a green i in a green ring, on a navy canvas. Mohamed Ali draws everything with one border, written once. Its thickness follows the font: 30px on body for the ring, 20px on two paragraphs for the i. An invisible character gives the stem its height.

With **Teaching colors**, body and each paragraph get their own color. In step 5, **Wide view** shows where the second paragraph would go without its negative margin.

{% include animations/2026-04-03.html lang=page.lang %}

## The code, spaced out

```css
<p>&nbsp;<p>                       /* between the two: a no-break space (U+00A0) */
<style>
* * {                              /* body and the two p, but not html */
  background: #262d80;             /* the canvas */
  border: 3.8ch solid #8bb248;     /* 30px on body, 20px on the p */
  margin: 25 75;                   /* body: 250 × 250 */
  + * { border-radius: 2in }       /* body and the second p */
  p {
    margin: 70 75 -220;            /* 40px wide; the second p moves up */
    font: 8pt / 63Q "              /* small font, 59.5px lines */
    /* the end of the code closes the rest */
```

## How it works

### 1. Who gets which rule

`* *` matches every element inside another one: everything except html. body and the two `<p>` get the background, the border and the margins. `<head>` and `<style>` match too, but they are not displayed.

`+*` matches an element that comes right after another one. body comes after `<head>`, and the second `<p>` after the first. These two get the radius. The first `<p>` is the first element in body, so it keeps its square corners.

### 2. body is the ring

CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px. The margins `25 75` leave body 400 − 2 × 75 = 250px in width. In quirks mode, body also fills the height of the page: 300 − 2 × 25 = 250px.

`ch` is the width of a zero. In the 16px font of body, it is 8px in my Chrome: `3.8ch` is 30.4px, and Chrome draws a border of 30px. A radius of `2in` is 192px, too much for this square. The browser reduces it to 125px, and the frame becomes a ring.

html has no background, so the one of body goes to the whole canvas.

### 3. The same border, in a smaller font

Inside body, 250 − 2 × 30 = 190px are left. With side margins of `75`, a `<p>` is 40px wide.

Its font is `8pt`, or 10.67px. There, `3.8ch` is 20.27px, and Chrome draws 20px. The left and right borders fill the 40px: a `<p>` is only borders, all green.

### 4. An invisible character makes the stem

There is one character between the two `<p>`: a no-break space (U+00A0). An ordinary space would be ignored there. This one counts as text, so the first `<p>` has one line of text, and nothing to see on it.

The line is `63Q` high. 1Q is a quarter of a millimeter, about 0.945px: that is 59.5px. With the borders, the first `<p>` is 20 + 59.5 + 20 = 99.5px high. It starts at 25 + 30 + 70 = 125, and Chrome draws it down to y = 225. That is the stem.

### 5. The second p moves up and gets round

The second `<p>` only holds `<style>`, which is not displayed. It has no line: just its borders, a square of 40 × 40.

The bottom margin of the first `<p>` (−220) and the top margin of the second (70) collapse into a single one: −150px. The second `<p>` starts at 125 + 99.5 − 150 = 74.5, and Chrome draws it at y = 75, 10px above the stem. `+*` gives it a radius of 192px, reduced to 20px: it is the dot.

### 6. The quote that never closes

`font` needs a size and a font name. The name here is `"`: a string that opens and never closes. The end of the code closes it, and Chrome reads an empty name, `""`. No font has that name, so Chrome uses its default one.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The no-break space counts as one character, like any other. With an ordinary space in its place (129 characters), the first `<p>` has no line: it is a 40px square, the second one goes up to y = 15, and 4,005 pixels change. Without any character (128 characters), the picture is the same as with the ordinary space.
- A visible character also makes a line. With a period (129 characters), it shows as a tiny black dot on the stem, and 3 pixels change. `&nbsp;` draws the same picture as the official code, in 134 characters.
- `ch` gives two thicknesses with one border. With a fixed border of `32q` and `;border-width:5vw;font:0/63Q"` for the `<p>`, the code has 142 characters and the picture is the same.
- The quote is the shortest font name. With the name `a`, which needs a space before it, the code has 130 characters and the same picture. Without any name (128 characters), the whole `font` line is invalid: the borders of the `<p>` go back to 30px, and 4,386 pixels change.
- `+*{…}` is worth three characters. With the radius in the main rule (126 characters), the stem gets round ends, and 398 pixels change.
- `* *` keeps html out. With a single `*` (127 characters), html gets the border and the margins too, and 24,946 pixels change.
- `+*` finds body thanks to `<head>`. With `body,p` instead of `* *` (132 characters), body no longer follows a matched element: the ring is a square frame, and 21,160 pixels change.
- The nesting saves one character. With three separate rules, `* *{…}`, `*+*{…}` and `p{…}`, the code has 130 characters and the same picture.
- `2in` is two characters shorter than `125px`, which gives the same picture in 131 characters. `99px` is not enough for the ring (130 characters): 9,798 pixels change.
- `63Q` is one character shorter than `60px`, and `8pt` one shorter than `11px`. Each longer spelling gives 130 characters and the same picture.
- The `.8` is needed. With `4ch` (127 characters), the borders are 32px and 21px, and 3,112 pixels change.
- The minus sign and the `#` separate values. With a space in `75 -220` and in `solid #8bb248`, the code has 131 characters and the same picture.
- Without `-220` (125 characters), the second `<p>` lands below the stem, body grows to 409.5px, and 14,472 pixels change.
- The end of the code closes everything. With `"}}</style>` (140 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code puts the stem exactly where the target has it. Only the smoothing of the curves is different: 1,294 pixels differ from the target by more than 8 in one channel, all of them less than 1px away from the circles of the ring and the dot. The CSS Battle judge gives the official code a 100% match.
