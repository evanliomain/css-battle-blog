---
title: "Twelve squares, two hidden in the frame: a calendar in 162 characters"
ref: 2025-08-02
permalink: /2025/08/02/twelve-squares-two-hidden/
description: "How five borders on html, body, p, h2 and h1, and one margin in em, draw the frame and the ten squares of the August 2, 2025 CSS Battle target."
target: /assets/targets/2025-08-02.png
target_url: https://cssbattle.dev/play/XB5N3yznafRYaug2oWEO
colors: ["#31938c", "#ffffff"]
player: selenit
chars: 162
score: 685.41
match: 100
code: |
  <p><h2><h1><style>*{border:solid 5pc#31938C}&{margin:-55-20;border-radius:25vw;*{margin:60 30 30;*{border:5vh dashed#fff;width:150;margin:35 min(6.3em - 352%)-115
---

The August 2 target looks like a calendar. A white frame with round corners sits on a teal background. Inside, a teal panel holds ten small white squares, in rows of three, four and three. Ilya Streltsyn draws all of it with borders, on five boxes. Each row is a dashed border with four squares. The three rows have the same margin, but not the same font size, so two of them slide sideways. One square of each then lands on the white frame, where it can't be seen.

Use **Teaching colors** to see the two hidden squares, and **Wide view** to see the border of html that goes past the canvas.

{% include animations/2025-08-02.html lang=page.lang %}

## The code, spaced out

```css
<p><h2><h1>                         /* three rows: 16px, 24px and 32px text */
<style>
* {
  border: solid 5pc#31938C          /* 80px, on html and body */
}
& {                                 /* html */
  margin: -55-20;                   /* 440 × 410px, bigger than the canvas */
  border-radius: 25vw;              /* 100px outside, 20px inside */
  * {                               /* body */
    margin: 60 30 30;               /* 220 × 160px, filled by its borders */
    * {                             /* p, h2 and h1 */
      border: 5vh dashed#fff;       /* 15px: replaces the teal border */
      width: 150;                   /* 180px with the borders */
      margin:
        35                          /* top */
        min(6.3em - 352%)           /* sides: -110.4px, -60px, -9.6px */
        -115                        /* bottom: the next row goes up */
```

## How it works

### 1. Five boxes, three rules

The browser adds html, head and body. A heading can't contain another heading, so `<h1>` closes `<h2>`, and `<h2>` closes `<p>`. The three tags are side by side in body. The `<style>` tag ends up in h1. head and style are not displayed. That leaves five boxes.

The rules are nested, and each level goes one step deeper:

- `*` matches everything;
- `&` matches html;
- `*` inside `&{…}` matches everything inside html, so body and its children;
- `*` inside that one starts one level lower, at the children of body.

When two rules set the same property, the last one wins here. So p, h2 and h1 lose the teal border and the margins of body.

| | x | y | size |
| --- | --- | --- | --- |
| html | -20 to 420 | -55 to 355 | 440 × 410px |
| body | 90 to 310 | 85 to 245 | 220 × 160px |
| p | 59.6 to 239.6 | 200 to 230 | 180 × 30px |
| h2 | 110 to 290 | 150 to 180 | 180 × 30px |
| h1 | 160.4 to 340.4 | 100 to 130 | 180 × 30px |

### 2. html makes the background and the round corners

`5pc` is 5 × 16 = 80px. The margins of html are negative, so html is bigger than the canvas: 400 + 2 × 20 = 440px wide and 300 + 2 × 55 = 410px high. Its border covers the edges of the canvas and leaves a hole of 280 × 250px, from (60, 25) to (340, 275).

Nothing in the code paints the hole. It shows the white of the page.

`25vw` is 100px. That is the radius on the outside of the border. On the inside, it loses the thickness of the border: 100 − 80 = 20px. The outside corners are cut too, but the parts they remove are all off the canvas.

### 3. body is nothing but border

With 30px on each side, body is 280 − 2 × 30 = 220px wide. Its height is 250 − 60 − 30 = 160px. Its borders take 2 × 80 = 160px in both directions. The content is 60px wide and 0px high: a line in the middle of the panel, at y = 165. The panel is solid teal, without any background.

The 60px that are left matter later: the percentages of the children are based on them.

### 4. One dashed border, four squares

p, h2 and h1 are empty and have no height. `5vh` is 15px, so each box is 15 + 0 + 15 = 30px high, and 150 + 2 × 15 = 180px wide.

A dash is twice as long as it is thick: 30 × 15px here. The dashes of the top border sit right on top of the dashes of the bottom border, and each pair makes a 30 × 30px square. The left and right borders are part of the first and the last square. There is room for four squares and three gaps of 20px: 4 × 30 + 3 × 20 = 180px.

### 5. The rows go up

p comes first, 35px below the line in the middle of body: 165 + 35 = 200. Then the bottom margin of a box and the top margin of the next one collapse. One is negative and the other positive, so they add up: 35 − 115 = -80px. The box is 30px high, so the next one starts 30 − 80 = -50px from the previous one. h2 is at y = 150, and h1 at y = 100. The first tag is the bottom row.

### 6. The font size moves the rows sideways

`min()` has only one value to compare. It is there because a subtraction in a margin needs a math function. `352%` is based on the 60px of the content of body: 211.2px. The `em` depends on the box:

| | font size | 6.3em | minus 211.2px | left edge |
| --- | --- | --- | --- | --- |
| p | 16px | 100.8px | -110.4px | 59.6 |
| h2 | 24px | 151.2px | -60px | 110 |
| h1 | 32px | 201.6px | -9.6px | 160.4 |

From one tag to the next, the font grows by 8px, so the row moves by 6.3 × 8 = 50.4px. That is almost one square plus one gap, 50px. In my Chrome, the squares of the three rows are painted in the same columns, on whole pixels.

### 7. Two squares disappear

The three rows have twelve squares. The first square of p is painted from x = 60 to x = 90, and the last one of h1 from x = 310 to x = 340. Those are the two sides of the white frame, 30px wide each. White on white, they can't be seen. With red dashes, both of them show up.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| white frame, outside | 60 to 340 | 25 to 275 |
| teal panel | 90 to 310 | 85 to 245 |
| top row | 160, 210, 260 | 100 to 130 |
| middle row | 110, 160, 210, 260 | 150 to 180 |
| bottom row | 110, 160, 210 | 200 to 230 |

For the rows, x is the left edge of each 30px square.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The first border is written on `*`, and the dashed one replaces it on the rows. With `&,&>*` in place of the first `*`, only html and body get the teal border, and the same picture takes 166 characters.
- `min(` is one character shorter than `calc(`. With `calc(`, the same picture takes 163 characters.
- `6.3em` and `352%` give steps of 50.4px. For exact steps of 50px, `6.25em - 350%` gives the same picture in 163 characters.
- `352%` stands for `211.2px`. Written in pixels, the same picture takes 165 characters.
- The tags choose the font sizes. With `<p><p><p>` (160 characters), the three rows all sit at the place of the bottom one, and 2,700 pixels change: three squares.
- With a plain `-60` on the sides (147 characters), all twelve squares are visible, and 1,800 pixels change: the two squares that should be hidden.
- With `solid` in place of `dashed` (161 characters), each row is a full bar, and 5,400 pixels change.
- Without the `-115` (158 characters), the rows go down instead of up, body gets taller, and 17,507 pixels change.
- Without the radius (143 characters), 419 pixels change, all in the four corners of the frame.
- `5pc` is one character shorter than `80px`, `5vh` one shorter than `15px`, and `25vw` one shorter than `100px`. Each of these gives the same picture in 163 characters.
- The margins and the width have no unit: without a doctype, the browser reads them as pixels. With `px`, the same picture takes 179 characters.
- No space before a `#` or a minus sign, except inside `min()`, where the minus needs one on each side. A space before each `#` gives the same picture in 164 characters, and so does a space before `-20` and `-115`.
- The rules are nested. Written side by side, with `* *{` and `* * *{`, the same picture takes 168 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 173 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 141 pixels differ from the target. All of them are on the edges of the four round corners of the frame, less than 1px away from the curve. The straight edges and the ten squares are identical.

The page must have no doctype. With one, the margins and the width without a unit are ignored, and 45,938 pixels change. With a doctype and `px` everywhere, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
