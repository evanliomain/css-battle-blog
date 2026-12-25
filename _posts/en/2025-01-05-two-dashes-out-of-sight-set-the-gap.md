---
title: "Two dashes out of sight set the gap: a disc cut in four in 84 characters"
ref: 2025-01-05
permalink: /2025/01/05/two-dashes-out-of-sight-set-the-gap/
description: "How a single box, much wider than the canvas, draws the four pieces of a disc of the January 5, 2025 CSS Battle target with one dashed border and a circle."
target: /assets/targets/2025-01-05.png
target_url: https://cssbattle.dev/play/iRZKUPicHAnO63dDKBeV
colors: ["#b8f5a3", "#3ba44d"]
player: aleksia
chars: 84
score: 779.62
match: 100
code: |
  <style>&>*{background:#8E69;border:2cm dashed#3ba44d;margin:50-175;clip-path:circle(
---

The January 5 target shows a green disc on a light green background. A cross of the background color, 50px wide, cuts it into four equal pieces. aleksia draws all of it with body and its dashed border. The horizontal arm of the cross is the inside of body, the vertical arm is a gap between two dashes. body is 750px wide, much more than the canvas. That makes room for two more dashes, which are never seen, and the gap in the middle is then exactly 50px.

**Wide view** shows the two dashes outside the canvas. **Teaching colors** tell the top and bottom borders from the side ones.

{% include animations/2025-01-05.html lang=page.lang %}

## The code, spaced out

```css
<style>
& > * {                         /* the children of html: body */
  background: #8E69;            /* goes to the whole canvas */
  border: 2cm dashed#3ba44d;    /* 75px in my Chrome */
  margin: 50-175;               /* body: 750 × 200px */
  clip-path: circle(            /* a radius of 100px */
```

## How it works

### 1. One box, wider than the canvas

The code only has a `<style>` tag. The browser adds html, head and body. Outside any other rule, `&` matches html, so `&>*` matches its children: head and body. head is not displayed, so only body is left.

- On the sides, the margins are negative, so they add up: 400 + 2 × 175 = 750px. body goes from x = -175 to x = 575.
- The page has no doctype, so it is in quirks mode. There, an empty body fills the height of the window, minus its margins: 300 − 2 × 50 = 200px, from y = 50 to y = 250.

### 2. A see-through green on a white page

`#8E69` is short for `#88EE6699`. The last two digits are the opacity: 60%. Over the white page, it gives `#b8f5a3`.

html has no background. In that case, the background of body goes to the whole canvas, and body no longer paints it itself. That matters twice here:

- the green is not painted a second time in the disc, so the cross and the background have the same color;
- the `clip-path` of body doesn't cut it.

I checked by giving a white background to html. body then keeps its green, and it only shows inside the disc, on a white canvas.

### 3. The horizontal arm

`2cm` is 75.59px, and Chrome rounds this border down to 75px. The top border goes from y = 50 to y = 125, the bottom one from y = 175 to y = 250. Between them, 200 − 2 × 75 = 50px are left: this is the horizontal arm.

The left and right borders are 75px wide too. They stop at x = -100 and start at x = 500, so they are out of the canvas.

### 4. Four dashes, three gaps

CSS doesn't say how long a dash is: the browser decides. Here, in my Chrome, a dash is twice as long as the border is thick: 150px. There is one at each end, and the gaps share what is left: (750 − 4 × 150) / 3 = 50px.

| | from | to |
| --- | --- | --- |
| dash, out of the canvas | x = -175 | x = -25 |
| gap | x = -25 | x = 25 |
| dash | x = 25 | x = 175 |
| **gap** | **x = 175** | **x = 225** |
| dash | x = 225 | x = 375 |
| gap | x = 375 | x = 425 |
| dash, out of the canvas | x = 425 | x = 575 |

The top and bottom borders have the same dashes. The gap in the middle is the vertical arm.

### 5. Why two more dashes

A narrower box would have fewer dashes. I measured the same border on other widths:

| width of the box | dashes | gaps | in the middle |
| --- | --- | --- | --- |
| 302px | 2 | 60.4px | a gap |
| 350px | 2 | 70px | a gap |
| 600px | 3 | 75px | a dash |
| 689px | 3 | 119.5px | a dash |
| 690px | 4 | 30px | a gap |
| **750px** | **4** | **50px** | **a gap** |
| 900px | 4 | 100px | a gap |

With three dashes, there is one in the middle, right where the cross should be. With two, the gap is in the right place, but I never measured less than 60px. On a small box, Chrome makes both dashes shorter to keep a gap between them: at 350px, they are 140px long.

With four dashes, the gap starts at 30px and grows with the box. It is 50px wide at 750px.

### 6. A circle with nothing inside

Without the `clip-path`, there are four rectangles of 150 × 75px on the canvas. `circle(` has no radius and no position. By default, the circle is in the center of the box, border included, and it touches the closest sides. Here, those are the top and the bottom: a radius of 200 / 2 = 100px, around (200, 150).

It keeps one corner of each rectangle. All the rest goes away, with the two gaps at x = 0 and x = 400.

### 7. Against the target

| | render | target |
| --- | --- | --- |
| horizontal arm, in y | 125 to 175 | 125 to 175 |
| vertical arm, in x | 175 to 225 | 175 to 225 |
| disc | radius 100px, center (200, 150) | the same, less than 0.5px away |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `&>*` is one character shorter than `body`, which gives the same picture in 85 characters.
- The rule has to leave html alone. With `*` (82 characters), html gets the margins, the border and the circle too, and 58,839 pixels change. With `&` (82 characters), the circle also cuts the background of the page: it is white around the disc, and 89,002 pixels change.
- `#8E69` is two characters shorter than the opaque color. With `#B8F5A3` (86 characters), 331 pixels change, by a single level, along the edge of the disc. Without the 9, `#8E6` (83 characters) is opaque and much brighter.
- The word `dashed` makes the vertical arm. With `solid` (83 characters), the disc is only cut in two, and 7,428 pixels change.
- The -175 sets the gap. With `-170` or `-180` (84 characters too), the middle gap is 46.7 or 53.3px wide, and 580 or 576 pixels change. With two dashes only, `margin:50 25` (83 characters), it is 70px wide, and 3,137 pixels change.
- `50-175` needs no space: the minus sign starts a new number. With a space, the same picture takes 85 characters.
- The margins have no unit: quirks mode reads them as pixels. With `50px -175px`, the same picture takes 89 characters. This time the space is needed.
- `2cm` is one character shorter than `75px`, which gives the same picture in 85 characters.
- No space before the `#` of the border. With it, the same picture takes 85 characters.
- `border` covers all four sides, but the left and right ones can't be seen. With `border-block`, the same picture takes 90 characters.
- `circle(` finds its radius by itself. With `circle(100px`, the same picture takes 89 characters.
- `border-radius:50%` in place of the `clip-path` (84 characters too) doesn't give the disc. body becomes an ellipse 750px wide, its dashes follow the curve, and 39,386 pixels change.
- The `clip-path` comes last, so its parenthesis can stay open. Placed before the margin, it has to be closed, and the same picture takes 85 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 94 characters.

## If you try it at home

The target is a JPEG image, so its colors are a little off almost everywhere. Its background is mostly `#b7f4a6`, at most 3 levels away from my render. To compare the shapes, I give each pixel to the closest of the two colors. In my Chrome (version 159 when this was written), 91 pixels then differ from the target. All of them are on the edge of the disc, less than 0.5px away from the curve. body goes past the right side of the canvas, so the page can scroll sideways.

The page must have no doctype. With one, the margins without a unit are ignored, and 13,685 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 150px high, and 13,088 pixels change. With `height:50px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
