---
title: "The minus sign never shows: a crosshair in 123 characters"
ref: 2025-09-03
permalink: /2025/09/03/the-minus-sign-never-shows/
description: "How one radial gradient and one giant plus-minus sign draw the cut circles of the September 3, 2025 CSS Battle target."
target: /assets/targets/2025-09-03.png
target_url: https://cssbattle.dev/play/qq0MyvlrWpqzr4uvnfSi
colors: ["#243d83", "#ffffff"]
player: ludvig
chars: 123
score: 723.86
match: 100
code: |
  ±<STYLE>&{color:243D83;margin:-56;font:962q/43%a;background:radial-gradient(1q,#FFF 60px,#243D83 0 25vw,#FFF 0 30vw,#243D83
---

The September 3 target shows a white disc inside a white ring, on a navy blue background. A wide cross, in the color of the background, cuts both of them into four. Ludvig draws the circles with one gradient, and the cross with one character: a giant `±`. Its plus cuts the circles. Its minus ends up below the canvas, where nobody sees it.

Use **Teaching colors** to see the character and the navy band, and **Wide view** to see where the minus goes.

{% include animations/2025-09-03.html lang=page.lang %}

## The code, spaced out

```css
±                         /* the only text of the page */
<STYLE>
& {                       /* html */
  color: 243D83;          /* the text has the color of the background */
  margin: -56;            /* html: 512 × 412px */
  font: 962q/43% a;       /* 909px, on a line of 390.9px */
  background: radial-gradient(
    1q,                   /* a circle */
    #FFF 60px,            /* the disc */
    #243D83 0 25vw,       /* up to 100px */
    #FFF 0 30vw,          /* the ring, up to 120px */
    #243D83               /* all the rest */
```

## How it works

### 1. One gradient for all the circles

The gradient is on html, and it goes to the whole canvas. By default, a radial gradient is an ellipse. With a single length as its size, it is a circle. `1q` is a quarter of a millimeter, 0.945px.

That size does not limit the drawing, because the stops have their own lengths:

- white up to 60px;
- navy up to `25vw`, 25% of the 400px of the canvas: 100px;
- white up to `30vw`: 120px;
- navy for all the rest.

A stop cannot come before the previous one. So a `0` means "right where the last color ends", and the edge is sharp.

The last navy has no position. It takes the default one, 100% of the size of the gradient. Here, that is 0.945px, well before 120px. So it starts at 120px too, with a sharp edge.

### 2. One character for the cross

`±` is the only text of the page. It has the color of the background, so it can only be seen where it covers white.

`962q` is 909px. There is no font named `a` on my computer, and my Chrome uses Times. There, the plus is larger than the canvas in both directions. I measure:

| | x | y |
| --- | --- | --- |
| vertical bar of the plus | 171.7 to 233.8 | -17.3 to 345.3 |
| horizontal bar of the plus | -27.1 to 431.3 | 136.2 to 194.8 |
| minus | -27.1 to 431.3 | 382.1 to 442 |

The ends of the plus are far from the circles, so they do not show. The minus is 82px below the canvas.

### 3. The margin moves the character, not the circles

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. With -56px on every side, html is 400 + 2 × 56 = 512px wide and 300 + 2 × 56 = 412px high.

The four margins are the same, so the center of html stays at (200, 150), the center of the canvas. The circles stay there too. The text starts from the top left corner. body has a default margin of 8px, so the line starts at -56 + 8 = -48px, in both directions.

### 4. A line that fits in body

In my Chrome, this font makes a line of 1,045px at this size. html would grow with it, and the center of the circles would go down to y = 474.5.

`43%` makes the line 390.9px high. body is 412 − 2 × 8 = 396px high. The line fits, and html keeps its height.

The browser also centers the character on its line. So this percentage sets how high the plus is.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| disc | 140 to 260 | 90 to 210 | radius of 60px |
| ring | 80 to 320 | 30 to 270 | radius from 100 to 120px |
| vertical bar of the cross | 178 to 223.6 | all along | 45.6px thick |
| horizontal bar of the cross | all along | 128 to 173.6 | 45.6px thick |

The cross hides the points of the circles that are straight above, below, left and right of the center.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. In the pixel counts, I leave out the differences of a single level out of 255.

- One character draws the whole cross. The code without the `±`, its color, its margin and its font takes 83 characters: the cross costs 40.
- A `+` is one character too, but the font does not put it at the same height. With `+` (123 characters), the horizontal bar is 45.3px lower in my Chrome, and 8,310 pixels change.
- The `±` is typed as it is. With `&#177`, the same picture takes 127 characters.
- The text comes before `<STYLE>`. Placed after it, the rule and the tag have to be closed, and the same picture takes 133 characters.
- `1q` does two jobs. With `circle` (127 characters), the last navy only starts at the farthest corner of html, the white fades slowly, and 61,576 pixels change. The last stop then needs a `0`, and the same picture takes 129 characters.
- Two positions in one stop, `#243D83 0 25vw`, save a color. With each color written twice, the same picture takes 136 characters.
- `0` stands for the previous position. With every position written in full, the same picture takes 134 characters. Without the two `0` (119 characters), the colors fade into each other, and 19,117 pixels change.
- `25vw` is one character shorter than `100px`, and `30vw` one shorter than `120px`. Each of these gives the same picture in 124 characters.
- `margin:-56` puts the character in place. Without it (112 characters), the cross moves 56px down and to the right, the circles go down by 53.4px, and 21,155 pixels change.
- `font` sets the size and the height of the line. With `font-size` and `line-height`, the same picture takes 139 characters. Without the `/43%` (120 characters), 10,495 pixels change.
- 43% is close to the limit. With 44% (123 characters), the line is 400px high, taller than body. The circles go down by 2px, the cross moves too, and 2,226 pixels change.
- After a `%`, no space is needed before the font. With `.43 a`, the same picture takes 124 characters.
- `&` matches html. With `html`, the same picture takes 126 characters. With `*` (123 characters), body gets the margin and the gradient too, and 17,897 pixels change.
- Quirks mode reads `243D83` as a color and `-56` as pixels. With `#243D83`, the same picture takes 124 characters. With `-56px`, it takes 125. Inside the gradient, the `#` stays.
- Nothing is closed at the end. With `)}</STYLE>` added, the same picture takes 133 characters.

## If you try it at home

The cross comes from the font, and my Chrome (version 159 when this was written) does not use one that fits. 4,979 pixels differ from the target. 4,081 of them come from the cross: with Times, its bars are 62.1px and 58.6px thick, and not 45.6. The 898 others are less than 1px away from the edge of a circle.

I also tried Times New Roman in place of `a`. The bars are then too thin: from x = 176.6 to x = 212.1, and from y = 132.5 to y = 169. 3,365 pixels differ.

The page must have no doctype. With one, the color and the margin are ignored, and 49,889 pixels change. With `#243D83` and `-56px`, html is still 5.1px shorter than in quirks mode. The circles go up by 2.6px, and 1,675 pixels change. The CSS Battle judge gives the official code a 100% match.
