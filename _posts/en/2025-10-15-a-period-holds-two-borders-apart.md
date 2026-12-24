---
title: "A period holds two borders apart: a bar and a backwards E in 98 characters"
ref: 2025-10-15
permalink: /2025/10/15/a-period-holds-two-borders-apart/
description: "How three borders, and a period in a 10,000px font, cut the bar and the backwards E of the October 15, 2025 CSS Battle target out of a purple canvas."
target: /assets/targets/2025-10-15.png
target_url: https://cssbattle.dev/play/HSIfqqpJuqlxA03biI0m
colors: ["#eec8ea", "#8e2c88"]
player: selenit
chars: 98
score: 757.19
match: 100
code: |
  <a>.<style>*{border:solid 5vh#EEC8EA;+*{background:#8E2C88;margin:60;border-width:45 0}font:9em/0'
---

The October 15 target shows a purple vertical bar and a large purple E turned backwards, on a lavender pink background. Ilya Streltsyn does it the other way round: the canvas is purple, and everything pink is a border. html makes the frame, body makes the two slits of the E, and a makes the vertical line. A single period, in a huge font, keeps the second side of a out of the picture.

Use **Teaching colors** to tell the three borders apart, and **Wide view** to see the vertical line go past the canvas.

{% include animations/2025-10-15.html lang=page.lang %}

## The code, spaced out

```css
<a>.                            /* body > a, with a period inside */
<style>
* {                             /* every tag */
  border: solid 5vh#EEC8EA;     /* 15px */
  + * {                         /* a tag right after another one: body */
    background: #8E2C88;        /* goes to the whole canvas */
    margin: 60;                 /* body: 250 × 150px */
    border-width: 45 0          /* two bars, no sides */
  }
  font: 9em/0'                  /* 9 times the parent, lines with no height */
```

## How it works

### 1. One border for every tag

The browser adds html, head and body. The `<style>` tag ends up inside a. head and style are not displayed, so three boxes are left, one inside the other: html, body and a.

`5vh` is 5% of the 300px of the canvas: 15px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window. It has no margin, so its border makes a 15px frame around the canvas.

### 2. +* finds body

`+*` is nested in `*`, so it means `*+*`: a tag that comes right after another one, in the same parent. body comes right after head. html, head, a and style have no tag before them. The rule is for body only.

html has no background, so the one of body goes to the whole canvas. That is where all the purple comes from. If I give html a yellow background, the purple stays inside the box of body, and the rest turns yellow.

### 3. body makes the slits

The margin of 60px starts inside the frame of html. In quirks mode, body fills the height of html, minus its margins:

- width: 400 − 2 × 15 − 2 × 60 = 250px;
- height: 300 − 2 × 15 − 2 × 60 = 150px.

`border-width:45 0` replaces the 15px: 45px at the top and at the bottom, nothing on the sides. Between the two bars, 150 − 2 × 45 = 60px of purple are left.

### 4. a makes the vertical line

a has the border of the first rule, 15px on each side. It is an inline box. Its height does not come from the line height: it comes from the font. So a big font makes a tall box.

`9em` is 9 times the font size of the parent, and the rule applies to every tag:

| | font size |
| --- | --- |
| html | 9 × 16 = 144px |
| body | 9 × 144 = 1,296px |
| a | 9 × 1,296 = 11,664px, reduced to 10,000px by Chrome |

In my Chrome, a is 2,530px wide and 11,530px high. It goes from y = -5,645 to y = 5,885. Its top and bottom borders are far from the canvas. Its left border crosses it from top to bottom, from x = 75 to x = 90. a comes last, so this line is painted over the bars of body.

The `/0` sets a line height of 0. The line takes no room, so html and body keep their size.

### 5. The period pushes the right border away

a also has a right border. With this font, the period takes 2,500px of width in my Chrome, so the right border starts at x = 90 + 2,500 = 2,590. The dot itself, in black, is drawn from x = 1,164 to x = 2,225 and from y = 2,379 to y = 3,487. None of this is on the canvas.

Without the period, the right border sticks to the left one: the line is 30px wide.

### 6. What is left

The line goes over the first 15px of the two bars. On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| purple bar | 15 to 75 | 15 to 285 | 60 × 270px |
| pink line | 75 to 90 | 15 to 285 | 15 × 270px |
| purple E | 90 to 385 | 15 to 285 | 295 × 270px |
| slits | 90 to 325 | 75 to 120, 180 to 225 | 235 × 45px each |

The three arms of the E and its back are all 60px thick, like the bar.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The period costs one character. Without it (97 characters), the second border of a shows up from x = 90 to x = 105, and 2,700 pixels change.
- `+*` is two characters shorter than `body`, which gives the same picture in 100 characters. `>*` is as short as `+*`, but it matches a too: a gets the margin, the thick borders and the background, and 31,800 pixels change.
- The background is only on body. In the first rule (98 characters too), a gets it as well and covers the bars, and 34,500 pixels change.
- The border has to come before the nested rule. After it (98 characters too), it gives its 15px back to body on every side, and 17,700 pixels change.
- The font comes last, so its quote is the end of the code and does not need to be closed. `font` needs a font name, and an empty string is enough. Without the quote (97 characters), the browser ignores the whole declaration, a is only 34 × 48px, and 2,768 pixels change. With a one-letter name, `font:9em/0 a`, the same picture takes 99 characters.
- With the font before the nested rule, the string has to be closed: `font:9em/0'';+*{`. The same picture takes 99 characters.
- With two rules side by side, `*{` and `*+*{`, the same picture takes 100 characters.
- `/0` takes two characters. Without it (96 characters), html is 11,740px high, the bottom of the drawing leaves the canvas, and 17,700 pixels change.
- The font has to be big enough to push the right border out. With `4em`, a has a font size of 1,024px, its right border is still on the canvas, and 4,050 pixels change. `5em` gives the same picture as `9em`, with the same length.
- The `0` of `border-width:45 0` takes two characters with its space. Without them (96 characters), body gets sides of 45px, the line moves to x = 120, and 9,000 pixels change.
- `5vh` is one character shorter than `15px`, which gives the same picture in 99 characters.
- The margin and the border widths have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 102 characters.
- No space before the `#` of the border. With it, the same picture takes 99 characters.
- Nothing is closed at the end. With `'}</style>` added, the same picture takes 108 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: no pixel differs.

The box of a goes far past the canvas, so scrollbars can appear. My renders hide them. With visible scrollbars, 15px wide, html is only 385 × 285px, the slits get closer and shorter, and 27,375 pixels change, scrollbars included.

The page must have no doctype. With one, the margin and the border widths without a unit are ignored, and 46,170 pixels change. Adding `px` is not enough: html is then 3,069px high, and 15,900 pixels change. The CSS Battle judge gives the official code a 100% match.
