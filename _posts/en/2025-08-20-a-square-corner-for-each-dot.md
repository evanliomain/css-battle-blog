---
title: "A square corner for each dot: four leaves and a block in 140 characters"
ref: 2025-08-20
permalink: /2025/08/20/a-square-corner-for-each-dot/
description: "How a dotted outline and one border-image, shared by html and body, draw the four leaves and the block of the August 20, 2025 CSS Battle target."
target: /assets/targets/2025-08-20.png
target_url: https://cssbattle.dev/play/85q9Sojc2ESQgfPdccqx
colors: ["#414b81", "#fade8b"]
player: ludvig
chars: 140
score: 705.33
match: 100
code: |
  <STYLE>&{background:#414B81;margin:125 160;outline:25vw dotted#FADE8B}*{*{--a:50%/8px}border-image:conic-gradient(#FADE8B)99/var(--a,53q/53q
---

The August 20 target shows four pale yellow leaves on a dark blue background. Each leaf is a disc with one square corner, turned toward the center. A yellow rectangle sits in the middle and touches the four square corners. Ludvig draws the discs with the dotted outline of html. A single border-image does the rest: on html it paints the four square corners, and on body it paints the rectangle.

Use **Teaching colors** to tell the outline and the two border-images apart.

{% include animations/2025-08-20.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
& {                             /* html */
  background: #414B81;          /* goes to the whole canvas */
  margin: 125 160;              /* leaves a box of 80 × 50px */
  outline: 25vw dotted#FADE8B   /* 100px thick: four giant dots */
}
* {                             /* html and body */
  * {                           /* what is inside html: body, not html */
    --a: 50%/8px
  }
  border-image: conic-gradient(#FADE8B)   /* an image with one color */
    99                          /* cut 99px from each edge */
    / var(--a, 53q/53q          /* width / outset: 53q on html, --a on body */
```

## How it works

### 1. Two boxes

The page has no tag besides `<STYLE>`. The browser adds html, head and body. head and the style inside it are not displayed, so two boxes are left: html and body.

The margins give html a width of 400 − 2 × 160 = 80px. The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins, 300 − 2 × 125 = 50px. body keeps its default margin of 8px and fills the rest.

| | x | y | size |
| --- | --- | --- | --- |
| html | 160 to 240 | 125 to 175 | 80 × 50px |
| body | 168 to 232 | 133 to 167 | 64 × 34px |

### 2. Four giant dots

`25vw` is 25% of the 400px of the canvas: 100px. The outline goes around html, outside of it. It covers the area from (60, 25) to (340, 275).

The dots of a dotted line are as wide as the line is thick, so 100px here. There is one at each corner. Between two of them, 80px are left at the top and 50px on the sides: Chrome puts no other dot there. With a box of 180 × 150px, a dot shows up in the middle of the top side, and another one at the bottom.

The four dots have their centers at (110, 75), (290, 75), (110, 225) and (290, 225).

### 3. An image around html

A border-image does not need a border here, because the code gives its width. After the image come three values, with slashes between them: the slice, the width and the outset.

On html, the width and the outset are both `53q`. One `q` is a quarter of a millimeter, about 0.945px, so `53q` is 50.08px. The outset makes the image stick out of html on every side. It covers 180.16 × 150.16px.

### 4. Only the corners

`99` is the slice: the image is cut 99px from each of its edges. That gives nine parts: four corners, four sides and the center.

- The center is never painted without the keyword `fill`.
- 99 + 99 = 198. This is more than 180.16 and more than 150.16. The cuts overlap, so the four sides are empty.
- Only the corners are left. Each one is shrunk to 50.08 × 50.08px.

These four squares go from the center of each dot to the nearest corner of html. Most of each square is under its dot. What sticks out is the square corner of the leaf.

### 5. The same image on body

`*{…}` matches body too, so body gets the same border-image. The difference is in `var(--a,53q/53q`.

`--a` is set by `*{*{…}}`, on every element inside another one. html is inside nothing, so it has no `--a` and it takes the fallback, `53q/53q`. body takes `50%/8px`:

- the outset of 8px cancels the margin of body. The image covers 64 + 2 × 8 = 80px by 34 + 2 × 8 = 50px, the same rectangle as html;
- the width of 50% is measured on this rectangle, in each direction. Each corner is 40 × 25px, and the four corners fill it.

Here 99 is larger than the image. Each corner then shows the whole image: I checked it with a gradient of four colors, and body shows four small copies of it.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids writing the border-image twice. With one border-image for html and one for body, the same picture takes 165 characters.
- body paints its rectangle with an image it already has. With `margin:0` and a background on body, and the border-image on html only, the same picture takes 146 characters.
- A variable can hold a slash: `50%/8px` fills two values at once, and so does the fallback `53q/53q`.
- Without `--a` (126 characters), body paints four squares of its own, shifted by 8px, and there is no rectangle. 6,432 pixels change.
- The rule for `--a` is nested in `*`, so html does not get it. With `--a` directly in `*` (138 characters), html takes `50%/8px` too, the square corners are gone, and 4,147 pixels change. With the two rules side by side, `*>*{` first, the same picture takes 142 characters.
- `99` has to be more than half of the width of the image. With `9` (139 characters), the four sides are painted, and 13,000 pixels change. With `90` (140 characters), the top and the bottom are still painted, and 8,000 pixels change.
- The `8px` needs its unit. An outset without a unit is a multiple of the border width, which is 0 here. With `8` (138 characters), the rectangle is only 64 × 34px, and 1,824 pixels change.
- The width of body needs a percentage. With `1in` (140 characters), Chrome reduces the four corners by the same factor: they become 25px squares, a hole stays in the middle, and 1,500 pixels change.
- `53q` is one character shorter than `50px`. With `50px` twice, the same picture takes 142 characters. In the same way, `25vw` is one shorter than `100px`: 141 characters.
- A gradient with a single color is enough. `conic-gradient` is one character shorter than `linear-gradient`, which gives the same picture in 141 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 144 characters.
- No space before the `#` of the outline. With it, the same picture takes 141 characters.
- Nothing is closed at the end. With `)}</STYLE>` added, the same picture takes 150 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,278 pixels differ from the target. All of them are on the round edges of the leaves, less than 1px away from a circle with a radius of 50px. The rectangle is identical. With `100px` and `50px` in place of `25vw` and `53q`, the same number of pixels differ.

The page must have no doctype. With one, the margins without a unit are ignored, and 45,093 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 8px high, and 19,864 pixels change. The CSS Battle judge gives the official code a 100% match.
