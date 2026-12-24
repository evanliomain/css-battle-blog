---
title: "html and body make a plus: a three-line list in 130 characters"
ref: 2025-10-25
permalink: /2025/10/25/html-and-body-make-a-plus/
description: "How three boxes parked at the bottom of the canvas and one list of three shadows draw the bars and the pluses of the October 25, 2025 CSS Battle target."
target: /assets/targets/2025-10-25.png
target_url: https://cssbattle.dev/play/a6r4OOqfeWMT0GuP5Mf6
colors: ["#e8ad6d", "#3b240c"]
player: h_blierzt
chars: 130
score: 715.87
match: 100
code: |
  <h5>.<stylE>*{background:#E8AD6D;color:3B240C;margin:71%47-0%337;box-shadow:0-84q,0-53vh,0-253q;*{margin:17-17;*{margin:0 80 0-290
---

The October 25 target looks like a list: three long dark brown bars on a light orange background, with a plus on the right of each one. H_Bliertz places three boxes at the bottom of the canvas, all in the background color. html is narrow and tall, body is wide and flat, h5 is a long bar. The same three shadows then copy them higher up: html and body cross and make the plus, h5 makes the bar.

**Teaching colors** show which box draws which part, and **Wide view** shows the boxes below the canvas.

{% include animations/2025-10-25.html lang=page.lang %}

## The code, spaced out

```css
<h5>.                        /* the period gives h5 a height */
<stylE>
* {                          /* html, and the default for all */
  background: #E8AD6D;       /* the canvas, and boxes that hide */
  color: 3B240C;             /* the color of the shadows */
  margin: 71% 47 -0% 337;    /* html: 16px wide, from y = 284 */
  box-shadow:
    0 -84q,                  /* 79.37px up: the bottom row */
    0 -53vh,                 /* 159px up: the middle row */
    0 -253q;                 /* 239.06px up: the top row */
  * {                        /* body */
    margin: 17 -17;          /* 50px wide, 17px lower than html */
    * {                      /* h5 */
      margin: 0 80 0 -290    /* 260px wide, from x = 30 */
```

## How it works

### 1. Three boxes, one level each

The browser adds html and body around h5, and the `<style>` tag ends up inside h5. head and style are not displayed, so three boxes are left, one inside the other.

The first `*` matches all of them. The `*` nested in it matches what is inside html, and the third one what is inside body. Each level only changes the margin. The background, the color and the shadows stay the same for the three boxes.

### 2. The widths come from the margins

No box has a width of its own.

- html takes the 400px of the canvas minus its margins: 400 − 337 − 47 = 16px.
- body has -17px on each side, so it sticks out of html: 16 + 2 × 17 = 50px.
- h5 starts 290px to the left of body and stops 80px before its right side: 50 + 290 − 80 = 260px.

A vertical margin in % is counted on the width, not on the height. So `71%` is 71% of 400px, and html starts at y = 284.

### 3. A period sets the heights

h5 holds a single character, a period. Its line of text sets the height of h5, and so the height of body. That is the thickness of the bars, 16px on the target.

body also has a margin of 17px above and below, inside html. html is therefore 17 + 16 + 17 = 50px high on the target. The plus is as wide as it is tall, and body crosses html right in the middle.

| | x | what it draws |
| --- | --- | --- |
| html | 337 to 353 | the vertical bar of the plus |
| body | 320 to 370 | the horizontal bar of the plus |
| h5 | 30 to 290 | the long bar |

Without the period, h5 and body have no height at all, and html is only 17px high.

### 4. Three shadows for three rows

A shadow with no color takes the one of the text, here the dark brown. Each box has three of them, straight above it: nine rectangles in all.

| shadow | moves up by | row on the target |
| --- | --- | --- |
| `0-84q` | 79.37px | 205 to 255 |
| `0-53vh` | 159px | 125 to 175 |
| `0-253q` | 239.06px | 45 to 95 |

A `q` is a quarter of a millimeter, 0.945px. `53vh` is 53% of the 300px of the canvas.

The period has the same dark brown, but it is in h5, below the canvas.

### 5. The boxes do not show

body and h5 start at y = 301, one pixel below the canvas. html starts at y = 284, so its first 16 pixels are on the canvas. They have the color of the background: they do not show.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| long bars | 30 to 290 | 62 to 78, 142 to 158, 222 to 238 | 260 × 16px |
| pluses | 320 to 370 | 45 to 95, 125 to 175, 205 to 255 | 50 × 50px, arms 16px thick |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The rules are nested. With `*{`, `* *{` and `h5{` written side by side, the same picture takes 133 characters.
- The margins have no unit, and that also saves spaces. `17-17` is read as two numbers, but in `17px-17px`, `px-17px` is read as a unit that does not exist, and the margin is ignored. With `px` and the spaces it needs, the same picture takes 143 characters.
- No space before a minus sign. There are six of them, and with six spaces, the same picture takes 136 characters. The `-0%` is a zero that uses this: `47-0%337` is as long as `47 0 337`.
- `71%` is one character shorter than `284`, because nothing is needed between the `%` and the 47. With `284 47 0 337`, the same picture takes 131 characters.
- `-53vh` is one character shorter than `-159px`. The same picture then takes 131 characters.
- `q` and `vh` do not depend on the font. `0-5em` is as long as `0-84q` and moves html and body by 80px. But the text of h5 is smaller, 13.28px, so the bottom bar only moves up by 66.4px, and 7,412 pixels change.
- The period is one character. Without it (129 characters), the three long bars disappear, the pluses shrink, and 15,386 pixels change.
- The -17px do half of the plus. With `margin:17 0` (129 characters), body is no wider than html, the pluses lose their side arms, the long bars get shorter, and 3,196 pixels change.
- No `#` before the color of the text. With it, the same picture takes 131 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 141 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,234 pixels differ from the target, for two reasons:

- the line of text of h5 is 15px high, not 16. The bars are 1px thinner, and the pluses are 49px high;
- `84q` and `253q` are not whole numbers of pixels, so the top and bottom rows have slightly blurred edges.

With `line-height:16px` added to h5, 1,304 pixels still differ, all on the edges of these two rows. The middle row is then identical to the target.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 16,212 pixels change. With `px` and the `#`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
