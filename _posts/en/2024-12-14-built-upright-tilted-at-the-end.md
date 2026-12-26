---
title: "Built upright, tilted at the end: a diamond between four bars in 128 characters"
ref: 2024-12-14
permalink: /2024/12/14/built-upright-tilted-at-the-end/
description: "How one empty image, with a border, six shadows and a ray, draws the diamond, the four bars and the background of the December 14, 2024 CSS Battle target."
target: /assets/targets/2024-12-14.png
target_url: https://cssbattle.dev/play/BjPIiZnkaqmUmxqmLCtb
colors: ["#2f5a76", "#f5bb60"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <img style=border:solid+53q;color:F5BB60;box-shadow:0+0+0+5vw#2F5A76,0+53q,0-53q,53q+0,-53q+0,0+0+0+5in#2F5A76;offset:ray(45deg>
---

The December 14 target shows a yellow-orange square standing on its corner, on a petrol blue background, with a tilted bar along each of its four sides. Ilya Streltsyn draws all of it with one image that has no source, and no `<style>`. The square is its border. The bars, the gap around the square and even the background are its shadows. Everything is described upright: down, up, right, left. At the end, a single declaration, `offset:ray(45deg`, brings the picture to the center and tilts it.

Use **Teaching colors** to tell the two blue shadows apart, and **Wide view** to see the bars that start outside the canvas.

{% include animations/2024-12-14.html lang=page.lang %}

## The code, spaced out

```css
<img style=
  border:solid+53q;        /* 50px on each side: a 100px square */
  color:F5BB60;            /* yellow: the border and four shadows */
  box-shadow:
    0+0+0+5vw#2F5A76,      /* on top: 20px larger on each side */
    0+53q,                 /* down, 50.08px */
    0-53q,                 /* up */
    53q+0,                 /* to the right */
    -53q+0,                /* to the left */
    0+0+0+5in#2F5A76;      /* at the bottom: 480px larger, the background */
  offset:ray(45deg         /* to the center, and turned by −45° */
>
```

This version is only for reading. In the real code, the value of `style` has no space and no line break.

## How it works

### 1. A square made of border

The image has no `src` and no text. I measure its content: 0 × 0px. But it still has a border, and `53q` is 53 quarters of a millimeter, or 50.08px. Chrome rounds a border down to a whole pixel: 50px on each side. The four sides meet in the middle, and make a full square of 100 × 100px.

The value of `style` has no quotes, so a space would end it. The code uses `+` signs instead: a sign starts a new number, and `solid+53q` is read as `solid`, then `+53q`.

The border has no color of its own, so it takes the one of the text, `F5BB60`. The page has no doctype: it is in quirks mode, where `color` accepts a color without its `#`, even in a `style` attribute.

### 2. Four copies

A shadow with no blur is a copy of its box. The four in the middle of the list move by 53q: down, up, to the right and to the left. No color is written, so they are yellow too.

A shadow is not rounded like a border. These copies move by 50.08px, a little more than half of the square. So they stick out by 50.08px on each side, and they touch it.

### 3. The gap, painted in blue

The target has a gap between the square and the bars. The first shadow makes it: it doesn't move, and its fourth length, `5vw`, makes it larger. 5% of the 400px of the window is 20px on each side.

The first shadow of a list is on top of the others. So this one covers the first 20px of each copy, and leaves 30.08px: that is the thickness of the bars. They keep the 100px length of the square.

### 4. The background, painted in blue

Nothing in the code gives a background to the page. It is white. The last shadow doesn't move either, and it grows by `5in`, or 480px, on each side: a square of 1,060px, larger than the canvas. As the last of the list, it is under all the others.

With a red one in its place, I see it all around the figure, right up to the four corners of the canvas. The page does not scroll: shadows don't count in its size.

### 5. A ray to find the center

Without `offset`, the image is at (8, 8), after the 8px margins of body. Its square ends at (108, 108), and the bars at the top and on the left are outside the canvas.

`offset` puts a box on a path. Here, the path is a ray, a straight line that starts from the center of the box around the image. That is body: in quirks mode, it fills the height of the window, minus its margins. It goes from 8 to 392 across, and from 8 to 292 down. Its center is (200, 150), and so is the one of the canvas.

The code gives no distance, so the image stays at the start of the ray, and it is its own center that lands there. With `offset-distance:50px` added, I see the whole figure go up and to the right, along the ray.

### 6. The same ray to tilt

By default, a box on a path turns to follow it. Its right side faces the way the path goes. The angle of a ray is counted from the top, so `45deg` points up and to the right. The image was facing right: it turns by 45 − 90 = −45°, counterclockwise.

The shadows turn with their box. Here is where the four copies end up, with a different color on each one:

| in the code | direction | on the canvas |
| --- | --- | --- |
| `0+53q` | down | bottom right |
| `0-53q` | up | top left |
| `53q+0` | right | top right |
| `-53q+0` | left | bottom left |

The square, the bars and the gap are all built with horizontal and vertical lines. The only angle in the code is this one.

### 7. Against the target

| | render | target |
| --- | --- | --- |
| square, corner to corner, x | 129 to 271 | 129 to 270 |
| square, corner to corner, y | 79 to 221 | 79 to 220 |
| the four bars, x | 94 to 306 | 94 to 306 |
| the four bars, y | 44 to 256 | 43 to 256 |

These are the first and last pixels more than one level away from the blue.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `offset:ray(45deg` does two jobs in 16 characters. With `margin:92+142;rotate:45deg` in its place, the same picture takes 138 characters.
- With `rotate:45deg` alone (124 characters), the figure is tilted but stays at the top left, and 35,757 pixels change. With `ray(0deg` (127 characters), it is centered but upright, and 15,592 pixels change.
- `135deg` and `-45deg` give the same picture, because the figure looks the same after a quarter turn. They take 129 characters. The unit is needed: with `ray(45` (125 characters), the declaration is ignored, and 36,671 pixels change.
- The parenthesis of `ray(` is never closed: the end of the attribute does it. With it, the same picture takes 129 characters.
- The order of the blue shadows matters. With the first one just before the last one (128 characters too), the bars touch the square, and 8,292 pixels change. With the last one moved to the front (128 characters too), it covers the bars, and 12,688 pixels change.
- Without the last shadow (111 characters), the page stays white, and 88,920 pixels change. With `<body bgcolor=2F5A76>` in its place, the code takes 132 characters, and 280 pixels change, by 10 levels out of 255 at most.
- `5in` reaches the corners of the canvas. `2in` (128 characters too) is just too short: the four corners are white, and 143 pixels change.
- A blue outline could make the gap. With `outline:solid+5vw#2F5A76` in place of the first shadow, the code takes 136 characters, and 609 pixels change, by 8 levels at most.
- The third `0` is the blur. Without the one of the first shadow (126 characters), `5vw` becomes the blur, the gap is lost, and 11,957 pixels change.
- `5vw` is one character shorter than `20px`, for the same picture. With `53q` too: `50px` on the border gives the same picture in 129 characters. With `52q` there, the square is 98px wide, and 3,348 pixels change.
- `color` serves five times. With `#F5BB60` on the border and on the four shadows instead, the same picture takes 150 characters.
- `color` does without its `#`. With it, the same picture takes 129 characters. The shadows keep theirs: with `5vw+2F5A76` (128 characters too), the whole list is ignored. Only the square is left, on a white page, and 110,060 pixels change.
- No quotes around `style`. With quotes, and spaces in place of the `+` signs, the same picture takes 130 characters.
- With a space in `solid 53q` and no quotes (128 characters too), `style` stops at `border:solid`. A small black square is left on a white page.
- A `+` can start a number, not a word. With `53q+solid` (128 characters too), the border is refused, the image has no size at all, and only blue is left: 22,912 pixels change.
- There is no `<style>`. With everything in an `img{` rule, and nothing closed at the end, the same picture takes 132 characters.
- The last `>` is needed. Without it (127 characters), the tag is never finished, and the page stays white.

## If you try it at home

In my Chrome (version 159 when this was written), 1,853 pixels differ from the target.

- 1,749 are less than 1px away from an edge of the square or of the bars. All these edges are tilted, so Chrome mixes yellow and blue along them, and the target doesn't have the same mixes. The largest difference is 143 levels out of 255.
- 104 are on the outer edge of the first shadow, over the background. They are one level away, which can't be seen.

The default font changes nothing. With a 20px font or a 40px monospace font on html, I get the same picture.

The page must have no doctype. With one, the color without its `#` is ignored and the yellow turns to black. body is also no longer as high as the window, so its center is higher: the square is centered at y = 60, and 34,442 pixels change. Adding the `#` is not enough: the yellow is back, but not the position, and 27,542 pixels change. The CSS Battle judge gives the official code a 100% match.
