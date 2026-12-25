---
title: "56% across, then 56% down: an open ring and a triangle in 141 characters"
ref: 2025-01-31
permalink: /2025/01/31/56-percent-across-then-56-percent-down/
description: "How one border-image, cut in two different ways on html and body, draws the open ring and the triangle of the January 31, 2025 CSS Battle target."
target: /assets/targets/2025-01-31.png
target_url: https://cssbattle.dev/play/SPEsI1ERW7A8fOI5Wogk
colors: ["#2f5a76", "#c15965"]
player: selenit
chars: 141
score: 704.33
match: 100
code: |
  .<style>*{*{margin:85 40%0;--s:1.29%7 1/44%50%}border-image:var(--s,49.9%/209q)56%radial-gradient(33q 28q,#2F5A76 265%,#C15965 0 416%,#2F5A76
---

The January 31 target shows a dusty red ring on a petrol blue background. It is shaped like a pill, and it is open at the bottom. A small red triangle sits in the middle. Ilya Streltsyn draws it with html and body only, and a single `border-image` for both. A variable cuts it in a different way on each box. The `56%` that follows is a width on html, and a height on body.

Use **Teaching colors** to tell html from body, and **Wide view** to see what html becomes without the dot at the start of the code.

{% include animations/2025-01-31.html lang=page.lang %}

## The code, spaced out

```css
.                              /* a character of text, in body */
<style>
* {                            /* html and body */
  * {                          /* body only */
    margin: 85 40%0;           /* 80 × 215px, down to the bottom */
    --s: 1.29%7 1/44%50%       /* slice / first two widths */
  }
  border-image:
    var(--s,49.9%/209q)        /* html: the fallback, slice / first width */
    56%                        /* one more width, for both */
    radial-gradient(
      33q 28q,                 /* an ellipse */
      #2F5A76 265%,            /* blue up to 82.6 × 70.1px */
      #C15965 0 416%,          /* red up to 129.7 × 110.1px */
      #2F5A76                  /* blue beyond */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The second one is nested in it, so it needs a parent that is matched too: of the two boxes, only body has one.

The page has no doctype, so it is in quirks mode. A margin can do without its unit, and body fills the height it is given. Its margins are 85px at the top, 40% of 400 = 160px on the sides, and 0 at the bottom.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 160 to 240 | 85 to 300 | 80 × 215px |

### 2. One line, two readings

`var(--s,49.9%/209q)` reads `--s`. html does not have it, so it takes the fallback, after the comma. body has its own. The browser puts the text in place first, then reads the whole value:

- on html: `49.9%/209q 56%`;
- on body: `1.29%7 1/44%50% 56%`.

The slice comes before the slash, and the widths come after it. So `56%` is added to the list of widths, and its place in the list is not the same. On html, it comes second: left and right. On body, it comes third: bottom. Here is what I read in each box:

| | html | body |
| --- | --- | --- |
| slice | `49.9%` | `1.29% 7 1` |
| width | `197.48px 56%` | `44% 50% 56%` |
| outset | `0` | `0` |
| repeat | `stretch` | `stretch` |
| border | `none`, 0px | `none`, 0px |

There is no border at all. The image is painted anyway, because its widths are in px and in %. They don't need the width of the border.

### 3. The ring, before the cut

`33q 28q` is an ellipse with radii of 31.2 and 26.5px. A color can be placed beyond 100%: it is a multiple of these radii.

| | horizontal radius | vertical radius |
| --- | --- | --- |
| 265%, inner edge | 82.6px | 70.1px |
| 416%, outer edge | 129.7px | 110.1px |

These sizes do not depend on the box. The image does: it is as large as the box, with the ring in its center. The `0` after `#C15965` puts the start of the red at 265% too, so the edge is sharp. The last blue has no position. It starts right after the red.

### 4. html: 56% across

The slice cuts the image at 49.9% from each side, almost in the middle. Each corner is a piece of 199.6 × 149.7px. A strip 0.8px wide is left between the left and right corners.

Then come the widths. `209q` is 197.5px, at the top and at the bottom. That is 395px in all, and html is only 300px high. When the widths don't fit, the browser shrinks all of them by the same factor. Here, it is 300 ÷ 395 = 0.76:

- the top and the bottom go down to 150px each. Nothing is left between them;
- the sides are 56% of 400 = 224px, and they go down to 170.1px.

So this is what `209q` is for. It is too big on purpose, and it sets the width of the corners.

Each corner is squeezed from 199.6 to 170.1px in width. The flat ring becomes almost round: on the outside, its radii are now 110.6 and 110.3px. Between the corners, the 0.8px strip is stretched to 59.7px. It holds the very top of the ring, which is flat. It makes the straight piece.

The four corners and the two strips cover the whole canvas. This is where the blue background comes from: there is no `background` in the code.

### 5. body: the tip of the ring

On body, the image is only 80 × 215px. The ring has the same size as before, so it sticks out. Its outer edge is 110.1px above the center, and the image stops at 107.5px. So its edge leaves the image through the top, near the corners.

The slice is `1.29%7 1`: 2.8px at the top, 7px on the sides, 1px at the bottom. A top corner is a tiny piece of 7 × 2.8px, crossed by the edge of the ring. Over such a short distance, the edge is almost straight. It goes from y = 2.8 on the side of the image to y = 1.1 at the other end of the piece.

The widths then stretch this corner to 40 × 94.6px, or 50% × 44% of body. It gets 5.7 times wider and 34 times higher. The slope becomes one side of the triangle, and the corner on the right gives the other side.

The side is still a piece of a curve. By my calculation, it is up to 1.5px higher than a straight line between its two ends. It stays less than 0.7px away from the side of the triangle on the target.

### 6. body: 56% down

At the bottom, the slice only takes 1px. The two corners there are 7 × 1px, and the ring stops 0.06px before them. They are all blue.

They are stretched to 56% of 215 = 120.4px. With the 44% at the top, that makes 100%. Nothing is left for the sides, and 50% twice leaves nothing for the middle either.

body is painted over html. Its blue starts at y = 179.6, under the triangle, and goes down to the bottom of the canvas. It hides the ring between x = 160 and x = 240: this is the gap.

### 7. The dot

The code starts with a dot. It is text, so it goes into body, and the style with it. Without it, body is empty, and in my Chrome html is 385px high instead of 300: the 85px of the margin are added. The image of html follows, and the ring is stretched and moved down.

What counts is the text, not the place of the style. With `<body>` in place of the dot, html is still 385px high. With the dot after a closed `</style>`, I get the same picture as with the official code.

### 8. Against the target

| | computed | on the target |
| --- | --- | --- |
| ring, outer edge on the left | x = 59.9 | x = 60 |
| ring, inner edge on the left | x = 100.0 | x = 100 |
| ring, outer edge at the top | y = 40.0 | y = 40 |
| ring, inner edge at the top | y = 80.0 | y = 80 |
| gap | x = 160 to 240 | x = 160 to 240 |
| triangle, tip | y = 121.2 | y = 120 |
| triangle, base | y = 179.6 | y = 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `border-image` is enough for two boxes. If body gets its own `border-image-slice` and `border-image-width` instead of the variable, the same picture takes 171 characters. With the whole `border-image` written twice, it takes 205.
- Without `--s` (121 characters), body gets the slice of html. It shows two red blocks instead of the triangle, and 8,629 pixels change.
- The fallback saves a rule for html. With `&{--s:49.9%/209q}` at the start and `var(--s)`, the same picture takes 147 characters.
- `56%` is written once, after the variable. Written in both lists, the same picture takes 145 characters. Without it (138 characters), 8,974 pixels change.
- `209q` lets the shrinking work. With `50%` (140 characters), the top and the bottom fit, and it is the sides that don't: the straight piece is gone, and 7,228 pixels change. With `200q` (141 characters too), the corners are too wide, and 2,842 pixels change. With the widths already shrunk, `50%42.5%` on html and `56%` moved to the list of body, the same picture takes 145 characters.
- `49.9%` keeps a strip between the corners. With `50%` (139 characters), nothing is painted there: the white page shows above the triangle, and 5,326 pixels change.
- `1.29%` is a percentage, and that matters. With `2.77` (141 characters too), 378 pixels change. In my Chrome, it gives the same picture as `3`.
- The `1` keeps the bottom blue. Without it (139 characters), the bottom gets 1.29% too: a second triangle hangs under the first one, and 3,030 pixels change. With `0` (141 characters), nothing is painted at the bottom, the gap is gone, and 3,204 pixels change.
- The dot takes one character. Without it (140 characters), 29,140 pixels change. A space (141 characters) does not work: 29,140 pixels change too.
- `33q 28q` is shorter than the same radii in px. With `31px 26px` (143 characters), 3,756 pixels change.
- Without the `0` of `0 416%` (139 characters), the blue fades into the red, and 26,244 pixels change.
- `border-image` comes last, so the `)` of the gradient can be left out. With the nested rule at the end, the same picture takes 142 characters. With the gradient before the variable, 142 too.
- `40%0` is one character shorter than `160 0`, for the same picture.
- `*{` is shorter than naming body. With `body{` instead, the same picture takes 144 characters.
- `1.29%7`, `44%50%`, `40%0`, `)56%` and `56%radial` all do without a space. Each space would add a character for the same picture.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 151 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 672 pixels differ from the target. 664 of them are on the edges of the shapes, 1px away at most. In my Chrome, the edges of the gradient are not smoothed. The target has smoothed pixels on its curves and on its slopes.

The other 8 are the dot. My Chrome paints it in black, around (162, 98), in the hole of the ring. The target has no dot. Its size follows the font, but nothing else does: with 20px on html instead of 16px, only 18 pixels change, all around the dot. An older headless Chrome (version 134) gives the same picture, apart from 9 pixels around the dot.

The page must have no doctype. With one, the margin without a unit is ignored, html is only 34px high, and 106,572 pixels change. With `85px`, html is 103px high and body 18px, and 91,682 pixels change. The CSS Battle judge gives the official code a 100% match.
