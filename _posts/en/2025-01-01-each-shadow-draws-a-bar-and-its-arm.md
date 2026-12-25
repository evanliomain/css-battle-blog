---
title: "Each shadow draws a bar and its arm: HNY in 131 characters"
ref: 2025-01-01
permalink: /2025/01/01/each-shadow-draws-a-bar-and-its-arm/
description: "How one list of four shadows, on two empty boxes that share their left edge, draws the letters of the January 1, 2025 CSS Battle target."
target: /assets/targets/2025-01-01.png
target_url: https://cssbattle.dev/play/ET4DvCn6RpYnP3VBgRlS
colors: ["#3f9461", "#ffffff"]
player: beo
chars: 131
score: 714.77
match: 100
code: |
  <style>*{color:fff;margin:130 160;box-shadow:-30vw 0,30vw 0,-40px -4.4em,40px 4.4em;*{background:#3F9461;margin:-70 40-70 0;font:0'
---

The January 1 target shows white block letters on a green background, joined in a single shape. I read HNY, for Happy New Year. There are four vertical bars, and each one has a short arm on its right: the first three arms reach the next bar, the last one ends in the open. Beo draws it with one list of four shadows, given to html and to body. html is a small box lying down, body is a tall one, and they start at the same place on the left. So each shadow of the list gives a bar, and the arm that goes with it.

Use **Teaching colors** to tell the copies of html from the ones of body.

{% include animations/2025-01-01.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html, and body too */
  color: fff;                  /* white, for the shadows */
  margin: 130 160;             /* html: 80 × 40px, lying down */
  box-shadow:
    -30vw 0,                   /* first bar and its arm */
    30vw 0,                    /* last bar and its arm */
    -40px -4.4em,              /* second bar, arm at the top */
    40px 4.4em;                /* third bar, arm at the bottom */
  * {                          /* body */
    background: #3F9461;       /* goes to the whole canvas */
    margin: -70 40-70 0;       /* 40 × 180px, standing */
    font: 0'                   /* on body, 4.4em = 0 */
```

## How it works

### 1. Two boxes with the same left edge

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both. The nested `*` only matches what is inside html, so body.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given.

- html: 400 − 2 × 160 = 80px wide, 300 − 2 × 130 = 40px high.
- body: `-70 40-70 0` reads as four values, -70 at the top, 40 on the right, -70 at the bottom and 0 on the left. That makes 80 − 40 = 40px wide, and 40 + 2 × 70 = 180px high.

The 0 on the left puts both boxes at x = 160.

| | html | body |
| --- | --- | --- |
| x | 160 to 240 | 160 to 200 |
| y | 130 to 170 | 60 to 240 |
| size | 80 × 40px | 40 × 180px |
| font size | 16px | 0 |
| background | none | green |
| color | white | white |

### 2. The same list, read twice

Each shadow is a copy of its box, moved by two lengths. The horizontal ones are in `vw` and in `px`: they are the same on both boxes. The vertical ones are in `em`: 4.4 × 16 = 70.4px on html. On body, `font:0'` sets the font size to 0, so they are 0.

| shadow | copy of body | copy of html |
| --- | --- | --- |
| `-30vw 0` | x 40 to 80 | x 40 to 120, y 130 to 170 |
| `-40px -4.4em` | x 120 to 160 | x 120 to 200, y 59.6 to 99.6 |
| `40px 4.4em` | x 200 to 240 | x 200 to 280, y 200.4 to 240.4 |
| `30vw 0` | x 280 to 320 | x 280 to 360, y 130 to 170 |

The four copies of body all go from y = 60 to y = 240: they are the four bars. The ones of html are at three different heights.

### 3. A bar and its arm

On each row of this table, both copies start at the same x. html is twice as wide as body. So the first half of its copy lies on the bar, and the second half sticks out by 40px on the right.

If I remove one shadow from the list, a bar goes away together with its arm.

The first arm makes the H with the second bar. The second and third arms join the bars at the top, then at the bottom: that is the N. The last one has nothing to reach.

### 4. Two boxes that show nothing

html has no background, so the one of body goes to the whole canvas, and it is not painted a second time in the box of body. Both boxes are see-through.

A shadow is never painted under its own box, but it is painted under another one. This happens twice here:

- the second arm is inside the box of body, from y = 60 to y = 100. It is a shadow of html, so it shows;
- the third bar goes through the right half of html. It is a shadow of body, so it shows too.

The rest of the box of body, below the second arm, is the green gap in the middle of the N.

### 5. Four shadows without a color

A shadow without a color takes the one of the text. `color:fff` is enough for all of them, on both boxes. To check who draws what, I gave body a blue text color: the four bars turn blue, 28,800 pixels, and the four arms stay white.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| bars, x | 40, 120, 200 and 280, 40px wide | the same |
| bars, y | 60 to 240 | 60 to 240 |
| first and last arms, y | 130 to 170 | 130 to 170 |
| second arm, y | 59.6 to 99.6 | 60 to 100 |
| third arm, y | 200.4 to 240.4 | 200 to 240 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list for two boxes. With a second list on body in place of `font:0'`, and `5ch` in place of `40px` in both, the same picture takes 160 characters.
- Without `font:0'` and its semicolon (123 characters), the second bar goes up by 70.4px, the third one goes down, and 10,480 pixels change.
- The vertical lengths have to follow the font. With `70px` (129 characters), they are still there on body, and 10,560 pixels change.
- The horizontal ones must not follow it. With `5ch` in place of `40px` (129 characters), they drop to 0 on body too. Its two middle copies stay under their own box, two bars are missing, and 11,280 pixels change.
- `4.4em` is a rounded value: 70px is 4.375em. With `4.375em`, the code takes 135 characters, and 240 pixels change. With `4em` (127 characters), the arms are 6px off, and 1,200 pixels change.
- `30vw` is one character shorter than `120px`, and it is there twice. With `120px`, the same picture takes 133 characters.
- The quote is needed. With `font:0` alone (130 characters), there is no font name, the declaration is ignored, and the same 10,480 pixels change as without it. The quote opens an empty name, and the end of the file closes it. With `font:0 a`, the same picture takes 132 characters, and with `font-size:0`, 135.
- The open quote has to come last. With `font:0'` before the background (131 characters too), it swallows the rest of the code, and the canvas is white. Closed there, `font:0'';`, the same picture takes 132 characters.
- The 0 on the left is needed. With `-70 40-70` (129 characters), the 40 counts on both sides, body is 0px wide, and the four bars disappear: 22,480 pixels change.
- The 0 has to be on the left. With `-70 0-70 40` (131 characters too), body is the right half of html, and the arms stick out on the left of the bars. I get the official picture upside down, turned by half a turn.
- A width is longer. With `width:40;margin:-70 0`, the same picture takes 134 characters.
- The background is in the nested rule on purpose. In the first one (131 characters too), html colors the canvas, and body paints its own box in green, over the second arm: 1,600 pixels change.
- `color` serves the eight copies. With `#fff` in each shadow instead, the same picture takes 137 characters. Without any color (121 characters), the letters are black.
- In quirks mode, `color` accepts a value without its `#`. With `#fff`, the same picture takes 132 characters, and with `white`, 133. `background` keeps its `#`: without it (130 characters), the canvas is white.
- `40-70` needs no space before the minus sign. With it, the same picture takes 132 characters. The space in `-40px -4.4em` has to stay: without it (130 characters), the browser ignores the whole list, and the canvas is all green.
- The rules are nested. With `}*>*{` in place of `;*{`, the same picture takes 133 characters.
- The margins have no unit. With `px`, which also needs a space before the second `-70px`, the same picture takes 142 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 142 characters.

## If you try it at home

The target is a JPEG image. Its colors vary a little near the edges, by up to 16 levels out of 255, and its green is `#409462`, one level away from the code. In my Chrome (version 159 when this was written), 240 pixels differ from the target by more than 20 levels. They are on four rows, at the top and bottom edges of the second and third arms: with 70.4px, Chrome mixes white and green there. With `4.375em`, no pixel differs by more than 20 levels. The animation shows the shapes where the target has them.

The picture depends on the default font size. With 20px on html in place of 16px, 4.4em is 88px, the second arm goes above the bars and the third one below, and 4,320 pixels change. With 16px Arial, I get the same picture.

The page must have no doctype. With one, the margins without a unit and the color are ignored. One thin black strip is left, 70px below the top of the page, and 36,800 pixels change. With `px` and the `#` added, html and body are 0px high, and there is nothing left but the green. With heights of 40px and 180px as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.
