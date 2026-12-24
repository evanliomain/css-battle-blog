---
title: "Two shadows erase the third: a half-disc with a keyhole in 129 characters"
ref: 2026-01-21
permalink: /2026/01/21/two-shadows-erase-the-third/
description: "How three shadows of an invisible circle draw a purple half-disc with a keyhole in the January 21, 2026 CSS Battle target."
target: /assets/targets/2026-01-21.png
target_url: https://cssbattle.dev/play/E5JO0LTyOjN3mFLQf7Mq
colors: ["#b0acd5", "#6a5885"]
player: gabriele19
chars: 129
score: 716.98
match: 100
code: |
  <body bgcolor=B0ACD5 text=B0ACD5 style=border-radius:7in;margin:110+160;box-shadow:0+295q+0+5cm,0+47q+0-31q,0+52.7q+0+63q#6A5885>
---

The January 21 target shows a purple half-disc on a lavender background. It has a round hole in the middle and a narrow slit under the hole, like a keyhole. Gabriele uses a single tag, with three shadows on body. One shadow draws a large purple disc. The two others have the color of the background, and they erase what is too much.

Turn on **Teaching colors** to see the two shadows that erase. In **Wide view**, you can see how large the first one is.

{% include animations/2026-01-21.html lang=page.lang %}

## The code, spaced out

```css
<body
  bgcolor=B0ACD5             /* the lavender, on the whole canvas */
  text=B0ACD5                /* the same lavender for the text and the shadows */
  style="
    border-radius: 7in;      /* a circle */
    margin: 110 160;         /* leaves 80 × 80px */
    box-shadow:
      0 295q 0 5cm,          /* hides the bottom */
      0 47q 0 -31q,          /* opens the slit */
      0 52.7q 0 63q #6A5885  /* the purple disc */
">
```

## How it works

### 1. Plus signs in place of spaces

The value of `style` has no quotes. Without quotes, a space ends the value of an HTML attribute. So the code has no space after `style=`.

In CSS, a sign starts a new number. `110+160` is read as 110, then +160. `0+295q+0+5cm` is read as four lengths: 0, 295q, 0 and 5cm. In `0-31q`, the minus sign of the negative length already does the job.

### 2. A box of 80 × 80px

There is no doctype, so the page is in quirks mode. A margin can have no unit, and body fills the height of the canvas.

The margins are 110px at the top and bottom, and 160px on the left and right. What is left is 300 − 220 = 80px high and 400 − 320 = 80px wide. The box goes from x = 160 to 240 and from y = 110 to 190. Its center is (200, 150).

### 3. A circle you can't see

`7in` is 672px. This is too much for the box, so the browser reduces the radius to 40px, half of its side. The box is a circle.

html has no background, so the background of body goes to the whole canvas. The circle has nothing of its own to show. But it gives its shape to the three shadows, and to the hole.

### 4. The purple disc

The last shadow in the list is `0 52.7q 0 63q #6A5885`. 1q is a quarter of a millimeter, or 0.945px.

- It goes down by 52.7q, or 49.8px. Its center is at y = 199.8.
- It grows by 63q, or 59.5px, on each side. Its radius is 99.5px.

A shadow is never painted under its own box. So the circle of body stays empty, and the lavender of the canvas shows in it. This is the round hole.

### 5. The slit

The second shadow is `0 47q 0 -31q`. The last length is negative, so the shadow is smaller than the box. Its radius is 40 − 29.3 = 10.7px, and its center is at y = 194.4.

It has no color, so it takes the color of the text. `text=B0ACD5` makes it the same as the background.

This small disc goes from y = 183.7 to 205.1. Its top is in the hole, where nothing is painted, and its bottom is in the area hidden by the first shadow. Between the two, it cuts the purple.

### 6. The bottom

The first shadow is `0 295q 0 5cm`, in the color of the text too. It goes down by 278.7px and grows by 189px. In my Chrome, it is a circle with a radius of 229px, and most of it is below the canvas. Its highest point is at y = 199.8, almost where the target puts the bottom edge of the half-disc: y = 200.

The first shadow of a list is painted on top. So this one covers the two others, and the bottom of the purple disc is gone.

| Shape | On the target |
| --- | --- |
| Half-disc | from x = 100 to 300 and from y = 100 to 200 |
| Hole | from x = 160 to 240, top at y = 110 |
| Slit | from x = 190 to 210, down to y = 200 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- A plus sign takes one character, like a space, but it saves the quotes. With spaces and quotes, the same picture takes 131 characters.
- `bgcolor` and `text` accept a color without its `#`. With both `#`, the same picture takes 131 characters.
- `text` gives its color to two shadows at once. Without it, and with `#B0ACD5` in each of the two shadows, the same picture takes 131 characters. Without any color for them (117 characters), they are black.
- With the attributes, there is no need for `<style>` or a selector. I wrote the same rule in a `<style>`, with `&>*` for body and nothing closed at the end: the same picture takes 133 characters.
- The margins need no unit. With `110px+160px`, the same picture takes 133 characters.
- `7in` is one character shorter than `40px`, the real radius.
- `5cm` is two characters shorter than `189px`, which is almost the same length: 80 pixels change, by 8 or less in each channel.
- The order matters. With the purple shadow first in the list (129 characters too), it covers the two others: there is no slit, the bottom of the disc shows, and 14,585 pixels change.
- No space is needed between `63q` and `#6A5885`.
- body is never closed. With `</body>`, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the bottom edge is not straight. It follows the circle of the first shadow: y = 199.8 in the middle, and 221.4 where it meets the edge of the purple disc. On the target, this edge is straight, at y = 200. I could not reproduce the straight edge with this code.

The sides of the slit are also a little round in my render, and straight on the target. A faint line shows at the bottom of the hole, where the slit starts.

2,580 pixels differ from the target by more than 8 in one channel. 1,506 of them are below y = 200, in the two points of purple that the curve leaves. The 1,074 others are less than 10px from the edge of a shape. The target is a JPEG image, with small variations of color around the edges: a clean drawing of the shapes in the table still differs from it on 868 pixels.

With a doctype, the margins without a unit are ignored, and all that is left is a purple band at the top. The CSS Battle judge gives the official code a 100% match.
