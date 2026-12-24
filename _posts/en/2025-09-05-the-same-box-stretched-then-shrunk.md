---
title: "The same box, stretched then shrunk: three tilted rectangles in 160 characters"
ref: 2025-09-05
permalink: /2025/09/05/the-same-box-stretched-then-shrunk/
description: "How three empty paragraphs piled up in the same place, two rotations and two scales draw the three tilted rectangles of the September 5, 2025 CSS Battle target."
target: /assets/targets/2025-09-05.png
target_url: https://cssbattle.dev/play/bfj4QN1ZXrfVFgbEKgW2
colors: ["#ca8e75", "#feff58", "#414b81"]
player: cbolson
chars: 160
score: 687.05
match: 100
code: |
  <p><p b><p><style>*{background:var(--b,#ca8e75)}p{--b:#feff58;height:200;margin:50 82-250;rotate:15deg}[b]{--b:#414b81;scale:1.55.6;rotate:-15deg;+p{scale:.36.3
---

The September 5 target shows a yellow rectangle on a light brown background, tilted to the right. A wide dark blue band crosses it, tilted the other way. In the middle, there is a small yellow rectangle with the same tilt as the large one. cbolson piles up three empty paragraphs of the same size in the same place. The first one stays as it is, the second one is stretched, and the third one is shrunk.

Use **Teaching colors** to tell the three paragraphs apart, and **Wide view** to see where the second one would be without its negative margin.

{% include animations/2025-09-05.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* the large yellow rectangle */
<p b>                           /* the blue band */
<p>                             /* the small yellow rectangle */
<style>
* {
  background: var(--b,#ca8e75)  /* the color in --b, or else brown */
}
p {
  --b: #feff58;                 /* yellow */
  height: 200;
  margin: 50 82-250;            /* 50px, 82px and -250px */
  rotate: 15deg
}
[b] {                           /* the second p */
  --b: #414b81;                 /* blue */
  scale: 1.55.6;                /* 1.55 and .6: 341 × 120px */
  rotate: -15deg;
  + p {                         /* the third p */
    scale: .36.3                /* .36 and .3: 79.2 × 60px */
```

## How it works

### 1. Three equal boxes

The three p are empty. The `<style>` tag ends up inside the third one, but it is not displayed.

body has a margin of 8px by default, and each p has 82px on the left and on the right. What is left is 400 − 2 × (8 + 82) = 220px. The height is written: 200px.

At the top, the 8px of body and the 50px of the first p merge, and only the largest one counts. The first p goes from y = 50 to y = 250. Its center is (200, 150), the center of the canvas.

### 2. One pile

A p starts below the one before it. Between the two, the bottom margin of the first and the top margin of the second merge. When one is negative, they are added: -250 + 50 = -200px. This is exactly the height of a p, so the next one goes back up to y = 50.

I measure the three boxes in the same place: 220 × 200px, at x = 90 and y = 50. Without the -250, they start at y = 50, 300 and 550. The later p is painted over the earlier one, in the order of the page.

### 3. Two tilts

The p rule turns the three boxes by 15°, each one around its center. As the three centers are the same point, the pile stays centered.

`[b]` matches the second p. An attribute selector weighs more than a tag name, so its `rotate:-15deg` replaces the 15° of the p rule, wherever the two rules are placed. The third p has no `rotate` of its own. It keeps the 15°, and its sides are parallel to those of the first one.

### 4. Two scales

`scale` takes one number for the width and one for the height. `1.55.6` has no space: a number can only hold one dot, so the second dot starts a new number.

| | scale | size | tilt |
| --- | --- | --- | --- |
| first p | none | 220 × 200px | 15° |
| second p | 1.55 and 0.6 | 341 × 120px | −15° |
| third p | 0.36 and 0.3 | 79.2 × 60px | 15° |

The browser applies `scale` to the box first, then `rotate`, whatever the order in the code. So the box is stretched along its own sides and stays a rectangle. I also rendered the opposite order, with `transform:scale(1.55,.6)rotate(-15deg)`: the blue band is no longer a rectangle, its corners are not square.

On the target, I measure three rectangles of 220 × 200px, 340 × 120px and 80 × 60px, with the same tilts. The sizes of the code are at most 1px away.

### 5. One background, three colors

`background:var(--b,#ca8e75)` is on every element. It paints the color in `--b`, and the brown when `--b` does not exist.

- html and body have no `--b`, so they are brown. The background of html covers the whole canvas.
- The p rule sets `--b` to yellow.
- `[b]` replaces it with blue, for the second p only. The third p is next to it, not inside it, so it stays yellow.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids writing `background` three times. With `background:#ca8e75`, `background:#feff58` and `background:#414b81`, the same picture takes 165 characters.
- The brown is a fallback. With `--b:#ca8e75;background:var(--b)` in the `*` rule, the same picture takes 164 characters.
- `scale` resizes the box around its center, so nothing has to be moved. With a height and margins for the two other p, `height:120;margin:90 21.5-210` and `height:60;margin:120 152.4`, the code takes 192 characters, and 1,611 pixels change along the edges.
- `scale` is also shorter than `transform`. With `transform:scale(1.55,.6)` and `transform:scale(.36,.3)`, the same picture takes 184 characters.
- `b` marks the second p. Without it, `p+p` matches the third p too, which then has to get its yellow and its 15° back. The same picture takes 183 characters.
- `+p` is nested in `[b]`. With `}[b]+p{` instead, the same picture takes 163 characters.
- 1.55 is enough. With 1.545, closer to the 340px of the target, the code takes 161 characters, and 1,171 pixels change. With 1.5 (159 characters), the band is only 330px wide, and 2,344 pixels change.
- `1.55.6` and `.36.3` have no space between the two numbers. With the two spaces, the same picture takes 162 characters.
- No space in `82-250` either: the minus sign starts a new number. With the space, the same picture takes 161 characters.
- The height and the margins have no unit: quirks mode reads them as pixels. With `px`, `-250px` needs its space back, and the same picture takes 169 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 170 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,047 pixels differ from the target. All of them are less than 1px away from the edge of a rectangle.

body is 492px high and starts at y = 50, so the page can be scrolled. My render hides the scrollbar. With a scrollbar of 15px, the window is only 385px wide, and the p are 205px wide instead of 220px. On those 385 columns, 9,021 pixels change.

The page must have no doctype. With one, the height and the margins without a unit are ignored, and 56,869 pixels change. With `px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
