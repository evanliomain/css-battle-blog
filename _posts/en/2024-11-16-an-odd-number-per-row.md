---
title: "An odd number per row: a checkerboard of nine blocks in 143 characters"
ref: 2024-11-16
permalink: /2024/11/16/an-odd-number-per-row/
description: "How nine empty p, three per row, and a bare attribute on every other one draw the checkerboard of the November 16, 2024 CSS Battle target."
target: /assets/targets/2024-11-16.png
target_url: https://cssbattle.dev/play/b90MzSKUFfU70JyfP0UP
colors: ["#eeb850", "#243d83", "#6592cf"]
player: gunnar
chars: 143
score: 702.36
match: 100
code: |
  <p><p b><p><p b><p><p b><p><p b><p><style>p{float:left;--b:#EEB850;padding:15 35;margin:52-17-7 52}[b]{--b:#243D83}*{background:var(--b,#6592CF
---

The November 16 target shows nine small rectangles on a light blue background, in three rows of three. Yellow-orange and dark blue take turns, like on a checkerboard. Gunnar Bittersmann draws each rectangle with an empty p, and marks every other one. The code never says which row a p is in. There are three p per row, an odd number, so each row starts with the other color.

Use **Teaching colors** to tell the marked p from the others, and **Wide view** to see the fourth p that does not fit in the row.

{% include animations/2024-11-16.html lang=page.lang %}

## The code, spaced out

```css
<p><p b><p>                     /* nine empty p, one out of two has a b */
<p b><p><p b>
<p><p b><p>
<style>
p {
  float: left;                  /* three per row */
  --b: #EEB850;                 /* yellow-orange */
  padding: 15 35;               /* 70 × 30px, around nothing */
  margin: 52 -17 -7 52          /* top, right, bottom, left */
}
[b] { --b: #243D83 }            /* dark blue for the marked ones */
* {                             /* html, body and the nine p */
  background: var(--b,#6592CF   /* the color in --b, or light blue */
```

## How it works

### 1. Nine p, one after the other

A new `<p>` closes the one before it. So the nine p are siblings, all directly in body. The `<style>` tag ends up in the last one. It is not displayed, and changes nothing there.

`float:left` lines the p up from the left. A floating p takes the size of its content, and here that is 0 × 0px. Only the padding is left: 2 × 35 = 70px across, and 2 × 15 = 30px down.

### 2. The first p sets the starting point

body has a default margin of 8px, so it goes from x = 8 to x = 392: 384px wide. The top margin and the left margin of a p are both 52px. The first p starts at 8 + 52 = 60px, in both directions. The top margin of a float does not merge with the one of body.

### 3. Two negative margins set the gaps

The left margin of 52px is right for the first p, but too big between two p: the target has gaps of 35px. The right margin takes the difference back: 52 − 17 = 35px. The bottom margin does the same between two rows: 52 − 7 = 45px.

So the step is 35 + 70 = 105px across, and 45 + 30 = 75px down.

| | first column | second column | third column |
| --- | --- | --- | --- |
| x | 60 to 130 | 165 to 235 | 270 to 340 |

| | first row | second row | third row |
| --- | --- | --- | --- |
| y | 60 to 90 | 135 to 165 | 210 to 240 |

These are the measurements of my render, and those of the target too.

### 4. Three fit, a fourth does not

With its margins, a p takes 105px. Three of them take 315px, and body is 384px wide. Four would take 420px, so the fourth p goes to the next row.

There is some room to spare. I tried other right margins: there are three p per row from -25 to 6, so for a step of 97 to 128px. With -26, the step is 96px, and four p fill the 384px exactly.

### 5. An odd number per row makes the checkerboard

In the code, a p with a `b` always comes after a p without one. The marked ones are the 2nd, the 4th, the 6th and the 8th.

| row | | | |
| --- | --- | --- | --- |
| first | 1 | 2 `b` | 3 |
| second | 4 `b` | 5 | 6 `b` |
| third | 7 | 8 `b` | 9 |

Three is an odd number. When a row ends on one color, the next row starts with the other one. With four per row, every row would start with the same color, and the colors would line up in columns. That is what I get with a right margin of -42px.

### 6. One background, three colors

`background:var(--b,#6592CF)` takes the color in `--b`. If there is none, it takes the light blue after the comma.

- html and body have no `--b`: they are light blue. The background of html goes to the whole canvas, and body, on top of it, has the same color.
- `p{--b:#EEB850}` makes the p yellow-orange.
- `[b]{--b:#243D83}` makes the marked ones dark blue. `[b]` matches any tag with a `b` attribute, even without a value. An attribute selector weighs more than a tag name, so it wins over `p`, whichever comes first.

The `b` of the attribute and the `--b` of the variable have nothing to do with each other. With `--z` as the name of the variable, the picture is the same.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The background is written once. With `background:#EEB850`, `background:#243D83` and `&{background:#6592CF`, the same picture takes 149 characters.
- The light blue is in the fallback. With `&{--b:#6592CF}` and `var(--b)`, the same picture takes 149 characters.
- The bare attribute costs two characters, four times. With nine plain p and `p:nth-child(2n)` in place of `[b]`, the same picture takes 147 characters.
- Without the `p` in front, `:nth-child(2n)` (146 characters) matches body too: it comes second in html, after head. body turns dark blue, and 90,156 pixels change.
- Without any `b` in the tags (135 characters), the nine rectangles are yellow-orange, and 8,400 pixels change.
- One rule sets the starting point and the gaps. With `margin:45 0 0 35` on the p, only the gaps are right. It takes `&{margin:7 17}` as well to move everything into place, and the same picture takes 156 characters.
- Without the -17 and the -7, `margin:52` (135 characters), a p takes 174px. There are only two per row, and 19,556 pixels change.
- The four values are needed. With `margin:52-17 52` (141 characters), the left margin is -17px too. The nine p end up in a single row, covering each other, and 19,080 pixels change.
- `padding:15 35` gives the width and the height at once. With `height:30;width:70`, the same picture takes 148 characters.
- Without `float:left` (132 characters), each p takes a whole row, and 34,220 pixels change.
- The minus sign separates two numbers. With spaces in `52 -17 -7`, the same picture takes 145 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, those spaces are needed, and the same picture takes 157 characters.
- The p are not closed. With `</p>` after the first eight, the same picture takes 175 characters.
- Nothing is closed at the end, not even the parenthesis of `var(`. With `)}</style>` added, the same picture takes 153 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives the target exactly: no pixel differs.

The page must have no doctype. With one, the margins and the padding without a unit are ignored. The nine p have no size any more, and only the light blue is left: 18,900 pixels change. With `px` added too, no pixel differs. The CSS Battle judge gives the official code a 100% match.
