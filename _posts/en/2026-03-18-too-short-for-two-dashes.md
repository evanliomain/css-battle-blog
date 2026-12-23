---
title: "Too short for two dashes: a blue rectangle and four dark corners in 63 characters"
ref: 2026-03-18
permalink: /2026/03/18/too-short-for-two-dashes/
description: "How one thick dashed border, dashed on html but solid on body, makes the March 18, 2026 CSS Battle target: a blue rectangle with a white slit, between four dark corners."
target: /assets/targets/2026-03-18.png
target_url: https://cssbattle.dev/play/Qiex882mnWsTLV4hMUsE
colors: ["#323138", "#328fc1"]
player: jithesh
chars: 63
score: 819.42
match: 100
code: |
  <style>*{color:323138;border:75q dashed;*{color:328FC1;margin:0
---

The March 18 target is a blue rectangle with a white slit in the middle, between four dark corners. Jithesh draws it with one border, written once and shared by html and body. On html, it is dashed and makes the four corners. On body, the sides are too short for two dashes, so it is solid and makes the rectangle.

Use **Teaching colors** to tell the sides of html and the border of body apart.

{% include animations/2026-03-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                      /* html and body */
  color: 323138;         /* #323138, without the # */
  border: 75q dashed;    /* 70px, in the color of the text */
  * {                    /* body, but not html */
    color: 328FC1;       /* #328FC1, without the # */
    margin: 0            /* removes the default 8px */
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8, compared with my render of the official code.

### 1. Two boxes, one inside the other

There is no tag in the code except `<style>`. The browser adds html, head and body by itself. head and `<style>` are not displayed, so two boxes are left.

CSS Battle pages have no doctype, so they are in quirks mode. In this mode, html fills the height of the page, and body fills the height of html. I measured them:

- html is 400 × 300px, border included. It fills the canvas.
- body is 260 × 160px, at (70, 70). It is exactly the room left inside the border of html.

### 2. 75Q is 70px

1Q is a quarter of a millimeter, about 0.945px. `75q` is 70.87px. Chrome rounds the width of a border down to a whole pixel: 70px here.

### 3. html: two dashes per side

In my Chrome, a dash this thick is twice as long as the border is thick: 140px. There is a dash at each end of a side, and the gap takes what is left.

- The top and the bottom are 400px long: a dash of 140px, a gap of 120px, a dash of 140px.
- The left and the right are 300px long. Two dashes of 140px would only leave 20px. I measured shorter dashes there: 120px, a gap of 60px, 120px.

I drew the same border on boxes of other widths to understand this. From 350px, the dashes keep their 140px, and the gap is at least 70px, the thickness of the border. Below 350px, the dashes and the gap shrink together: two fifths, one fifth, two fifths.

In each corner, a horizontal dash and a vertical dash share a square of 70 × 70px. Together, they make a dark L.

### 4. body: no gap at all

body has the same border. But its sides are 260px and 160px long, and two dashes need 2 × 140 = 280px. In my tests, a side of 280px or less is solid, and the gap appears at 281px.

So the four sides of body are solid. They make the blue rectangle, from (70, 70) to (330, 230).

### 5. Where the white comes from

Nothing is painted in white. It is the canvas, and it shows in two kinds of places:

- The four white areas on the edges are the gaps of html: two of 120 × 70px, two of 70 × 60px.
- The slit is not a gap between dashes. It is the inside of body, which is empty: 260 − 140 = 120px wide, and 160 − 140 = 20px high. To check it, I gave body a yellow background: only the slit turned yellow.

### 6. A border in the color of the text

The border has no color of its own, so it takes the one of the text. `*` gives the dark color to html and body. The nested `*` means "an element inside another one", so it doesn't match html. It gives the blue to body, and the border follows.

### 7. Two colors without a #

In quirks mode, `color` accepts a color without its `#`. Both colors start with digits, so CSS doesn't read them as words:

- `323138` is a number.
- `328FC1` is a number with a unit: 328, then the unit FC1. It has the same form as `75q`.

The quirks rule accepts both, and reads their characters as a hex color. The number has a small trap: an E between digits makes a power of ten. With `32E138` in place of `323138`, my Chrome drops the color, and the corners are black.

### 8. A margin to remove

By default, body has a margin of 8px, and html has none. That is why only body needs `margin:0`. Without it (54 characters), body is 244 × 144px at (78, 78), the slit is only 104 × 4px, and 8,448 pixels change.

## Golf notes

- The border is written once. With a whole border in each rule, `border:75q dashed#323138` and `border:75q dashed#328FC1`, the same picture takes 69 characters.
- Setting `color` saves the two `#`. With them, the same picture takes 65 characters. The `border` shorthand doesn't accept a color without a `#`: with `border:75q dashed 323138` and no `color` in the first rule (57 characters), the border is dropped on both boxes, and the canvas is all white.
- `75q` is one character shorter than `70px`, which gives the same picture in 64 characters. The rounding makes it work, and 75 is the only whole number of Q that does: `74q` gives 69px and 1,972 pixels change, `76q` gives 71px and 1,940 pixels change.
- The unit is needed. With `border:70 dashed` (62 characters), the border is invalid, and the canvas is all white.
- `dashed` is there for html only. With `solid` (62 characters), body stays the same, but the four gaps of html are filled: 25,200 pixels change.
- The blue needs its own rule. Without `color:328FC1` (50 characters), the rectangle takes the dark color, and 39,200 pixels change.
- The nested `*{` is shorter than a rule for body. With `}body{` in place of `;*{`, the same picture takes 66 characters.
- The end of the code closes everything. With `}}</style>`, the same picture takes 73 characters.
- The page has to be in quirks mode. With `<!DOCTYPE html>` in front and the two `#` (80 characters), html is only 280px high and body 140px: the slit disappears, and 21,600 pixels change.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs. The CSS Battle judge gives it a 100% match too.
