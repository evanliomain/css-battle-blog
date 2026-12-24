---
title: "The comma that vanishes on body: a blue cross on white in 95 characters"
ref: 2025-06-20
permalink: /2025/06/20/the-comma-that-vanishes-on-body/
description: "How one box-shadow rule gives two shadows to html and one to body, and draws the white rectangle with a blue cross of the June 20, 2025 CSS Battle target."
target: /assets/targets/2025-06-20.png
target_url: https://cssbattle.dev/play/cWfGYKqrpqbCmDs1qoKx
colors: ["#eeb850", "#6592cf", "#ffffff"]
player: selenit
chars: 95
score: 761.74
match: 100
code: |
  <style>*{box-shadow:-5vw -5vw 0 5ch var(--s,inset#EEB850,5pc 0)inset#6592CF;*{margin:30%60;--s:
---

The June 20 target shows a white rectangle on an orange-yellow background. A blue cross goes through it, with its vertical bar against the left edge. Ilya Streltsyn writes a single `box-shadow` for html and body. A variable changes how many shadows it holds: two on html, for the frame and the vertical bar, and only one on body, for the horizontal bar.

Use **Teaching colors** to tell the three shadows apart, and **Wide view** to see the hole of the second one slide past the canvas.

{% include animations/2025-06-20.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  box-shadow:
    -5vw -5vw 0 5ch             /* starts the first shadow */
    var(--s,                    /* html: no --s, so the fallback is used */
      inset#EEB850,             /* ends the yellow shadow, then a comma */
      5pc 0                     /* starts the blue shadow */
    )
    inset#6592CF;               /* ends the last shadow, in blue */
  * {                           /* body, inside html */
    margin: 30%60;              /* 280 × 60px, from (60, 120) */
    --s:                        /* empty: no fallback, no comma */
```

## How it works

### 1. Two boxes and a white page

`*` matches html and body. The nested `*` only matches what is inside another element, so body but not html. The head and the `<style>` tag match too, but they are not displayed.

html has no margin and takes the 400 × 300px of the canvas. The page has no doctype, so it is in quirks mode, and `60` without a unit is read as 60px. The `30%` counts from the width, even for the top and the bottom: 30% of 400 is 120px. body fills the height that is left, 300 − 2 × 120 = 60px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 60 to 340 | 120 to 180 | 280 × 60px |

No box has a background. The white is the page itself.

### 2. One rule, two lists

`var(--s,…)` reads the variable `--s`. If it does not exist, the fallback is used: everything after the first comma. This fallback can hold commas of its own, and this one does.

On html, `--s` does not exist. The fallback comes in, and its comma cuts the list in two. This is what my Chrome computes, in order:

1. `-20px -20px 0 40px`, inset, `#EEB850`;
2. `80px 0`, inset, `#6592CF`.

On body, `--s:` declares an empty value. An empty variable does exist, so the fallback is not used, and `var()` leaves nothing. The comma, the yellow and the `5pc 0` are gone. The start and the end of the list now join into one shadow:

1. `-20px -20px 0 40px`, inset, `#6592CF`.

The same first four values are used for the yellow on html and for the blue on body.

### 3. The yellow frame

An inset shadow paints the inside of its box, except for a hole. At first the hole is as large as the box. The spread shrinks it on each side, and the offsets move it.

`5ch` is 40px in my Chrome, so the hole of html is 400 − 2 × 40 = 320px wide and 300 − 2 × 40 = 220px high. `5vw` is 5% of 400px: 20px. The two `-5vw` move the hole to the left and up. The frame is then 20px thick on the left and at the top, and 60px on the right and at the bottom.

### 4. The vertical bar

The second shadow of html has no spread. `1pc` is 16px, so `5pc` moves its hole 80px to the right. That leaves a blue band from x = 0 to x = 80, over the whole height.

The first shadow of a list is painted on top. The yellow frame covers the first 20px of the band, its top and its bottom. What is left goes from x = 20 to x = 80, and from y = 20 to y = 240.

### 5. The horizontal bar

On body, the same spread of 40px is too much for the hole: 60 − 2 × 40 is below zero. No hole is left, and the shadow fills all of body. With a spread of 25px, a slit 10px high would stay open, from y = 125 to y = 135.

body is painted after html. It covers the blue band from x = 60 to x = 80, blue on blue, and it stops at x = 340, right where the yellow starts.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| rectangle | 20 to 340 | 20 to 240 | 320 × 220px |
| vertical bar | 20 to 80 | 20 to 240 | 60 × 220px |
| horizontal bar | 20 to 340 | 120 to 180 | 320 × 60px |
| white, top | 80 to 340 | 20 to 120 | 260 × 100px |
| white, bottom | 80 to 340 | 180 to 240 | 260 × 60px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable saves a second list. With one `box-shadow` on `*`, another one on body (`inset 5in 0#6592CF`) and no variable, the same picture takes 112 characters. With the blue moved to `color:6592CF`, written once, it takes 111.
- The empty `--s:` costs 5 characters with its semicolon. Without it (90 characters), body gets the two shadows of html, turns yellow, and 16,800 pixels change.
- The two shadows of html share their pieces with body: the first four values at the start, and `inset#6592CF` at the end. Only `inset#EEB850,5pc 0` is for html alone.
- A background can't replace the shadow of body. html has none, so the one of body would go to the whole canvas. With `background:#6592CF` in place of the second list (101 characters), 58,400 pixels change.
- The yellow has to come before the blue on html. With two separate lists and the order swapped, the blue band covers the frame on the left, and 10,800 pixels change.
- `-5vw` is one character shorter than `-20px`, and it is there twice: with `-20px -20px`, the same picture takes 97 characters. With `40px` for `5ch`, or `80px` for `5pc`, it takes 96.
- `30%60` needs no space, because the `%` already separates the two values. With `120 60`, the same picture takes 96 characters.
- No space before a `#`. With one before each color, the same picture takes 97 characters.
- Nothing is closed at the end, not even the empty variable. With `}}</style>` added, the same picture takes 105 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off everywhere: its flat areas are `#edb850`, `#6591ce` and `#fefefe`. To compare, I give each pixel to the closest of the three colors of the code. In my Chrome (version 159 when this was written), no pixel then differs from the target.

The page must have no doctype. With one, 75,200 pixels change. The CSS Battle judge gives the official code a 100% match.
