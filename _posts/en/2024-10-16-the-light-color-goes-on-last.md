---
title: "The light color goes on last: a square between two bars in 92 characters"
ref: 2024-10-16
permalink: /2024/10/16/the-light-color-goes-on-last/
description: "How one see-through border on html and body, and a scale with two numbers, leave the dark square and the two bars of the October 16, 2024 CSS Battle target."
target: /assets/targets/2024-10-16.png
target_url: https://cssbattle.dev/play/9ucIPHZUUTVTf3cIlhk3
colors: ["#548c90", "#325853"]
player: gunnar
chars: 92
score: 766.44
match: 100
code: |
  <style>*{background:#325853;border:25vw solid#8de6;margin:-50 0;*{scale:.5.2;margin:-250-100
---

The October 16 target shows a dark green square between two horizontal bars of the same color, on a teal background. Gunnar Bittersmann paints it inside out. The dark green is the background of the page, and the teal goes on top of it, with the borders of html and body. The square and the two bars are what these two frames leave. The teal itself is not in the code: it is a light blue at 40%, over the dark green.

Use **Teaching colors** to tell the two frames apart, and **Wide view** to see how big body is before its `scale`.

{% include animations/2024-10-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body inside it */
  background: #325853;          /* dark green, the color of the shapes */
  border: 25vw solid#8de6;      /* 100px, light blue at 40% */
  margin: -50 0;                /* html: 400 × 400px */
  * {                           /* body */
    scale: .5.2;                /* half the width, a fifth of the height */
    margin: -250-100            /* 400 × 700px before the scale */
```

## How it works

### 1. What the target asks for

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top bar | 100 to 300 | 50 to 80 | 200 × 30px |
| square | 150 to 250 | 100 to 200 | 100 × 100px |
| bottom bar | 100 to 300 | 220 to 250 | 200 × 30px |

The three shapes fit in a square of 200 × 200px, from (100, 50) to (300, 250). This square is the window of html.

### 2. html, a first frame

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it. `*` matches both. The nested `*` only matches body.

The background of html goes to the whole canvas: everything starts dark green.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. They are negative here, so html is higher than the canvas: 300 + 2 × 50 = 400px. It goes from y = -50 to y = 350.

`25vw` is 25% of 400px, so the border is 100px thick. Inside it, a dark window of 200 × 200px is left.

### 3. body, a frame that is too big

body is in this window, and it has the same border. It also fills the height, minus its margins:

- width: 200 + 2 × 100 = 400px;
- height: 200 + 2 × 250 = 700px.

Its border leaves a window of 200 × 500px. Without the `scale`, body goes from y = -200 to y = 500, and it covers the whole canvas.

### 4. Two numbers to flatten it

`scale:.5.2` is read as two numbers, .5 and .2. The second dot can't belong to the first number, so it starts a new one. In Chrome, the computed value is `0.5 0.2`. The first number is for the width, the second one for the height.

| body | before | after |
| --- | --- | --- |
| box | 400 × 700px | 200 × 140px |
| border, left and right | 100px | 50px |
| border, top and bottom | 100px | 20px |
| window | 200 × 500px | 100 × 100px |

The scale works from the center of body, which is also the center of the canvas, (200, 150). So body stays in the middle.

The border is written once, for two boxes. On html, it is 100px on every side. On body, it is 50px on the sides, and 20px at the top and at the bottom.

### 5. What stays dark

body is now as wide as the window of html: both go from x = 100 to x = 300. But it is 60px less high. (200 − 140) / 2 = 30px are left above it, and 30px below. These are the two bars. The square is the window of body.

### 6. A teal made of two colors

`#8de6` has four digits. The first three make a light blue, `#8de`. The last one is the opacity: `6` stands for `66`, which is 102 out of 255, or 40%. The other 60% come from the dark green behind.

| | red | green | blue |
| --- | --- | --- | --- |
| `#8de` | 136 | 221 | 238 |
| `#325853` | 50 | 88 | 83 |
| 40% and 60% | 84.4 | 141.2 | 145 |
| painted by my Chrome | 84 | 140 | 144 |

My Chrome paints `#548c90`. The flat teal of the target is mostly `#558c8f`, one level away.

### 7. The same teal everywhere

Two layers of a see-through color could make a third shade. Here, they can't. The two borders touch on the sides, but they don't overlap.

And even if they did, body has its own dark background, and it is opaque. It goes under the border of body too. To check, I used `scale:.6.2`, so that body covers 20px of html on each side: the teal is the same there. If I also remove the background of body, these 5,600 pixels turn lighter, `#68acb5`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `#8de6` is two characters shorter than the teal it makes. With `#548C90`, the same picture takes 94 characters. With `#8de` alone (91 characters), the frames are light blue, and 98,000 pixels change.
- The `scale` gives body its own border widths. With `border-width:20 50;margin:30 0` in place of the scale and its margin, the same picture takes 96 characters.
- Both numbers count. With `scale:.5` (90 characters), body is 350px high: it covers the two bars, the square becomes a rectangle of 100 × 250px, and 15,000 pixels change. With `.2.5` (92 characters too), 24,800 pixels change.
- The scale has to stay out of html. With a single rule, and `margin:-250-100;scale:.5.2` for both boxes (77 characters), 80,600 pixels change.
- Without the second margin (76 characters), body keeps the one of html. It is only 200px wide before the scale, and its border takes all of it. There is no square, and 24,000 pixels change.
- The first margin makes the window of html a square. Without it (79 characters), this window is only 100px high, body covers its whole height, and 14,000 pixels change: the bars are gone.
- Its `0` counts too. With `margin:-50` (90 characters), html is 500px wide, and 18,000 pixels change.
- `.5.2` and `-250-100` do without a space: a second dot or a minus sign starts a new number. With a space, each of them gives the same picture in 93 characters.
- `25vw` is one character shorter than `100px`, which gives the same picture in 93 characters. The border needs a unit: with `100` (91 characters), it is ignored, and the canvas is all dark.
- The margins need no unit: quirks mode reads them as pixels. With `px`, the same picture takes 99 characters, because `-250px-100px` needs a space.
- The rules are nested. With `}* *{` after the first rule, the same picture takes 94 characters. With `body{` instead of the nested `*{`, it takes 95.
- No space before the `#` of the border. With it, the same picture takes 93 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 102 characters.

## If you try it at home

The target is a JPEG image, so its colors vary a little around those of the code: every pixel is at least one level away from my render, and at most 18 levels out of 255. Those that are more than one level away are all within 6px of an edge. When I give each pixel of the target and of my render the closer of the two colors, no pixel differs (Chrome version 159 when this was written).

The window has to be 300px high. In a window of 340px, the bars are 46px high, and the square is 108px high.

html goes down to y = 350, so the page can scroll by 50px. My renders hide the scroll bar. With a visible one, 15px wide, html is only 385px wide, and 7,280 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 29,808 pixels change. Adding `px` is not enough: html is only 200px high, and 60,000 pixels change. With `height:200px` on html and `height:500px` on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
