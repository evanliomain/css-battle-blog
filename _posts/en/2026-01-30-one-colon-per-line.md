---
title: "One colon per line: a framed hourglass in 107 characters"
ref: 2026-01-30
permalink: /2026/01/30/one-colon-per-line/
description: "How two colons in a 675px font, one per line, and the border of html draw the January 30, 2026 CSS Battle target."
target: /assets/targets/2026-01-30.png
target_url: https://cssbattle.dev/play/8oeJc6yYtqYt0l23PR7Z
colors: ["#f3ead2", "#4c455b"]
player: emohdaziz
chars: 107
score: 744.26
match: 100
code: |
  : :<style>&{background:#f3ead2;color:4C455B;border:32Q solid;margin:60 120;*{margin:-237-43;font:714Q/25vw"
---

The January 30 target shows a purple gray frame on a cream background. Two discs of the same color come out of its top and bottom sides, and the cream left between them looks like an hourglass. Mohamed Ali draws the frame with the border of html. The discs are text: two colons in a giant font, one per line. Only the lower dot of each colon is on the canvas.

**Wide view** shows the two other dots, above the canvas. With **Teaching colors**, each colon has its own color.

{% include animations/2026-01-30.html lang=page.lang %}

## The code, spaced out

```css
: :                       /* the text of body: two colons */
<style>
& {                       /* html */
  background: #f3ead2;    /* the whole canvas */
  color: 4C455B;          /* for the border and the text */
  border: 32Q solid;      /* a 30px frame */
  margin: 60 120;         /* 160 × 180px, centered */
  * {                     /* body */
    margin: -237 -43;     /* moves the text up, sets its width */
    font: 714Q/25vw "     /* 675px font, 100px lines */
```

## How it works

### 1. The text comes first

The code starts with `: :`. This text opens body, and the `<style>` after it ends up in body too.

`&`, at the top level, is html. The nested `*` targets everything inside html: head, body and style. Only body is displayed, so in practice the rule is for body.

### 2. html is the frame

The margin of `60 120` leaves 400 - 2 × 120 = 160px in width. The page has no doctype, so html fills the height of the canvas: 300 - 2 × 60 = 180px.

`32Q` is 30.2px, and the browser rounds a border down to a whole number of pixels: 30. The opening of the frame is 100 × 120px, from (150, 90) to (250, 210).

The background of html covers the whole canvas, so the opening is cream too.

### 3. One color, without a #

`border:32Q solid` gives no color. The border then takes the `color` of html, and body inherits that same color for its text.

`4C455B` has no `#`. Without a doctype, the browser still reads it as a color, even in a nested or `&` rule. This works for `color`, but not for the `background` shorthand: there, the `#` is needed.

### 4. The box of body

`-237-43` is read as two values: -237 and -43. A minus sign needs no space before it.

- Top: body starts at 90 - 237 = -147, well above the canvas.
- Width: 43px more on each side make 100 + 2 × 43 = 186px, from x = 107 to x = 293.

### 5. One colon per line

`714Q` is 674.6px. At that size, a colon is 187.4px wide in my Chrome. That is a little more than the 186px of body, so two colons can't share a line. The text wraps at the space, and the space itself takes no room.

Each line is `25vw` high: a quarter of 400, 100px. The second colon has the same x as the first one, and it is exactly 100px lower.

### 6. Four dots, two of them seen

The font is much bigger than the line, so the colons stick out of their lines. In my Chrome:

- the upper dots go from y = -188 to -114.5, and from y = -88 to -14.5. They are above the canvas and never show;
- the lower dots go from y = 53.5 to 127.5, and from y = 153.5 to 227.5.

These two land on the frame, one on its top side, the other on its bottom side.

### 7. The dots melt into the frame

The text is painted over the border of html. Both have the same color, so the part of each dot that covers the frame can't be told apart from it. What stands out is the part inside the opening.

In the target, the dots are discs 80px wide, centered on (200, 100) and (200, 200). Each center is 10px inside the opening, so a bit more than half of each disc sticks out. On each side, a slit of cream is left, 10px wide at its narrowest. Between the two discs, there are 20px.

### 8. A lone quote as a font

The `font` shorthand needs a font name after the size. Here, it is a lone `"`. It opens a string, and the end of the code closes it: the name is empty. In my Chrome, the text then falls back to the default font: `serif` or `Times` in its place gives the same picture. In that font, the dots of a colon are round.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes.

- One `color` serves the border and the text. With the color written in both places, `border:32Q solid#4C455B` and `color:4C455B`, the same picture takes 114 characters. With the color in the border only, the code has 101 characters, but the dots are black, and 8,887 pixels change.
- `color` needs no `#`: with it, the same picture takes 108 characters. `background` needs its own. Without it (106 characters), the canvas stays white, and 97,328 pixels change.
- The space between the colons makes the second line. Without it (106 characters), the two colons stay on the same line, the second one 187.4px to the right, and 6,883 pixels change.
- `"` is a font name in one character. Without it (106 characters), the `font` declaration is dropped, the text stays at 16px above the canvas, and 6,107 pixels change. With a name like `a`, a space is needed: 108 characters for the same picture.
- `/25vw` sets the distance between the two visible dots. Without it (102 characters), the lines are 776px high, the frame goes out of the canvas at the bottom, and 9,055 pixels change. `100px` gives the same picture in 108 characters.
- `font:714Q/25vw"` sets the size and the line height at once. With `font-size:714Q;line-height:25vw`, the same picture takes 123 characters.
- `32Q` is one character shorter than `30px`, which gives the same picture. With `31Q`, the border is 29px thick, and 888 pixels change.
- `&` is 3 characters shorter than `html`, and the nested `*` 3 characters shorter than `body`. Each of them alone gives the same picture in 110 characters.
- `-237-43` has no space. With one, the same picture takes 108 characters.
- Without a doctype, margins need no unit. With `px` on the four values, the same picture takes 116 characters.
- Nothing is closed at the end. With `"}}</style>`, the same picture takes 118 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,965 pixels differ from the target by more than 8 on one channel. The target is a JPEG, and part of that is its compression: a clean drawing of the frame and the two 80px discs differs from it on 1,451 pixels.

The rest comes from the dots. In my render, they are 75px wide instead of 80, and their centers are 9.5px higher. The upper one even sticks out of the frame, by 6.5px. The font decides that. With `arial` instead of `"`, the dots are squares, and 2,541 pixels change. The animation ends with the discs where the target has them.

With a doctype, my Chrome ignores the margins without a unit and the color without a `#`. Even with `px` and `#` added, html no longer fills the height: it is a 160 × 60px solid block, and 10,499 pixels change. The CSS Battle judge gives the official code a 100% match.
