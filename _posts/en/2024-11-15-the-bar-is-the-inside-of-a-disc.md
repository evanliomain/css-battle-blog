---
title: "The bar is the inside of a disc: a letter i in 89 characters"
ref: 2024-11-15
permalink: /2024/11/15/the-bar-is-the-inside-of-a-disc/
description: "How one radial gradient, read at two zooms, draws the dot and the bar of the November 15, 2024 CSS Battle target."
target: /assets/targets/2024-11-15.png
target_url: https://cssbattle.dev/play/9PkePO0aJG6P67SHuLYz
colors: ["#ea9a52", "#a82973"]
player: eguiluz
chars: 89
score: 771.26
match: 100
code: |
  <style>*{background:radial-gradient(1Q,#a82973 7vw,#ea9a52)0-26vw;*{margin:21 43%9;zoom:6
---

The November 15 target shows a purple letter i on an orange background: a disc above an upright rectangle of the same width. David Eguiluz gives the same gradient, a purple disc on orange, to html and to body. On html, the disc is the dot of the i. On body, it is six times bigger, far too big for its box. body only shows the inside of it, and that makes a plain purple bar.

Use **Teaching colors** to tell the disc of html from the one of body, and **Wide view** to see html go below the canvas.

{% include animations/2024-11-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                     /* html and body */
  background:
    radial-gradient(
      1Q,               /* a circle */
      #a82973 7vw,      /* purple up to 28px, or 168 on body */
      #ea9a52           /* orange beyond */
    )
    0 -26vw;            /* 104px up, or 624 on body */
  * {                   /* body only */
    margin: 21 43% 9;   /* 126px, 172px, 54px */
    zoom: 6             /* every length × 6, not the % */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both. The second one is nested in it, so it only matches what is inside another element: of the two boxes, that is body.

`zoom:6` multiplies the lengths of body by 6. `21` becomes 126px and `9` becomes 54px. `43%` is a share of the width of html, and the zoom leaves it alone: 172px on each side.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and body fills the height it is given. Here is what I read:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 372 | 400 × 372px |
| body | 172 to 228 | 126 to 246 | 56 × 120px |

body is already the bar of the target. It just has to be all purple.

### 2. html is higher than the canvas

html is 372px high, and the canvas only 300px. The margins of body do that. I read the height of html with other values:

| margins of body on screen, top and bottom | html | body |
| --- | --- | --- |
| 0 and 0 | 300px | 0 to 300 |
| 126px and 126px | 300px | 126 to 174 |
| 126px and 54px | 372px | 126 to 246 |
| 126px and 0 | 426px | 126 to 300 |

In the last three rows, html is 300px, plus the top margin, minus the bottom one. Here: 300 + 126 − 54 = 372.

### 3. The dot

The gradient is centered in html, so at y = 186. `7vw` is 28px: the disc is 56px wide, just like body.

`1Q` is a quarter of a millimeter, 0.945px. It is the radius of the gradient, but the disc goes far past it. It does two things:

- a single length asks for a circle, not an ellipse;
- the orange has no position, so it would be at the end of the radius, at 0.945px. It can't come before the purple, so the browser moves it to 28px. Purple stops there and orange starts there, with no fade.

`-26vw` moves the image up by 104px. The center of the disc goes from y = 186 to y = 82.

The image is as high as html, 372px, so it now stops at y = 268. The next copy takes over, and its top is all orange. With `no-repeat` on html only, the last 32 rows of the canvas are white.

### 4. The bar

body has the same gradient, but the zoom also applies to it. The radius of the disc is 6 × 28 = 168px. The image is as big as body, 56 × 120px, and its corners are 66px from its center. They are far inside the disc: the whole image is purple.

The orange of body never shows. With red in its place, on body only, no pixel changes.

### 5. Five copies further down

The zoom multiplies the shift too: 6 × 104 = 624px up. The image of body is only 120px high, so it goes right out of the box. Copies of it take its place:

| copy | y | what body shows |
| --- | --- | --- |
| fifth | 102 to 222 | 126 to 222 |
| sixth | 222 to 342 | 222 to 246 |

To check this, I shrank the disc of body to a radius of 24px. Its center is at y = 162, the middle of the fifth copy. And with `background-repeat:no-repeat` on body, the bar disappears.

There is a seam at y = 222, inside the bar. Both copies are all purple, so it doesn't show.

### 6. One margin, two effects

The bottom margin places the bottom of the bar. It also changes the height of html, so it moves the dot, by half as much. With `8` in place of `9`, the bar stops 6px lower, and the disc goes down by 3px.

The top margin does the same. With `20` in place of `21`, the bar starts 6px higher, and the disc goes up by 3px. So `-26vw` goes with these margins. With `-25vw`, the disc is 4px too low.

### 7. On the target

| | x | y | size |
| --- | --- | --- | --- |
| disc | 172 to 228 | 54 to 110 | 56 × 56px |
| bar | 172 to 228 | 126 to 246 | 56 × 120px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The zoom saves a second background. With `margin:126 43%54;background:#a82973` on body, the same picture takes 103 characters.
- Without the zoom, and with margins of the same size on screen, `126 43%54` (84 characters), body has a small disc too. It lands inside the bar, from y = 174 to y = 230, on orange, and 4,248 pixels change.
- With only `zoom:6` removed (82 characters), body is much higher, and its disc falls exactly on the one of html. A single disc is left, at the wrong place: 9,920 pixels change.
- The zoom must be big enough for the disc to cover the corners of the image. With `margin:63 43%27;zoom:2` (90 characters), its radius is 56px, and an orange gap cuts the bar in two: 720 pixels change. `margin:42 43%18;zoom:3` gives the same picture in 90 characters.
- With 6, both margins are short whole numbers. `margin:14 43%6;zoom:9` works too: same picture, same length.
- The zoom is on body only. On both boxes (89 characters too), the whole canvas is orange, and 9,192 pixels change.
- The `%` keeps the zoom away from the side margins, and no space is needed after it. Without it, 172 has to be divided by 6: with `21 28.7 9`, the same picture takes 91 characters.
- The third margin is needed. Without `9` (88 characters), the bottom margin is 126px too: the bar is only 48px high, the dot goes up by 36px, and 7,776 pixels change.
- `7vw` is one character shorter than `28px`, and `-26vw` one shorter than `-104px`. Each of these gives the same picture in 90 characters.
- Without `0-26vw` (83 characters), the dot is hidden behind the bar, and 2,472 pixels change.
- `1Q` is shorter than `circle`, and the orange needs no position. With `circle` (93 characters), the purple fades up to the corners of the image, and 110,805 pixels change. It needs a `0` after the orange, and then the same picture takes 95 characters.
- With no size, and the `0` after the orange (88 characters), the gradient is an ellipse, like html. The disc is only 52px high, and 176 pixels change.
- `)0-26vw` needs no space. With one after the `0`, the same picture takes 90 characters.
- The rules are nested. With `}* *{` for the second one, the same picture takes 91 characters. With a nested `body{`, it takes 92.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 93 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 99 characters.

## If you try it at home

The target is a JPEG image, so its colors vary a little around those of the code. To compare, I give each of its pixels the closer of the two colors. In my Chrome (version 159 when this was written), 38 pixels then differ, all on the edge of the disc. In my render, this edge has no smoothing, and the one of the target does. On the bar, no pixel differs.

Hide the scroll bars: html is higher than the window, so the page scrolls. With a visible bar of 15px, html is narrower, and the letter moves to the left.

The page must have no doctype. With one, the margins are ignored because `21` and `9` have no unit, and 8,030 pixels change. Adding `px` is not enough: body has no height any more, there is no bar, and 4,584 pixels change. With `height:20px` on body as well, the bar is back. But html is only 300px high, so the dot is 36px too high. With `-17vw` in place of `-26vw` on top of that, I get the same picture. The CSS Battle judge gives the official code a 100% match.
