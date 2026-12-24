---
title: "The step turns over twice: a green ribbon in 185 characters"
ref: 2025-10-19
permalink: /2025/10/19/the-step-turns-over-twice/
description: "How one radial gradient shared by html and body, and two bands inside an empty p, draw the green ribbon of the October 19, 2025 CSS Battle target."
target: /assets/targets/2025-10-19.png
target_url: https://cssbattle.dev/play/Erlsgg51Llyj70O5OS1a
colors: ["#1a4341", "#5a9f48"]
player: underdude
chars: 185
score: 668.6
match: 100
code: |
  <p><style>&,&>*{background:radial-gradient(1q at top,#1A4341,53q,#5A9F48 0 5pc,#1A4341)95vh -85px;*{scale:-1;margin:-0 0 85;*{height:130;margin:0 135;box-shadow:inset -30px -30px#5A9F48
---

The October 19 target shows a thick green ribbon on a very dark green background. It starts with a half ring at the bottom left, goes through a step in the middle, and ends with an upside-down half ring at the top right. Janne Ala-Äijälä gives the same gradient to html and to body. Each one draws a half ring, and body is turned over. An empty p makes the step between the two. It is turned over with body, then once more on its own.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see the copies of the half ring that miss the canvas.

{% include animations/2025-10-19.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* body > p, empty: the step */
<style>
&, & > * {                          /* html and body, not p */
  background: radial-gradient(
    1q at top,                      /* a circle, from the middle of the top edge */
    #1A4341, 53q,                   /* dark up to 50.08px */
    #5A9F48 0 5pc,                  /* green up to 80px */
    #1A4341                         /* dark again */
  ) 95vh -85px;                     /* the tile starts at x = 285, y = -85 */
  * {                               /* body and p */
    scale: -1;                      /* turned over */
    margin: -0 0 85;                /* body: 400 × 215px */
    * {                             /* p */
      height: 130;
      margin: 0 135;                /* 130 × 130px */
      box-shadow: inset -30px -30px#5A9F48   /* two bands, 30px thick */
```

## How it works

### 1. Three boxes, three levels

The `<style>` tag ends up inside p, and it is not displayed, like head. Three boxes are left, one inside the other: html, body and p.

- `&,&>*` matches html and its children. Among them, only body is displayed. p does not get the gradient.
- The `*` inside matches everything below html: body and p.
- The last `*` matches what is one level deeper: p, but not body.

p gets the last two rules. Its own margin replaces the one written for body, but it keeps `scale:-1`.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 0 to 400 | 0 to 215 | 400 × 215px |
| p | 135 to 265 | 85 to 215 | 130 × 130px |

### 2. A ring with hard edges

`1q` is a quarter of a millimeter, about 0.945px. `53q` is 50.08px, and `5pc` is 5 × 16 = 80px.

The gradient has three parts:

- `#1A4341,53q,#5A9F48 0`: the `53q` alone between two colors is a hint. It tells where the middle of the change is. The next color asks for the position 0, which is before 53q, so the browser moves it to 53q. The hint and the green are at the same place: there is no room left for a change, and the dark color stays plain up to 53q.
- `#5A9F48 0 5pc`: plain green from 53q to 80px.
- `#1A4341`: the last color has no position, so it goes to the end of the gradient. The gradient has a radius of `1q`, less than 1px. That is before 80px too, so the dark color starts right at 80px.

So the ring is about 30px thick. `at top` puts its center in the middle of the top edge of the tile. The top half is outside the tile: a half ring is left, open at the top.

### 3. html draws the bottom left one

The tile has the size of html, 400 × 300px. `95vh` is 95% of 300, so 285px. The tile starts at (285, -85), and its center is at (285 + 200, -85), so (485, -85).

The background repeats every 400px across and every 300px down. One of the copies has its center at (485 − 400, -85 + 300), so (85, 215). It is the only half ring of html that shows in the canvas. It goes down to y = 215 + 80 = 295.

### 4. body draws the top right one

The page has no doctype, so it is in quirks mode. There, body fills the height of html, minus its margins: 300 − 85 = 215px. The tile of body is 215px high too, so its half ring has its center at (85, -85 + 215), so (85, 130).

Then `scale:-1` turns body over around its own center, like half a turn. The center of the half ring goes to (400 − 85, 215 − 130), so (315, 85). The half ring now opens downwards, and its top is at y = 85 − 80 = 5.

body ends at y = 215, just where the half ring of html starts. So body does not hide it.

### 5. p joins them

p is 400 − 2 × 135 = 130px wide, and 130px high. It is at the top of body, and body is turned over, so p ends up at the bottom: from y = 85 to y = 215.

Its inner shadow is moved by -30px both ways. It draws a band 30px thick on the right and one at the bottom. body would turn them over, to the left and to the top. But p has `scale:-1` too, and the two flips cancel out.

- The right band goes from x = 235 to x = 265. At its top, at y = 85, it touches the half ring of body.
- The bottom band goes from y = 185 to y = 215. At its left end, from x = 135 to x = 165, it touches the half ring of html.

p has no background, and what shows inside it is the dark color of body.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| bottom half ring | 5 to 165 | 215 to 295 |
| bottom band | 135 to 265 | 185 to 215 |
| right band | 235 to 265 | 85 to 215 |
| top half ring | 235 to 395 | 5 to 85 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `&,&>*` gives one gradient to two boxes. With `html,body`, the same picture takes 189 characters.
- p must stay out of that rule. With `*` alone (181 characters), p gets the gradient too, and 2,770 pixels change. With a `background:0` on p to fix it, the same picture takes 194 characters.
- One `scale:-1` is enough for body and p. With `rotate:180deg` in its place, the same picture takes 190 characters.
- The `0` after the green avoids writing `53q` twice. With `#5A9F48 53q 5pc`, the same picture takes 187 characters. Without the `0` (183 characters), the dark color fades into the green, and 19,944 pixels change.
- `1q` makes a circle and also saves the position of the last color. With `circle at top`, the last color needs a `0`, and the same picture takes 191 characters.
- `95vh` is one character shorter than `285px`, and `5pc` one shorter than `80px`. Each of these gives the same picture in 186 characters.
- `53q` is one character shorter than `50px`. With `50px` (186 characters), 16 pixels change.
- The `px` of `-85px` has to stay. Without it (183 characters), the browser drops the whole background, and 113,100 pixels change.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px` on 85, 130 and 135, the same picture takes 191 characters.
- One inner shadow draws the two bands. With `height:100` and `border:solid#5A9F48;border-width:0 30 30 0`, the same picture takes 192 characters.
- No space before the `#` of the shadow. With it, the same picture takes 186 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 196 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 431 pixels differ from the target. All of them are on the curves of the two half rings, less than 1px away from them. The straight edges are identical.

The page must have no doctype. With one, the margins and the height without a unit are ignored, and 30,156 pixels change. Adding `px` is not enough: body is only 130px high, html is 215px high, and 21,963 pixels change. The CSS Battle judge gives the official code a 100% match.
