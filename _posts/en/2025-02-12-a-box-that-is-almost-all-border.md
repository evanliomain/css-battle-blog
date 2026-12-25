---
title: "A box that is almost all border: a dome with a door in 129 characters"
ref: 2025-02-12
permalink: /2025/02/12/a-box-that-is-almost-all-border/
description: "How the top and bottom borders of html, and an empty body pulled up by 75px, draw the dome, the bar and the door of the February 12, 2025 CSS Battle target."
target: /assets/targets/2025-02-12.png
target_url: https://cssbattle.dev/play/VqXOCNeNfxFirJcqZkpp
colors: ["#343d42", "#7c87d1"]
player: h_blierzt
chars: 129
score: 716.98
match: 100
code: |
  <stylE>*{background:#343D42;margin:-75 90 0}&{border-radius:9in 9in 0 0;border:solid#7C87D1;border-width:110 0 40;margin:40 90 90
---

The February 12 target shows a lavender blue dome on a very dark blue-gray background. A rectangular door is cut into it, and a bar of the same color lies 20px below. H_Bliertz draws the dome and the bar with a single box: html, with a 110px top border and a 40px bottom border. body, empty and in the color of the background, climbs over the top border and makes the door.

Use **Teaching colors** to tell the borders of html from body.

{% include animations/2025-02-12.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                              /* html and body */
  background: #343D42;           /* the canvas, and the door */
  margin: -75 90 0               /* only body keeps it: 40 × 95px */
}
& {                              /* html */
  border-radius: 9in 9in 0 0;    /* 864px, reduced to 110px */
  border: solid#7C87D1;          /* style and color */
  border-width: 110 0 40;        /* the dome, no sides, the bar */
  margin: 40 90 90               /* html: 220 × 170px */
```

## How it works

### 1. Two rules, two boxes

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

`*` matches both. Outside any other rule, `&` matches html. In my Chrome, `&` does not outrank `*`: when both rules set the same property, the last one wins. So html takes `40 90 90`, and body keeps `-75 90 0`.

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 310 | 40 to 210 | 220 × 170px |
| body | 180 to 220 | 75 to 170 | 40 × 95px |

On the sides, 400 − 2 × 90 = 220px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 40 − 90 = 170px.

### 2. The drawing is in the borders

`border:solid#7C87D1` gives a style and a color. `border-width:110 0 40` then gives the widths: 110px at the top, 0 on the sides, 40px at the bottom.

Out of the 170px of html, the borders take 150. The 20px that are left are the inside of the box. They make the gap between the dome and the bar.

### 3. 9in, reduced to 110px

`9in` is 9 × 96 = 864px. Two corners of 864px need 1,728px, and html is only 220px wide. The browser shrinks both radii by the same factor: 864 × 220 ÷ 1,728 = 110px. The two quarter circles meet in the middle, and the top of html is a half circle.

The top border is 110px thick, exactly the radius. On the inside, nothing is left of the curve: the bottom of the dome is a straight line at y = 150. The last two values, `0 0`, keep the bar rectangular.

### 4. body makes the door

body sits between the two borders. With 90px on each side, 220 − 2 × 90 = 40px of width are left. Without the -75px, it would only be in the gap, from y = 150 to y = 170.

The negative margin pulls its top up: 150 − 75 = 75. Its bottom stays at y = 170, because body fills the height of html in quirks mode: 20 + 75 = 95px. body is painted after html, so it covers the top border.

### 5. One color for the canvas and the door

The background of html goes to the whole canvas. It also shows in the gap, on each side of body. body has the same color. Where it covers the dome, over 40 × 75px, it looks like a door.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| dome | 90 to 310 | 40 to 150 | 220 × 110px |
| door | 180 to 220 | 75 to 150 | 40 × 75px |
| bar | 90 to 310 | 170 to 210 | 220 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `border` then `border-width` writes the color only once. With `border-top:110px solid#7C87D1;border-bottom:40px solid#7C87D1`, the same picture takes 149 characters.
- `border-width` also takes numbers without a unit, in quirks mode. `border-top` and `border-bottom` do not: with `110` and `40` in them, the two borders disappear.
- `border` comes before `border-width`. The other way round (129 characters too), `border` resets the widths to 3px, and 23,650 pixels change.
- `9in` is a short way to write "very round". With the exact radius, `110px 110px 0 0`, the same picture takes 133 characters. The radius needs a unit: with `110 110 0 0` (129 characters), the corners are square, and 5,425 pixels change.
- A percentage is shorter, but it does not make a circle here. With `50%50%0 0` (127 characters), the corners are 110px wide and only 85px high, and 1,537 pixels change.
- The four values of the radius are needed. With `9in` alone (121 characters), the bar gets round corners too, and 6,528 pixels change. With `9in 9in 0` (127 characters), the bottom left corner copies the top right one, and 4,487 pixels change.
- The `*` rule comes first. With the two rules swapped (129 characters too), html takes the margins of body, and 39,974 pixels change. With `html` in place of `&`, the order does not matter, but the same picture takes 132 characters.
- `*` paints the canvas and the door at once. With `body` in place of `*` (132 characters), the background of body goes to the canvas, the door disappears, and 3,000 pixels change.
- The last `0` of `-75 90 0` stops body at the bar. With `-75 90` (127 characters), body goes 75px lower and cuts the bar in two: 1,600 pixels change.
- The last `90` of `40 90 90` sets the height of html. With `40 90` (126 characters), html is 220px high, the bar goes down by 50px, and 17,600 pixels change.
- The margins and the border widths have no unit, thanks to quirks mode. With `px`, the same picture takes 143 characters.
- No space before the `#` of the border. With it, the same picture takes 130 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 138 characters.
- The capital `E` of `<stylE>` saves nothing. Upper and lower case are the same in a tag name, and `<style>` gives the same picture in 129 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 415 pixels differ from the target. All of them are less than 1px away from the curve of the dome. The straight edges are identical. The page has no text, and nothing depends on the font: with a 60px monospace font on every element, I get the same picture.

The page must have no doctype. With one, the margins and the border widths without a unit are ignored, and 27,434 pixels change. Adding `px` is not enough: html and body no longer fill the height. html is only 150px high, body has no height at all, the gap and the door disappear, and 11,800 pixels change. The CSS Battle judge gives the official code a 100% match.
