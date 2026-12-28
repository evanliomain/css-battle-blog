---
title: "An ellipse three times too tall: a cross and four half discs in 122 characters"
ref: 2024-10-23
permalink: /2024/10/23/an-ellipse-three-times-too-tall/
description: "How one border-image, two boxes with no width and a quarter turn draw the cross and the four half discs of the October 23, 2024 CSS Battle target."
target: /assets/targets/2024-10-23.png
target_url: https://cssbattle.dev/play/X7yVcJZs2sbHQ7GciXqa
colors: ["#eeb850", "#243d83", "#328fc1"]
player: selenit
chars: 122
score: 725.05
match: 100
code: |
  <style>*{margin:15%50%;border-image:radial-gradient(#EEB850 24q,#243D83 0)50%25%/96q 0/48q;background:#328FC1;rotate:90deg
---

The October 23 target shows a cross made of four navy squares on a blue background, around an empty square. On each navy square, a yellow half disc sits against the side that touches the middle, like four petals. Ilya Streltsyn draws everything with one `border-image`, on two boxes that have no width. In the image, the yellow shape is not a disc: it is an ellipse, almost three times as tall as it is wide. It is cut in two, and each half becomes round again when it is stretched into a square.

Use **Teaching colors** to tell the two squares of html from the two of body.

{% include animations/2024-10-23.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html, and body too */
  margin: 15%50%;            /* html: 60px and 200px, body: 0 */
  border-image:
    radial-gradient(
      #EEB850 24q,           /* yellow, up to 22.68px on the sides */
      #243D83 0              /* navy right after */
    )
    50%25%                   /* cuts: half the height, 1/4 of the width */
    / 96q 0                  /* widths: 90.71px top and bottom, 0 elsewhere */
    / 48q;                   /* outset: 45.35px more all around */
  background: #328FC1;       /* the one of html fills the canvas */
  rotate: 90deg              /* html: 90deg, body: 90 + 90 = 180deg */
```

## How it works

### 1. Two boxes with no width

The browser adds html, head and body. head and `<style>` are not displayed. `*` matches the two boxes that are left: html, and body inside it.

A margin in % is counted on the width of the parent, even at the top and at the bottom. For html, that is the 400px of the canvas:

- top and bottom: 15% of 400 = 60px;
- left and right: 50% of 400 = 200px.

The two sides take the whole width, so html is 0px wide. For the height, the page has no doctype, so it is in quirks mode, where html fills the window minus its margins: 300 − 2 × 60 = 180px.

body has a parent that is 0px wide, so its margins are 0. In quirks mode, it also fills the height of html. Both boxes are 0 × 180px, from y = 60 to y = 240, at x = 200.

A box with no width has nowhere to paint its background. The one of html still counts, because it goes to the whole canvas.

### 2. An area 45px larger

`48q` is the outset: how far the border image can go outside its box. A q is a quarter of a millimeter, 0.945px, so `48q` is 45.35px. The area of the image is:

- 0 + 2 × 45.35 = 90.71px wide;
- 180 + 2 × 45.35 = 270.71px high.

Neither box has a border: in my Chrome, the border width is 0px. The image does not need one, because the code gives it its own widths.

### 3. A tall ellipse

The gradient has no size of its own, so the image is as big as the area. No shape is written either, so the browser makes an ellipse with the proportions of the image. That is 270.71 ÷ 90.71 = 2.98 times taller than it is wide.

`24q` is measured to the side: 22.68px. Upward, the ellipse goes 2.98 times further, to 67.68px. To check it, I wrote these two radii in the code, with `22.677px 67.677px,#EEB850 100%`: no pixel changes.

`24q` is a quarter of `96q`, so the radius is a quarter of the width of the image. The proportions being the same, it is a quarter of the height too. The ellipse takes the middle half of the image, both ways.

### 4. Two pieces out of nine

`50%25%` says where to cut:

- 50% from the top and from the bottom: the two cuts meet at half the height;
- 25% from the left and from the right: half the width is left between them.

A border image has nine pieces. The sides get a width of 0, so the corners and the two sides are not painted. The middle piece has nothing in it, because the two horizontal cuts are at the same place. Two pieces are left, the top one and the bottom one, 45.35 × 135.35px each.

To see it, I replaced the gradient with four vertical bands of the same width. Only the second and the third show up. With four horizontal bands, one piece has the first two, and the other one has the last two.

The ellipse is exactly as wide as a piece, and the cut goes through its center. Each piece holds half an ellipse, from side to side, up to half its height.

### 5. The half ellipse becomes a half disc

`96q 0` gives the size of these pieces on the page: 90.71px high, and as wide as the area, 90.71px too. Each piece is stretched into a square:

| | in the image | on the page | change |
| --- | --- | --- | --- |
| width of the piece | 45.35px | 90.71px | × 2 |
| height of the piece | 135.35px | 90.71px | × 0.67 |
| width of the half ellipse | 45.35px | 90.71px | × 2 |
| height of the half ellipse | 67.68px | 45.35px | × 0.67 |

At the end, the yellow shape is twice as wide as it is high: a half disc, with a radius of 45.35px. Its flat side is on the cut, so it faces the middle.

The two squares go to the two ends of the area. Between them, 270.71 − 2 × 90.71 = 89.29px are left empty: the canvas shows there.

### 6. One quarter turn, then two

Both boxes have their center at (200, 150), in the center of the canvas. Without any rotation, body hides html, and there are only two squares to see, one above the other.

`rotate:90deg` turns html, and body with it. Then body adds its own turn: 180° in total.

- html ends up lying down: its squares are on the right and on the left;
- body ends up standing, upside down: its squares are at the top and at the bottom.

To check who draws what, I hid body: the top and bottom squares disappear.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left and right squares | 65 to 155, 245 to 335 | 105 to 195 |
| top and bottom squares | 155 to 245 | 15 to 105, 195 to 285 |
| left and right half discs | 110 to 155, 245 to 290 | 105 to 195 |
| top and bottom half discs | 155 to 245 | 60 to 105, 195 to 240 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule draws four squares. With the turn on body only, through a nested `*{rotate:90deg`, the same picture takes 124 characters.
- Without `rotate:90deg` (109 characters), the left and right squares are missing, and 16,200 pixels change.
- The margins in % are only worth something on html. With `margin:60 200` (122 characters too), body gets these margins as well, and 16,650 pixels change. With `;*{margin:0` added at the end to cancel them, the same picture takes 133 characters.
- The gradient needs no shape. With a true circle in the image, `1q,` before the yellow (125 characters), the half discs are flattened, and 8,488 pixels change.
- `25%` makes each piece half as wide as the image. With `0` instead (120 characters), the pieces take the whole width, the half discs are only half as wide, and 6,400 pixels change. With `50%` alone (119 characters), nothing is left between the side cuts: no square is painted, and 32,400 pixels change.
- The `0` of `96q 0` leaves the whole width to the pieces. Without it (120 characters), the corners take the whole width. They hold no yellow, and 16,200 pixels change.
- Without the outset (118 characters), the area is 0px wide. No square is painted, and 32,400 pixels change.
- `96q` is one character shorter than `90px`, which gives the same picture in 123 characters. With the three lengths in pixels, `22.5px`, `90px` and `45px`, the same picture takes 127 characters.
- `24q` has no slack. With `23q`, 1,080 pixels change, and with `25q`, 944.
- The `0` after the navy replaces a second `24q`, which gives the same picture in 124 characters. With nothing (120 characters), the yellow fades into the navy, and 19,648 pixels change.
- The background is in the rule of both boxes, even if only html needs it. In a rule of its own, `}&{background:#328FC1` at the end, the same picture takes 124 characters.
- `90deg` is shorter than `100grad` or `.25turn`: with either, the same picture takes 124 characters. With `transform:rotate(90deg)`, it takes 133.
- `15%50%` and `50%25%` need no space, because the `%` ends the number. No space either after the `)` of the gradient. Each one would cost a character: 123.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 131 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 280 pixels differ from the target. All of them are on the edges of the half discs, less than 0.6px away from a circle with a radius of 45px. My render has only three colors, and the target has in-between shades on these edges. The straight edges are identical: at normal size, the 90.71px squares are painted 90px wide.

The page must have no doctype. With one, html and body are 0px high. The area of the image is a square of 90.71px, one flattened yellow ellipse on navy is left, and 28,572 pixels change. With `height:180px` added, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
