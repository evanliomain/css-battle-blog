---
title: "An outline around nothing: two bent bands in 141 characters"
ref: 2025-03-09
permalink: /2025/03/09/an-outline-around-nothing/
description: "How two empty paragraphs, a giant outline, a clip-path with two very distant points and a mirror draw the two bent bands of the March 9, 2025 CSS Battle target."
target: /assets/targets/2025-03-09.png
target_url: https://cssbattle.dev/play/bongqJ1YnIs68AAGptPs
colors: ["#c12e33", "#323130"]
player: gunnar
chars: 141
score: 704.33
match: 100
code: |
  <p><p><style>*+*{background:#C12E33;scale:-1 1}p{outline:9in solid#323130;clip-path:polygon(161q 9ch,9ch 4cm,0 1e8q,7em 4cm,50%9ch,-2e3%-81in
---

The March 9 target shows two dark gray bands on a red background. They are mirror images. Each one comes down from the top at a slant, bends toward the center, goes back out at a slant, then drops straight down. They touch at one point, in the middle. Gunnar Bittersmann draws each band with an empty paragraph that has no height. Its giant outline covers the canvas, and a `clip-path` keeps only the band. Two of its six points are far off the canvas.

Use **Teaching colors** to tell the two paragraphs apart, and **Wide view** to follow the path of the `clip-path` outside the canvas.

{% include animations/2025-03-09.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                          /* two empty paragraphs */
<style>
*+* {                           /* body and the second p */
  background: #C12E33;          /* the red of body goes to the canvas */
  scale: -1 1                   /* flipped left to right */
}
p {                             /* both p */
  outline: 9in solid#323130;    /* 864px on each side */
  clip-path: polygon(
    161q 9ch,                   /* 1: the bend, outer side */
    9ch 4cm,                    /* 2: top of the straight part, outer side */
    0 1e8q,                     /* 3: 25 km down */
    7em 4cm,                    /* 4: top of the straight part, inner side */
    50%9ch,                     /* 5: the bend, where the bands touch */
    -2e3%-81in                  /* 6: far to the top left */
```

## How it works

### 1. Two rules, three boxes

The browser adds html, head and body. The second `<p>` closes the first one, so the two p are siblings in body. The `<style>` tag ends up inside the second p and is not displayed.

`*+*` matches any element that comes right after a sibling. Two boxes do:

- body, which comes after head;
- the second p, which comes after the first one.

They get the red background and the flip. html has no background, so the one of body goes to the whole canvas. The second rule gives both p the outline and the cut.

### 2. Two p at the same place

The p have no content on screen, so their height is 0px. Their background could not show anything.

A p has a margin of 16px above and below. Here, these margins move nothing. The page has no doctype, so it is in quirks mode. There, the default margin of a p at the top of body is ignored. And as the p are empty, the margins of the first one merge with those of the second. In my Chrome, both p are at x = 8, y = 8, and are 384px wide.

So the two bands are at the same height, without any setting.

### 3. An outline around nothing

`9in` is 9 × 96 = 864px. An outline is drawn outside its box, even when the box has no height. This one goes 864px past the p on every side. The whole canvas is under it.

A `clip-path` also cuts the outline. The outline gives the dark gray, and the polygon gives the shape.

### 4. Four points in the canvas

The points are counted from the top left corner of the p. The percentages are taken from its width, 384px. To get the place on the canvas, add 8px both ways.

| | in the code | from the p | on the canvas |
| --- | --- | --- | --- |
| 1 | `161q 9ch` | 152.1, 72 | 160.1, 80 |
| 2 | `9ch 4cm` | 72, 151.2 | 80, 159.2 |
| 3 | `0 1e8q` | 0, very far down | 8, very far down |
| 4 | `7em 4cm` | 112, 151.2 | 120, 159.2 |
| 5 | `50%9ch` | 192, 72 | 200, 80 |
| 6 | `-2e3%-81in` | -7680, -7776 | -7672, -7768 |

One q is a quarter of a millimeter, about 0.945px. `1ch` is the width of a 0: 8px in my Chrome, so `9ch` is 72px.

The line from 1 to 2 and the line from 4 to 5 are the two edges of the lower slant.

### 5. One point down, two vertical edges

Between points 2 and 4, the path has to go down on one side and come back up on the other. Point 3 is enough. `1e8q` is 100,000,000 quarters of a millimeter: 25 km. My Chrome shortens it to 33,554,432px.

The two lines meet down there. But over the 141px left in the canvas, they get closer by less than a thousandth of a pixel. They look vertical and parallel.

### 6. One point up, two slants

Point 6 does the same job for the top. From point 5, the path runs to it, then comes back to point 1.

`-2e3%` is -2000% of 384px: -7680px. `-81in` is -7776px. The gap between the two is 96px. A line at exactly 45° through point 5 needs a gap of 192 − 72 = 120px. Through point 1, it needs 152.1 − 72 = 80.1px. The 96px are in between, so each line is slightly off:

- the edge from point 5 leans at 44.91°;
- the edge from point 1 leans at 45.06°.

At the top of the canvas, they are at x = 119.8 and x = 80.3, for a target at 120 and 80.

### 7. Flipped once, or twice

`scale:-1 1` keeps the height and swaps left and right, around the center of the box. body and the p have the same center: x = 200, the middle of the canvas.

Without any flip, both p draw the same band, on the left. Then:

- body flips with everything in it. The band of the first p goes to the right;
- the second p also flips on its own. Flipped twice, its band is back on the left.

Point 5 is on the axis of the mirror. It does not move, so the two bands touch there, at (200, 80).

### 8. Against the target

I measured the edges on the pixels, on three rows:

| | render | target |
| --- | --- | --- |
| left band, first row | 80.8 to 120.3 | 80.5 to 120.5 |
| right band, first row | 279.7 to 319.2 | 279 to 319 |
| left band, y = 100.5 | 139.4 to 179.3 | 139 to 179 |
| right band, y = 100.5 | 220.8 to 260.6 | 220.5 to 260.5 |
| left band, y = 250.5 | 80 to 120 | 80 to 120 |
| right band, y = 250.5 | 280 to 320 | 280 to 320 |

The straight parts are identical.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One far point replaces two near ones. With `9ch 4in,7em 4in` in place of `0 1e8q`, the vertical edges stop below the canvas, and the same picture takes 150 characters.
- It really has to be far. With `0 9in` (140 characters), the straight parts lean, and 5,378 pixels change. With `0 1e4q` (141 characters too), 674 pixels still change.
- Without point 3 (134 characters), the path goes straight from point 2 to point 4: the straight parts are gone, and 11,280 pixels change. Without point 6 (130 characters), the top slants are gone, and 6,930 pixels change.
- `-2e3%` is worth -80in here. But `-80in` needs a space before `-81in`, and the `%` does not. With `-80in -81in`, the same picture takes 142 characters.
- `50%9ch` also saves its space. With `12em 9ch`, the same picture takes 143 characters.
- `40%9ch` in place of `161q 9ch` saves two characters (139), but it moves the bend by 1.5px, and 836 pixels change.
- `9ch` is written three times, and is one character shorter than `72px`. With `72px`, the same picture takes 144 characters. With `112px` in place of `7em`, it takes 143.
- `4cm` is 151.2px. The target puts the lower bend at y = 160, which is 152px from the p. `152px`, written twice, takes 145 characters.
- An outline needs no height. With a height and a background, `height:9in;background:#323130` (146 characters), nothing is painted above the p, so the first 8 rows of the canvas stay red. The first p also pushes the second one below the canvas, to y = 888, and the left band is gone: 12,892 pixels change.
- A shadow works too, but it is longer. With `box-shadow:0 0 0 9in#323130`, the same picture takes 144 characters.
- `*+*` picks body and the second p in three characters. With `body,p+p`, the same picture takes 146 characters.
- The mirror takes 11 characters, with its semicolon. Without it (130 characters), both bands are on the left, and 12,629 pixels change. `transform:scaleX(-1)` gives the same picture in 151 characters.
- With a single `<p>` (138 characters), only the right band is left, and 12,605 pixels change.
- No space before the `#` of the outline. With it, the same picture takes 142 characters.
- Nothing is closed at the end, not even the parenthesis. With `)}</style>` added, the same picture takes 151 characters. With `}</style>` alone, the parenthesis stays open and the `clip-path` is lost: the outlines turn the whole canvas dark gray, and 96,460 pixels change.

## If you try it at home

In my Chrome (version 159 when this was written), 864 pixels differ from the target. All of them are on the slanted edges, which are less than 0.8px away from those of the target. The straight parts and the colors are identical.

The page must have no doctype. With one, the margin of the p counts: they start at y = 16 instead of y = 8. The picture moves down by 8px, and 5,996 pixels change. The CSS Battle judge gives the official code a 100% match.
