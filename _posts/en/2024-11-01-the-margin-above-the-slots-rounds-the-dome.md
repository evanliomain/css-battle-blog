---
title: "The margin above the slots rounds the dome: a jellyfish in 125 characters"
ref: 2024-11-01
permalink: /2024/11/01/the-margin-above-the-slots-rounds-the-dome/
description: "How one double border on html and body, and the top margin of an empty body, draw the dome and the four slots of the November 1, 2024 CSS Battle target."
target: /assets/targets/2024-11-01.png
target_url: https://cssbattle.dev/play/qDnn5lLE6fVaXW37g0Tc
colors: ["#e38f66", "#515697"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>&{border-radius:9in}*{background:#E38F66;border:double 3in#515697;margin:-276-268;*{border-width:0 108;margin:60%36-20
---

The November 1 target shows a large orange dome on a blue purple background. It goes down to the bottom of the canvas, where four slots are cut into it. It looks like a jellyfish. Ilya Streltsyn gives the same double border to html and to body. The one of html goes around the dome, the one of body makes the slots. The top margin of body puts the slots in place, and it does a second job: it makes html taller, and the dome needs that to be round.

Use **Wide view** to see the whole of html, which is much bigger than the canvas, and **Teaching colors** to tell the two borders apart.

{% include animations/2024-11-01.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  border-radius: 9in            /* 864px, cut down to 468px */
}
* {                             /* html and body */
  background: #E38F66;          /* goes to the whole canvas */
  border: double 3in#515697;    /* 288px: a line, a gap, a line */
  margin: -276-268;             /* html sticks out of the canvas */
  * {                           /* body only */
    border-width: 0 108;        /* only the sides, 108px */
    margin: 60%36-20            /* 216px, 36px, -20px */
```

## How it works

### 1. Two boxes, one border

There is only a `<style>` tag. The browser adds html, head and body, and head is not displayed. Two boxes are left: html, and body inside it.

- `&`, outside any other rule, matches html.
- `*` matches both boxes. They get the same background, the same border and the same margins.
- The nested `*` matches what is inside another element: body, but not html. It gives body its own border widths and its own margins.

The background of html goes to the whole canvas, so the canvas is orange. All the blue purple comes from the borders.

`3in` is 3 × 96 = 288px. `double` splits a border in three: a line, a gap, a line. Here, each one is 96px thick.

### 2. html is far bigger than the canvas

The page has no doctype, so it is in quirks mode. There, a margin without a unit is in pixels. The negative margins make html bigger than the window: 400 + 2 × 268 = 936px wide.

On the sides and at the top, the border is a bit thicker than what sticks out:

- on the left, it goes from x = -268 to x = 20, and the canvas shows its last 20px;
- at the top, it goes from y = -276 to y = 12, and the canvas shows its last 12px.

The inside of html starts there: 360px wide, with its top at y = 12. This is the dome. What the canvas shows around it is the inner line. The gap and the outer line are further out.

### 3. A radius that depends on the box

`9in` is 864px, too much for this box. The browser then cuts the radius down to half of the smaller side. The inner radius is what is left once the border is taken off.

To get the 180px of the dome, the outer radius must be 180 + 288 = 468px. That is half of 936px, the width of html. So the width gives the right radius, as long as html is at least as high as it is wide.

With the margins alone, it isn't: 300 + 2 × 276 = 852px. The radius would be 426px, and 138px on the inside. The dome would be too flat.

### 4. The margin of body makes html taller

A margin in `%` is a part of the width of the parent, even at the top. For body, that is 60% of 360 = 216px. body starts at y = 12 + 216 = 228, and that is where the slots begin.

But body is empty. In my Chrome, its top margin is then added to the height of html. I measured html with several top margins on body:

| top margin of body | height of html |
| --- | --- |
| 0 | 852px |
| 10px | 862px |
| 100px | 952px |
| 60%, so 216px | 1,068px |

With 1,068px, the height is no longer the smaller side. The width takes over, the radius is 468px, and the dome is round.

If I put a dot before `<style>`, body is no longer empty. It keeps its place and its size, but html is only 852px high, the inner radius is 138px, and 12,554 pixels change. With the same dot and `height:492` on html, html is 1,068px high again. The dome is back, and only 8 pixels change: the dot.

The extra height is used at the bottom too. The lower corners of html are just as round, and their curve starts at y = 792 − 468 = 324, below the canvas. On the canvas, the sides of the dome stay straight.

### 5. The same border, thinner

body is 360 − 2 × 36 = 288px wide, from x = 56 to x = 344. `border-width:0 108` removes its top and bottom borders, and leaves 108px on each side. It is still a `double` border: 108 ÷ 3 = 36px for each part.

| | x | color |
| --- | --- | --- |
| outer line | 56 to 92 | blue purple |
| gap | 92 to 128 | orange |
| inner line | 128 to 164 | blue purple |
| inside | 164 to 236 | orange |
| inner line | 236 to 272 | blue purple |
| gap | 272 to 308 | orange |
| outer line | 308 to 344 | blue purple |

The four lines are the four slots. With 0 as its bottom margin, body would be 60px high, and it would stop at y = 288. With `-20`, it is 80px high and goes down to y = 308, below the edge of the canvas.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| dome | 20 to 380 | 12 to 300, straight sides from 192 on |
| left slots | 56 to 92, 128 to 164 | 228 to 300 |
| right slots | 236 to 272, 308 to 344 | 228 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once, with its color, and body only changes its widths. With a border in the rule of html, and `border-inline:double 108px#515697` in the rule of body, the same picture takes 138 characters.
- `double` gives two slots per side. With `solid` (124 characters), they merge, and 5,191 pixels change.
- The 0 of `0 108` removes the top and bottom borders of body. Without it (123 characters), body gets a 108px border at the top, and 8,178 pixels change.
- `60%` saves a space. With `216 36-20`, the same picture takes 126 characters. `59%` and `61%` move the top of the slots, and each changes 576 pixels.
- The bottom margin has to be at least 12px below zero. With `-12`, the picture and the length are the same. With `-9` (124 characters), the slots stop 3px too early, and 432 pixels change.
- Without this third value, `margin:60%36` (122 characters) puts 216px at the bottom too. body has no height left, html goes back to 852px, and 21,509 pixels change.
- The two margins of html are not equal. With `-276` alone (121 characters), 9,411 pixels change. With `-268` alone (121 too), 4,800.
- `9in` is a big length in three characters. `468px` is just enough: same picture, 127 characters. `4in` is too small, and 10,491 pixels change. With `50%`, the corners become quarters of an ellipse, and 6,379 pixels change.
- The radius has its own rule because body must not get it. With the radius in the rule of `*` (123 characters), the outer slots get round corners, and 1,314 pixels change. With `border-radius:0` on body to repair that, the same picture takes 139 characters.
- The short rule comes first. With `&{border-radius:9in` at the end, two braces have to be closed before it, and the same picture takes 126 characters.
- The minus signs separate the numbers of `-276-268` and `60%36-20`, and the `%` ends its own number. No space is needed before the `#` either. With one space in any of these four places, the same picture takes 126 characters.
- The numbers have no unit: quirks mode reads them as pixels. With `px`, two spaces have to come back, and the same picture takes 137 characters.
- The rule of body is nested. With `}* *{` in place of `;*{`, the same picture takes 127 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 135 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 693 pixels differ from the target. 687 of them are on the curve of the dome, less than 1px away from it. The straight edges are identical.

The other six are in the two top corners of the canvas, three on each side, and they are partly orange. The corner is 277px away from the center of the dome, and the inner line ends at 180 + 96 = 276px: this is where the gap begins. With `4in` and margins of -372px and -364px, the line is thicker, the two corners are blue purple, and only the pixels of the curve are left: 687.

Hide the scroll bars: html goes far past the right and the bottom of the canvas. With visible scroll bars of 15px, html is smaller, and 19,725 pixels change.

The page must have no doctype. With one, the numbers without a unit are ignored, and 67,948 pixels change. Adding `px` is not enough: body has no height, html is only 772px high, and 37,077 pixels change. With `height:492px` on html and `height:80px` on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
