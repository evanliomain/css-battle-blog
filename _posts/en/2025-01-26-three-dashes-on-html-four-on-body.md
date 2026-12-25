---
title: "Three dashes on html, four on body: a cross and four bars in 92 characters"
ref: 2025-01-26
permalink: /2025/01/26/three-dashes-on-html-four-on-body/
description: "How one dashed border, with three dashes on html and four on body, leaves the white bars of the January 26, 2025 CSS Battle target."
target: /assets/targets/2025-01-26.png
target_url: https://cssbattle.dev/play/u53Je0gh7cGq3McTVVLM
colors: ["#ac342e", "#ffffff"]
player: pindaros
chars: 92
score: 766.44
match: 100
code: |
  <style>*{border:35vw dashed#AC342E;margin:-85%-20;scale:1 43%;*{margin:-298-91;scale:.47 1.2
---

The January 26 target is brick red, with white bars 30px thick. Two of them make a cross in the center: a vertical one, from edge to edge, and a shorter horizontal one. Two more bars are stuck to each side edge. Pindaros only paints the red, with one dashed border on html and on body. html gets three dashes on each side, so it has a dash in the middle. body gets four, so it has a gap there. The white is what the dashes leave.

Use **Teaching colors** to tell html from body, and **Wide view** to see how far they go past the canvas.

{% include animations/2025-01-26.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                               /* html, and body inside it */
  border: 35vw dashed#AC342E;     /* 140px */
  margin: -85% -20;               /* html: 440 × 980px */
  scale: 1 43%;                   /* html: same width, less height */
  * {                             /* body */
    margin: -298 -91;             /* 342 × 1296px */
    scale: .47 1.2                /* on top of the scale of html */
```

## How it works

### 1. Two boxes and no background

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches both, and gives them the same border. `35vw` is 35% of the 400px of the canvas: 140px. The nested `*` matches what is inside another element. Of the two boxes, that is only body. Its margin and its scale replace the ones of the first rule.

There is no background anywhere. The white is the one of the empty page.

### 2. Two very tall boxes

The page has no doctype, so it is in quirks mode. There, html and body fill the height, minus their margins. All the margins are negative here, so both boxes grow.

- **html**: the percentages of a margin are counted on the width, even at the top and bottom. `-85%` of 400px is -340px. That gives 400 + 2 × 20 = 440px by 300 + 2 × 340 = 980px.
- **body**: inside the borders of html, 160 × 700px are left. That gives 160 + 2 × 91 = 342px by 700 + 2 × 298 = 1296px.

### 3. An odd number, an even number

CSS does not say how long a dash is: the browser decides. In my Chrome, on these two boxes, a dash is 280px long, twice the thickness of the border. Each side starts and ends with a dash, and the gaps share what is left:

| | length of the side | dashes | gaps | in the middle |
| --- | --- | --- | --- | --- |
| html | 980px | 3 | 2 × 70px | a dash |
| body | 1296px | 4 | 3 × 58.7px | a gap |

This is what tells the two boxes apart. With three dashes, html has two gaps, one above the center and one below. With four, body has a gap right in the center.

The top and bottom borders are 440px and 342px long. Two dashes don't fit, and Chrome paints them solid.

### 4. html is flattened

`scale:1 43%` keeps the width of html and multiplies its height by 0.43. It works from the center of the box, at (200, 150), which is also the center of the canvas.

- The gaps become 70 × 0.43 = 30.1px high. These are the bars on the sides.
- The left and right borders stay 140px wide. html starts 20px before the canvas, so 120px are left on each side: the length of the bars.
- The inside of html is now 160 × 301px. The top and bottom borders end up half a pixel outside the canvas.

In the middle, a white column of 160px is left. body has to fill it.

### 5. body plugs the hole

body is inside html, so the two scales multiply: 0.47 in width, and 0.43 × 1.2 = 0.516 in height. body has the same center.

| | before | after |
| --- | --- | --- |
| width of body | 342 | 160.74 |
| height of body | 1296 | 668.74 |
| side borders | 140 | 65.8 |
| space between them | 62 | 29.14 |
| gaps | 58.67 | 30.27 |

With 160.74px, body covers the white column, and only goes 0.37px over the borders of html on each side.

Two white bars are left in it. The gap in the center, on both sides, makes the horizontal one. The space between the borders makes the vertical one. The two other gaps of body stop at y = -9.6 and start at y = 309.6: they are out of the canvas.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| side bars, in x | 0 to 119.63, 280.37 to 400 | 0 to 120, 280 to 400 |
| side bars, in y | 59.7 to 89.8, 210.2 to 240.3 | 60 to 90, 210 to 240 |
| horizontal bar, in x | 120 to 280 | 120 to 280 |
| horizontal bar, in y | 134.87 to 165.13 | 135 to 165 |
| vertical bar, in x | 185.43 to 214.57 | 185 to 215 |

The numbers of the render are computed from the boxes and the dashes I measured without the scales. Every edge is less than half a pixel away from the target.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once, for two boxes. The two scales make it look different: 140px wide on the sides of html, and 65.8px on those of body.
- With `solid` (91 characters), there are no gaps. Only the vertical bar is left, and 19,848 pixels change.
- The 298 gives body its fourth dash. With `margin:-293-91` (92 characters too), body is 1286px high, and Chrome only puts three dashes on its sides. The center gets a dash, the horizontal bar is gone, and 24,896 pixels change.
- The 91 makes the vertical bar. With `margin:-298-60` (92 characters too), body is 280px wide and its two borders touch. The vertical bar is gone, two slits open on the sides of body, and 18,055 pixels change.
- Without the scale of html (80 characters), the gaps of html are 70px high and almost out of the canvas. 25,232 pixels change.
- Without the scale of body (78 characters), body gets `1 43%` too, on top of the one of html. It is much too wide and too flat, and 28,560 pixels change.
- `35vw` is one character shorter than `140px`, which gives the same picture in 93 characters. The unit is needed: quirks mode accepts a margin without one, but not this border. With `border:140 dashed#AC342E` (91 characters), there is no border at all, and the canvas is white.
- `*{` for body is three characters shorter than `body{`, which gives the same picture in 95 characters. With `}* *{` after the first rule, the same picture takes 94 characters.
- `scale` is a property of its own. With `transform:scaleY(.43)` and `transform:scale(.47,1.2`, the same picture takes 112 characters.
- `-85%-20` and `-298-91` need no space: the minus sign starts a new number. With a space in either of them, the same picture takes 93 characters.
- No space before the `#` of the border, and no 0 before `.47`. Each of the two saves a character.
- The margins have no unit. With `px`, the same picture takes 99 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 102 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,880 pixels differ from the target. They are all along the edges of the white bars, in four columns and six rows of pixels, where my render mixes the red and the white. Everywhere else, the two pictures are identical. The boxes go past the canvas, so the page can scroll.

The page must have no doctype. With one, the margins without a unit are ignored, and 71,235 pixels change. Adding `px` is not enough: html and body no longer fill the height, they end up above the canvas, and it is all white. With `height:700px` on html and `height:1016px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
