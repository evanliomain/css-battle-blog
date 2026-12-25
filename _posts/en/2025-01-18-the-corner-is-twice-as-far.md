---
title: "The corner is twice as far: a 99 in 140 characters"
ref: 2025-01-18
permalink: /2025/01/18/the-corner-is-twice-as-far/
description: "How one radial gradient on two p, with a font size of 0 on the second, draws the discs and the tails of the January 18, 2025 CSS Battle target."
target: /assets/targets/2025-01-18.png
target_url: https://cssbattle.dev/play/9MfUEJSgAzQBChpzEB7Z
colors: ["#328fc0", "#fff"]
player: jrojko
chars: 140
score: 705.33
match: 100
code: |
  <p><p><style>p{margin:60 72-120;padding:60;background:radial-gradient(at 7.5ch 7.5ch,#0000 1.1lh,#328FC0 0 70.6%,#fff 0)0/50%;+p{font:0/77q'
---

The January 18 target shows the number 99 in blue on a white background. It could also be two closing quotation marks. Each 9 is a disc with a small round hole, and a curved tail that goes down to the left. Juraj Rojko gives the same gradient to two p. In the first one, it draws the discs. In the second one, the font size is 0: the center of the gradient goes to a corner of its tile, the opposite corner is twice as far, and the same percentage draws the tails.

Use **Teaching colors** to tell the two p apart.

{% include animations/2025-01-18.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                          /* two boxes, both in body */
<style>
p {
  margin: 60 72 -120;           /* the second p covers half of the first */
  padding: 60;                  /* 240 × 120px */
  background:
    radial-gradient(
      at 7.5ch 7.5ch,           /* center: (60, 60), then (0, 0) */
      #0000 1.1lh,              /* a hole: 19.8px, then 80.03px */
      #328FC0 0 70.6%,          /* blue up to 59.9px, then 119.8px */
      #fff 0)                   /* white beyond */
    0/50%;                      /* two tiles of 120px in each p */
  + p {                         /* the second p only */
    font: 0/77q '               /* ch = 0, lh = 72.76px */
```

## How it works

### 1. Two p, one over the other

The second `<p>` closes the first one, so the two p follow each other in body. The style tag ends up in the second one, and it is not displayed. Both p are empty: their size only comes from the padding.

- Width: body keeps its default margin of 8px, and p adds 72px. That is 80px on each side, and 400 − 160 = 240px are left.
- Height: 60px of padding at the top and 60px at the bottom, or 120px.

Between the two p, the bottom margin of -120px merges with the top margin of 60px: 60 − 120 = -60px. The second p goes up by 60px, over the lower half of the first one.

| | x | y |
| --- | --- | --- |
| first p | 80 to 320 | 60 to 180 |
| second p | 80 to 320 | 120 to 240 |

### 2. Two tiles in each p

In `0/50%`, the `50%` is the width of a tile: half of 240px. The height is not given, so the tile is as high as the box. Each p has two tiles of 120 × 120px, and the background draws the same thing in both. That makes two 9s.

### 3. One gradient, two drawings

The three measures of the gradient have three different units: `ch`, the width of a 0, `lh`, the line height, and `%`. None of them is worth the same in both p. In my Chrome, I measure:

| | first p | second p |
| --- | --- | --- |
| font size | 16px | 0 |
| line height | 18px | 72.76px |
| center, `7.5ch 7.5ch` | (60, 60) | (0, 0) |
| hole, `1.1lh` | 19.8px | 80.03px |
| farthest corner | 84.85px | 169.71px |
| blue up to `70.6%` | 59.9px | 119.8px |

In the first p, the center is in the middle of the tile. The gradient draws a disc with a hole. In the second p, the center is the top left corner of the tile. Only a quarter of a ring is left, between 80px and 120px: this is the tail.

### 4. The corner is twice as far

The code gives no size to the gradient. By default, it goes to the farthest corner of the tile, and the percentages are counted up to there.

- From the middle, this corner is 60px across and 60px down: 60 × √2 = 84.85px.
- From the top left corner, it is 120px across and 120px down: 120 × √2 = 169.71px.

So the font never changes the `70.6%`. It moves the center, the corner is then twice as far, and the blue goes twice as far too.

The choice of 70.6% comes from the same √2. To touch the sides of its tile, the disc needs 60 ÷ 84.85, or 70.71%. The tail needs 120 ÷ 169.71, the same number.

### 5. A font size of 0, a line height that stays

`font:0/77q'` sets the font size to 0 and the line height to 77q. A q is a quarter of a millimeter, and 77q is 72.76px. This length has its own unit, so the 0 does not change it. The `ch` disappears, and the `lh` gets four times bigger.

The lone `'` is the name of the font. It opens an empty string, and the end of the code closes it.

### 6. Circles that touch

The second p is painted over the first one. Yet its white never hides a blue part of the first p. With `#0000` in place of `#fff`, no pixel changes. Take the left 9, on the line y = 120:

- the disc ends at 140 + 59.9 = 199.9, and the tail at 80 + 119.8 = 199.8;
- the hole ends at 140 + 19.8 = 159.8, and the one of the second p at 80 + 80.03 = 160.03.

Each time, the small circle is inside the big one, and they touch on the right, to within 0.3px. That gives three things:

- the disc stays inside the big circle: the white beyond has nothing to cover;
- the lower half of the small hole falls in the see-through part of the second p: it stays white;
- the tail starts in the same direction as the edge of the disc: there is no angle at y = 120.

The two p share 4,232 blue pixels, where the tail passes over the disc.

### 7. Against the target

For the left 9. The right one is the same, 120px further.

| | computed | on the target |
| --- | --- | --- |
| disc, left | x = 80.1 | x = 80 |
| disc, top | y = 60.1 | y = 60 |
| hole | x = 120.2 to 159.8 | x = 120 to 160 |
| right edge at y = 120 | x = 199.9 | x = 200 |
| end of the tail, on the left | y = 200.03 to 239.8 | y = 200 to 240 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gradient is written once. With a second one for the second p, in `vw`, `px` and `pc`, and no more `font`, the code takes 181 characters, and 160 pixels change.
- `7.5ch 7.5ch` has to follow the font. `60px 60px` is shorter (138 characters), but the center stays in the middle of the tile in the second p, and 8,340 pixels change.
- The same goes for `1.1lh`. With `20px` (139 characters), the second p has a hole of 20px, and 4,228 pixels change.
- `70.6%` can't be `60px` either. With `60px` (139 characters), the blue of the second p would end before its hole does: there is no tail, and 12,500 pixels change.
- The decimal is useful. With `70%` (138 characters), 734 pixels change. With `71%` (138 characters), 374 pixels change.
- The line height needs a unit. With `0/77` (139 characters), it is 77 times a font size of 0. The hole of the second p closes, and 4,234 pixels change.
- `77q` is one character shorter than `73px`, with which 22 pixels change.
- `font` needs a font name. Without the `'` (139 characters), the browser ignores the declaration, and 12,784 pixels change. With `a` as a name, it takes a space too, and the same picture takes 141 characters.
- `font` sets the size and the line height together. With `font-size` and `line-height`, the same picture takes 156 characters.
- No word for the shape. Without one, the gradient is an ellipse, but the tile is square, and its center is as far from both sides: it is a circle. With `circle`, the same picture takes 147 characters.
- `0/50%` draws two 9s at once. With `0/120px`, the same picture takes 142 characters. Without a size and a position (135 characters), each p has a single drawing, 240px wide, and 13,194 pixels change.
- The two `0` make the edges sharp: a color can't start before the end of the previous one, so the browser moves them up to there. Without the one of the blue (138 characters), 28,262 pixels change. Without the one of the white (138 characters), 10,894 pixels change.
- `#fff` is one character shorter than `#0000`, for the same picture. The first color can't do the same: with `#fff` there (139 characters), the second p hides a part of the discs, and 5,840 pixels change.
- `72` counts on the 8px of body. With `*{margin:0}` and `80`, the same picture takes 151 characters.
- Without the -120 (136 characters), the second p starts at y = 240, and 13,396 pixels change.
- `72-120` needs no space. With one, the same picture takes 141 characters.
- The margin and the padding have no unit: quirks mode reads them as pixels. With `px`, and the space that it needs, the same picture takes 149 characters.
- `+p` is nested in the rule of p. With `}p+p{`, the same picture takes 141 characters.
- The rule of the second p comes last. Placed first, its string has to be closed, and the same picture takes 141 characters.
- Without the second `<p>` (137 characters), the tails are gone, and 8,256 pixels change.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 151 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 28,760 pixels differ from the target:

- 28,050 of them are blue pixels, one level apart: `#328fc0` in my render, `#328fc1` in the target. With `#328FC1` in the code (140 characters too), they are all identical.
- The 710 others are on the circles, less than 0.7px away from the curve. The target has blended colors there. In my render, each pixel is all blue or all white.

Chrome 134, released in March 2025, gives exactly the same picture.

There is no text, but the discs depend on the default font. In my Chrome, it is Times. With Arial on html, `7.5ch` is 66.7px, the discs are no longer centered in their tiles, and 2,972 pixels change.

The page is 412px high, so it can scroll. My render hides the scrollbars. In a page 385px wide, as with a 15px scrollbar, each p is 225px wide, the second 9 starts at x = 192.5, and 5,168 pixels change over those 385 columns.

The page must have no doctype. With one, the margin and the padding without a unit are ignored, the p are 0px high, and the canvas is white: 28,400 pixels change. With a doctype and `px`, I get the same picture. The CSS Battle judge gives the official code a 100% match.
