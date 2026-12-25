---
title: "--r holds nothing, the arch becomes a disc: two nested arches in 147 characters"
ref: 2025-04-15
permalink: /2025/04/15/r-holds-nothing/
description: "How one border and one radius with an empty variable draw the two nested arches and the disc of the April 15, 2025 CSS Battle target."
target: /assets/targets/2025-04-15.png
target_url: https://cssbattle.dev/play/ahUYfqVBpTCVoxZRQnbe
colors: ["#4c3ab3", "#d86e9d"]
player: levito
chars: 147
score: 698.53
match: 100
code: |
  <h6><style>*{background:#4C3AB3;margin:30 100;border:4.2ex solid#E79D;*{*{--r:}margin:10 10-30}+*{border-bottom:0}border-radius:9in 9in var(--r,0 0
---

The April 15 target shows two nested pink arches on a purple-blue background. On each side, a small strip joins their feet. A pink disc sits in the opening of the inner arch. Veit Lehmann draws it with three nested boxes, html, body and an empty h6, which share the same border and the same `border-radius`. On h6, an empty variable removes the end of that radius, and the arch becomes a disc.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2025-04-15.html lang=page.lang %}

## The code, spaced out

```css
<h6>                        /* an empty box inside body */
<style>
* {                         /* html, body and h6 */
  background: #4C3AB3;
  margin: 30 100;           /* html */
  border: 4.2ex solid#E79D; /* 30px, but 20px on h6 */
  * {                       /* body and h6 */
    * { --r: }              /* h6: a variable with nothing in it */
    margin: 10 10 -30
  }
  + * {                     /* body, which follows head */
    border-bottom: 0
  }
  border-radius:
    9in 9in var(--r, 0 0    /* round at the top; h6: round everywhere */
```

## How it works

### 1. Three boxes, one inside the other

The browser adds html, head and body. The `<style>` tag ends up in h6. head and style are not displayed, so three boxes are left, and h6 is empty.

The rules are nested, and each `*` inside another goes one level deeper:

- `*` matches every element: background, margin, border and radius;
- `* *` leaves html out: body and h6 get the margin `10 10-30`, which replaces `30 100`;
- `* * *` leaves body out too: only h6 gets `--r:` (and style, which is not displayed);
- `+*` means `* + *`, an element right after another one. body follows head, and it is the only one.

All these selectors have the same weight, zero. When two rules set the same property, the last one wins.

In my Chrome, the boxes are here:

| | x | y | size | border |
| --- | --- | --- | --- | --- |
| html | 100 to 300 | 30 to 270 | 200 × 240px | 30px |
| body | 140 to 260 | 70 to 270 | 120 × 200px | 30px, none at the bottom |
| h6 | 180 to 220 | 110 to 150 | 40 × 40px | 20px |

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins, and body fills the inside of html. This inside is 180px high. With a margin of 10px at the top and -30px at the bottom, body is 180 − 10 + 30 = 200px high: it goes down over the bottom border of html.

### 2. One 4.2ex for two widths

`ex` is the height of a lowercase x, so it depends on the font. html and body have a font of 16px. An h6 has a smaller one by default, 10.72px here, and it is bold. In my Chrome, `4.2ex` is 30.14px on html and body and 20.72px on h6. A border is rounded down to whole pixels: 30px and 20px.

h6 has no height. In width, body leaves it 60 − 2 × 10 = 40px, just enough for its two side borders. So h6 is only border: a solid 40 × 40px square.

### 3. A radius that adapts

`9in` is 864px. Two corners of 864px don't fit on one side, so the browser shrinks all the radii of the box by the same factor, until they fit. Each one becomes half of the width: 100px on html, 60px on body, 20px on h6.

The inner edge of a border has the radius of the outer edge minus the thickness: 70px on html, 30px on body. All these circles have the same center, (200, 130), which leaves an even 10px gap between the arches, and between the inner arch and the disc.

### 4. A variable with nothing in it

The radius ends with `var(--r,0 0`. The parenthesis is never closed, but the end of the code closes it.

- On html and body, `--r` does not exist. `var()` uses its fallback, and the radius is `9in 9in 0 0`: round at the top, square at the bottom.
- On h6, `--r:` is a real variable, whose value is empty. `var()` gives nothing, not the fallback. The radius is `9in 9in`. With two values, the first one is for the top left and bottom right corners, the second one for the two others. All four are round, and the square becomes a disc.

### 5. How the inner arch opens

`border-bottom:0` comes after `border` in the code, so it wins on body. The side borders of body then run down to y = 270, with nothing between them but the background of body.

This background is opaque. It covers the bottom border of html, from x = 140 to x = 260. Only the part of that border outside body is left between the two arches: 10px on each side, from y = 240 to y = 270. These are the strips that join the feet. If I remove the background of body, the bottom border of html crosses the opening.

### 6. A see-through pink

`#E79D` has four digits. The last one is the opacity: `DD` in full, 221 out of 255, or 86.7%. Over `#4C3AB3`, my Chrome paints `#d86e9d` or `#d86f9c`, depending on the place. The target is `#d96e9f`.

With a see-through border, two layers would show. Here this never happens: the background of a box also goes under its own border. The legs of body lie over the bottom border of html, but the background of body is between the two. Without it, the pink turns to `#eb7699` there.

On the target, I measure:

| | x | y | radius, outside and inside |
| --- | --- | --- | --- |
| outer arch | 100 to 300 | 30 to 270 | 100 and 70px |
| inner arch | 140 to 260 | 70 to 270 | 60 and 30px |
| disc | 180 to 220 | 110 to 150 | 20px |

## Golf notes

Below, a pixel counts as changed when it differs by more than 8 in one channel from my render of the official code. "The same picture" means that no pixel changes at all.

- `*{--r:}` makes the disc in 7 characters. Without it (140 characters), h6 gets the fallback too, its bottom corners are square, and 201 pixels change.
- With a second radius in place of the variable, the same picture takes 152 characters: `border-radius:9in 9in 0 0` goes before the nested rules, and `border-radius:9in` in the innermost one. In a rule for `h6` at the end, it takes 153.
- The colon of `--r:` is needed. Without it (146 characters), there is no variable, and the same 201 pixels change.
- The fallback needs its two zeros. With `var(--r,0` (145 characters), the zero is only for the bottom right corner. The bottom left one is round on html and body, and 3,024 pixels change.
- `+*{border-bottom:0}` targets body without its name. In a rule for `body` at the end, the same picture takes 150 characters. Without this rule (128 characters), the inner arch is closed at the bottom, and 1,800 pixels change.
- The `-30` pushes body down over the border of html. With `margin:10` (141 characters), body stops at y = 230 and the arch of html is closed: 2,400 pixels change.
- `<h6>` is there for its small font. With `<p>` (146 characters), the border is 30px there too, the disc is 60px wide, and 1,558 pixels change.
- `4.2ex` gives 30px and 20px at once. With `30px`, h6 needs its own `border-width:20`, and the same picture takes 162 characters. `2em` (145 characters) gives 32px and 21px, and 4,413 pixels change.
- `9in` is a big radius in three characters. `1in` is not enough for html, which needs 100px: the top of the big arch gets a flat part, and 1,012 pixels change. With `100px` twice, the same picture takes 151 characters.
- `#E79D` is one character longer than a three-digit color, but it lands within 3 levels of the target in each channel. The closest three-digit color, `#D69`, is 8 levels off in green. The exact color, `#D96E9F`, takes two more characters: 149.
- The rules are nested. Side by side, `*{`, `* *{`, `* * *{` and `*+*{`, the same picture takes 155 characters.
- The radius comes last, so its `var(` stays open. With the radius first, the same picture takes 148 characters.
- No space before `-30`, and none before `#E79D`. Each one would make 148 characters.
- In quirks mode, the margins need no unit. With `px`, the same picture takes 158 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 157 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the straight edges are identical to the target. The colors of the flat areas are at most 3 levels off. If I give each pixel the closer of the two colors, 218 pixels differ. They are all on the curves, less than 0.4px away from a circle.

The page must have no doctype. With one, the margins without a unit are ignored, and 51,290 pixels change. Adding `px` is not enough: html no longer fills the height, the arches stop at y = 150, and 15,848 pixels change. The CSS Battle judge gives the official code a 100% match.
