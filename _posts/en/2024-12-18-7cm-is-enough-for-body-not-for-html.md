---
title: "7cm is enough for body, not for html: two orange triangles in 88 characters"
ref: 2024-12-18
permalink: /2024/12/18/7cm-is-enough-for-body-not-for-html/
description: "How one border-image paints html all yellow, and the same border-image on a slightly smaller body paints the two triangles of the December 18, 2024 CSS Battle target."
target: /assets/targets/2024-12-18.png
target_url: https://cssbattle.dev/play/x9geaUWT0UyazQpMh9ki
colors: ["#fae29e", "#ea9a52"]
player: selenit
chars: 88
score: 772.9
match: 100
code: |
  <style>*{border-image:radial-gradient(#EA9A52 7cm,#FAE29E 0)1.7%/50%min(146% - 4in)space
---

The December 18 target shows two orange triangles on a pale yellow background. They are back to back, with an upright gap between them. Ilya Streltsyn draws everything with one declaration, a `border-image` given to html and to body. It only keeps the very end of the four corners of a gradient, and stretches it. The orange of this gradient stops 7cm from the center. On html, that is not enough to reach the corner pieces: they are all yellow, and they make the background. body is 8px smaller on each side, and the orange gets in: that makes the triangles.

Use **Teaching colors** to tell the yellow of html from the yellow of body, and **Wide view** to see the whole ellipses.

{% include animations/2024-12-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  border-image:
    radial-gradient(
      #EA9A52 7cm,           /* orange up to 264.6px, sideways */
      #FAE29E 0              /* yellow after that, with a sharp edge */
    )
    1.7% /                   /* slice: tiny corners */
    50%                      /* top and bottom: half of the height */
    min(146% - 4in)          /* sides: 200px on html, 176.6px on body */
    space                    /* whole pieces only */
```

## How it works

### 1. Two boxes, 8px apart

There is only a `<style>` tag. The browser puts it in head, and adds html and body. head and style are not displayed, so two boxes are left.

The page has no doctype, so it is in quirks mode, where html and body fill the height of the window. body keeps its default margin, 8px in Chrome.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 8 to 392 | 8 to 292 | 384 × 284px |

Neither has a border: the computed style is `none`, and the width is 0px. The border image is painted anyway, because the code gives it its own widths.

### 2. The same 7cm in two boxes

A radial gradient is an ellipse by default, and its size is the one that goes through the corners of the box. Its horizontal radius is half of the width times √2: 282.8px on html, 271.5px on body.

`7cm` is measured on that radius. It is 264.6px in both boxes, because a length does not follow the box. So, on the way from the center to a corner, the orange stops at:

- 264.6 ÷ 282.8 = 93.5% on html;
- 264.6 ÷ 271.5 = 97.4% on body.

### 3. A slice between the two

`1.7%` cuts the image at 1.7% from each edge. The corner pieces are tiny: 6.8 × 5.1px on html, 6.5 × 4.8px on body. The inner corner of a piece is at 100 − 2 × 1.7 = 96.6% of the way to the corner of the box, on both.

- On html, the orange stops before, at 93.5%. The four pieces are all yellow.
- On body, it goes a little further, to 97.4%. An orange triangle gets into each piece, over about half of its width and half of its height.

### 4. html paints the background

`50%` is the height of the top and bottom borders: half of the box. The width of the sides is `min(146% - 4in)`. An inch is 96px, so 4in is 384px. On html, 1.46 × 400 − 384 = 200px, half of the width.

Each corner is stretched to 200 × 150px. The four of them touch in the middle, and cover the canvas in yellow. With html alone, all 120,000 pixels are `#fae29e`.

### 5. body paints the triangles

On body, the same formula gives 1.46 × 384 − 384 = 176.6px. That is less than half of 384. Each corner is stretched to 176.6 × 142px, 27 times wider and 29 times higher.

The two corners on the left meet at y = 150, and their orange parts make one triangle. The two on the right make the other one. The upright side of a triangle is simply the place where the piece stops.

The slope is a piece of an ellipse, so it is not quite straight. But the piece is so small that, once stretched, it strays from a straight line by only 0.23px, by my calculation.

### 6. The gap

Between the left and the right corners, 384 − 2 × 176.6 = 30.7px are left. My Chrome paints the corners 176px wide, so the gap is 32px, from x = 184 to x = 216.

This is the place of the top edge and of the bottom edge of the border. Their piece is 370.9 × 4.8px. Stretched to 142px high, it becomes 10,910px wide. `space` repeats a piece as many times as it fits whole. Here it fits zero times, so nothing is painted.

The sides have no height left, since the top and the bottom take 50% each. The center is only painted with the word `fill`. So the gap stays see-through, and it shows the yellow of html. So does the 8px frame around body.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left triangle | 98 to 184 | 80 to 219 |
| right triangle | 216 to 301 | 80 to 219 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The rule has no `background`. With the plain width `46%` (76 characters), body gets the same 176.6px, but html only 184px. A white strip is left in the middle, 32px wide, over the full height. Filling it with `background:#FAE29E;` gives the same picture in 95 characters. The formula that suits both boxes takes 88.
- `min()` with a single value just computes it, like `calc()`, with one letter less. With `calc()`, the same picture takes 89 characters.
- The spaces around the minus sign are required. With `146% -4in` (87 characters), the declaration is not valid, and the canvas is white.
- `4in` is two characters shorter than `384px`, which gives the same picture in 90 characters.
- `7cm` is one character shorter than `70mm`, which gives the same picture in 89 characters. The margin for error is small: with `6.9cm`, there is no orange at all. With `7.1cm`, there are 76,128 orange pixels, instead of 12,068.
- `1.7%` has to be precise too. With `2%` (86 characters), the triangles are much larger, and 13,684 pixels change. With `1%` (86 characters), there is no orange.
- `space` costs 5 characters. Without it (83 characters), the top and bottom pieces are squeezed into the gap. They are orange, and 9,088 pixels change.
- Without `50%` (85 characters), the formula is used for the heights too. It only gives 54px on html, and 79,348 pixels change.
- `*` is needed for html. With `body` instead (91 characters), 20,032 pixels turn white: the gap and the frame.
- The default margin of body does a part of the work. With `margin:0;` added, body has the size of html, and the triangles disappear.
- The second color has the position `0`, which means "right after the first one". Without it (86 characters), the orange fades into the yellow, and 107,875 pixels change.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 97 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: its background is mostly `#fae19e` instead of `#fae29e`, and its orange mostly `#ea9a53` instead of `#ea9a52`. In my Chrome (version 159 when this was written), every pixel of the canvas differs from it, by up to 72 levels out of 255 along the slopes, which are not smoothed in my render. When I give each pixel of the target the closest of the two colors, 123 pixels differ. All of them are on the slopes, and 1px away at most.

The page must have no doctype. With one, html is only 8px high and body 0px. A yellow band of 8px is left at the top, and the rest is white. The CSS Battle judge gives the official code a 100% match.
