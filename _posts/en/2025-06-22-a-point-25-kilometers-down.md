---
title: "A point 25 kilometers down: a split diamond in 145 characters"
ref: 2025-06-22
permalink: /2025/06/22/a-point-25-kilometers-down/
description: "How two boxes made only of borders, one clip-path with a very distant point and a flip draw the split diamond of the June 22, 2025 CSS Battle target."
target: /assets/targets/2025-06-22.png
target_url: https://cssbattle.dev/play/nCkhRjSpKG3KerHDmAf4
colors: ["#48bf7d", "#394257"]
player: gunnar
chars: 145
score: 700.43
match: 100
code: |
  <dt><dt><style>*+*{background:#48BF7D;scale:1-1;*{border:76q solid#394257;clip-path:polygon(0 3in,50%97q,56.5%124q,51%146q,0 1e8q,56.5%97q,70%9em
---

The June 22 target shows a small dark blue diamond split in two, on a green background. The left piece is a diamond with a notch on its right side. The right piece is a triangle pointing right. They only touch at two points. Gunnar Bittersmann draws the top half of both pieces with a single `clip-path`. One of its points is 25 km below the page. A second box, flipped, makes the bottom half.

Use **Teaching colors** to tell the two boxes apart, and **Wide view** to follow the path of the `clip-path` below the canvas.

{% include animations/2025-06-22.html lang=page.lang %}

## The code, spaced out

```css
<dt><dt>                        /* two empty boxes, one above the other */
<style>
* + * {                         /* body and the second dt */
  background: #48BF7D;          /* the green of body goes to the canvas */
  scale: 1-1;                   /* flipped top to bottom */
  * {                           /* the two dt */
    border: 76q solid#394257;   /* 71px in my Chrome */
    clip-path: polygon(
      0 3in,                    /* 1: below the box */
      50%97q,                   /* 2: top of the left piece */
      56.5%124q,                /* 3: its right tip */
      51%146q,                  /* 4: start of the notch */
      0 1e8q,                   /* 5: 25 km down */
      56.5%97q,                 /* 6: top of the triangle */
      70%9em                    /* 7: its right tip, just below the box */
```

## How it works

### 1. Two rules, three boxes

The browser adds html, head and body. The second `<dt>` closes the first one, so the two dt are siblings in body. The `<style>` tag ends up inside the second dt and is not displayed.

`*+*` matches any element that comes right after a sibling. Two boxes do:

- body, which comes after head;
- the second dt, which comes after the first one.

They get the green background and the flip. The nested `*` matches everything inside those boxes, so both dt. They get the border and the cut. The second dt is matched by both rules.

html has no background, so the one of body goes to the whole canvas.

### 2. Boxes made only of borders

A dt has no margin and no padding by default. These two have no content on screen either, so their height is only their border. 76q is 71.81px, and my Chrome makes it 71px.

- One dt: 2 × 71 = 142px high.
- Two dt: 4 × 71 = 284px high.
- body, with its default 8px margin: 300 − 2 × 8 = 284px high.

So the two dt fill body exactly, and they meet at 8 + 142 = 150px, the middle of the canvas. Their border covers all of their surface: each one is a dark 384 × 142px rectangle.

### 3. Seven points, one of them very far

Here are the points, counted from the top left corner of a dt. The percentages are taken from its width, 384px.

| | in the code | x | y |
| --- | --- | --- | --- |
| 1 | `0 3in` | 0 | 288px |
| 2 | `50%97q` | 192px | 91.65px |
| 3 | `56.5%124q` | 216.96px | 117.17px |
| 4 | `51%146q` | 195.84px | 137.95px |
| 5 | `0 1e8q` | 0 | very far down |
| 6 | `56.5%97q` | 216.96px | 91.65px |
| 7 | `70%9em` | 268.8px | 144px |

Points 1 to 4 draw the left piece: the long side, the top, the tip and the start of the notch. Points 6 and 7 draw the triangle.

Between the two pieces, the path has to go down on one side and come back up on the other. That is the job of point 5. `1e8q` is 100,000,000 q. One q is a quarter of a millimeter, so the point is 25 km down. My Chrome shortens it to 33,554,432px, which is still a lot.

Its x is 0, but at that distance it doesn't matter. The line that goes up to point 6 moves by less than a thousandth of a pixel over the height of the box. So a single point gives two vertical lines: the end of the notch, and the left side of the triangle.

### 4. The box cuts the bottom

The path goes well below the dt, but a dt only paints down to its own bottom edge, at 142px. Points 1, 5 and 7, and the line that closes the path, are all lower than that. So the two pieces stop at a clean horizontal line, at y = 150 on the canvas for the first dt.

Point 1 is only there for its direction. The long side of the left piece aims at it, and leaves the box on the way.

### 5. Two flips

Without any flip, both dt show the same top half, one from y = 99.65 to y = 150, the other from y = 241.65 to y = 292.

`scale:1-1` keeps the width and turns the height over, around the center of the box. The second dt goes from y = 150 to y = 292, so its half drawing moves up against y = 150. The two halves now meet.

body flips too, with everything in it. Its center is at y = 150, right on the line where the halves meet. They trade places: in the final picture, the top half comes from the second dt, which is flipped twice, and the bottom half from the first one. The drawing is its own mirror image, so the shape stays the same.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left piece | 150 to 225 | 100 to 200 |
| triangle | 225 to 275 | 100 to 199 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One far point replaces two near ones. With `51%9em,56.5%9em` in place of `0 1e8q`, the two vertical lines stop just below the box, and the same picture takes 154 characters.
- The point really has to be far. With `9in` (144 characters), the line up to point 6 leans: in the middle of the drawing, the triangle starts 14px too far left. 675 pixels change. With `1e4q` (145 characters too), 131 pixels still change.
- Without that point (138 characters), the path goes straight from point 4 to point 6. The middle of the notch is filled, and 869 pixels change.
- `*+*` picks body and the second dt in three characters. With `body,dt+dt`, the same picture takes 152 characters.
- The second rule is nested in the first. Written side by side, with `*+* *{`, the same picture takes 149 characters.
- Without `scale:1-1;` (135 characters), the second half stays at the bottom of the canvas, and 6,661 pixels change. `transform:scaleY(-1)` gives the same picture in 156 characters.
- dt has no margin. With `<p><p>` (143 characters), the margins of the p leave a 16px gap in the middle of the drawing, and 3,589 pixels change.
- `76q` is one character shorter than `71px`, which gives the same picture in 146 characters. With `75q`, the border is 70px, the two boxes no longer fill body, and 754 pixels change.
- `3in` and `9em` replace `288px` and `144px`. Each of these two gives the same picture in 147 characters.
- No space after a `%`, before the `-1` or before the `#` of the border. With the five spaces after the `%`, the same picture takes 150 characters. With one space before the `-1` or before the `#`, it takes 146.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 156 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 455 pixels differ from the target. They are all along the edges of the two pieces. Three things stand out:

- the long upper side of the left piece is up to 1.3px too far right, measured along a row;
- the notch ends with a flat side, 8px high, where the one of the target is slightly round;
- the column x = 224, just left of the triangle, is very slightly tinted.

The page works with or without a doctype: with `<!doctype html>` in front, no pixel changes. The CSS Battle judge gives the official code a 100% match.
