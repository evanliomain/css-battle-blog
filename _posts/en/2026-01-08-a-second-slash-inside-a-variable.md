---
title: "A second slash inside a variable: four Ts in 123 characters"
ref: 2026-01-08
permalink: /2026/01/08/a-second-slash-inside-a-variable/
description: "How one border-image, read in two ways by html and body, draws the four Ts of the January 8, 2026 CSS Battle target."
target: /assets/targets/2026-01-08.png
target_url: https://cssbattle.dev/play/yP1VuaIYYF5x5SVRHKha
colors: ["#f1eba7", "#ee7766", "#84be8d"]
player: h_blierzt
chars: 123
score: 723.86
match: 100
code: |
  <style>*{*{background:#DC26;--b:38%5ch/11q}margin:40 35;border-image:linear-gradient(#E76,50%,#84BE8D 0)50%/var(--b,5ch 5lh
---

The January 8 target shows four Ts on a pale yellow background: two coral ones at the top, and two green ones upside down at the bottom. H_Bliertz draws all of them with a single `border-image`, shared by html and body. html makes the bars and body makes the stems. The sizes come from a variable that only body has, and this variable even brings a slash with it.

Use **Teaching colors** to tell the bars of html from the stems of body.

{% include animations/2026-01-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                 /* html and body */
  * {                               /* body */
    background: #DC26;              /* the pale yellow of the whole canvas */
    --b: 38% 5ch / 11q;             /* size of the corners / outset */
  }
  margin: 40 35;                    /* html: 330 × 220px, body: 260 × 140px */
  border-image:
    linear-gradient(#E76, 50%, #84BE8D 0)   /* coral, then green */
    50% /                           /* cut in the middle, both ways */
    var(--b, 5ch 5lh                /* html has no --b: 40px and 90px */
```

## How it works

### 1. Two boxes, one inside the other

Only html and body are displayed: head and style are not. The outer `*` matches both boxes. The nested `*` needs an element inside another one: it matches body, but not html.

`margin` and `border-image` are written after the nested rule, but they still belong to the outer one. So both boxes get them.

The page has no doctype, so it is in quirks mode. There, the margins need no unit, and each box fills the height it is given, minus its margins. I measure:

| | x | y | width | height |
| --- | --- | --- | --- | --- |
| html | 35 to 365 | 40 to 260 | 330px | 220px |
| body | 70 to 330 | 80 to 220 | 260px | 140px |

### 2. A gradient with two sharp halves

`linear-gradient(#E76,50%,#84BE8D 0)` goes from top to bottom. The `50%` alone, between the two colors, is a hint: it says where the middle of the transition is. The green comes next, with a position of `0`. It can't go back before the hint, so it starts at 50% too. There is no room left for a transition: the top half is coral, and the bottom half is green.

### 3. Four corners and nothing else

After the gradient, `50%` is the slice. It cuts the image in the middle, from all four sides. Each corner takes a quarter of the image, and nothing is left for the edges and the center. So each box paints four pieces: two coral ones at the top, and two green ones at the bottom.

Neither box has a border: its style is `none`. The image is painted anyway, because the code gives it its own sizes.

### 4. One declaration, two readings

After the slice and its slash comes `var(--b,5ch 5lh`. `--b` is set on body only. A variable goes down to the children, but never up to the parent. So html doesn't have it, and takes the fallback after the comma:

- on html: `50%/5ch 5lh`, a slice and a width;
- on body: `50%/38%5ch/11q`, a slice, a width and an outset.

The browser puts the text of the variable in place, then reads the result. The second slash is in the variable, so only body has an outset.

### 5. The bars, on html

The first width is for the top and the bottom, the second one for the left and the right. In my Chrome, `5ch` is 40px and `5lh` is 90px. So the four corners are 90px wide and 40px high, right in the corners of html.

### 6. The stems, on body

`11q` is 10.39px. The image goes past body by this much on each side. In my render, it covers 280 × 160px, from (60, 70) to (340, 230).

- `5ch` makes the pieces 40px wide.
- `38%` is a share of the height of the image, outset included: 38% of 160 is 60.8. The pieces are 60px high in my render.

| | x | y |
| --- | --- | --- |
| bars, top | 35 to 125 and 275 to 365 | 40 to 80 |
| stems, top | 60 to 100 and 300 to 340 | 70 to 130 |
| stems, bottom | 60 to 100 and 300 to 340 | 170 to 230 |
| bars, bottom | 35 to 125 and 275 to 365 | 220 to 260 |

Each stem is centered on its bar, and covers 10px of it. They have the same color, so it doesn't show. 50px of the stem are left outside the bar, and each T is 90px wide and 90px high.

### 7. The background

html has no background, so the one of body goes to the whole canvas, behind the Ts. `#DC26` is short for `#DDCC2266`, a yellow with an opacity of 102 / 255, or 40%. Over the white of the page, I measure `#f1eba7`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable saves a second `border-image`. With `border-image-width:38%5ch;border-image-outset:11q` on body, the same picture takes 150 characters. With the whole `border-image` written twice, it takes 163.
- The fallback saves a rule for html. With `&{--b:5ch 5lh}` at the start and `var(--b` alone, the same picture takes 129 characters.
- `border-image` comes last, so its `)` can be left out. With `margin` after it, the same picture takes 124 characters. With the nested rule after it, 124 too.
- The green at `0` starts at the hint. With `50%` written again, the same picture takes 125 characters. Without the hint (119 characters), the green starts at the very top: the coral Ts turn green, and 11,200 pixels change.
- `50%` for the slice leaves only the corners. With `1` (121 characters), the edges are painted too, and 44,200 pixels change.
- `11q` is one character shorter than `10px`, for the same picture. `10q` and `12q` don't work: 560 and 400 pixels change.
- `38%5ch` needs no space after the `%`. With `60px 5ch`, the same picture takes 125 characters. `37%` and `39%` don't work: 160 and 320 pixels change.
- `5ch` is one character shorter than `40px`, and `5lh` than `90px`. Each of these swaps gives the same picture in 124 characters.
- `#DC26` is 5 characters, and the opaque `#f1eba7` is 7. With it, the same picture takes 125 characters.
- The background is in the nested rule. In the outer one, the length is the same, but body also paints its own box, over the canvas. The yellow is darker there, and 30,400 pixels change.
- No unit in the margins. With `px`, the same picture takes 127 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge falls on the same pixel as in the target. The colors are at most one level away on a channel: the background is `#f1eba7` in my render and `#f2eaa8` in the target, and the coral is `#ee7766` and `#ee7667`. The green is the same.

The page must have no doctype. With one, and with `px` in the margins, html is only 40px high and body 0px, and 20,040 pixels change. The CSS Battle judge gives the official code a 100% match.
