---
title: "A p would slip inside the h1: ten bars in 108 characters"
ref: 2025-01-27
permalink: /2025/01/27/a-p-would-slip-inside-the-h1/
description: "How five empty tags and a single 7.5ch border draw the ten bars of the January 27, 2025 CSS Battle target, and why the short rows are not all p."
target: /assets/targets/2025-01-27.png
target_url: https://cssbattle.dev/play/rqBO1WR1Blg09ojxrzHn
colors: ["#469dba", "#f5e3b5"]
player: gunnar
chars: 108
score: 742.9
match: 100
code: |
  <p><h1><h4><h1><h4><style>* *{background:#469DBA;*{margin:15-8 30;height:30;border-inline:7.5ch solid#F5E3B5
---

The January 27 target shows five rows of beige bars on a blue background. In each row, one bar is stuck to the left edge and one to the right edge. The bars are 60px long, then 120px, in turn. Gunnar Bittersmann uses one empty tag per row, and the same border for all of them. The tag sets the font size, and the font size sets the length of the bars. The short rows after an h1 are h4, not p: a p would end up inside the h1.

Use **Teaching colors** to tell the tags apart.

{% include animations/2025-01-27.html lang=page.lang %}

## The code, spaced out

```css
<p><h1><h4><h1><h4>                 /* five empty boxes, one below the other */
<style>
* * {                               /* everything except html */
  background: #469DBA;              /* the one of body fills the canvas */
  * {                               /* one level lower: p, h1 and h4 */
    margin: 15 -8 30;               /* top, sides, bottom */
    height: 30;
    border-inline: 7.5ch solid#F5E3B5   /* 60px, or 120px on h1 */
```

## How it works

### 1. Five tags, none of them closed

The five tags are never closed. The HTML parser of the browser does it, with two rules:

- a heading, from h1 to h6, closes an open p;
- a heading also closes the heading just before it, if that one is still open.

So `<h1>` closes the p, `<h4>` closes the h1, and so on. I looked at the page that Chrome builds: p, h1, h4, h1 and h4 follow each other in body. The `<style>` tag ends up in the last h4. It is not displayed, and h4 stays empty.

### 2. Two selectors, one level apart

`* *` matches any element inside another one: everything except html. This includes body. html has no background, so the one of body goes to the whole canvas.

The nested `*` matches what is inside those elements. body is only inside html, so it is left out. The margins, the height and the border only go to the five rows (and to style, which is not displayed). In my Chrome, body keeps its default margin of 8px, and it has no border.

### 3. One row every 60px

`15-8 30` is read as three values: 15px at the top, -8px on the sides, 30px at the bottom.

- **At the top**, the 15px of p and the 8px of body touch. They merge, and the larger one wins: the first row starts at y = 15.
- **Between two rows**, the 30px of one and the 15px of the next one merge too. 30px are left. A row is 30px high, so there is one every 30 + 30 = 60px.
- **At the bottom**, the last row stops at y = 285. 15px of blue are left in the canvas. With the last margin, the page is 315px high: it goes 15px past the canvas.

### 4. -8 to reach the edges

The code never mentions the 8px margin of body. It leaves 400 − 2 × 8 = 384px for the rows. With -8px on each side, each row gets them back: it goes from x = 0 to x = 400.

### 5. The tag picks the length of the bars

`border-inline` sets the left and right borders. The rows are empty, so the borders are all we see of them.

`1ch` is the width of a 0 in the font of the element. The browser gives each tag its own font size, and the code does not change it. Headings are also bold, but in Times, the default font of my Chrome, the bold 0 is as wide as the regular one: half the font size. I measure:

| | font size | width of the 0 | `7.5ch` | left in the middle |
| --- | --- | --- | --- | --- |
| p | 16px | 8px | 60px | 280px |
| h1 | 32px | 16px | 120px | 160px |
| h4 | 16px | 8px | 60px | 280px |

h1 is twice as big as p, just like the long bars and the short ones. h4 is the only heading with the same size as p.

### 6. Why not a p again?

p and h4 give the same row, and `<p>` is one character shorter. But a p only closes another p. After an open h1, it goes inside.

With `<p><h1><h4><h1><p>`, the last p is in the second h1. Three things change:

- it takes the font size of the h1, so its borders are 120px wide too;
- its top margin merges with the one of the h1: it is in row 4, from x = 112 to x = 352;
- its two borders meet, and fill the middle of the row.

Row 4 becomes a bar 400px long, and row 5 is gone. The h4 closes the h1, so it gets its own row.

The first tag has no heading before it. There, a p is enough.

### 7. Against the target

| rows | y | bars, x |
| --- | --- | --- |
| 1, 3, 5 | 15 to 45, 135 to 165, 255 to 285 | 0 to 60 and 340 to 400 |
| 2, 4 | 75 to 105, 195 to 225 | 0 to 120 and 280 to 400 |

The code gives exactly these values.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- h4 costs one character more than p, but it closes the h1. With `<p><h1><h4><h1><p>` (107 characters), 8,400 pixels change. With `<p><h1><p><h1><p>` (106 characters), only three rows are left, and 24,000 pixels change. With p and a `</h1>` after each h1, the same picture takes 116 characters.
- A p in first place saves one character. With h4 there, the same picture takes 109 characters.
- The other headings don't have the right size. With h2 in place of h1 (108 characters), the long bars are 90px long, and 3,600 pixels change. With h5 in place of h4 (108 characters), the last two short rows have bars of 49px, and 1,320 pixels change.
- `7.5ch` gives two lengths at once. With `60px` (107 characters), all the bars are short, and 7,200 pixels change. With `h1{border-width:0 30vw` added for the long ones, the same picture takes 130 characters.
- `ch` is short for half an `em` here. With `3.75em`, the same picture takes 109 characters.
- `* *` leaves html out, so that the nested `*` leaves body out. With a single `*` in its place (106 characters), body gets the margins and the border too. The rows are pushed 44px away from the edges, and 23,760 pixels change.
- The rules are nested. With `* *{` and `* * *{` one after the other, the same picture takes 112 characters. With `*{` and `* * *{`, it takes 110.
- `-8` works on the rows, without a word about body. With `margin:0` on body and `15 0 30` on the rows, the same picture takes 117 characters. With `15 0 30` alone (108 characters), the bars stop 8px from the edges, and 4,800 pixels change.
- The margin needs its three values. With `15-8` (105 characters), there is a row every 45px. With `30-8` (105 characters), the rows are 15px too low. In both cases, 25,200 pixels change.
- `border-inline` sets the two sides together. With `border:solid#F5E3B5` and `border-width:0 7.5ch`, the same picture takes 116 characters.
- `15-8` and `solid#F5E3B5` need no space. With either space, the same picture takes 109 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, and the space that it needs before `-8px`, the same picture takes 117 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 118 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the code gives the target: no pixel differs.

The length of the bars depends on the default font. With Arial on html, the bars are 66px and 133px long, and 2,640 pixels change.

The page must have no doctype. With one, the margins and the height without a unit are ignored. The rows have no height, everything is blue, and 25,200 pixels change. With a doctype and `px`, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
