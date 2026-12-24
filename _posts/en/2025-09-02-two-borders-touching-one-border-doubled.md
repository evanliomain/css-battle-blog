---
title: "Two borders touching, one border doubled: a bar between parentheses in 126 characters"
ref: 2025-09-02
permalink: /2025/09/02/two-borders-touching-one-border-doubled/
description: "How one 25px border, used on html and zoomed on body, draws the bar and the two parentheses of the September 2, 2025 CSS Battle target."
target: /assets/targets/2025-09-02.png
target_url: https://cssbattle.dev/play/XYRTS1X3AQZbscxt5sSv
colors: ["#ffc", "#5dbcf9"]
player: h_blierzt
chars: 126
score: 720.37
match: 100
code: |
  <stylE>*{border:solid 25px#FFC;margin:60 175;*{background:#5DBCF9;margin:-52-70;zoom:2;border-radius:50%;clip-path:inset(42q 0
---

The September 2 target shows three pale yellow shapes on a sky blue background: a vertical bar in the center, between two curved parentheses. All three are cut straight at the same height. H_Bliertz draws them with one 25px border. On html, the left and right borders touch and make the bar. On body, `zoom:2` doubles the border, which becomes an oval ring. A clip then cuts the ring at the top and at the bottom, and two parentheses are left.

Use **Teaching colors** to tell html, body and the background apart, and **Wide view** to see the ring go past the canvas.

{% include animations/2025-09-02.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html, and body for the border */
  border: solid 25px#FFC;
  margin: 60 175;               /* html: 50 × 180px, all border on the sides */
  * {                           /* body */
    background: #5DBCF9;        /* goes to the canvas */
    margin: -52-70;             /* two values: -52 and -70 */
    zoom: 2;                    /* border: 50px, margins: -104 and -140 */
    border-radius: 50%;         /* an oval ring */
    clip-path: inset(42q 0      /* cuts the top and the bottom */
```

## How it works

### 1. Two boxes, one border

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

`*` matches both. The nested `*` matches everything inside another element, so body but not html. body keeps the border of the first rule, and replaces its margins.

### 2. html is all border

175px on each side leave 400 − 2 × 175 = 50px. The left and right borders take 25px each, so nothing is left between them. html is a solid bar.

For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 60 = 180px. The inside of html is 0px wide and 130px high.

### 3. body grows around it

body lives in this 0 × 130px space, but its margins are negative, so they add up. `zoom:2` doubles them, and the border too:

| | in the code | once zoomed |
| --- | --- | --- |
| border | 25px | 50px |
| top and bottom margins | -52px | -104px |
| left and right margins | -70px | -140px |
| clip | 42q = 39.69px | 79.37px |

The width is 0 + 2 × 140 = 280px. In quirks mode, body also fills the height of html: 130 + 2 × 104 = 338px. The space it fills is not doubled, only the values written in the code are.

| | x | y | size |
| --- | --- | --- | --- |
| html | 175 to 225 | 60 to 240 | 50 × 180px |
| body | 60 to 340 | -19 to 319 | 280 × 338px |

body goes 19px past the canvas, at the top and at the bottom.

The border of body is now 50px thick. That is the width of the bar: two borders of 25px on one side, one border of 25px doubled on the other.

### 4. From a frame to two parentheses

`border-radius:50%` takes half of each side of the box: 140px across and 169px down. The outside of body is an ellipse. Inside, the radii lose the 50px of the border: 90px and 119px. body is an oval ring.

`inset(42q 0` removes 79.37px at the top and at the bottom, and nothing on the sides. What is left goes from y = 60.37 to y = 239.63. The top and the bottom of the ring are gone, and only its two sides remain.

### 5. A background that does not hide the bar

body is painted after html, and the bar is inside the ring. A background on body should cover it. But html has no background of its own. In that case, the canvas takes the background of body, and body does not paint it itself. The inside of the ring stays see-through, and the bar shows.

The clip does not cut this background either: it fills the whole canvas.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left parenthesis, at mid-height | 60 to 110 | 60 to 240 |
| bar | 175 to 225 | 60 to 240 |
| right parenthesis, at mid-height | 290 to 340 | 60 to 240 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `zoom:2` is 6 characters, and it changes the 25px border without writing a second one. Without the zoom, with `border-width:50`, `margin:-104-140` and `inset(84q 0`, the same picture takes 137 characters.
- The second rule is nested in the first. Written after it, as `*>*{`, the same picture takes 128 characters.
- The background has to be in the nested rule. Moved to the first one (126 characters too), it is on html as well. body then paints its own background over the bar, and 9,140 pixels change.
- `42q` is one character shorter than `40px`, and closer to the edges of the target, at 60 and 240. With `40px` (127 characters), the cuts are at y = 61 and y = 239, and 919 pixels change.
- The `0` of the clip is needed. With `inset(42q` (124 characters), the sides are cut too, and 19,294 pixels change.
- Without the radius (108 characters), the parentheses are two straight bars, and 6,369 pixels change.
- `-52-70` needs no space: the minus sign starts a new value. With a space, the same picture takes 127 characters. It is the same for the space before the `#` of the border: 127 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 135 characters.
- `#FFC` is `#ffffcc`. On the target, I measure `#ffffcd`, one step away in the blue. Writing the exact color takes 129 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 137 characters.
- The capital E of `<stylE>` saves nothing: `<style>` gives the same picture, with 126 characters too.

## If you try it at home

In my Chrome (version 159 when this was written), 28,316 pixels differ from the target. 27,314 of them are plain yellow, and the only difference is the `#ffffcc` of the code against the `#ffffcd` of the target. The eye cannot see it.

The other 1,002 are on the edges of the parentheses. 241 are in the first and last rows, y = 60 and y = 239, which the clip leaves partly blue. 761 are along the curves, which move sideways by less than 1.5px. The edges of the bar are in the right place.

The page must have no doctype. With one, the margins without a unit are ignored, and 47,367 pixels change. Adding `px` is not enough: html is only 50px high, body only 100px, and 25,795 pixels change. The CSS Battle judge gives the official code a 100% match.
