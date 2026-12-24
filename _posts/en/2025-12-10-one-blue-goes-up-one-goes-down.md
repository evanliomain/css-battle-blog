---
title: "One blue goes up, one goes down: three pills and a bar in 130 characters"
ref: 2025-12-10
permalink: /2025/12/10/one-blue-goes-up-one-goes-down/
description: "How one list of shadows, used by html and by a body turned around, draws the three pills and the bar of the December 10, 2025 CSS Battle target."
target: /assets/targets/2025-12-10.png
target_url: https://cssbattle.dev/play/DZCzx65JgpeIz2LltTvg
colors: ["#202f8e", "#ffffff", "#7982bb"]
player: h_blierzt
chars: 130
score: 715.87
match: 100
code: |
  <stylE>*{margin:185 70%95 20;box-shadow:-138q 0#FFF6,-65vw 0#FFF6,0 401q 0 4in#202F8E;*{margin:-60 0 30;border-radius:1in;scale:-1
---

The December 10 target shows three pills in a row on a dark blue background. The first one is white, with a white bar under it. The two others are a pale blue. H_Bliertz gives the same three shadows to html and to body, and turns body around. The blue of html then goes down, and the blue of body goes up. The white shapes are not painted: they are two holes in the blue.

Use **Teaching colors** to tell the two blues apart, and **Wide view** to see the two shadows that end up outside the canvas.

{% include animations/2025-12-10.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                          /* html, and body for the shadows */
  margin: 185 70%95 20;      /* html: 100 × 20px */
  box-shadow:
    -138q 0#FFF6,            /* pale, 130.4px to the left */
    -65vw 0#FFF6,            /* pale, 260px to the left */
    0 401q 0 4in#202F8E;     /* blue, 378.9px down, 384px wider on each side */
  * {                        /* body */
    margin: -60 0 30;        /* 100 × 50px, just above html */
    border-radius: 1in;      /* a pill */
    scale: -1                /* a half turn, shadows included */
```

## How it works

### 1. Two boxes and no background

The page only holds html, head, body and `<style>`. The browser puts the style tag in head, and neither of them is displayed. Two boxes are left: html and body.

`*` matches both of them. The `*` inside the rule matches what is inside html, so body. body keeps the shadows of the first rule, but takes its own margin, a radius and a half turn.

Neither box has a background. Where nothing is painted, the page is white.

### 2. The size of the boxes

Percentages in a margin are taken from the width: 70% of 400 is 280px. html is 400 − 20 − 280 = 100px wide.

There is no doctype, so the page is in quirks mode. html fills the height of the window, minus its margins: 300 − 185 − 95 = 20px. body fills html in the same way, and its negative margin makes it higher: 20 + 60 − 30 = 50px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 20 to 120 | 185 to 205 | 100 × 20px |
| body | 20 to 120 | 125 to 175 | 100 × 50px |

These are the places of the white bar and of the white pill.

`1in` is 96px. That is too much for a box 50px high, so the browser reduces the radius to 25px, half the height. body gets round ends.

### 3. White shapes that are holes

The third shadow has a spread of `4in`, or 384px on each side. It is much larger than its box. But a shadow is never painted under its own box. It leaves a hole of the same shape, and the white page shows through.

I checked by giving html a green background. It goes to the whole canvas, and only the pill and the bar turn green.

### 4. Why the blue has to move

Without the vertical offset, each blue covers the canvas, and with it the hole of the other box. body is painted after html: its blue hides the bar. And in the hole of body, the blue of html shows. Only the two pale pills are left.

So each blue must stay away from the other box. `401q` is 378.9px, almost as much as the spread. The top edge of the blue of html comes down to 185 + 378.9 − 384 = 179.9. It covers the canvas from there to the bottom, and leaves body alone.

### 5. The half turn sends the other blue up

body has the same shadow, so its blue goes down too. Without the half turn, it starts at 125 + 378.9 − 384 = 119.9. The top of the canvas stays white, and the bar is hidden.

`scale:-1` flips body in both directions, which is the same as a half turn. The box looks the same and stays in place. Its shadows turn with it: 378.9px down become 378.9px up. The bottom edge of its blue is now at 175 − 378.9 + 384 = 180.1.

There are 10px between the pill and the bar, from y = 175 to y = 185. The two blues meet in this gap, and overlap by 0.2px.

### 6. The pale pills

`#FFF6` is white with an opacity of 40%. The first two shadows have an offset but no spread: they are copies of the box.

Both offsets go to the left, by 130.4px and 260px. For html, the copies go from x = -110.4 to -10.4, and from x = -240 to -140. They are outside the canvas.

For body, the half turn sends them to the right: from x = 150.4 to 250.4, and from x = 280 to 380. In a list of shadows, the first one is on top, so they are painted over the blue. White at 40% over `#202f8e` gives `#7982bb`.

### 7. On the target

| Shape | x | y | Color | Made of |
| --- | --- | --- | --- | --- |
| first pill | 20 to 120 | 125 to 175 | `#ffffff` | the hole of body |
| second pill | 150 to 250 | 125 to 175 | `#7982bb` | first shadow of body |
| third pill | 280 to 380 | 125 to 175 | `#7982bb` | second shadow of body |
| bar | 20 to 120 | 185 to 205 | `#ffffff` | the hole of html |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadows are written once for two boxes. If body has no shadows, with `box-shadow:none` in place of `scale:-1` (137 characters), the pills are gone and everything above y = 179 is white: 67,629 pixels change.
- `scale:-1` costs 9 characters with its semicolon. Without it (121 characters), 59,172 pixels change. `rotate:180deg` gives the same picture in 135 characters.
- The offset of the blue costs 3 characters compared with a `0`. With `0` (127 characters), the white pill and the bar are gone, and 6,585 pixels change.
- `4in` is a shorter offset than `401q`, but it is equal to the spread. Each blue then stops at the edge of its own box, and a white band, 10px high, crosses the canvas between the pill and the bar. This takes 129 characters, and 4,044 pixels change.
- The order of the shadows matters. With the blue one first (130 characters too), it covers the pale pills, and 9,063 pixels change.
- `-138q` is one character shorter than `-130px`. With `-130px` (131 characters), the second pill moves by 0.39px, and 216 pixels change.
- `-65vw` is exactly 260px. With `-260px`, the same picture takes 131 characters. The same goes for `70%`: with `280`, which needs a space after it, the same picture takes 131 characters.
- `1in` is the short way to write a big enough radius. With `25px`, the same picture takes 131 characters. A radius needs its unit, even in quirks mode: `25` (129 characters) is ignored, the pills get square corners, and 2,450 pixels change.
- The last value of `margin:-60 0 30` sets the bottom of body. With `-60 0` (127 characters), body is 140px high, and 20,310 pixels change.
- The rules are nested. With the second one written after the first, `}*>*{`, the same picture takes 132 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 140 characters.
- No space before the three `#`. With them, the same picture takes 133 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 140 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 622 pixels differ from the target. The bar is identical. Of these pixels, 569 are on the edges of the three pills. The second pill is 0.39px too far to the right.

The 53 others are at the right edge of the canvas, from y = 176 to y = 179. The blue shadow of body has round corners, like body. One of them reaches the canvas there, and leaves a thin white wedge. Without the `border-radius`, the wedge is gone, but the pills get square corners.

The page must have no doctype. With one, the margins without a unit are ignored, and 16,047 pixels change. Adding `px` is not enough: html and body are 0px high, and 19,125 pixels change. The CSS Battle judge gives the official code a 100% match.
