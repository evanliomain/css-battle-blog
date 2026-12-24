---
title: "The bigger outline has no gaps: two bars and two posts in 88 characters"
ref: 2025-07-08
permalink: /2025/07/08/the-bigger-outline-has-no-gaps/
description: "How one dashed outline, with gaps on html and without on body, draws the two bars and the two posts of the July 8, 2025 CSS Battle target."
target: /assets/targets/2025-07-08.png
target_url: https://cssbattle.dev/play/jqh9M1Oh1Op5Mrl02Dq9
colors: ["#8cb457", "#085328"]
player: eguiluz
chars: 88
score: 772.9
match: 100
code: |
  <style>*{Background:#8cb457;outlinE:48q dashed#085328;zOom:2;margin:75-5;*{margin:-30 15
---

The July 8 target shows four light green shapes joined together on a dark green background: a bar at the top, a bar at the bottom, and two vertical posts between them. The posts are set a little inward, so the sides are open. David Eguiluz gives the same dashed outline to html and to body. Around html, it has two gaps, and they are the posts. Around body, `zoom` makes it twice as thick, and the gaps are gone.

Use **Teaching colors** to tell the two outlines apart, and **Wide view** to see how far they go past the canvas.

{% include animations/2025-07-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body (head and style are hidden) */
  Background: #8cb457;          /* light: the canvas */
  outlinE: 48q dashed#085328;   /* dark: 90px on html, 181px on body */
  zOom: 2;                      /* ×2 on html, ×4 on body */
  margin: 75-5;                 /* html: 420 × 0px, at y = 150 */
  * {                           /* body */
    margin: -30 15              /* body: 300 × 240px */
```

## How it works

### 1. The dark green is drawn, the light green is the background

The background of html goes to the whole canvas, so the canvas is light green. The dark green that fills most of the target comes only from the two outlines. The bars and the posts are the places that the outlines leave visible.

body has the same light background. With a see-through body, no pixel changes.

### 2. A zoom that counts twice

`zoom:2` is on html and on body, and body is inside html. The two zooms multiply. The lengths of html count twice, the lengths of body count four times:

| | in the code | on the canvas |
| --- | --- | --- |
| margin of html | 75, -5 | 150px, -10px |
| margin of body | -30, 15 | -120px, 60px |
| outline of html | 48q | 90px |
| outline of body | 48q | 181px |

1q is a quarter of a millimeter, so 48q is 45.35px. That gives 90.7px and 181.4px. My Chrome keeps whole pixels: 90 and 181.

### 3. html is a line

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 150 = 0px. Its width is 400 + 2 × 10 = 420px. So html is a line with no height, at y = 150, in the middle of the canvas.

An outline is drawn outside the box. Around this line, it makes a block of 420 + 2 × 90 = 600px by 2 × 90 = 180px, from x = -100 to x = 500 and from y = 60 to y = 240.

### 4. Three dashes, two gaps

In my Chrome, the dashes are twice as long as the outline is thick: 2 × 90 = 180px. Three dashes take 540px of the 600px. The 60px left make two gaps of 30px:

| | x |
| --- | --- |
| left dash | -100 to 80 |
| gap | 80 to 110 |
| middle dash | 110 to 290 |
| gap | 290 to 320 |
| right dash | 320 to 500 |

The block is 180px high, exactly the length of one dash, so it has no gap in that direction. The two gaps go from y = 60 to y = 240: they are the posts.

### 5. body sticks out by 30px

On the sides, body has 420 − 2 × 60 = 300px left. In quirks mode, body also fills the height of html, minus its own margins. They are negative, so they add up: 0 + 2 × 120 = 240px. body goes from x = 50 to x = 350, and from y = 30 to y = 270.

The outline of html is painted over body. It hides the middle of it, except in the two gaps. At the top and at the bottom, 30px of body stick out: these are the bars.

### 6. An outline too thick to have gaps

Around body, the outline goes from x = -131 to x = 531, and from y = -151 to y = 451. It covers all the canvas around body. This one has no gap in my render, although it is dashed too. At this thickness, a dash would be 2 × 181 = 362px long. Two of them need 724px, and the longest side is 662px.

This outline paints the dark strips at the top and at the bottom, and the dark areas next to the ends of the bars. Without it, 30,000 pixels change.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| bars | 50 to 350 | 30 to 60, 240 to 270 | 300 × 30px each |
| posts | 80 to 110, 290 to 320 | 60 to 240 | 30 × 180px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `zoom:2;` takes 7 characters, but it doubles the outline of body, which closes its gaps. Without it, with `96q`, `150-10` and `-120 60` (84 characters), both outlines are 90px thick. The one of body has gaps, and 7,200 pixels change. Adding `outline-width:4in` for body brings back the same picture, in 102 characters.
- One `outline` serves two boxes, because the outer rule is on `*`. With `&` in its place (88 characters too), body has no outline, no zoom and no background, and 30,000 pixels change.
- With `solid` in place of `dashed` (87 characters), the gaps close, the two posts disappear, and 10,800 pixels change.
- `48q` is one character shorter than `45px`, which gives the same picture. With `47q`, 2,368 pixels change. With `49q`, 2,432 change.
- The -5 sets the width of the gaps. With `75 0` (88 characters too), html is 400px wide, the gaps are only 20px wide, body loses 20px, and 4,800 pixels change.
- `75-5` needs no space: the minus sign separates the two numbers. With a space, the same picture takes 89 characters.
- There is no space before the `#` of the outline either. With one, the same picture takes 89 characters.
- The second rule is nested in the first one. Written after it, as `* *{`, the same picture takes 90 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 97 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 98 characters.
- The capital letters in `Background`, `outlinE` and `zOom` change nothing. All in lowercase, it is the same picture and the same length.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs.

The page must have no doctype. With one, the margins without a unit are ignored, and 42,360 pixels change. Adding `px` is not enough: body no longer fills the height, it is 0px high, and 33,060 pixels change.
