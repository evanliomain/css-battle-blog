---
title: "A ring centered on the edge of its tile: half a ring and three squares in 152 characters"
ref: 2025-05-01
permalink: /2025/05/01/a-ring-centered-on-the-edge-of-its-tile/
description: "How a gradient centered on the top edge of its tile, and three shadows of an invisible box, draw the half ring and the squares of the May 1, 2025 CSS Battle target."
target: /assets/targets/2025-05-01.png
target_url: https://cssbattle.dev/play/fjhTz4RVqZ0cJTFGtxmE
colors: ["#3f4869", "#f4da64"]
player: h_blierzt
chars: 152
score: 693.95
match: 100
code: |
  <stylE>&{background:radial-gradient(1q at top,#3F4869,5pc,#F4DA64 0 130px,#3F4869)0 74q;*{margin:5%175 230;color:F4DA64;box-shadow:0 50vw,-41mm 0,41mm 0
---

The May 1 target shows a thick yellow half ring, open at the top, on a dark blue gray background. A yellow square touches the outer top corner of each end. A third square is below the ring, in the center. H_Bliertz draws the ring with a gradient centered on the top edge of its tile, so only the lower half is painted. The three squares are the shadows of body, a box that does not show.

Use **Wide view** to see the tile above, and **Teaching colors** to tell it apart from the other one.

{% include animations/2025-05-01.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
& {                             /* html */
  background:
    radial-gradient(
      1q at top,                /* centered on the top edge */
      #3F4869,
      5pc,                      /* a color hint, 80px */
      #F4DA64 0 130px,          /* the ring, from 80px to 130px */
      #3F4869)
    0 74q;                      /* the tile moves down by 69.92px */
  * {                           /* body */
    margin: 5%175 230;          /* a box of 50 × 50px */
    color: F4DA64;              /* the color of the shadows */
    box-shadow:
      0 50vw,                   /* 200px lower */
      -41mm 0,                  /* 154.96px to the left */
      41mm 0                    /* 154.96px to the right */
```

## How it works

### 1. Two boxes, only one that shows

The browser adds html, head and body. Outside any other rule, `&` matches html. The nested `*` matches everything inside html. head and style are not displayed, so body is the only box it changes on screen.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 175 to 225 | 20 to 70 | 50 × 50px |

The background of html goes to the whole canvas. Its tile has the size of html, 400 × 300px.

### 2. A circle on the edge of the tile

`at top` puts the center of the gradient in the middle of the top edge of the tile. The upper half of the circle would be outside the tile, so it is never painted. A ring drawn this way is already a half ring.

`1q` is the radius of the gradient: a quarter of a millimeter, 0.945px. The lengths written in the list of colors can go much further than that.

### 3. A length with no color

`5pc` is 5 × 16 = 80px. It stands alone between two colors. It is a color hint: it says where the middle of the blend is.

The yellow asks for the position 0. But a position can't come before the previous one, so it moves to 80px, like the hint. There is no room left for a blend. The dark color stays plain up to 80px, then the yellow starts at once.

The yellow goes on up to 130px. The last color has no position, so it should be at the end of the radius, at 0.945px. It is pushed too, to 130px. This edge is sharp as well, and the dark color fills the rest of the tile.

### 4. The tile moves down, the one above fills the gap

`0 74q` moves the tile down by 74 × 0.945 = 69.92px. The center of the ring is now at (200, 69.92).

The background repeats, so there is another tile right above. It goes from y = -230.08 to y = 69.92. Its half ring ends 130px below its top edge, at y = -100.08, far above the canvas. The part that shows, at the top of the canvas, is plain: it only brings the background color.

### 5. body, a square that does not show

`margin:5%175 230` has three values: top, sides, bottom.

- `5%` is a share of the width, even for a top margin: 5% of 400px is 20px.
- The sides leave 400 − 2 × 175 = 50px.
- The page has no doctype, so it is in quirks mode. There, body fills the height of html, minus its margins: 300 − 20 − 230 = 50px.

body is empty and has no background. It sits at the top, between the two side squares, and nothing shows there.

### 6. Three shadows, three squares

Each shadow is a copy of body, moved, with no blur. `50vw` is half the width of the canvas, 200px. `41mm` is 154.96px.

| shadow | x | y |
| --- | --- | --- |
| `0 50vw` | 175 to 225 | 220 to 270 |
| `-41mm 0` | 20.04 to 70.04 | 20 to 70 |
| `41mm 0` | 329.96 to 379.96 | 20 to 70 |

The shadows have no color of their own, so they take the one of `color`. `F4DA64` has no `#`: quirks mode accepts it for this property.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| half ring | 70 to 330 | 70 to 200 |
| inside of the ring | 120 to 280 | 70 to 150 |
| left square | 20 to 70 | 20 to 70 |
| right square | 330 to 380 | 20 to 70 |
| bottom square | 175 to 225 | 220 to 270 |

Each side square touches the ring by one corner, at x = 70 and at x = 330.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `1q` is a short size. With `circle at top`, the gradient ends much further, and the last color needs a `0` to stay sharp. The same picture then takes 158 characters. Without this `0` (156 characters), the yellow fades out slowly, and 86,312 pixels change.
- `at top` cuts the ring. Without it (145 characters), the ring is whole and centered in the tile, a second one shows at the top, and 39,894 pixels change.
- Without `5pc` (148 characters), the yellow starts at the center. The half ring is a half disc, and 10,214 pixels change.
- The `0` after the yellow makes the inner edge sharp. Without it (150 characters), the dark color slowly turns yellow up to 130px, and 26,697 pixels change.
- Without `0 74q` (147 characters), the half ring hangs from the top of the canvas, and 30,638 pixels change.
- The three squares cost one box and one list of shadows. Without the shadows (119 characters), 7,600 pixels change: 3 squares of 2,500 pixels, and 2 columns of 50 pixels, where the side squares spill over by 0.04px.
- `color` is written once for three shadows. With the color in each shadow, where it needs its `#`, the same picture takes 160 characters.
- `color` does without the `#`. With it, the same picture takes 153 characters. The gradient needs it: without its three `#` (149 characters), the background is ignored and the canvas is white.
- `5%` needs no space after it. With `20 175 230`, the same picture takes 153 characters.
- The bottom margin sets the height of body. Without it (148 characters), the 20px of the top are used at the bottom too, body is 260px high, the squares become tall bars, and 24,900 pixels change.
- `5pc` is one character shorter than `80px`, and `50vw` one shorter than `200px`. Each of these gives the same picture in 153 characters.
- `41mm` is one character shorter than `155px`, and it is used twice. With `155px`, the code takes 154 characters, and 200 pixels change, all on the edges of the side squares.
- `74q` is one character shorter than `70px`. With `70px`, the code takes 153 characters, and 520 pixels change, all on the edges of the ring.
- The second rule is nested. Written after the first one, as `}* *{`, the same picture takes 154 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 156 characters.
- No space before the `0` that follows the gradient. With it, the same picture takes 153 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 162 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 838 pixels differ from the target. They are all on edges:

- 198 are on the sides of the two upper squares, which are 0.04px off;
- 100 are on the row just above y = 70, because the ring starts at 69.92;
- 540 are along the two curves of the ring, less than 1px away.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, html is only 8px high, and so is the tile. The canvas shows two vertical bars, and 39,966 pixels change. Adding `px` and the `#` is not enough: body has no height, the three squares disappear, html is only 230px high, so another tile starts on the last row, and 7,700 pixels change. The CSS Battle judge gives the official code a 100% match.
