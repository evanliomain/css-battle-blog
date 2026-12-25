---
title: "Two lines of text, one outline: a wave in 114 characters"
ref: 2025-02-17
permalink: /2025/02/17/two-lines-of-text-one-outline/
description: "How the outline of a link that breaks over two lines, one narrow and one wide, draws the February 17, 2025 CSS Battle target."
target: /assets/targets/2025-02-17.png
target_url: https://cssbattle.dev/play/tshrqcG1TaKsSqC7sbtg
colors: ["#2d3464", "#d95362"]
player: beo
chars: 114
score: 734.95
match: 100
code: |
  ¸¹<a>    mmww<style>*>*{background:#2D3464;margin:45%80;*{outline:solid+32q#D95362;border-radius:32q;font:5pc/95q'
---

The February 17 target shows a thick pinkish red line on a dark navy background. It draws a round bump in the middle, with a lower round shoulder on each side, and goes out through the bottom. Beo draws it with text. A link breaks over two lines: a narrow one, made of three spaces, and a wide one, `mmww`. Its outline goes around both lines in a single stroke, and `border-radius` rounds every corner.

Use **Teaching colors** to tell the two lines apart, and **Wide view** to see where the outline closes.

{% include animations/2025-02-17.html lang=page.lang %}

## The code, spaced out

```css
¸¹                          /* a cedilla and a superscript 1: 10px of text in body */
<a>
  &nbsp;&nbsp;&nbsp;        /* line 1: three no-break spaces, 60px */
  mmww                      /* a plain space, then line 2: 240px */
<style>
* > * {                     /* body and a, but not html */
  background: #2D3464;
  margin: 45%80;            /* 180px at the top, 80px on the sides */
  * {                       /* a */
    outline: solid+32q#D95362;   /* 30px, around both lines */
    border-radius: 32q;     /* rounds the outline too */
    /* 80px text, lines 89.76px apart, and a string never closed */
    font: 5pc/95q'
```

## How it works

### 1. Two boxes that share a margin

The browser adds html and body. `¸¹` goes straight into body, then comes `<a>`. It is never closed, so `<style>` ends up inside it.

`*>*` matches every element that has a parent: body and `a`, but not html. The `*` written inside that rule matches the elements inside those: `a`, but not body. (head and style match too, but they are not displayed.)

On body, `margin:45%80` leaves 400 − 2 × 80 = 240px between x = 80 and x = 320. A percentage in a margin is counted on the width, even at the top: 45% of 400px is 180px. The background of body goes to the whole canvas.

`a` gets the same margin. It is an inline element, so the 45% do nothing at the top and at the bottom. But the 80px on the sides do count: they push the start of its text.

### 2. The narrow line makes the bump

The size of the text in `a` is `5pc`: 5 × 16 = 80px. A no-break space is a quarter of that, 20px. The three together make 60px. Plain spaces would be dropped at the end of a line. No-break spaces stay.

To be in the middle of the 240px of body, these 60px have to start at x = 170, so 90px after the left edge. The margin of `a` gives 80 of them. `¸¹` gives the rest. These two characters are in body, where the text is still 16px. In my Chrome, `¸` is 5.33px wide and `¹` is 4.8px wide, 10.13px in all. The narrow line goes from x = 170.13 to x = 230.13.

### 3. The wide line makes the shoulders

The code has a single plain space, before `mmww`. It is the only place inside `a` where the line can break.

In this font, m is 62.23px wide and w is 57.78px wide. Two of each make 240px, exactly the width of body. After the three spaces, there are less than 90px left. So `mmww` goes to the second line, from x = 80 to x = 320.

The two lines are `95q` apart. 1q is a quarter of a millimeter, so 95q is 89.76px.

### 4. One outline for two lines

An outline is drawn outside its element. Here `32q` is 30.24px, and Chrome paints 30px. When an inline element breaks over several lines, Chrome joins their rectangles and draws a single outline around the shape. The two lines make an upside-down T with thick arms: 60px at the top, 240px below.

A border does not do that. With `border` instead of `outline`, each line gets its own piece of border, and 12,451 pixels change.

### 5. Nothing but quarter circles

`border-radius` rounds the outline too, even in the two corners that go in. I compared my render, four times bigger, with arcs of several radii:

- on a corner that sticks out, the best fit is 30px on the inner edge and 60px on the outer edge;
- on a corner that goes in, it is the other way around: 60px on the inner edge and 30px on the outer edge.

The stroke stays 30px thick all along. And the sizes leave no room for a straight piece:

- the bump is 60px wide, two radii of 30px. It is a half circle;
- the two lines are about 90px apart: 30px for the end of the bump, then 60px for the dip;
- `mmww` sticks out by 90px on each side: 60px for the dip, then 30px for the shoulder.

Each arc ends where the next one starts, and the line looks like a wave. On the target, I measure:

| | x | top |
| --- | --- | --- |
| bump, outer edge | 140 to 260 | y = 150 |
| bump, inner edge | 170 to 230 | y = 180 |
| shoulders, outer edge | 50 to 350 | y = 240 |
| shoulders, inner edge | 80 to 320 | y = 270 |

### 6. Where the text goes

The text is black, and all of it should show on the navy. Almost nothing does:

- the no-break spaces have no ink;
- the letters `mmww` start at y = 302 in my Chrome, just below the canvas. The bottom of the outline is lower still;
- `¸¹` is under the shoulder on the left, and the outline is painted over it. In my Chrome, the tip of the `¹` sticks out: with a transparent text, 10 pixels change.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `font` needs a font name. Without one (113 characters), the declaration is dropped, all the text stays at 16px on one line, and 11,924 pixels change. The apostrophe opens a string that is never closed. My Chrome accepts it as an empty name and uses its default font. A one-letter name needs a space before it: `95q a` gives the same picture in 115 characters.
- Without `¸¹` (112 characters), the bump is 10px too far to the left, and 4,361 pixels change.
- Other pairs have almost the same width. `'a` (114 characters too) is 9.98px wide, but it is taller: 21 pixels of ink show instead of 10.
- With plain spaces instead of the no-break ones (114 characters too), the first line has no width left. 27,407 pixels change.
- With two no-break spaces (113 characters), the bump is only 40px wide, and all the radii shrink: 5,708 pixels change. With four (115 characters), the bump gets a flat top, and 4,391 pixels change.
- Without the plain space (113 characters), nothing can break: there is a single line, 300px wide, and 22,197 pixels change.
- `mmmm` is 248.9px wide and `wwww` is 231.1px wide. The shoulder on the right moves, and 992 or 1,145 pixels change.
- `*>*` gives one margin to body and to `a`. With `body` alone (115 characters), `a` loses its 80px, the bump goes to the left, and 15,265 pixels change. With `body,a`, the same picture takes 117 characters.
- With `*` instead of `*>*` (112 characters), html gets the margin too, and body gets an outline. 17,920 pixels change.
- `<a>` could be `<b>` or `<i>`, but not `<p>`. `p` is a block: the outline follows one rectangle, and 15,506 pixels change.
- Without the radius (96 characters), all the corners are square, and 6,320 pixels change.
- `45%` is one character shorter than `180`, `5pc` one shorter than `80px`, and the `32q` of the outline one shorter than `30px`. Each of these gives the same picture in 115 characters.
- `95q` is also one shorter than `90px`, but the two are not equal: with `90px` (115 characters), 1,446 pixels change.
- No space before the `#` of the outline. With it, the same picture takes 115 characters.
- The margin has no unit after the 80: quirks mode reads it as pixels. With `px`, the same picture takes 116 characters.
- Nothing is closed at the end. With `'}}</style>` instead of the last apostrophe, the same picture takes 124 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,624 pixels differ from the target. The shape is right, but it is 2px too high: the bump starts at y = 148 and the shoulders at y = 238.

This comes from the font. By default, my Chrome uses Times, where each line of `a` is a rectangle 92px high. With `times new roman` written instead of the apostrophe, it is 88px high, and the edges are at y = 150 and y = 240, like on the target. 942 pixels still differ: they are less than 1px away from the edges of the line, or on the tip of the `¹`, or off by a single level of color. An older headless Chrome (version 134), where the default font is Times New Roman, also puts the shape in the right place with the official code.

The page is 540px high, so it can scroll. My render hides the scrollbars. With them, 14,914 pixels change.

The page must have no doctype. With one, the margin without a unit is ignored, and 34,872 pixels change. With `margin:45%80px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
