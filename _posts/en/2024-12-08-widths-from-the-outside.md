---
title: "Widths from the outside, heights from the inside: two nested rectangles in 94 characters"
ref: 2024-12-08
permalink: /2024/12/08/widths-from-the-outside/
description: "How one padding, one side margin and two half turns size and paint the two nested rectangles of the December 8, 2024 CSS Battle target."
target: /assets/targets/2024-12-08.png
target_url: https://cssbattle.dev/play/BRVIAi3fJZ14hIYnU7GL
colors: ["#6255aa", "#dbd7f6"]
player: jrojko
chars: 94
score: 763.29
match: 100
code: |
  <p><style>*{*{margin:0 25;scale:-1}padding:50;background:linear-gradient(#6255AA 50%,#DBD7F6 0
---

The December 8 target is cut in two halves, purple at the top and lavender at the bottom. In the center, a rectangle swaps the two colors, and a square inside it swaps them back. Juraj Rojko writes no width and no height. The widths come from the outside: each box takes what its parent leaves. The heights come from the inside: an empty p is 100px high because of its padding, body adds the same padding and gets 200px, html adds it again and gets 300px. Two half turns then swap the colors.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2024-12-08.html lang=page.lang %}

## The code, spaced out

```css
<p>                         /* body > p, empty: the small square */
<style>
* {                         /* html, body and p */
  * {                       /* body and p, not html */
    margin: 0 25;           /* only on the sides */
    scale: -1               /* a half turn */
  }
  padding: 50;              /* the only source of height */
  background: linear-gradient(
    #6255AA 50%,            /* purple, the top half */
    #DBD7F6 0               /* lavender, the bottom half */
```

## How it works

### 1. What the target asks for

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| canvas | 0 to 400 | 0 to 300 | 400 × 300px |
| rectangle | 75 to 325 | 50 to 250 | 250 × 200px |
| square | 150 to 250 | 100 to 200 | 100 × 100px |

From one shape to the next, there are 75px on the sides, but only 50px at the top and at the bottom. All three change color on the same line, y = 150.

### 2. Three boxes, two rules

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

`*` matches all of them. The nested `*` matches only what is inside another element: body and p, but not html. The three boxes get the padding and the gradient. Only body and p get the margin and the `scale`.

### 3. Widths, from the outside

With no width in the code, a box takes the room its parent leaves. On each side, body loses the 50px of padding of html and its own 25px of margin. p loses the same inside body.

| | width | left edge |
| --- | --- | --- |
| html | 400px | 0 |
| body | 400 − 2 × 75 = 250px | 75 |
| p | 250 − 2 × 75 = 100px | 150 |

The 100px of p are exactly its two paddings. Nothing is left between them: the width of its content is 0.

### 4. Heights, from the inside

p is empty, so its content has no height either. Its padding alone makes 50 + 50 = 100px. body holds p and adds its own padding, then html does the same:

| | content | with the padding | top edge |
| --- | --- | --- | --- |
| p | 0px | 100px | 100 |
| body | 100px | 200px | 50 |
| html | 200px | 300px | 0 |

The last sum is the height of the canvas. The margin adds nothing here: it is 0 at the top and at the bottom.

The page has no doctype, so it is in quirks mode, where html and body also stretch to fill the window. Here, there is nothing to stretch, because the sum is already 300px. Only p really depends on the padding for its height: with `p{padding:0}` added, body is still 200px high, but p has no height and the square disappears.

### 5. One cut for three boxes

A linear gradient goes from top to bottom by default. `#6255AA 50%` keeps purple down to the middle of the box. The `0` of the lavender asks for a position before 50%. A color stop can't go back, so the browser moves it to 50%. The two colors meet with no fade: my render has no third color.

The three boxes have the same center, (200, 150), so the three cuts are on the same line. Without the `scale`, body and p can't be seen: the picture is just two halves.

### 6. Turned over once, then twice

`scale:-1` flips a box in both directions, around its center. This is the same as a half turn. Everything inside turns too:

- body turns once: its lavender goes to the top;
- p turns with body, then once more by itself: its purple is back at the top.

Inside body, p has the same room on the left and on the right, and at the top and at the bottom: they share the same center. That is why p stays in place when body turns.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient is painted three times. Without the `scale`, the gradient has to be written again for body with the colors swapped, `}&>*{background:linear-gradient(#DBD7F6 50%,#6255AA 0`. The same picture then takes 139 characters.
- The 25px have to be a margin. With `margin:0` and `padding:50 75` (94 characters too), p has 150px of padding for 100px of room. It is 150px wide, it sticks out of the inside of body, and 5,000 pixels change.
- With `margin:0` alone (91 characters), body is 300px wide and p 200px, and 20,000 pixels change.
- The `0` of the margin counts as well. It removes the default margins of body and p at the top and at the bottom. With `margin-inline:25px` (101 characters), the ones of body come back, everything moves 8px down, and 8,800 pixels change.
- With `margin:25` (92 characters), the page is 400px high, and 48,750 pixels change.
- html has to stay out of the nested rule. With everything in a single `*{…}` (92 characters), html gets the margin and the half turn too. body turns twice and can't be seen anymore, p is off center, and 45,000 pixels change.
- `scale:-1` is one character shorter than `scale:1-1`, which only flips from top to bottom. The left and right halves of each box are the same, so it gives the same picture, in 95 characters. With `rotate:180deg`, the same picture takes 99 characters.
- `0` for the lavender is two characters shorter than `50%`: with `50%`, the same picture takes 96 characters. With no position at all (92 characters), the lavender comes in slowly, and 59,576 pixels change.
- `<p>` takes three characters. Without it (91 characters), the square is missing, and 10,000 pixels change.
- The rules are nested. Written side by side, `* *{margin:0 25;scale:-1}*{padding:50;…`, the same picture takes 96 characters.
- The gradient comes last, so its parenthesis can stay open. With the nested rule at the end, the same picture takes 95 characters.
- The margin and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 98 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 104 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target.

The window has to be 300px high. In a window of 340px, html and body stretch by 40px, but p stays 100px high. It is no longer in the center of body: its own center ends up 20px lower.

The page must have no doctype. With one, the margin and the padding without a unit are ignored. The boxes are almost flat, the gradient repeats every 16px, and 59,400 pixels change. With a doctype and `px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
