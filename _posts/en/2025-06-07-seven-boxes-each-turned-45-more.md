---
title: "Seven boxes, each turned 45° more: a frame and a flower in 161 characters"
ref: 2025-06-07
permalink: /2025/06/07/seven-boxes-each-turned-45-more/
description: "How seven nested boxes in the same place, each turned 45° more than its parent, draw the flower and the frame of the June 7, 2025 CSS Battle target."
target: /assets/targets/2025-06-07.png
target_url: https://cssbattle.dev/play/oAJaNdW4iLhnPkP2dKt1
colors: ["#5aa4b7", "#000000"]
player: jrojko
chars: 161
score: 686.23
match: 100
code: |
  <dl><dt><dl><dt><dl><style>&,dl{box-shadow:0 74q,63q 74q,-63q 74q}*{margin:35%40%;border-radius:1ic;border:solid 11q;*{margin:-10;rotate:45deg;background:#5AA4B7
---

The June 7 target shows a black frame on a teal background. Its four bars have round ends and cross at the corners. In the middle, there is a small black flower with eight petals. Juraj Rojko puts seven boxes in the same place, one inside the other, and turns each one 45° more than its parent. The boxes make the flower. The shadows of four of them make the frame.

Use **Teaching colors** to tell the seven boxes apart.

{% include animations/2025-06-07.html lang=page.lang %}

## The code, spaced out

```css
<dl><dt><dl><dt><dl>            /* five boxes, one inside the other */
<style>
&, dl {                         /* html and the three dl */
  box-shadow:
    0 74q,                      /* 69.9px lower */
    63q 74q,                    /* and 59.5px to the right */
    -63q 74q                    /* and 59.5px to the left */
}
* {
  margin: 35% 40%;              /* html: 140px and 160px */
  border-radius: 1ic;           /* 16px in my Chrome, 10px are enough */
  border: solid 11q;            /* drawn 10px thick, in black */
  * {                           /* all the boxes except html */
    margin: -10;                /* right on top of the parent */
    rotate: 45deg;              /* added to the turn of the parent */
    background: #5AA4B7         /* the one of body fills the canvas */
```

## How it works

### 1. Seven boxes in a row

A dt closes the dt before it, but not when a dl stands between the two. So the five tags stay one inside the other. With html and body, that makes seven boxes: html > body > dl > dt > dl > dt > dl. The `<style>` tag ends up in the last one, and it is not displayed.

### 2. A border with nothing inside

A margin in % is counted on the width of the parent, even at the top and at the bottom. For html, that is the 400px of the canvas:

- 35% of 400 = 140px at the top and at the bottom. 300 − 2 × 140 = 20px are left;
- 40% of 400 = 160px on the sides. 400 − 2 × 160 = 80px are left.

`11q` is 10.39px, and Chrome draws the border 10px thick. The top border and the bottom border fill the 20px of height. The border has no color of its own, so it takes the color of the text: black.

`1ic` is 16px in my Chrome. The box is only 20px high, so its corners can't go past 10px. The two ends are half circles. html is a black pill of 80 × 20px.

### 3. The next box lands on the same spot

The inside of html is 60px wide and 0px high. body has a margin of -10px on every side, exactly the thickness of the border. It is 60 + 2 × 10 = 80px wide, and it starts 10px higher. It covers html exactly. It has the same border, so it is the same pill.

The same goes for the next boxes, down to the last dl. All seven have the same size and the same center, (200, 150).

### 4. The turns add up

Each box except html has `rotate:45deg`. A box also turns with its parent, so the angles add up:

| box | angle | petals | bar |
| --- | --- | --- | --- |
| html | 0° | left and right | bottom |
| body | 45° | diagonal | |
| first dl | 90° | top and bottom | left |
| first dt | 135° | the other diagonal | |
| second dl | 180° | same as html | top |
| second dt | 225° | same as body | |
| third dl | 270° | same as the first dl | right |

The first four boxes are enough for the eight petals. The three others go over petals that are already there. The two dl add bars, and the second dt adds the 45° between them.

### 5. Three shadows for one bar

A shadow has the shape of its box: here, a pill of 80px. The three shadows are 74q = 69.9px lower than the box. One is right below it, the two others are 63q = 59.5px to the right and to the left. They overlap by about 20px. Together, they are 80 + 2 × 59.5 = 199px wide.

The shadows have no color either, so they are black too. They turn with their box. On html, they are at the bottom. After 90°, down has become left. After 180°, it is the top, and after 270°, the right.

Outside any other rule, `&` matches html. With `&,dl`, the shadows only go to the boxes at 0°, 90°, 180° and 270°. body and the two dt stay without shadows.

### 6. One background for the canvas

html has no background, so the browser takes the one of body and paints it on the whole canvas, without turning it. The dl and the dt have the same background, but their border covers it all. If I make it red on them, no pixel changes.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top and bottom bars | 100 to 300 | 70 to 90, 210 to 230 | 200 × 20px each |
| left and right bars | 120 to 140, 260 to 280 | 50 to 250 | 20 × 200px each |
| flower, left to right | 160 to 240 | 140 to 160 | 80 × 20px |
| flower, top to bottom | 190 to 210 | 110 to 190 | 20 × 80px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The nested `*` turns six boxes with a single `rotate`. Written as a separate rule, `}* *{`, the same picture takes 163 characters.
- dl and dt take turns, so `dl` alone picks one box out of two. With five `<dl>` (161 characters too), the boxes at 135° and 225° get shadows, two slanted bars appear, and 5,417 pixels change. With the shadows straight in the `*` rule (156 characters), body and the two dt have them too, and 7,918 pixels change.
- `<p>` is one character shorter than `<dt>`, but the next `<dl>` closes it. With two `<p>` (159 characters), the boxes are no longer in a single row, and 17,323 pixels change.
- `&,` gives the shadows to html. Without it (159 characters), the bottom bar is missing, and 3,166 pixels change. Without the last `<dl>` (157 characters), it is the right bar, and 3,329 pixels change.
- The shadow in the middle fills a hole. With only the two others (155 characters), each bar is cut in two, and 3,775 pixels change. With only `0 74q` (144 characters), each bar is 80px long, and 8,401 pixels change.
- The border and the shadows have no color: they use the black of the text. With `#000` on each of them, the same picture takes 177 characters.
- `q` saves a character on each length. With `10px` for the border, the same picture takes 162 characters. With `10q` (161 characters), the border is only 9px thick, and the -10px margin is too big for it. The boxes get wider and wider, up to 92px, and 4,894 pixels change.
- With `70px` and `60px` in the shadows, the code takes 166 characters. 884 pixels change, all on the edges.
- `1ic` is one character shorter than `10px`, which gives the same picture in 162 characters. `9q` is even shorter (160 characters), but it is only 8.5px: the ends are less round, and 850 pixels change.
- `35%40%` needs no space after the first `%`. With the space, or with `140 160`, the same picture takes 162 characters.
- The background sits in a rule that is already there. In a rule of its own, `&{background:#5AA4B7}`, the same picture takes 163 characters.
- The -10 has no unit: quirks mode reads it in pixels. With `-10px`, the same picture takes 163 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 171 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,181 pixels differ from the target. All of them are on the edges of the bars and of the petals: the center of each one is less than 1.3px away from the edge. 576 of them are in four columns, along the long edges of the two vertical bars. The shadows are 69.9px away from the box, and not 70px, so these edges are slightly blurred. With `70px` and `60px` in the shadows, 588 pixels differ.

The page must have no doctype. With one, the -10 without a unit is ignored, and 28,125 pixels change. With a doctype and `-10px`, no pixel changes. The CSS Battle judge gives the official code a 100% match.
