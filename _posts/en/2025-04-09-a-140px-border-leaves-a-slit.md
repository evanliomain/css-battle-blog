---
title: "A 140px border leaves a slit: two facing Es in 120 characters"
ref: 2025-04-09
permalink: /2025/04/09/a-140px-border-leaves-a-slit/
description: "How two borders and a mask with a round hole draw the two facing Es of the April 9, 2025 CSS Battle target."
target: /assets/targets/2025-04-09.png
target_url: https://cssbattle.dev/play/B9oigbDhlqcRMq3rKk3Q
colors: ["#f58220", "#ffffff"]
player: beo
chars: 120
score: 727.45
match: 100
code: |
  <style>&{border:solid+149q#F58220;margin:0-70;*{border:solid+22q#FFF;margin:-60-20;mask:radial-gradient(1q,#0000,5lh,red
---

The April 9 target shows a white E on an orange background, and its mirror image on the right. They share their long middle bar. Their top and bottom arms are cut along an arc, as if an orange disc sat in the center. Beo gives html an orange border so thick that only a slit is left in the middle: this is the bar. body adds a white frame, and a mask with a round hole cuts it in two.

Use **Teaching colors** to tell html, body and the mask apart, and **Wide view** to see how far html goes past the canvas.

{% include animations/2025-04-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                              /* html */
  border: solid+149q#F58220;     /* 140px, orange */
  margin: 0-70;                  /* 540 × 300px, a 260 × 20px slit */
  * {                            /* body */
    border: solid+22q#FFF;       /* 20px, white */
    margin: -60-20;              /* 300 × 140px, larger than the slit */
    mask: radial-gradient(1q,    /* a circle */
      #0000,                     /* see-through in the center... */
      5lh,                       /* ...up to 90px in my Chrome */
      red                        /* opaque after that */
```

## How it works

### 1. Two boxes

The code only has a `<style>`. The browser puts it in head, and adds html and body.

- Outside any other rule, `&` matches html.
- The nested `*` matches everything inside html: head, style and body. head and style are not displayed, so only body counts.

| | x | y | size | inside the border |
| --- | --- | --- | --- | --- |
| html | -70 to 470 | 0 to 300 | 540 × 300px | 260 × 20px |
| body | 50 to 350 | 80 to 220 | 300 × 140px | 260 × 100px |

### 2. html is almost all border

`149q` is 149 × 0.945 = 140.79px. Chrome rounds a border down to whole pixels: it is 140px thick.

For the width, `margin:0-70` is two values, 0 and -70. The -70px on each side make html wider than the canvas: 400 + 2 × 70 = 540px. Between the two side borders, 540 − 2 × 140 = 260px are left.

For the height, the page has no doctype, so it is in quirks mode, and html fills the window: 300px. Between the top and bottom borders, 300 − 2 × 140 = 20px are left.

### 3. The middle bar is not painted

The inside of html goes from (70, 140) to (330, 160). Neither html nor body has a background, so the canvas shows there, and it is white. This slit is the middle bar.

I checked it with a red background on html. It spreads to the whole canvas, but the borders cover the rest: only the 5,200 pixels of the bar turn red, and 260 × 20 = 5,200.

### 4. body is a frame around the slit

body should fit in the 260 × 20px of the slit. Its negative margins make it bigger on every side: 260 + 2 × 20 = 300px wide, and 20 + 2 × 60 = 140px high. In quirks mode, body fills html in height, and the negative margins add to it.

`22q` is 20.79px, so a 20px border. It is painted over the border of html. The left and right sides are the backs of the two Es. They touch the two ends of the slit, at x = 70 and x = 330: the bar runs into the frame.

The inside of body is see-through. Between the frame and the bar, the orange is the border of html.

### 5. A mask with a round hole

A mask only looks at opacity: body is visible where the mask is opaque, and disappears where it is transparent. `red` could be any opaque color, it never shows.

- `1q` makes the gradient a circle, less than 1px in radius. Its center is the center of body, (200, 150).
- `#0000` is the first color, at 0. `red` is the last one, so it should be at the end of the radius, at 1q.
- `5lh` is a length without a color. It is not a stop but a hint: it says where the middle of the fade goes. One `lh` is the height of a line of text, 18px here in my Chrome, so `5lh` is 90px.

In a gradient, a position can't come before the one written ahead of it. `red` is pushed from 1q to 90px. The middle of the fade and its end are then at the same place. The whole fade stays on its first color, transparent, and turns red at once at 90px: the edge is sharp. In my render, every pixel is either plain orange or plain white.

### 6. What the disc cuts

The disc has a radius of 90px, and the frame is only 140px high. The hole takes the middle of the top and bottom borders, 5,336 pixels in all. The sides start 130px from the center: they stay whole.

Through the hole, the border of html shows, and it is orange, like the background. The disc is not drawn, it is only a missing piece of body.

The middle bar crosses the hole without a cut. It belongs to the canvas, and the mask only works on body.

### 7. On the target

| | x | y |
| --- | --- | --- |
| backs of the Es | 50 to 70, 330 to 350 | 80 to 220 |
| top arms | from the backs to the arc | 80 to 100 |
| middle bar | 70 to 330 | 140 to 160 |
| bottom arms | from the backs to the arc | 200 to 220 |

All these straight edges land exactly in place. The arcs of the target fit a circle of 90px in radius around (200, 150). On the left, it cuts the top arm at x = 143.4 on its upper edge, and at x = 125.2 on its lower edge.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The canvas is white by default, so the middle bar costs no color and no element.
- The border of html makes the background too. The orange is written only once.
- Without `margin:0-70` (108 characters), the slit is only 120px long, body is 160px wide, and 12,488 pixels change.
- Without the margin of body (106 characters), body goes back to its default margin of 8px, and its borders push the slit open. 20,024 pixels change.
- Without the mask (82 characters), the frame is whole, and 5,336 pixels change.
- Without the `5lh` (116 characters), `red` stays at 1q. The hole is too small to reach the frame, and the same 5,336 pixels change.
- Without the `1q` (117 characters), the gradient becomes an ellipse that goes up to the corners of body. The sharp edge becomes a slow fade, and 15,828 pixels change by more than 8 out of 255.
- `1q` does two jobs: it asks for a circle, and it puts `red` before the `5lh`. With `circle,#0000 5lh,red 0`, the same picture takes 126 characters.
- With a space instead of the comma, `#0000 5lh,red`, `5lh` becomes a plain stop. The picture is the same, and so is the length.
- `149q` is one character shorter than `140px`, `22q` one shorter than `20px`, and `5lh` one shorter than `90px`. Each of these gives the same picture in 121 characters.
- `149q` has no room for error. With `148q` or `150q` (120 characters too), the border is 139px or 141px thick, and 1,564 or 1,540 pixels change.
- `0-70` and `-60-20` need no space: a minus sign starts a new number. With a space, each one gives the same picture in 121 characters.
- The `+` of `solid+149q` is the sign of the number. It separates the two words like a space would, for the same length.
- `red` is one character shorter than `#000`, and `#0000` six shorter than `transparent`.
- The rule of body is nested. Side by side, with `* *{`, the same picture takes 122 characters. With `body` instead of the nested `*`, it takes 123.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 127 characters, because `-60px -20px` needs its space.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 131 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 68 pixels differ from the target. All of them are along the four arcs, less than 1px away from the curve. The target has softened edges there, and the mask cuts by whole pixels.

html goes past the right side of the window, so the page can scroll sideways. My render hides the scrollbars. With a scrollbar of 15px at the bottom, html is only 285px high, the slit is only 5px high, and 14,424 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 17,784 pixels change. Adding `px` is not enough: html and body no longer fill the height, body is only 40px high, and 22,264 pixels change. The CSS Battle judge gives the official code a 100% match.
