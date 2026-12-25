---
title: "A disc that grows with the text: a key in 157 characters"
ref: 2025-03-25
permalink: /2025/03/25/a-disc-that-grows-with-the-text/
description: "How one radial gradient, sized in ch and shared by four boxes, draws the key of the March 25, 2025 CSS Battle target."
target: /assets/targets/2025-03-25.png
target_url: https://cssbattle.dev/play/gimOK0Bryv0smBzCHUHy
colors: ["#e35158", "#d9d9d9"]
player: beo
chars: 157
score: 689.58
match: 100
code: |
   <h2><h1><style>*{background:radial-gradient(1q,#E35158,21q,#D9D9D9 0 7ch,#E35158)0-68q fixed;+*{font:302%a;margin:82 180;*{margin:55 38-45;padding:.2ch.11em
---

The March 25 target shows a light gray key standing upright on a coral red background: a round head with a round hole, a vertical shaft, and two square teeth of different sizes on the right, near the bottom. Beo gives the same gradient to every box. The size of its gray disc is in `ch`, so it depends on the size of the text. On html, the disc is small and makes the head. On the other boxes, the text is bigger, and the disc is so big that they are plain gray.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see the big disc of body and the copy of the background below the canvas.

{% include animations/2025-03-25.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                         /* a line of text in body */
<h2>                           /* the small tooth */
<h1>                           /* the big tooth */
<style>
* {                            /* every box */
  background:
    radial-gradient(
      1q,                      /* a circle */
      #E35158, 21q,            /* the hole, 19.8px */
      #D9D9D9 0 7ch,           /* gray: up to 56px on html */
      #E35158                  /* red for the rest */
    )
    0-68q fixed;               /* moved up by 64.25px */
  + * {                        /* body and h1 */
    font: 302%a;               /* 48.32px, then 145.93px */
    margin: 82 180;            /* body: 40px wide */
    * {                        /* h2 and h1 */
      margin: 55 38-45;
      padding: .2ch.11em       /* 14.5 × 15.9px, then 29.2 × 32.1px */
```

## How it works

### 1. Four boxes

The code starts with a no-break space (U+00A0). It counts as text, so it opens body. Then comes `<h2>`. A heading can't be open directly inside another one: the `<h1>` tag closes the h2. So h2 and h1 are side by side in body, and the `<style>` tag ends up inside h1. head and style are not displayed. Four boxes are left: html, body, h2 and h1.

The three rules are nested:

- `*` matches every element;
- `+*` inside it matches an element that comes right after another one: body, after head, and h1, after h2;
- the last `*` matches everything inside body: h2 and h1.

h1 gets a margin from the last two rules. All these selectors weigh the same, zero, so the last one written wins. But the last rule has no `font`: h1 keeps the one of `+*`.

### 2. A gradient in the shape of a ring

`1q` is the radius of the circle: a quarter of a millimeter, 0.945px. Every color is written past that radius, so it only does two things. It gives a circle and not an ellipse. And the last red, which has no position, would be at the end of the radius: it is pushed to the end of the gray, and the edge is sharp.

`21q`, alone between two colors, says where the middle of the mix should be. But the gray starts at the same place: its `0` is raised to 21q. No room is left for the mix. The center is plain red up to 19.8px, then the gray starts.

The gray stops at `7ch`. `1ch` is the width of a 0. The text of html is 16px, and in my Chrome a 0 is 8px wide: 7 × 8 = 56px. html paints the head of the key, with its hole.

`0-68q` moves the background up by 64.25px. The center goes from y = 150 to y = 85.75.

### 3. The disc follows the text

`fixed` places the background on the window, and not on the boxes. So the four boxes have the same center and the same hole. Only `7ch` changes from one box to the next:

| | text | 7ch |
| --- | --- | --- |
| html | 16px | 56px |
| body | 302% of 16 = 48.32px | 169.1px |
| h2 | 1.5 × 48.32 = 72.48px | 253.6px |
| h1 | 302% of 48.32 = 145.93px | 510.7px |

The font `a` does not exist, so Chrome takes its default font, Times on my Mac. The 1.5 of h2 comes from the browser: it is the default size of this tag. h1 has a default size too, but `font` replaces it.

### 4. body is the shaft

180px on each side leave 400 − 2 × 180 = 40px. The top is at y = 82, inside the head. body also covers the lower part of the hole, but it has the same hole in the same place, so nothing changes there.

The disc of body has a radius of 169.1px. The background repeats every 300px: the first tile stops at 300 − 64.25 = 235.75, and the bottom of the shaft is in the next tile. The corners of the shaft at this edge are 151.3px away from the two centers, above and below. The disc is bigger than that, so the gray goes on without a break.

The ring of html has a copy too, but it starts at y = 329.75, below the canvas.

### 5. The headings are the teeth

h2 and h1 are empty: they are only as big as their `padding`. `.2ch` is for the top and the bottom, `.11em` for the sides. Both units follow the text, which is about twice as big in h1. So one line gives two sizes.

| | x | y | size |
| --- | --- | --- | --- |
| h2 | 218 to 233.94 | 192 to 206.47 | 15.94 × 14.47px |
| h1 | 218 to 250.09 | 216.47 to 245.63 | 32.09 × 29.16px |

With a left margin of 38px in a box of 40px, they start 2px before the right edge of the shaft and stick out of it.

For the height, the line of the no-break space is 55px high. h2 starts at 82 + 55 + 55 = 192. Between the two teeth, the margins of 55px and -45px add up: 10px are left.

### 6. -45 also sets the end of the shaft

The page has no doctype, so it is in quirks mode: numbers without a unit are in pixels, and body fills the height of the window, minus its margins.

The bottom margin of h1 merges with the one of body: 82 − 45 = 37px. So the shaft goes from 82 to 300 − 37 = 263. It is 181px high. With `-40` in place of `-45`, I measure a bottom at 258.

On the target, I measure:

| | position | size |
| --- | --- | --- |
| head | center (200, 86) | radius of 56px |
| hole | center (200, 86) | radius of 20px |
| shaft | x from 180 to 220, down to y = 263 | 40px wide |
| small tooth | x from 220 to 234, y from 192 to 206 | 14 × 14px |
| big tooth | x from 220 to 250, y from 216 to 246 | 30 × 30px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `7ch` does two jobs: the ring on html, and plain gray on the three other boxes. With `56px` (158 characters), only the head is left, and 6,024 pixels change.
- `1q` gives the circle and closes the gradient. With `circle` and `#E35158 0` in its place, the same picture takes 163 characters. With no size and `#E35158 0` (156 characters), the head is an ellipse, and 4,354 pixels change.
- The `0` of the gray makes the edge of the hole sharp. Without it (155 characters), the red fades to gray, and 15,773 pixels change.
- `fixed` keeps the four backgrounds together. Without it (151 characters), each box has its own center, the hole covers the teeth, and 2,442 pixels change.
- The background has to repeat. With `no-repeat` (167 characters), everything below y = 236 turns white, and 26,264 pixels change.
- One `padding` makes the two teeth. With one in pixels for each, `7 8` for h2 and `15 16` for h1, the same picture takes 168 characters.
- `+*` matches body and h1 at once. With `body` in its place (159 characters), h1 goes back to its default size, 2 × 48.32 = 96.64px. The big tooth is too small, and 520 pixels change.
- The rules are nested. With `*{`, `*+*{` and `*+* *{` written side by side, the same picture takes 162 characters.
- The default size of h2 is useful. With `<p><p>` (155 characters), the small tooth is only 10.6 × 9.7px, the big one moves up, and 376 pixels change. With the two headings swapped (157 characters too), the first tooth is too big, and 435 pixels change.
- The no-break space holds the line. With a plain space (157 characters too), body has no text, the teeth move up by 110px, and 1,362 pixels change. A letter makes the same line, but it shows: with an `a`, 312 pixels change.
- Without the `-45` (154 characters), the big tooth and the end of the shaft are too low, and 2,920 pixels change.
- `font` is shorter than `font-size`, even with the made-up name `a`. With `font-size:302%`, the same picture takes 161 characters.
- `68q` is one character shorter than `64px`. With `64px`, 264 pixels change, only on the edges of the circles.
- The margins have no unit. With `px`, the same picture takes 168 characters: a space is then needed before `-45px`.
- A dot or a minus sign is enough to start a new number. With a space in `.2ch .11em`, the same picture takes 158 characters, and the same goes for `38 -45`.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 168 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 346 pixels differ from the target. All of them are on the edges of the head and of the hole, less than 1px away. The center is 0.25px higher than on the target. The straight edges of the shaft and of the teeth are identical.

The result depends on the default font, because of `ch` and of the height of the line. My Chrome uses Times. With Arial for all the text, the head is 6px bigger on each side, the teeth move, and 2,588 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 64,824 pixels change. Adding `px` is not enough: body no longer fills the height, the shaft stops at the bottom of the big tooth, and 680 pixels change. The CSS Battle judge gives the official code a 100% match.
