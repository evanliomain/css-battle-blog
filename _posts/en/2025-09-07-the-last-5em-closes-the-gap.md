---
title: "The last 5em closes the gap: two red staircases in 129 characters"
ref: 2025-09-07
permalink: /2025/09/07/the-last-5em-closes-the-gap/
description: "How one side border on four nested boxes, two dots and a bigger font draw the red staircases of the September 7, 2025 CSS Battle target."
target: /assets/targets/2025-09-07.png
target_url: https://cssbattle.dev/play/W9YmA3nTXJV1qSqb7K1o
colors: ["#2d3464", "#d95362"]
player: underdude
chars: 129
score: 716.98
match: 100
code: |
  .<dl>.<p><style>*{background:#2D3464;border-inline:5em solid#D95362;height:80;*{margin:80-40;*{scale:.5;margin:42-120;*{font:51q'
---

The September 7 target shows two red staircases on a midnight blue background. They go down from the top corners toward the center, and stop at a thin red bar. Janne Ala-Äijälä gives the same two side borders to four boxes, one inside the other. In the first three, the borders are two blocks with a gap between them. In the last one, a bigger font makes them so thick that they meet: that is the bar.

Use **Teaching colors** to tell the four boxes apart.

{% include animations/2025-09-07.html lang=page.lang %}

## The code, spaced out

```css
.<dl>.<p>                             /* two dots, two boxes */
<style>
* {                                   /* html, body, dl and p */
  background: #2D3464;
  border-inline: 5em solid#D95362;    /* 80px left and right, 240px on p */
  height: 80;
  * {                                 /* body: 320px wide, from y = 80 */
    margin: 80-40;
    * {                               /* dl and p */
      scale: .5;                      /* p is halved twice */
      margin: 42-120;                 /* below the line of the dot */
      * {                             /* p */
        font: 51q'                    /* 48.19px, the string is never closed */
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html and body. The first dot and `<dl>` are in body. The second dot and `<p>` are in dl. The `<style>` tag ends up in p, and it is not displayed.

Each nested `*` starts one level lower:

- the first one matches everything, from html down;
- the second one starts at body;
- the third one starts at dl;
- the fourth one only leaves p, and the `<style>` tag.

A box takes the values of the deepest rule that matches it. So body has the margin `80-40`, and dl and p have `42-120`.

Here are the boxes I measure, before and after `scale`:

| | size in the layout | border | on the canvas: x | y |
| --- | --- | --- | --- | --- |
| html | 400 × 80px | 80px | 0 to 400 | 0 to 80 |
| body | 320 × 80px | 80px | 40 to 360 | 80 to 160 |
| dl | 400 × 80px | 80px | 100 to 300 | 160 to 200 |
| p | 480 × 80px | 240px | 140 to 260 | 200 to 220 |

### 2. html and body: the two big steps

`border-inline` only draws the left and right borders. With a font of 16px, `5em` is 80px. html fills the width of the canvas, so its borders are two squares of 80px in the top corners.

240px are left inside html. The margins of -40px make body 80px wider: 320px. Its borders go 40px under the ones of html, and 40px toward the center. The 80px margin puts it right below html.

### 3. The dot gives dl its own margin

If nothing came before dl in body, its top margin would merge with the one of body. Only the bigger one would count, 80px, and dl would start at the top of body.

The dot is text, so it makes a line. In my Chrome, this line is 18px high. The two margins no longer touch, and the 42px are added below the line: 18 + 42 = 60px. In the layout, dl goes from y = 140 to y = 220.

On the sides, 160px are left inside body. Twice 120px more give a dl of 400px.

### 4. Half a dl

`scale:.5` shrinks dl around its center, at (200, 180). It becomes 200 × 40px, from y = 160 to y = 200. The borders shrink with it, from 80px to 40px. dl now starts right where body ends.

`scale` does not change the layout: the room taken by the box stays the same.

### 5. p does it again, one level lower

p is in dl, with the same rule and its own dot. The same 60px push it down, but dl halves everything it holds: on the canvas, they are 30px.

p then has its own `scale:.5`. It is halved twice, so it is four times smaller than in the layout. Its 80px of height become 20px, and it goes from y = 200 to y = 220, right below dl.

### 6. The font closes the bar

240px are left inside dl. Twice 120px more give a p of 480px.

One `q` is a quarter of a millimeter, so `51q` is 48.19px. The border is written in `em`, so it follows the font: 5 × 48.19 = 240.94px, and Chrome draws 240px. The two borders take 480px, the full width of p. There is no gap left in the middle: on the canvas, it is a solid bar of 120 × 20px.

The font has no other use: p has no text to show.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The two dots take 2 characters. Without them (127 characters), dl goes back up onto body, p goes back up onto dl, and 9,611 pixels change. A bigger margin does not help: with `60-120` and no dots, the picture is the same as with `42-120` and no dots.
- Each dot counts. Without the first one (128 characters), 9,614 pixels change. Without the second one (128 characters), 4,803 pixels change.
- `font` needs a font name. The single quote opens a string, and the end of the code closes it. With `''`, the same picture takes 130 characters. With no quote at all (128 characters), the declaration is dropped, p keeps borders of 80px, and a hole of 1,600 pixels opens in the bar.
- `em` gives two thicknesses with one border. With `80px` in place of `5em` (130 characters), the same hole opens. With `border-inline-width:15em` on p instead of the font, the same picture takes 144 characters.
- `51q` is one character shorter than `48px`, which gives the same picture. With `50q`, the borders are 236px, and a gap 2px wide stays in the middle: 40 pixels change. With `52q`, they are 245px, p is 10px too wide, and 140 pixels change.
- `scale` shrinks the box and its borders, but not its margins. With `zoom:.5` (128 characters), the margins are halved too: dl is 280px wide, it starts at y = 119, and 6,803 pixels change.
- `scale:.5` is one character shorter than `scale:50%`. With `transform:scale(.5)`, the same picture takes 140 characters.
- `border-inline` is only two sides. With `border` and then `border-block:0`, the same picture takes 137 characters.
- The rules are nested. With four rules side by side, `*{`, `&>*{`, `dl,p{` and `p{`, the same picture takes 134 characters.
- The height and the margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 141 characters.
- No space before a `#`, a minus sign or a quote. With these four spaces, the same picture takes 133 characters.
- Nothing is closed at the end. With `</style>` added, the same picture takes 137 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the two dots stay visible: they are black on blue, right next to the left borders of body and dl. With transparent text, 11 pixels change. The target has no dots there.

The target is a slightly noisy image: its two colors vary from one pixel to the next, and no pixel has exactly the color of my render. The edges are in the same place, to the pixel. 49 pixels differ by more than 12 levels out of 255: 7 are on the dots, and the 42 others are at the two ends of the thin bar.

Nothing must come after the last quote, not even a line break. With one, the font is dropped, and the hole of 1,600 pixels opens in the bar. The page must have no doctype either: with one, the height and the margins without a unit are ignored, and 26,979 pixels change. With `px` added, the picture is the same with or without a doctype. The CSS Battle judge gives the official code a 100% match.
