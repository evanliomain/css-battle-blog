---
title: "The heading gets a thicker border: a bed in 134 characters"
ref: 2025-09-23
permalink: /2025/09/23/the-heading-gets-a-thicker-border/
description: "How a single border open at the bottom, on html, body and an empty h2, draws the bed of the September 23, 2025 CSS Battle target."
target: /assets/targets/2025-09-23.png
target_url: https://cssbattle.dev/play/xmaTBk6K7VFRqdAH2lgu
colors: ["#f8fddd", "#9f6766", "#8ab8b6"]
player: emohdaziz
chars: 134
score: 711.53
match: 100
code: |
  <h2><stYle>*{color:9F6766;border:2.8ex solid;border-bottom:0;margin:5%60;*{margin:40 30 20;background:#ce02;*{color:8AB8B6;scale:3.5 5
---

The September 23 target looks like a bed seen from the front. On a cream background, there is a large blue-grey rectangle, a brown-red arch above it and four small feet below. Mohamed Ali writes a single border, open at the bottom, for three nested boxes. On html and body, it makes the arch and the feet. On an empty h2, the border is thicker: it fills the whole box, and `scale` turns this box into the large rectangle.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2025-09-23.html lang=page.lang %}

## The code, spaced out

```css
<h2>                      /* body > h2, empty, with a bigger font */
<stYle>
* {                       /* html, body and h2 */
  color: 9F6766;          /* also the color of the border */
  border: 2.8ex solid;    /* 20px on html and body, 30px on h2 */
  border-bottom: 0;       /* open at the bottom */
  margin: 5%60;           /* html: 20px and 60px */
  * {                     /* body and h2 */
    margin: 40 30 20;     /* top, sides, bottom */
    background: #ce02;    /* a see-through yellow-green: the cream */
    * {                   /* h2 only */
      color: 8AB8B6;      /* a blue-grey border */
      scale: 3.5 5        /* 80 × 30px becomes 280 × 150px */
```

## How it works

### 1. Three boxes, one more rule at each level

The browser adds html, head and body. The `<style>` tag ends up inside h2. head and style are not displayed, so three boxes are left, one inside the other: html, body and h2.

The three `*` are nested:

- the first one matches everything;
- the second one matches what is inside another element: body and h2, but not html;
- the third one is one level deeper: only h2 is left.

All three boxes get the same border. It has no color of its own, so it takes the `color` of its box: brown on html and body, blue-grey on h2.

| | x | y | size |
| --- | --- | --- | --- |
| html | 60 to 340 | 20 to 280 | 280 × 260px |
| body | 110 to 290 | 80 to 260 | 180 × 180px |
| h2, before `scale` | 160 to 240 | 140 to 170 | 80 × 30px |
| h2, after `scale` | 60 to 340 | 80 to 230 | 280 × 150px |

### 2. html and body make two arches

`5%60` is two values, `5%` and `60`. A margin in percent is computed from the width, even at the top and at the bottom: 5% of 400 is 20px. On the sides, 400 − 2 × 60 = 280px.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 20 = 260px. body does the same inside html. The top border of html takes 20px, so 240px are left, and 240 − 40 − 20 = 180px.

`border-bottom:0` removes the bottom border. Each box is an arch: a bar at the top and two sides that go down to the bottom of the box. The sides of html stop at y = 280, the sides of body at y = 260.

### 3. The same 2.8ex, 20px then 30px

`ex` is the height of a small x in the font of the box. html and body have the 16px font of the page. The browser gives h2 a font 1.5 times bigger, 24px, and bold. In my Chrome:

| | 1ex | 2.8ex | border |
| --- | --- | --- | --- |
| html, body | 7.17px | 20.1px | 20px |
| h2 | 11.05px | 30.9px | 30px |

The thickness of a border is rounded down to a whole pixel.

### 4. h2 is nothing but border

h2 has the margins of body: 30px on the sides, 40px at the top. body has 180 − 2 × 20 = 140px inside, so h2 is 140 − 2 × 30 = 80px wide. The two side borders take 60px, and 20px are left between them. But h2 is empty: its content has no height. The box is as high as its top border, 30px.

Where two borders meet, the corner is cut along a diagonal. Here, the top border is a trapezoid and each side border is a triangle. Together they fill all of the 80 × 30px, with no hole.

`scale:3.5 5` multiplies the width by 3.5 and the height by 5. The center stays at (200, 155). The result is 280 × 150px, exactly as wide as html.

### 5. The feet are what sticks out

h2 comes last, so it is painted over the two arches. It covers everything from y = 80 to y = 230 between x = 60 and x = 340. The whole top bar of body is under it.

Below y = 230, only the ends of the four sides show:

- on html, 280 − 230 = 50px, at x = 60 and x = 320;
- on body, 260 − 230 = 30px, at x = 110 and x = 270.

Each foot is 20px wide. Above y = 80, the top of html is left: the arch.

### 6. A see-through color for the cream

`#ce02` is the short form of `#ccee0022`: a yellow-green with an alpha of 34 ÷ 255, or 13%. The background of body goes to the whole canvas, because html has none. Over the white of the page, it gives a cream, `#f8fddd` in my render.

It is not painted a second time in body: the cream is the same inside and outside. h2 has this background too, but its border hides all of it. With `background:0` on h2, no pixel changes.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once for the three boxes. Only its color changes on h2, with `color`. With the colors in the borders, `2.8ex solid#9F6766` then `border-color:#8AB8B6`, the same picture takes 136 characters.
- The two colors in `color` do without their `#`: quirks mode accepts it. With both `#`, the same picture takes 136 characters.
- `<h2>` is one character longer than `<p>`, but its font makes the border thicker. With `<p>` (133 characters), the rectangle is only 100px high, and 14,000 pixels change.
- `2.8ex` is one character longer than `20px`. With `20px` (133 characters), h2 gets 20px too, and the same 14,000 pixels change.
- `3ex` saves two characters (132), but it gives borders of 21px and 33px. 6,592 pixels change.
- `border-bottom:0` opens the arches. Without it (118 characters), h2 is 60px high, so 300px after `scale`, and 36,400 pixels change.
- `border:2.8ex solid;border-bottom:0` beats a list of widths. With `border:solid;border-width:2.8ex 2.8ex 0`, the same picture takes 139 characters.
- `5%60` needs no space after the `%`. With `20 60`, the same picture takes 135 characters.
- The third value of `margin:40 30 20` sets the length of the inner feet. With `40 30` (131 characters), body stops at y = 240, these feet are 10px high instead of 30px, and 800 pixels change.
- `scale` takes two values. With `scale:5` (130 characters), the rectangle is 400px wide, the full width of the canvas, and 18,000 pixels change.
- `#ce02` is two characters shorter than the cream itself. With `#F8FDDD`, the same picture takes 136 characters.
- The background waits for the second level. Placed in the first rule, before `color` (134 characters too), the one of html goes to the canvas, and body paints it a second time. The cream gets darker between the two inner feet, `#f2fbbf`, and 4,200 pixels change.
- The rules are nested. With the three rules side by side, `*{`, `* *{` and `* * *{`, the same picture takes 140 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 142 characters.
- Tag names are not case-sensitive. With `<style>` in place of `<stYle>`, the picture and the length are the same.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 145 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge falls on the same pixel as on the target. The blue-grey and the brown are identical. Only the cream is slightly different: `#f8fddd` in my render, `#f7fcdc` on the target, so one level out of 255 on each channel. With `#F7FCDC` in place of `#ce02`, no pixel differs.

The page must have no doctype. With one, the colors without a `#` and the margins without a unit are ignored, and 86,560 pixels change. Adding `#` and `px` is not enough: html no longer fills the height of the window, the four feet disappear, and 3,200 pixels change. The CSS Battle judge gives the official code a 100% match.
