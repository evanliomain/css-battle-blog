---
title: "A no-break space keeps a margin inside: half a ring on a column in 171 characters"
ref: 2025-07-29
permalink: /2025/07/29/a-no-break-space-keeps-a-margin-inside/
description: "How html, body and p share one border, and how a no-break space stops a margin from leaving body, in the July 29, 2025 CSS Battle target."
target: /assets/targets/2025-07-29.png
target_url: https://cssbattle.dev/play/3yXeriXrUcPNUbBsiG8t
colors: ["#d94e4e", "#010201", "#feff58"]
player: gunnar
chars: 171
score: 678.39
match: 100
code: |
   <p><style>*{color:10201;border:53q solid;margin:90 150 0;*{background:#D94E4E;margin:20-155;border-width:0 30 30;p{color:FEFF58;border-radius:9in;height:240;margin:-323 0
---

The July 29 target shows the lower half of a big yellow ring, cut by the top of a coral red canvas. A black column starts behind it and goes down to the bottom. Near the bottom, a black bar crosses the column and turns up at both ends. Gunnar Bittersmann draws each part with the border of one box: the column with html, the bar and its two ends with body, the ring with p. A no-break space, which nobody sees, stops the margin of p from taking body along.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see the top of the ring, above the canvas.

{% include animations/2025-07-29.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                        /* a line of text in body, above p */
<p>                           /* empty: it will be the ring */
<style>
* {                           /* html, body and p */
  color: 10201;               /* #010201, for the border too */
  border: 53q solid;          /* 50px */
  margin: 90 150 0;           /* html: 100 × 210px, all border */
  * {                         /* body and p */
    background: #D94E4E;      /* the canvas, and the inside of the ring */
    margin: 20-155;           /* body: 310 × 70px */
    border-width: 0 30 30;    /* nothing at the top */
    p {
      color: FEFF58;          /* #feff58, for its border too */
      border-radius: 9in;     /* reduced to 125px */
      height: 240;            /* 270px with the border */
      margin: -323 0          /* from y = -145 to y = 125 */
```

## How it works

### 1. Three boxes, three levels

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The rules are nested the same way. The first `*` matches every element. The second one matches what is inside another element, so body and p. The last rule matches p only. Each level changes only what it needs.

| | x | y | size |
| --- | --- | --- | --- |
| html | 150 to 250 | 90 to 300 | 100 × 210px |
| body | 45 to 355 | 160 to 230 | 310 × 70px |
| p | 75 to 325 | -145 to 125 | 250 × 270px |

### 2. A border with the color of the text

`border:53q solid` gives no color. The border then takes the color of the text, `color`. The declaration is written once for the three boxes, and p only has to change its `color` to get a yellow border.

The page has no doctype, so it is in quirks mode. There, `color` accepts a color without its `#`. `10201` has only five digits: Chrome adds a zero in front and paints `#010201`.

### 3. html is all border

A q is a quarter of a millimeter, 0.945px. `53q` is 50.08px, and the border is 50px wide.

The margins leave 400 − 2 × 150 = 100px for html. The left and right borders take 50px each: no room is left inside, and the two borders touch. They make a solid black column. In quirks mode, html fills the height of the window minus its margins, 300 − 90 = 210px. The column goes down to the bottom of the canvas.

### 4. body makes the bar and its two ends

The inside of html is 0px wide. With -155px on each side, body is 2 × 155 = 310px wide. In quirks mode, it also fills the height of html: 110px inside the borders, minus 20px at the top and at the bottom, so 70px.

`border-width:0 30 30` removes the top border and leaves 30px on the sides and at the bottom. The bottom border is the bar, and the side borders are the two ends that turn up.

body has a coral red background, but html has none. In that case, the background of body goes to the whole canvas, behind html, and body itself stays see-through. The column is still visible between its two sides.

### 5. The no-break space holds the margin

p has to go up a lot: its top margin is -323px. body has no border and no padding at the top. If p came first in body, their two top margins would merge, and body would go up too. I measured it without the first character: body starts at y = -163 instead of 160, and its two sides start above the canvas.

The character before `<p>` is a no-break space (U+00A0). It counts as text, so it makes a line at the top of body, 18px high in my Chrome. The two margins no longer touch. body stays at y = 160, and only p goes up:

160 + 18 − 323 = -145

### 6. p is the ring

p is as wide as the inside of body, 310 − 2 × 30 = 250px. With `height:240` and the 30px bottom border, it is 270px high. It goes down to -145 + 270 = 125.

`9in` is 864px. That is far too much for the box, so the browser reduces it to 125px, half the width. The bottom of p becomes a half circle. Its center is at 125 − 125 = 0, right on the top edge of the canvas. The inside of the ring has a radius of 125 − 30 = 95px.

p also has no top border, like body. That gap is above the canvas.

### 7. The inside of the ring hides the top of the column

The column starts at y = 90, and the inside of the ring goes down to y = 95. In between, a thin slice of the column would be visible. p has the coral red background too, and it is painted after html, so it hides it. With a see-through p, 230 pixels change, between y = 90 and y = 95.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| ring, on the top edge | 75 to 105, 295 to 325 | 0 |
| ring, in the middle | 200 | 95 to 125 |
| column | 150 to 250 | down to 300 |
| the two ends | 45 to 75, 325 to 355 | 160 to 200 |
| bar | 45 to 355 | 200 to 230 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The first character has to be a no-break space. Without it (170 characters), 18,232 pixels change. With an ordinary space (171 characters), the browser drops it, and the same 18,232 pixels change.
- The 18px of the line are not the point. Without the no-break space, `margin:-305 0` (170 characters) puts p back in its place, but body still goes up, to y = -145, and 9,600 pixels change.
- The colors go through `color`. With `border:53q solid#010201` on `*` and `border-color:FEFF58` on p, the same picture takes 173 characters.
- `10201` is one character shorter than `010201`. With the zero, the same picture takes 172 characters.
- `border-width:0 30 30` works for body and for p. With `border-width:30` (166 characters), body gets a bar at the top too, p goes down to y = 185, and 25,211 pixels change.
- The background is in the second rule, not in the first one. Moved to the first `*` (171 characters too), html has a background, body keeps its own and covers 40px of the column: 4,000 pixels change.
- The third value of `margin:90 150 0` takes the column down to the bottom. With `90 150` (169 characters), html is only 170px high, the column stops at y = 260, the bar moves up to y = 160, and 15,454 pixels change.
- `53q` is one character shorter than `50px`, and `9in` two shorter than `125px`. The same picture takes 172 characters with `50px`, and 173 with `125px`.
- No space in `20-155`: the minus sign is enough to start a new value. With a space, the same picture takes 172 characters.
- The rules are nested. With `*{`, `* *{` and `p{` written side by side, the same picture takes 173 characters.
- The margins, the widths and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 188 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 182 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 803 pixels differ from the target. All of them are on the two curves of the ring, less than 1px away from them. The column, the bar and its two ends are identical.

If you copy the code, check that the first character is still a no-break space. The page must also have no doctype. With one, the margins without a unit and the colors without a `#` are ignored, and 109,713 pixels change. Adding the `px` and the `#` is not enough: html and body no longer fill the height, the column stops at y = 260, the bar moves up to y = 160, and 15,400 pixels change. The CSS Battle judge gives the official code a 100% match.
