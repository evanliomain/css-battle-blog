---
title: "Two dots make a dash: a Morse row in 101 characters"
ref: 2025-04-13
permalink: /2025/04/13/two-dots-make-a-dash/
description: "How four hidden letters and one dotted border draw the pills and discs of the April 13, 2025 CSS Battle target."
target: /assets/targets/2025-04-13.png
target_url: https://cssbattle.dev/play/fadGsmBXgR2J9cc97SFe
colors: ["#e3cc9e", "#2a2753"]
player: beo
chars: 101
score: 752.75
match: 100
code: |
  W-<a>_<a>.<a>_<a>.<style>*{margin:5;background:#E3CC9E;a{border-top:dotted+53q#2A2753;font:212q/276%'
---

The April 13 target shows four midnight blue shapes in a row on a beige background: a pill, a disc, a pill, a disc. It looks like Morse code: dash, dot, dash, dot, the letter C. Beo writes the same thing in the code, `_`, `.`, `_`, `.`, with one letter per link. The letters are never seen. They only give their widths to four dotted borders, and a border that is exactly two dots wide turns into a dash.

Use **Wide view** to see the letters, below the canvas, and **Teaching colors** to tell the boxes apart.

{% include animations/2025-04-13.html lang=page.lang %}

## The code, spaced out

```css
W-                                /* 19.6px of text: it pushes the row */
<a>_<a>.<a>_<a>.                  /* four links: 100, 50, 100, 50px wide */
<style>
* {
  margin: 5;                      /* 10px between two links */
  background: #E3CC9E;
  a {
    border-top: dotted+53q#2A2753;  /* dots of 50px */
    font: 212q/276%'              /* 200.3px letters, a 552.9px line */
```

## How it works

### 1. Four links side by side

No `</a>` is written. A link can't contain another link, so each `<a>` closes the one before it. That gives four a in a row, all children of body. The first and the third hold a `_`, the two others a period. The `<style>` tag ends up inside the last one, and is not displayed.

`*` matches every element: html, body and the four a get the margin and the background. The nested `a` rule adds the border and the font to the four a only. `W-` is directly in body and stays at 16px.

### 2. Letters as rulers

A q is a quarter of a millimeter, so `212q` is 200.3px. After the line height, `font` needs a font name. Here it is a lone quote: it opens a string that the end of the code closes, and the name is empty. No font has that name, so the browser uses its default one, Times on my Mac.

In Times, a `_` is half as wide as the font size, and a period a quarter:

- `_`: 100.2px;
- `.`: 50.1px.

These are the widths of the four boxes, and of the four shapes.

### 3. W- sets the start

The four a are inline, so the margin only counts on the left and on the right: 5 + 5 = 10px between two boxes.

The row starts after `W-`. In my Chrome, these two characters take 19.56px. Add the 5px margins of html and body, and the one of the first a: 5 + 5 + 19.56 + 5 = 34.56px. Chrome paints the borders on whole pixels, from x = 35 to x = 135 for the first one. The last one ends at x = 365, so 35px are left on each side.

### 4. A very tall line

`276%` of 200.3px makes a line 552.9px high. The page is taller than the canvas, and the text is in the middle of its line. In my Chrome, the text of the a goes from y = 171 to y = 401.

A border at the top of an inline box doesn't push the line. It sits right above the text, so from y = 121 to y = 171. On the target, the row is at 125 to 175, I come back to this at the end.

The line height does a second job: it takes the letters out of the canvas, which stops at y = 300. They are black, and nothing hides them. In a taller window, they show up:

| | x | y |
| --- | --- | --- |
| `W-` | 11 to 24 | 340 to 350 |
| the two `_` | 35 to 135, 205 to 305 | 366 to 376 |
| the two `.` | 166 to 188, 337 to 359 | 331 to 353 |

### 5. Dots that make a dash

`53q` is 50.08px, and a border is rounded down to whole pixels: 50px. The `+` is only the sign of the number.

A dotted border draws round dots, as wide as it is thick. On a period, 50px wide, there is room for one: a disc.

On a `_`, 100px wide, there is room for exactly two. Two discs of 50px that touch would leave a notch at the top and at the bottom. But the pill has straight edges. I tried other widths, with the same 50px border:

| width | what Chrome draws |
| --- | --- |
| 99px | one dot |
| 100px | one bar with round ends |
| 101px | two dots, 1px apart |

With a see-through color, the bar has the same shade everywhere: it is one shape, not two dots that overlap. I get the same thing with borders of 20, 30 and 37px on boxes twice as wide. When two dots fill the box and no gap is left, the dotted line becomes a solid line with round ends. That is a pill: two half discs with a radius of 25px, and 50px of straight edge in between.

### 6. The background

The one of html goes to the whole canvas. Each a also has its own, behind its border and its text. It has the same beige, so it can't be seen, and it hides nothing: with the background on html only, no pixel changes.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| pills | 35 to 135, 205 to 305 | 125 to 175 | 100 × 50px |
| discs | 145 to 195, 315 to 365 | 125 to 175 | 50 × 50px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One letter gives one width. No `width`, no `display`, no class to tell the pills from the discs.
- `<a>` closes itself. With each `</a>` written, except the last one, the same picture takes 113 characters. A `<b>` doesn't close the one before: with four `<b>` and the rule on `b` (101 characters), the boxes are nested, and 8,408 pixels change.
- `W-` is two characters. Without it (99 characters), the row starts at x = 15, and 7,406 pixels change. With `W` alone (100 characters), it starts at x = 30, but the second pill also splits into two discs: once rounded to whole pixels, its box is 101px wide.
- The sizes have little room. With `52q` (101 characters), the border is 49px thick, and each pill becomes two discs. With `54q`, it is 51px thick, and each pill becomes one disc. With `214q` for the font, each pill becomes two discs, and with `211q`, the first one is down to a single disc.
- `212q` is one character shorter than `200px`, and `53q` one shorter than `50px`. Each of these gives the same picture in 102 characters.
- The quote is a font name in a single character, and it can stay open. Without it (100 characters), the whole `font` is ignored, the letters stay at 16px, and 13,916 pixels change. With `Times`, the same picture takes 105 characters.
- Without `/276%` (96 characters), the letters come into the canvas and the borders almost leave it. 18,772 pixels change.
- Without `margin:5;` (92 characters), the shapes touch, and 6,678 pixels change.
- With the background on html only, in a rule `&`, the same picture takes 103 characters.
- `solid` in place of `dotted` (100 characters) gives four rectangles, and 2,600 pixels change.
- No space before the `#` of the border. With it, the same picture takes 102 characters.
- The margin has no unit: quirks mode reads it as pixels. With `px`, the same picture takes 103 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 112 characters.

## If you try it at home

In my Chrome (version 159 on a Mac when this was written), the row is 4px too high: from y = 121 to y = 171, instead of 125 to 175. If I give each pixel the closer of the two colors, 2,308 pixels differ from the target. If I move my render down by 4px, 124 are left. They are all on the round ends, less than 0.4px away from the curve. The straight edges are identical.

These 4px come from the font. With `Times New Roman` in place of the empty name, the letters have the same widths but the text is 221px high instead of 230px. The row is then at 125 to 175 in my Chrome too, with the same 124 pixels.

With a doctype, the margin without a unit is ignored, and 6,678 pixels change. With a doctype and `5px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
