---
title: "A list turned on its side: four framed discs in 153 characters"
ref: 2026-01-02
permalink: /2026/01/02/a-list-turned-on-its-side/
description: "How four list items, their bullets and a quarter turn of the page draw the January 2, 2026 CSS Battle target."
target: /assets/targets/2026-01-02.png
target_url: https://cssbattle.dev/play/Ucqd5CzqKg0HxnF5cW2z
colors: ["#4a9a86", "#fae29e"]
player: beo
chars: 153
score: 693.06
match: 100
code: |
  <li><li r><li><li r><style>[r]{scale:-1}&{rotate:90deg;background:#4A9A86;li{border:solid+11q;color:FAE29E;padding:1 4%9;margin:20 50%20 72;font:25vw/.5'
---

The January 2 target shows a row of four pale yellow frames on a green background, taller than wide. Each one holds a disc: low, high, low, then high. Beo writes a list of four items. The frame is the border of the item, and the disc is its bullet. Two of the items are flipped, then the whole page makes a quarter turn: the column becomes a row.

Use **Wide view** to see the page before its quarter turn, when the last item is below the canvas.

{% include animations/2026-01-02.html lang=page.lang %}

## The code, spaced out

```css
<li><li r><li><li r>            /* four list items, two with an attribute */
<style>
[r] {
  scale: -1                     /* flips the 2nd and the 4th */
}
& {                             /* html */
  rotate: 90deg;                /* a quarter turn, clockwise */
  background: #4A9A86;          /* green */
  li {
    border: solid +11q;         /* 10px, in the text color */
    color: FAE29E;              /* pale yellow: border and bullet */
    padding: 1 4% 9;            /* top, sides, bottom */
    margin: 20 50% 20 72;       /* top, right, bottom, left */
    /* 100px font, 50px line, and an empty name for the font */
    font: 25vw/.5'
```

## How it works

### 1. Four items in a column

Each `<li>` closes the previous one, so the four items sit side by side in the tree, in body. The `<style>` tag is inside the last one, and it is not displayed. The `r` attribute has no value: `[r]` only checks that it is there.

At the top level of the style sheet, `&` matches the root, html. Before the turn, I measure:

| | x | y |
| --- | --- | --- |
| html | 0 to 400 | 0 to 420 |
| body | 8 to 392 | 20 to 400 |
| li 1 | 80 to 200 | 20 to 100 |
| li 2 | 80 to 200 | 120 to 200 |
| li 3 | 80 to 200 | 220 to 300 |
| li 4 | 80 to 200 | 320 to 400 |

The fourth item is below the canvas.

### 2. Margins that collapse

body keeps its default margin of 8px, so it is 384px wide. The items have 72px of margin on the left, and 50% of 384px on the right: 192px. That leaves 120px for the box, border included.

The margins of 20 at the top and at the bottom don't add up. Between two neighbors, they collapse: the gap is 20px. The first and the last ones also collapse with the margin of body, which starts at y = 20 and ends 20px above the bottom of html.

### 3. The frame

`11q` is 10.39px, and Chrome rounds a border down: 10px. The border has no color of its own, so it takes the text color, `FAE29E`.

`/.5` sets the height of the line to half of the font: 50px. The total height of the box is 10 + 1 + 50 + 9 + 10 = 80px.

### 4. The disc is a bullet

Each `<li>` has a bullet, a disc in the text color, and its size follows the font. `25vw` is a quarter of the width of the window, so 100px. At this size, the bullet is 30px wide.

There is no `<ul>` around the items, and the page is in quirks mode, without a doctype. In this case, Chrome puts the bullet inside the box: the computed value of `list-style-position` is `inside`. The side padding of 4%, 15.36px, moves the bullet away from the border. In the box, before the turn, the disc goes from 25 to 55px from the left edge.

### 5. A half turn for two

`scale:-1` flips a box in both directions, around its own center. It gives the same picture as a half turn. The frame is symmetrical, so it doesn't change. The bullet moves from the left to the right.

### 6. A quarter turn for the page

`rotate:90deg` turns html around its center. As html is 420px high, this center is at (200, 210), and not in the middle of the canvas. What was at the top goes to the right, and what was on the left goes to the top. After the turn, I measure:

| | x | y | disc |
| --- | --- | --- | --- |
| li 4 | 10 to 90 | 90 to 210 | low |
| li 3 | 110 to 190 | 90 to 210 | high |
| li 2 | 210 to 290 | 90 to 210 | low |
| li 1 | 310 to 390 | 90 to 210 | high |

All four are in the canvas now, 10px from the sides and 90px from the top and the bottom. The box of html starts at y = 10 after the turn, but its background goes to the canvas: the 10px above it are green too.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `<li>` brings its disc for free. The font sets its size, and the line also gives the frame its height.
- The color is written once, in `color`, for the border and for the bullet. With the color in the border too, `solid+11q#FAE29E`, the same picture takes 160 characters. With the color in the border only (147 characters), the discs are black: 3,000 pixels change.
- No `#` in `color`: quirks mode accepts it. With it, the same picture takes 154 characters. In `background`, the `#` is needed: without it (152 characters), the green is lost, and 103,048 pixels change.
- The two `r` attributes and `[r]` choose the items to flip. With `li{&:nth-child(2n){scale:-1}` and no attribute, the same picture takes 161 characters.
- `scale:-1` is 5 characters shorter than `rotate:180deg`, which gives the same picture in 158 characters. Without the whole `[r]` rule and the two attributes (136 characters), the four discs are high: 2,992 pixels change.
- `rotate:90deg` is on html, so it turns the four items at once. Without it (140 characters), they stay in a column, and 25,690 pixels change.
- `&` is html in one character. With `html`, the same picture takes 156 characters.
- `11q` is one character shorter than `10px`, which gives the same picture in 154 characters. With `10q` (153 characters), the border is 9px wide, and 9,385 pixels change.
- `50%20` and `4%9` need no space after the `%`. With a space in one of them, the same picture takes 154 characters. With `192` instead of `50%`, or `15` instead of `4%`, the space is needed, and the same picture takes 154 characters too.
- `25vw` is one character shorter than `100px`, which gives the same picture in 154 characters.
- The `font` property needs the name of a font. A lone `'` opens an empty string, and the end of the code closes it. With ` a` instead of `'`, the same picture takes 154 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 164 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the frames are exactly those of the target, but the discs are 2px off. The target puts their centers at x = 50, 150, 250 and 350. I measure 48, 152, 248 and 352. 790 pixels differ, all of them in the discs or on their edges. Their size is the same, 30px.

The place of the bullet depends on the font. The code gives no name, so the browser uses its default font. When I write `Times New Roman` in the string, the discs land where the target has them. 446 pixels still differ, on the edges of the discs. The animation above uses the position of the target.

The page must have no doctype. With one, `color`, `padding` and `margin` are ignored, and 40,010 pixels change. With `px` and the `#` added, 5,984 pixels still change: the bullets go outside the frames. With `list-style:inside` as well, the picture is the same as mine again. The CSS Battle judge gives the official code a 100% match.
