---
title: "An invisible line pushes a border out: a door in front of an arch in 121 characters"
ref: 2025-06-05
permalink: /2025/06/05/an-invisible-line-pushes-a-border-out/
description: "How three nested boxes with the same border draw the arch, the door and the bar of the June 5, 2025 CSS Battle target."
target: /assets/targets/2025-06-05.png
target_url: https://cssbattle.dev/play/rhgEVf1zxiUqU50PXgFU
colors: ["#394257", "#eed8d8"]
player: jrojko
chars: 121
score: 726.24
match: 100
code: |
  <h1> <style>*{margin:160-200;background:#394257;border:solid 43q#EED8D8}&{margin:60 30;border-radius:5in;>*{margin:-70 40
---

The June 5 target shows a pale pink arch on a dark blue background. A rectangular door with a thick frame stands in front of it, and goes higher than the arch. A horizontal bar crosses the whole picture at the bottom. Juraj Rojko gives the same border to html, body and h1. html makes the arch, body makes the door, h1 makes the bar. A single no-break space in h1 sends its bottom border out of the canvas.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see everything that goes past the canvas.

{% include animations/2025-06-05.html lang=page.lang %}

## The code, spaced out

```css
<h1>&nbsp;                      /* body > h1, with one invisible line of text */
<style>
* {                             /* html, body and h1 */
  margin: 160-200;              /* only h1 keeps it: 160px and -200px */
  background: #394257;          /* the canvas, and the color that hides */
  border: solid 43q#EED8D8      /* 40px in my Chrome */
}
& {                             /* html, the arch */
  margin: 60 30;                /* 340px wide, from y = 60 */
  border-radius: 5in;           /* reduced to 170px */
  > * {                         /* body, the door */
    margin: -70 40              /* 180px wide, from y = 30 */
```

## How it works

### 1. Three boxes, one border

The browser adds html, head and body. h1 is never closed, so the `<style>` tag ends up inside it. head and style are not displayed. Three boxes are left, one inside the other: html, body and h1.

`*` gives them all the same background and the same border. `1q` is a quarter of a millimeter, about 0.945px. `43q` is about 40.63px, and my Chrome draws a border of 40px.

The margins come from three rules:

- `*` gives `160-200` to the three boxes. CSS reads two numbers there, 160 and -200;
- `&`, outside any other rule, matches html. Its margin comes later and replaces the first one;
- `>*`, inside `&{…}`, matches the children of html, so body. It gets its own margin too.

h1 is not a child of html. It is the only one that keeps `160-200`.

| | x | y | size |
| --- | --- | --- | --- |
| html | 30 to 370 | 60 to 517 | 340 × 457px |
| body | 110 to 290 | 30 to 547 | 180 × 517px |
| h1 | -50 to 450 | 230 to 347 | 500 × 117px |

The canvas stops at y = 300. The bottom of the three boxes is never shown.

### 2. html makes the arch

30px on each side leave 400 − 2 × 30 = 340px. The box starts at y = 60.

`5in` is 480px. Two corners of 480px do not fit in a width of 340px. The browser then reduces all the corners by the same factor, until they fit: 340 / 2 = 170px. html is 457px high, so the height does not reduce them further. The top of html is an exact half circle, with its center at y = 60 + 170 = 230.

The border is 40px thick. The inside of the arch has a radius of 170 − 40 = 130px.

### 3. body makes the door

Inside the borders of html, 340 − 80 = 260px are left. With 40px on each side, body is 260 − 80 = 180px wide.

The inside of html starts at y = 100. The margin of -70px pulls body up to y = 30. It goes over the top of the arch and sticks out by 30px. The inside of the door is 100px wide, and starts at y = 70.

### 4. h1 makes the bar

The inside of body starts at y = 70. With 160px more, h1 starts at y = 230, at the level of the center of the arch.

100px are left between the borders of body. The two margins of -200px add 400px to that: h1 is 500px wide, 50px more than the canvas on each side. Its left and right borders are 40px thick, so they are completely outside.

### 5. The no-break space opens h1

Without text, h1 is only 80px high: its top border, then its bottom border right under it. The bar would be 80px thick.

The character between `<h1>` and `<style>` is a no-break space. A normal space would be ignored there. This one makes a line of text, 37px high in my Chrome. The bottom border goes down to y = 230 + 40 + 37 = 307, below the canvas. Only the top border is left on the picture: a bar of 40px.

### 6. The backgrounds hide the rest

Each box is painted over its parent, and has the color of the canvas:

- the background of body hides the arch behind the door. With a see-through body, 3,396 pixels change;
- the background of h1 hides the feet of the arch and of the door, under the bar. With a see-through h1, 4,800 pixels change.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| door | 110 to 290 | 30 to 230 |
| inside of the door | 150 to 250 | 70 to 230 |
| bar | 0 to 400 | 230 to 270 |
| arch, just above the bar | 30 to 70, 330 to 370 | up to 230 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The margin of h1 is in `*`, so h1 needs no rule. With a rule of its own at the end, `;*{margin:160-200`, the same picture takes 123 characters.
- This works because `*` comes first. Placed after the two others (122 characters), it wins everywhere: the three boxes get the margins of h1, and 48,181 pixels change.
- `>*` has to stop at body. With `*` alone (120 characters), h1 gets the margins of body too, the bar disappears, and 29,878 pixels change.
- The rule of body is nested. With `}&>*{` in place of `;>*{`, the same picture takes 122 characters.
- The radius only has to be big enough. The exact value, `170px`, gives the same picture in 123 characters. With `1in` (121 characters), the corners stay at 96px, and 11,443 pixels change.
- `43q` is one character shorter than `40px`, which gives the same picture in 122 characters.
- Without the no-break space (120 characters), the bar is 70px thick on the canvas instead of 40px: 12,000 pixels change. With a `<br>` in its place, the same picture takes 124 characters.
- h1 has a big font, so a high line. With `<p>` (120 characters), the line is only 18px high: the bottom border comes back at y = 288, and 4,800 pixels change.
- `160-200` needs no space before the minus sign. With it, the same picture takes 122 characters.
- The margins have no unit: without a doctype, the browser reads them as pixels. With `px`, the space before `-200px` is needed again, and the same picture takes 134 characters.
- No space before the `#` of the border. With it, the same picture takes 122 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 131 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 640 pixels of the arch differ from the target. All of them are on its two curves, less than 1px away from the circles of 170px and 130px. The straight edges are identical. The pink of the target file is `#eed9d9`, one level away from the `#EED8D8` of the code; I leave this difference out of the count.

The page must have no doctype. With one, the margins without a unit are ignored, and 61,942 pixels change. With a doctype and `px`, I get the same picture. The CSS Battle judge gives the official code a 100% match.
