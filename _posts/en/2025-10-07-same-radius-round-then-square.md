---
title: "Same radius, round then square: a gate between two domes in 139 characters"
ref: 2025-10-07
permalink: /2025/10/07/same-radius-round-then-square/
description: "How one border and one radius, read with two fonts, draw the two domes on html and the notched frame on body for the October 7, 2025 CSS Battle target."
target: /assets/targets/2025-10-07.png
target_url: https://cssbattle.dev/play/hTcOgzNi1XUkGiJVQFXG
colors: ["#050044", "#d62e65"]
player: pinpal
chars: 139
score: 706.34
match: 100
code: |
  <style>*{background:#050044;border:solid+5ic#D62E65;border-radius:7lh/8pc;margin:34%56;*{corner-shape:notch;margin:-128-168-9in;font:6px/4'
---

The October 7 target shows a raspberry pink gate on a dark navy background. A frame surrounds a dark door. On each side, a quarter disc leans against it, like a dome, and a base runs to both edges of the canvas. PINPAL gives html and body the same border and the same radius. html keeps its round corners: these are the domes. On body, the same corners become square cuts, and what is left is the frame and the base.

Use **Teaching colors** to tell html from body, and **Wide view** to see the parts of body that go past the canvas.

{% include animations/2025-10-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                           /* html and body */
  background: #050044;        /* the canvas, and the color that hides */
  border: solid +5ic#D62E65;  /* 80px on html, 30px on body */
  border-radius: 7lh / 8pc;   /* 126 / 128px on html, 168 / 128px on body */
  margin: 34% 56;             /* html: 136px at the top, 56px on the sides */
  * {                         /* body */
    corner-shape: notch;      /* square cuts instead of round corners */
    margin: -128 -168 -9in;   /* 464 × 992px, sticks out of html */
    font: 6px / 4 '           /* sets ic and lh on body */
```

## How it works

### 1. Two boxes, one rule

The browser adds html, head and body. head and style are not displayed, so two boxes are left. `*` matches both of them. The nested `*` only matches what is inside html, so its rule goes to body.

| | x | y | size | border | radius |
| --- | --- | --- | --- | --- | --- |
| html | 56 to 344 | 136 to 296 | 288 × 160px | 80px | 126 / 128px |
| body | -32 to 432 | 88 to 1080 | 464 × 992px | 30px | 168 / 128px |

The border and the radius are written once, but they do not have the same size on the two boxes. That comes from the units, as explained in part 4.

### 2. html is all border

The page has no doctype, so it is in quirks mode, where `56` is read as 56px. The width is 400 − 2 × 56 = 288px. A percentage in a margin is taken from the width, even at the top: 34% of 400 is 136px.

With the same 136px at the bottom, only 300 − 2 × 136 = 28px would be left for the height. But the top and bottom borders need 2 × 80 = 160px, so html is 160px high. The inside of html is 128px wide and 0px high, at y = 216.

### 3. The radius does not fit

The value before the `/` is the horizontal radius, the one after it is the vertical radius. On html, `7lh/8pc` is 126 / 128px. Two corners on top of each other need 2 × 128 = 256px, and html is only 160px high. The browser then shrinks all the radii by the same factor: 160 ÷ 256 = 0.625.

That gives 78.75 / 80px. I checked: with these two values written on html, no pixel changes. Each corner is almost a quarter of a circle with a radius of 80px, and html looks like a pill.

### 4. body has its own font

`font:6px/4'` sets a font size of 6px and a line height of 4 × 6 = 24px. The font name is an empty string: the quote opens it, and the end of the file closes it. html keeps the default font. In my Chrome, I measure:

| | html | body |
| --- | --- | --- |
| `1ic` | 16px | 6px |
| `1lh` | 18px | 24px |
| `5ic` | 80px | 30px |
| `7lh` | 126px | 168px |
| `8pc` | 128px | 128px |

One small font makes the border thinner, and its tall lines make the horizontal radius wider. `8pc` does not depend on the font: a pica is always 16px.

### 5. body gets out of html

body starts from the inside of html, 128 × 0px at (136, 216). Its margins are negative, so they make it bigger:

- on the sides, 128 + 2 × 168 = 464px. body goes 32px past the canvas on the left and on the right;
- at the top, 216 − 128 = 88;
- at the bottom, `-9in` is -864px, and 216 + 864 = 1080.

### 6. The corners are cut out

With `corner-shape:notch`, a corner is not round any more. The whole 168 × 128px rectangle is removed. The left cut stops at x = -32 + 168 = 136, the right one at x = 432 − 168 = 264, and both stop at y = 88 + 128 = 216. A tower, 128px wide, is left above y = 216. Below, body takes the whole width of the canvas.

The border follows that outline, 30px thick. Its inner edge is the same cut, moved by 30px: it goes through x = 166 and x = 234, and through y = 246. So the border draws the frame, then turns and draws the base, from y = 216 to y = 246.

body has four cuts. The bottom two start at y = 1080 − 128 = 952, far below the canvas.

### 7. What shows of html

The two margins match the two radii: 168px on the sides and 128px at the top. Each cut stops right at a corner of the inside of html, (136, 216) or (264, 216). So one quarter of the pill shows in each cut: these are the domes.

The rest of html is under body. The base hides a part of it, and the background of body, in the color of the canvas, hides the rest. It opens the door, from x = 166 to x = 234, and it hides the bottom of the pill, from y = 246 to y = 296. With a see-through body, 19,484 pixels change.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| frame | 136 to 264 | 88 to 246 |
| door | 166 to 234 | 118 to 246 |
| domes | 56 to 136, 264 to 344 | 136 to 216 |
| base | 0 to 166, 234 to 400 | 216 to 246 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The font sets two sizes at once. Without it, with `5pc` as the border of html, then `border-width:30px` and `border-radius:42vw/8pc` on body, the same picture takes 168 characters.
- Without the font at all (127 characters), body has the same 80px border and the same 126px radius as html. The tower is wider, the door is smaller, and 26,931 pixels change.
- The line height is needed too. With `font:6px'` (137 characters), `7lh` is only 56px on body, and 35,448 pixels change.
- The empty font name takes a single quote. Without it (138 characters), the browser drops the whole `font`, and the same 26,931 pixels change. With `font-size:6px;line-height:4`, the same picture takes 155 characters.
- Both radii count. With `7lh` alone (135 characters), the domes hardly change, but the cuts of body go down to y = 256, and so does the base. 15,946 pixels change.
- `7lh` also keeps the domes almost circular. With `42vw/8pc` (140 characters), which is 168 / 128px on both boxes, the radius of html shrinks to 105 / 80px. The domes are flatter, and 1,153 pixels change.
- `corner-shape` has to be in the rule of body. In the first rule (139 characters too), html is cut as well: the domes disappear, and 10,058 pixels change. Without it (120 characters), body has round corners, and 35,729 pixels change.
- The third margin takes the bottom cuts away. Without `-9in` (135 characters), body is only 256px high, its cuts touch each other, and the base disappears. 12,519 pixels change.
- `34%` is a neat way to write 136px: with the `%`, no space is needed before `56`. With `136 56`, the same picture takes 140 characters.
- The minus signs separate the margins of body. With spaces, the same picture takes 141 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the spaces have to come back in front of the minus signs, and the same picture takes 147 characters.
- `8pc` is two characters shorter than `128px`. With `128px`, the same picture takes 141 characters.
- No space before the `#` of the border. With it, the same picture takes 140 characters.
- The rule of body is nested. Written after the other one, as `}* *{`, it gives the same picture in 141 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 150 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 399 pixels differ from the target. 293 of them are on the edges of the domes, less than 1px away from a circle with a radius of 80px. The other 106 are in a single column, x = 165, along the left edge of the door: their color is off by 34 out of 255 at most. The rest is identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 60,824 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 60px high, and 39,137 pixels change. The CSS Battle judge gives the official code a 100% match.
