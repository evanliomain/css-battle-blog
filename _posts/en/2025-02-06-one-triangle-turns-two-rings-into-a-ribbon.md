---
title: "One triangle turns two rings into a ribbon: a navy curl around a disc in 159 characters"
ref: 2025-02-06
permalink: /2025/02/06/one-triangle-turns-two-rings-into-a-ribbon/
description: "How one gradient on html and body, a font size of 0 and a three-point clip-path draw the curled ribbon of the February 6, 2025 CSS Battle target."
target: /assets/targets/2025-02-06.png
target_url: https://cssbattle.dev/play/FJDKq5DqRuJUsEofydJl
colors: ["#d95362", "#2d3464"]
player: h_blierzt
chars: 159
score: 687.89
match: 100
code: |
  <stylE>*{background:radial-gradient(1q,#2D3464,4cap,#D95362 0 5pc,#2D3464 0 30vw,#D95362)0 30px;*{margin:-81%0%76;font:0'';clip-path:polygon(62%92%,200%92%,0 0
---

The February 6 target shows a navy disc on a coral pink background. A wide navy ribbon goes three quarters of the way around it. At the top, it curves the other way and leaves the canvas. H_Bliertz paints the same disc and the same ring on html and on body, 200px apart. A triangle cuts body, so that one ring takes over from the other. A font size of 0 removes the second disc.

Use **Teaching colors** to tell html from body, and **Wide view** to see the part of body above the canvas.

{% include animations/2025-02-06.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                          /* html and body */
  background:
    radial-gradient(
      1q,                    /* a circle */
      #2D3464,               /* navy from the center */
      4cap,                  /* a hint: up to here */
      #D95362 0 5pc,         /* pink up to 80px */
      #2D3464 0 30vw,        /* navy up to 120px */
      #D95362                /* pink beyond */
    )
    0 30px;                  /* 30px lower */
  * {                        /* body only */
    margin: -81%0%76;        /* from y = -324 to y = 224 */
    font: 0'';               /* 4cap is 0: no disc */
    clip-path: polygon(      /* a triangle */
      62%92%,                /* (248, 180) */
      200%92%,               /* (800, 180) */
      0 0                    /* (0, -324) */
```

## How it works

### 1. Two boxes, one background

The browser adds html, head and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The second one is nested in it, so it needs a parent that is matched too: of the two boxes, only body has one.

The page has no doctype, so it is in quirks mode. html and body fill the height they are given, and a margin can do without its unit. Here is what I read:

| | html | body |
| --- | --- | --- |
| x | 0 to 400 | 0 to 400 |
| y | 0 to 300 | -324 to 224 |
| size | 400 × 300px | 400 × 548px |
| font size | 16px | 0px |

### 2. Three sharp edges

The gradient has three edges:

- the disc stops at `4cap`. `cap` is the height of the capital letters of the font. In my Chrome, 4cap is 42.3px;
- the pink stops at `5pc`, or 5 × 16 = 80px;
- the ring stops at `30vw`, 30% of the 400px of the canvas: 120px.

A stop cannot come before the previous one. So each `0` is moved up to the position just before it, and the color changes at once. The last pink has no position. It would be at `1q`, or 0.945px, so it moves up to 120px too.

### 3. A length alone between two commas

`4cap` has no color. This is a color hint: it tells where the middle of the mix between two colors falls. Here, the next color is `#D95362 0`, and its `0` moves up to the hint. The middle of the mix is then at its very end. Nothing is mixed: the navy stays flat up to 42.3px, then the pink starts.

So the hint does the job of a plain color stop. With `#2D3464 4cap`, a space in place of the comma, no pixel changes.

### 4. Where the two centers land

The background image is as large as its box, so its center is in the middle of the box. `0 30px` then moves it down by 30px:

- on html, 300 ÷ 2 + 30 = 180. The center is at (200, 180), and the ring touches the bottom of the canvas;
- on body, -324 + 548 ÷ 2 + 30 = -20. The center is at (200, -20), above the canvas.

The image repeats, so one more ring sits above the one of html. Its center is at y = -120, and it stops at y = 0: nothing of it shows in the canvas.

### 5. A margin in percent of the width

`-81%0%76` has three values. The percentages are taken from the width, 400px, even for the top:

- top: -81% of 400 = -324px;
- sides: 0;
- bottom: 76px.

The height of body is 300 + 324 − 76 = 548px. The two centers are 180 + 20 = 200px apart. That is 80 + 120, the inner radius of one ring plus the outer radius of the other. On the vertical line x = 200, both rings cover exactly y = 60 to y = 100. This is where one can take over from the other.

### 6. No disc on body

With its disc, body would show the bottom of it at the top of the canvas, down to y = 22. `font:0''` sets the font size to 0, so `4cap` is 0 too, and the disc is gone. `5pc` and `30vw` do not depend on the font: the ring stays.

`font` needs a size and a family name. `''` is an empty name, and it is enough.

### 7. Three points

The percentages of the `polygon` are taken from the box of body, 400 × 548px. Its top left corner is at (0, -324):

| point | x | y |
| --- | --- | --- |
| `62%92%` | 248 | 504.2 − 324 = 180.2 |
| `200%92%` | 800 | 180.2 |
| `0 0` | 0 | -324 |

Each side has a job:

- the left side, from (0, -324) to (248, 180.2), cuts the two rings where they overlap. It enters the ring of html at (189, 60.5) and leaves it at (209, 100.5). It then passes 43px from the center of the disc, and the disc has a radius of 42.3px: it is left whole;
- the bottom side cuts the ring of html at y = 180.2. This is the end of the ribbon;
- the right side has to stay out of the way. The point at 200% is outside body. On the line y = 0, this side is at x = 514, past the canvas.

### 8. What covers what

body is painted over html. Inside the triangle, its pink hides the ring of html from the top to the right, the missing quarter. Its navy draws the arc that goes up to the right. Outside the triangle, body does not exist, and html shows.

With a see-through body, I get the full ring of html around its disc. With no `clip-path`, body covers everything down to y = 224: only the bottom of the ring of html is left, and the disc is gone.

### 9. Against the target

| | computed | on the target |
| --- | --- | --- |
| disc, left and right | x = 157.7 to 242.3 | x = 158 to 242 |
| ring of html, left | x = 80 to 120 | x = 80 to 120 |
| ribbon at x = 200 | y = 60 to 100 | y = 60 to 100 |
| end of the ribbon | y = 180.2 | y = 180 |
| end of the ribbon, sides | x = 280 to 320 | x = 280 to 320 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The nested `*{` is shorter than naming body. With `body{` instead, the same picture takes 162 characters.
- The hint saves nothing: `#2D3464,4cap` and `#2D3464 4cap` have the same length, and both give the same picture in 159 characters.
- `4cap` goes with `font:0''`. Without `font:0''` (150 characters), the bottom of the second disc shows at the top, and 1,182 pixels change. With `42px` and no `font` (150 characters too), I count 1,230.
- The two quotes of `font:0''` are needed. With `font:0` alone (157 characters), the declaration is dropped, and I get the same 1,182 changed pixels. `font-size:0` gives the same picture in 162 characters.
- `5pc` and `30vw` are each one character shorter than `80px` and `120px`, for the same picture.
- Each `0` keeps an edge sharp. Without the one before `5pc` (157 characters), the disc fades into the pink, and 17,305 pixels change. Without the one before `30vw` (157 characters), the pink fades into the ring, and 24,271 pixels change.
- `1q` is shorter than `circle`, and it lets the last color go without a position. With `circle`, a `0` is needed after the last pink, and the same picture takes 165 characters.
- `0 30px` works in pixels, so it moves both centers by the same amount. With `at 50%60%` after `1q` instead (163 characters), html does not move, but the center of body goes to y = 4.8, and 4,767 pixels change.
- The `px` of `30px` is needed. Without it (157 characters), the whole background is dropped, and the canvas is white.
- `-81%` is short, and needs no space after it. With `-324 0 76`, the same picture takes 160 characters. With `-80%` (159 characters), body starts at -320px, its ring goes 2px lower, and 443 pixels change.
- The triangle takes three points instead of four. Without the `clip-path` (122 characters), 17,427 pixels change.
- With `100%` in place of `200%` (159 characters), the right side of the triangle cuts the top of the ribbon, and 1,506 pixels change.
- `62%` is a tight fit. With `60%` (159 characters), the triangle bites into the disc, and 228 pixels change. With `70%` (159 characters), the change of ring comes too late, the ribbon has a notch, and 201 pixels change.
- `62%92%`, `200%92%`, `-81%0%76` and `)0 30px` do without a space. Each space would add a character for the same picture.
- The `clip-path` comes last, so its parenthesis stays open too. With `)}}</style>` added, the same picture takes 170 characters.
- The capital `E` of `<stylE>` saves nothing. Upper and lower case are the same in a tag name, and `<style>` gives the same picture in 159 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 858 pixels differ from the target. 818 of them are on the curves, about 1px away from the edge at most. In my Chrome, the edges of the gradient are not smoothed, and those of the target are. The other 40 are the end of the ribbon: the triangle stops at 180.2 instead of 180, so this row of pixels is a little pink.

There is no text, but the disc follows the font. In my Chrome, the default font is Times. With Times New Roman, `4cap` is 42.4px, and 16 pixels change. With Arial, it is 45.8px, and 936 pixels change.

The page must have no doctype. With one, the margin of body is ignored because `76` has no unit. html is only 8px high, its background repeats every 8px, and 35,804 pixels change. With `76px`, html has no height at all, and the canvas is white. The CSS Battle judge gives the official code a 100% match.
