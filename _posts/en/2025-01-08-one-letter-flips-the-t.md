---
title: "One letter flips the T: a disc and an upside-down T in 112 characters"
ref: 2025-01-08
permalink: /2025/01/08/one-letter-flips-the-t/
description: "How two invisible letters set the heights of a disc and its upside-down T, on the January 8, 2025 CSS Battle target."
target: /assets/targets/2025-01-08.png
target_url: https://cssbattle.dev/play/NJ8caI7ZXa656lcuFn1F
colors: ["#2d3464", "#d95363"]
player: jrojko
chars: 112
score: 737.55
match: 100
code: |
  p<p>p<style>*{background:radial-gradient(1em,#2D3464 687%,#D95363);*{margin:75 45%130;*{margin:14-55}font:0/43q'
---

The January 8 target shows a large navy blue disc on a pinkish red background. In the disc, there is an upside-down T, in the color of the background. Juraj Rojko writes a single `p` in body and another one in a paragraph. No one can see these two letters: their font size is 0. But each one makes a line of 43q. The first line pushes the bar of the T down, and the second one gives it its height. Without the first letter, the T is the right way up.

Use **Teaching colors** to tell html, body and p apart.

{% include animations/2025-01-08.html lang=page.lang %}

## The code, spaced out

```css
p                               /* a letter in body: a first line */
<p>p                            /* a letter in p: a second line */
<style>
* {                             /* html, body and p */
  background:
    radial-gradient(
      1em,                      /* 16px on html, 0 on body and p */
      #2D3464 687%,             /* blue up to 109.9px on html */
      #D95363);                 /* then red */
  * {                           /* body and p */
    margin: 75 45%130;          /* body: 40px wide, from y = 75 */
    * {                         /* p only */
      margin: 14-55             /* 14px lower, 55px wider on each side */
    }
    font: 0/43q'                /* no text to see, but lines of 40.6px */
```

## How it works

### 1. Two letters called p

The code starts with three `p`, and only the one between `<` and `>` is a tag. The first one is text. The browser opens body for it. Then `<p>` opens a paragraph, and the last `p` is the text of that paragraph. The `<style>` tag ends up in it too.

head and style are not displayed. Three boxes are left, one inside the other: html, body and p.

The rules are nested, and each `*` needs one more parent than the one before. The first one matches everything, the second one body and p, the third one p. For the margin of p, the third one wins.

| | x | y | size | margin | font size |
| --- | --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300.25 | 400 × 300.25px | 0 | 16px |
| body | 180 to 220 | 75 to 170.25 | 40 × 95.25px | `75 45%130` | 0 |
| p | 125 to 275 | 129.63 to 170.25 | 150 × 40.63px | `14-55` | 0 |

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit.

### 2. A line without any text to see

`font:0/43q'` gives three things: a font size of 0, a line height of 43q, and a font name. A `q` is a quarter of a millimeter, so 43q is 40.63px in my Chrome.

A line height in `q` does not depend on the font size. The letters shrink to nothing, but their lines keep their 40.63px. Any other letter would do: with `x` and `1`, or with two periods, no pixel changes.

### 3. The first line pushes, the second one fills

body starts at y = 75. The first letter is in body, before p, so its line comes first. Then p has a top margin of 14px. It starts at 75 + 40.63 + 14 = 129.63.

p has no height in the code. The second letter gives it one: its line, 40.63px. p ends at 170.25. On the screen, Chrome paints it from y = 130 to y = 170.

So `43q` is used twice, to place the bar and to make it 40px thick. I tried without each letter:

- without the first one, nothing separates the top margins of body and p. They merge, and p starts at y = 75, like body. The bar is at the top, and the T is the right way up;
- without the second one, p is empty and 0px high. Only the vertical bar is left.

### 4. The width of the T

In `margin:75 45%130`, the `45%` is for the sides: 45% of 400px is 180px. 400 − 2 × 180 = 40px are left for body, which is the vertical bar.

p is in body, with -55px on each side: 40 + 2 × 55 = 150px. It sticks out of body, and makes the horizontal bar.

### 5. The two lines hold the page up

In quirks mode, html and body fill the height of the window: that would be 300px for html, and 300 − 75 − 130 = 95px for body. But the content of body is a little higher: 40.63 + 14 + 40.63 = 95.25px. So body grows to 95.25px, and html to 75 + 95.25 + 130 = 300.25px. In the 400 × 300px window, the page does not scroll.

body ends where p ends, since p is its last box. This is why the T has a flat foot.

It also means that the page does not need quirks mode for its heights. With a doctype, and `px` on the margins, I get the same picture. If I then remove the second letter, body is only 40.63px high and html 245.63px.

### 6. A disc larger than its radius

The three boxes have the same background. The one of html covers the canvas.

`1em` alone makes the gradient a circle with a radius of 16px, in the center of html. The blue goes up to 687% of that radius: 6.87 × 16 = 109.92px. The red has no position. It should be at 100%, but a color can't come before the previous one, so it starts at 687% too. The edge is sharp.

On body and p, `1em` is 0. The circle has a radius of 0, and Chrome paints the whole box with the last color, the red. With `16px` in place of `1em`, body and p are all blue, and the T disappears: 8,200 pixels change.

### 7. Against the target

| | render | target |
| --- | --- | --- |
| disc, x | 90 to 310 | 90 to 310 |
| disc, y | 40 to 260 | 40 to 260 |
| vertical bar, x | 180 to 220 | 180 to 220 |
| horizontal bar, x | 125 to 275 | 125 to 275 |
| horizontal bar, y | 130 to 170 | 130 to 170 |
| top of the T | 75 | 75 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- A letter is a line for one character. Without the first one (111 characters), the bar goes up, and 8,910 pixels change. Without the second one (111 characters), the bar is gone, and 4,400 pixels change. With `height:43q` on p in place of the second letter, the same picture takes 122 characters.
- `43q` is one character shorter than `40px`. With `40px`, p also needs a margin of 15px, and the same picture takes 113 characters.
- `43q` and `14` go together. With `42q`, 330 pixels change. With `44q`, 850 pixels change: html grows to 302.16px, and the disc moves down.
- `font` sets the size and the line height at once. With `font-size:0;line-height:43q`, the same picture takes 128 characters.
- `font` needs a name. The apostrophe opens an empty one, and the end of the code closes it. Without it (111 characters), the whole declaration is dropped: the two letters show up in black, body and p are blue, and 8,265 pixels change. With `font:0/43q a`, the same picture takes 113 characters.
- This is why `font` comes after the nested rule: the open apostrophe has to be last. Before that rule, it swallows the rest of the code, and 20,216 pixels change. Closed there, `font:0/43q'';`, the same picture takes 113 characters.
- The gradient saves a second background. With `background:#D95363` added for body and p, the same picture takes 131 characters.
- The small font has to stay off html. With `font:0/43q'';` in the first rule (113 characters), the disc is gone, and 29,784 pixels change.
- `687%` is one character shorter than `110px`. With `110px` (113 characters), 40 pixels change, on the edge of the disc.
- The red needs no position. With a `0` after it, the same picture takes 114 characters.
- `45%130` needs no space, because the `%` ends the number. With a space, the same picture takes 113 characters. With `180 130`, it is 113 too.
- `14-55` needs no space either: a minus sign starts a new number. With a space, the same picture takes 113 characters.
- The 130 stops body. With `75 45%` (109 characters), body goes down to y = 225, and 2,200 pixels change.
- The rules are nested. Written one after the other, with `body{` and `p{`, the same picture takes 115 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the `-55px` needs a space before it, and the same picture takes 121 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 123 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 359 pixels differ from the target by more than one level out of 255. All of them are on the edge of the disc, less than 0.7px away from a circle with a radius of 110px. In my render this edge has no smoothing, and on the target it does. The T is identical. The red of the target is `#d95362`, one level away from the one of the code.

The disc depends on the default font size. With 20px on html in place of 16px, its radius is 137.4px, and 21,324 pixels change. The font itself changes nothing: with 16px Arial or 16px monospace on html, I get the same picture.

With a doctype, the margins without a unit are ignored, and 28,156 pixels change. Here, adding `px` is enough to get the same picture back. The CSS Battle judge gives the official code a 100% match.
