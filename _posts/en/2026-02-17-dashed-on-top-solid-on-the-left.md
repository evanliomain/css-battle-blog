---
title: "Dashed on top, solid on the left: a purple bag in 95 characters"
ref: 2026-02-17
permalink: /2026/02/17/dashed-on-top-solid-on-the-left/
description: "How one dashed border, stretched to twice its height, draws the February 17, 2026 CSS Battle target, a purple bag with two handles, with a single tag."
target: /assets/targets/2026-02-17.png
target_url: https://cssbattle.dev/play/Q26Hvqar178iEYCOkP6n
colors: ["#8c2c70", "#f4f4f4"]
player: emohdaziz
chars: 95
score: 761.74
match: 100
code: |
  <body bgcolor=8c2c7 style=border:dashed#f4f4f4;border-width:40+60;margin:97-25%9+120;scale:1+2>
---

The February 17 target looks like a purple bag. A big purple block sits at the bottom right, with two thin bars going up to the top edge, like handles. A light gray band separates it from another purple block, on the left. Mohamed Ali draws it all with a single `<body>` tag. The purple is the background, and all the light gray is one dashed border, stretched to twice its height.

With **Wide view**, you can see the part of the border that is outside the canvas. With **Teaching colors**, each of its four sides has its own color.

{% include animations/2026-02-17.html lang=page.lang %}

## The code, spaced out

```css
<body
  bgcolor=8c2c7               /* read as #8c2c70: it paints the whole canvas */
  style=
    border: dashed#f4f4f4;    /* light gray dashes */
    border-width: 40 +60;     /* 40px top and bottom, 60px on the sides */
    margin: 97 -25% 9 +120;   /* body is 380 × 194, at (120, 97) */
    scale: 1 +2               /* same width, twice the height */
>
```

## How it works

### 1. A color with five digits

`bgcolor` is an old HTML attribute, with its own way to read a color. It doesn't need a `#`, and it accepts five digits. It adds zeros at the end until the length is a multiple of 3: `8c2c7` becomes `8c2c70`. Then it cuts the result in three equal parts, 8c, 2c and 70. The color is `#8c2c70`.

html has no background here, so the one of body is painted on the whole canvas. I checked with a blue background on html: the purple then stays in the box of body, and the block on the left turns blue.

### 2. No spaces, but + and -

The value of `style` has no quotes, so it ends at the first space or at the `>`. The CSS can't contain any space.

A CSS number can start with a sign, and the sign also ends the number before it. `40+60` is read as 40 then 60, and `1+2` as 1 then 2. In `97-25%9+120`, the `-` starts a second value, and the `%` ends it. That makes four values: 97, -25%, 9 and 120.

### 3. The box of body

The four margins go clockwise: 97 at the top, -25% on the right, 9 at the bottom, 120 on the left. CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px in `margin` and in `border-width`.

A percentage in a margin is a part of the width of the parent. html is 400px wide, so `-25%` is -100px: body sticks out of the canvas by 100px. It is 400 - 120 + 100 = 380px wide.

body is empty, but in quirks mode it fills the height of the page, minus its margins: 300 - 97 - 9 = 194px. The box goes from (120, 97) to (500, 291).

### 4. Four dashes at the top

The top border is 40px thick. In my Chrome, a dash is twice as long as the border is thick: 80px. Chrome would like gaps of 40px, but a side has to start and end with a full dash. With 380px, it can put three dashes with gaps of 70px, or four dashes with gaps of 20px. 20 is closer to 40, so it takes four: 4 × 80 + 3 × 20 = 380px.

The gaps go from x = 200 to 220, from 300 to 320, and from 400 to 420.

### 5. No gap on the left

The left border is 60px thick, so its dashes would be 120px long. Two of them need 240px, and the side is only 194px. Chrome doesn't cut it: the side stays solid.

I checked on a box with the same border: at 240px tall, the left side is still solid. At 241px, a gap appears.

### 6. Twice as tall

`scale:1+2` keeps the width and doubles the height. It is applied after the layout, so the dashes don't change in number: they are only stretched. The center of body stays in place, at y = 97 + 194 / 2 = 194.

The top edge was 97px above that center. It is now 194px above it, right at y = 0. The bottom edge goes down to y = 388. The dashes of the top are now 80 × 80px, and the gaps 20 × 80px.

### 7. What is left on the canvas

The right side goes from x = 440 to 500 and the bottom one from y = 308 to 388: both are outside the canvas. So is the fourth dash. Three dashes and the left side remain.

The purple shows everywhere else:

- on the left of body, from x = 0 to 120: the first block;
- inside the border, from (180, 80): the bag;
- in two gaps of the top border: the handles.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One tag is enough. With the same CSS in a `<style>`, on `&` (html) and with the background in it, the same picture takes 96 characters.
- The `+` signs save the quotes. With spaces and a pair of quotes, the same picture takes 97 characters.
- `bgcolor=8c2c7` saves 5 characters on `background:#8c2c70;` in the style, which gives the same picture in 100.
- The fifth digit counts. With `8c2c` (94 characters), two zeros are added: the purple becomes #8c2c00, a brown, and 87,600 pixels change.
- The dashes make the handles for free. With `solid` (94 characters), the two gaps are gone, and 3,200 pixels change.
- The scale lets the dashes be as tall as they are wide. Without it, and with `border-width:80+60;margin:0-25%0+120` (84 characters), the border has the right thickness. But its dashes should be 160px long, and two of them with their gap don't fit in 380px. Chrome shrinks them to 152px, with one gap of 76px. The left side gets a gap too, and 21,200 pixels change.
- `scale` needs its two values. With `scale:2` (93 characters), the width doubles too, and 35,400 pixels change.
- `border-width` has to come after `border`, which resets the width. In the other order (95 characters), the border is 3px, and 31,239 pixels change.
- The two widths are needed. With `40` alone (92 characters), the left side is 40px wide, and 7,520 pixels change. With `60` alone (92 characters), the top is too thick, and 19,200 pixels change.
- `-25%` saves one character over `-100`: after a `%`, the 9 needs no sign. With `97-100+9+120`, the same picture takes 96 characters.
- The negative margin is needed. With `97+0+9+120` (94 characters), body stops at x = 400, its right side shows, and 13,200 pixels change.
- The `9` puts the top edge right at y = 0. With a `0` instead (95 characters), body is 9px taller and starts 4.5px above the canvas, and 900 pixels change.
- In quirks mode, the widths need no unit. With `40px+60px`, the same picture takes 99 characters.
- The color sits in `border`. With `text=f4f4f4` as an attribute and no color in the border, the same picture takes 100 characters.
- The last `>` is needed. Without it (94 characters), the tag never ends, and the canvas stays white.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target, in the same places. The purple is #8c2c70 on my render and #8c2c73 in the target. 380 pixels differ from the target by more than 8 in one channel. They are all light gray pixels right next to a vertical edge, in the columns x = 179, 220 and 299, where the target is a little bluer (#f2f6ff).

body sticks out of the page, so hide the scroll bars. When they take up room, the page is smaller and the picture moves: 19,669 pixels change. The CSS Battle judge gives the official code a 100% match.
