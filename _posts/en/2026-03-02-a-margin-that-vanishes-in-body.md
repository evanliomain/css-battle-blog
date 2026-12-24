---
title: "A margin that vanishes in body: eight bars in 96 characters"
ref: 2026-03-02
permalink: /2026/03/02/a-margin-that-vanishes-in-body/
description: "How html and body share one double border and one margin, and how a font size of 0 and a quarter turn set body apart: the March 2, 2026 CSS Battle target."
target: /assets/targets/2026-03-02.png
target_url: https://cssbattle.dev/play/63UoVAEGcqCq9mJM9FKm
colors: ["#565b75", "#eed9d9"]
player: gunnar
chars: 96
score: 760.21
match: 100
code: |
  <style>*{background:#565B75;margin:25 5ch;border-inline:64q double#EED9D9;*{rotate:90deg;font:0'
---

The March 2 target shows eight cream bars on a slate-blue canvas. Four tall posts stand on the sides, two on the left and two on the right. Between them, four horizontal bars go from one inner post to the other. Gunnar Bittersmann draws everything with one double border, shared by html and body. body makes a quarter turn, and its font size of 0 cancels its side margins.

**Teaching colors** tell the borders of html from the two borders of body.

{% include animations/2026-03-02.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                  /* html and body */
  background: #565B75;               /* slate blue */
  margin: 25 5ch;                    /* 25px and 40px on html, 25px and 0 on body */
  border-inline: 64q double #EED9D9; /* left and right, 60px, cream */
  * {                                /* body, inside html */
    rotate: 90deg;                   /* lays its bars down */
    font: 0 '                        /* font size 0: 5ch becomes 0 */
```

## How it works

Every count of changed pixels below compares a variant with my render of the official code.

### 1. One rule for two boxes

The first `*` matches every element: html, head, style and body. head and style are not displayed. So html and body get the same background, the same margin and the same border.

The nested `*` only matches what is inside another element. On screen, that is body. html does not turn, and it keeps its normal font.

### 2. html is 320 × 250px

There is no doctype, so the page is in quirks mode. There, `25` without a unit is 25px, and html fills the height of the window, minus its margins: 300 - 50 = 250px.

`5ch` is five times the width of a `0`. In my Chrome, a `0` is 8px wide with the default font, so the side margins are 40px. html is 400 - 80 = 320px wide.

The background of html also becomes the background of the whole canvas.

### 3. Two borders, four posts

`border-inline` sets the left and right borders. `64q` is 64 quarter-millimeters, or 60.47px. Chrome rounds it down to 60px.

A `double` border is a line, a gap and a line. Here, 60px split into three equal parts of 20px. The left border gives the posts at x = 40 to 60 and 80 to 100. The right one gives the posts at x = 300 to 320 and 340 to 360. They all go from y = 25 to 275.

### 4. 5ch is 0 in body

Between the borders of html, there is a space of 200 × 250px. body gets the same `margin:25 5ch` as html.

But `font:0'` sets its font size to 0. A `0` has no width anymore, so `5ch` is 0. body keeps only its top and bottom margins of 25px. It takes the full width of the space: 200px. In quirks mode, it also fills the height: 250 - 50 = 200px. It is a square.

Without `font:0'`, the side margins stay at 40px and body is 120 × 200px. After the turn, its bars are too close to the center, and 16,000 pixels change.

The border does not move with the font: a `q` is an absolute length. body has two borders of 60px, like html.

### 5. A quarter turn

`rotate:90deg` turns body clockwise around its center, (200, 150). A square lands exactly on itself after a quarter turn. But its left border is now at the top, and its right border at the bottom. The four bars lie down.

| Border | Before the turn | After the turn |
| --- | --- | --- |
| left, outer line | x = 100 to 120 | y = 50 to 70 |
| left, inner line | x = 140 to 160 | y = 90 to 110 |
| right, inner line | x = 240 to 260 | y = 190 to 210 |
| right, outer line | x = 280 to 300 | y = 230 to 250 |

After the turn, the bars go from x = 100 to 300. They touch the inner posts of html, with no gap and no overlap.

### 6. Why 25 has to be exact

The `25` sets the height of html and the height of body. body is a square only with this value.

With `24`, body is 200 × 204px. Once turned, it is 204px wide, and it goes 2px over each inner post. body is painted after html, so its slate-blue background hides a part of the posts. The posts of html also get 2px taller. In total, 640 pixels change.

With `26`, body is 200 × 196px, and its bars stop 2px before the posts. 480 pixels change.

## Golf notes

- `*{…;*{` shares the background, the margin and the border. With `&{…*{` instead, body does not get the rule of html. It needs its own border and `margin:25 0`: the same picture takes 132 characters, even without a background on body.
- `font:0'` is 7 characters. To cancel the side margins of body, `margin:25 0` is 11: the same picture takes 100 characters. `font-size:0` is 11 characters too.
- `font` needs a font name after the size. The quote opens an empty name, and the end of the code closes it. With a letter instead, as in `font:0 a`, the same picture takes 97 characters. With `font:0` alone, the declaration is not valid, and 16,000 pixels change.
- The open quote has to be last. If `font` comes before `rotate`, the quote must be closed, and the same picture takes 97 characters.
- `40` is one character shorter than `5ch`, but it does not depend on the font. body keeps its side margins, and 16,000 pixels change.
- `64q` is one character shorter than `60px`. The neighbors do not work: `63q` gives 59px and `65q` gives 61px. 3,400 and 2,996 pixels change.
- `border-inline` sets two sides at once. With `border-left` and `border-right`, the same picture takes 125 characters. With `border:64q double#EED9D9;border-block:0`, it takes 104.
- `rotate:90deg` moves the two borders to the top and the bottom without writing them again. With `border:double#EED9D9;border-width:0 64q` for both, then `border-width:64q 0` on body instead of the turn, the same picture takes 110 characters.
- `double#EED9D9` needs no space. With one, the same picture takes 97 characters.
- The end of the code closes everything. With `'}}</style>` at the end, the same picture takes 107 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: no pixel is different. If you save the code in a file, do not leave a line break at the end. A line break inside an open quote makes the `font` declaration invalid: body gets its 40px margins back, and 16,000 pixels change. The CSS Battle judge gives the official code a 100% match.
