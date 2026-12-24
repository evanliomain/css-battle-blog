---
title: "A bar seen through two holes: a rolling pin in 138 characters"
ref: 2025-12-12
permalink: /2025/12/12/a-bar-seen-through-two-holes/
description: "How one box-shadow list with two endings leaves two holes, and the bare page shows through them as a white bar, in the December 12, 2025 CSS Battle target."
target: /assets/targets/2025-12-12.png
target_url: https://cssbattle.dev/play/04qOOQ8L0ItT3GmlNId6
colors: ["#243d83", "#000e37", "#63b476", "#ffffff"]
player: selenit
chars: 138
score: 707.36
match: 100
code: |
  <style>*{margin:135 80;*{margin:-35 30;--s:inset#243D83,inset -5em 0 0 37q#000E37}border-radius:2in;box-shadow:-5em 0 var(--s,0 2in#63B476
---

The December 12 target looks like a rolling pin on a green background: a blue roller with round ends, a navy disc at its left end, and a white bar that sticks out on both sides. Ilya Streltsyn never paints the bar. It is the bare page, seen through a hole in the shadow of html, then through a second hole in a shadow of body.

Use **Teaching colors** to tell the three shadows apart, and **Wide view** to see how far the green one goes.

{% include animations/2025-12-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html (body too, for what follows) */
  margin: 135 80;                /* html: 240 × 30px */
  * {                            /* body */
    margin: -35 30;              /* 180 × 100px, sticks out of html */
    --s: inset#243D83,           /* end of the first shadow: blue */
         inset -5em 0 0 37q#000E37    /* second shadow: navy */
  }
  border-radius: 2in;            /* both boxes become pills */
  box-shadow: -5em 0             /* 80px to the left, for both */
    var(--s, 0 2in#63B476        /* no --s on html: the green */
```

## How it works

### 1. Two boxes with no background

The `<style>` tag ends up in head, which is not displayed. Two boxes are left: html, and body inside it. `*` matches both, and the nested `*` matches what is inside html, so body. Both rules set the margin with the same weight. The nested one comes later, so it wins on body.

The page has no doctype, so it is in quirks mode: the numbers without a unit are pixels, and html and body fill the height they are given.

| | x | y | size |
| --- | --- | --- | --- |
| html | 80 to 320 | 135 to 165 | 240 × 30px |
| body | 110 to 290 | 100 to 200 | 180 × 100px |

The -35px margins make body taller than html: 30 + 2 × 35 = 100px.

`border-radius:2in` is 192px, more than the boxes can hold. The browser cuts the radius down to half of the height: 15px for html, 50px for body.

### 2. One list, two endings

`box-shadow` starts with `-5em 0`: 80px to the left. The rest comes from `var(--s,…)`.

- html has no `--s`. It takes the fallback, so its shadow is `-5em 0 0 2in#63B476`.
- body has `--s`. Its list is `-5em 0 inset#243D83,inset -5em 0 0 37q#000E37`: two inner shadows. The word `inset` can come after the lengths, so the first shadow can be cut in the middle.

### 3. The green, and the first hole

The shadow of html spreads by 192px on every side. It goes from x = -192 to x = 432, and from y = -57 to y = 357. Its corners are round, but in my Chrome all four curves stay outside the canvas: everything is green.

Everything, except html itself. An outer shadow is not painted under its own box, even when it is moved. html has no background, so the page shows there, and it is white. This hole is a pill of 240 × 30px: the whole bar.

### 4. The navy, and the second hole

An inner shadow paints the inside of the box, except for a hole. The hole has the shape of the box. The offsets move it, and the spread shrinks it.

For the navy shadow, the hole moves 80px to the left, and loses 37q on each edge. 1q is a quarter of a millimeter, so 37q is 34.96px. The hole is 180 − 2 × 34.96 = 110.08px wide and 30.08px high, from x = 64.96 to x = 175.04. That is the height of the bar.

body is transparent, so the bar shows through this hole. It stops at x = 175, with a round end: the radius goes from 50px to about 15px.

### 5. The blue on top leaves a disc

The blue shadow has the same offset, and no spread. Its hole is as large as body, from x = 30 to x = 210. So it only paints what is to the right of that pill.

The first shadow of a list is painted on top: the blue covers the navy. What is left of the navy lies between the left end of body, at x = 110, and the right end of the hole, at x = 210. Both ends are half circles with a radius of 50px, and they share the same center, (160, 150). Together they make a disc of 100px.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| white bar, left part | 80 to 175 | 135 to 165 |
| white bar, right part, at mid-height | 290 to 320 | 135 to 165 |
| right edge of the navy disc | 210 | 100 to 200 |
| right edge of the blue | 290 | 100 to 200 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable shares `box-shadow:-5em 0` between the two boxes. With one full `box-shadow` for each box, html no longer needs the offset, and the same picture takes 141 characters.
- The fallback saves a declaration. With `--s:0 2in#63B476;` in the outer rule and `var(--s` alone, the same picture takes 142 characters.
- The rule of body is nested. With a separate `* *{` after the first rule, the same picture takes 141 characters.
- The bar has no color in the code. With a red background on html, 3,565 pixels change, all of them in the bar.
- `37q` is one character shorter than `35px`. With `35px` (139 characters), 48 pixels change, all on the round end of the bar.
- `-5em` is one character shorter than `-80px`. With `-80px` twice, the same picture takes 140 characters.
- `2in` is two characters shorter than `192px`. The spread has to be large enough: with `1in` there (138 characters too), the green stops at x = 336 and only goes from y = 39 to y = 261, and 46,738 pixels change.
- The order of the two inner shadows matters. With the navy first (138 characters too), it covers all of the blue, and 8,149 pixels change.
- Without the navy shadow (112 characters), the green and the bar show in place of the disc, and 6,365 pixels change.
- Without the -35px, `margin:0 30` (136 characters), body is only 30px high, and 12,663 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 146 characters.
- No space before the three `#`. With them, the same picture takes 141 characters.
- Nothing is closed at the end, not even `var(`. With `)}</style>` added, the same picture takes 148 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the straight edges land on the same pixels as in the target. But 117,759 pixels differ from my render. 100,363 of them are flat green, one level apart: (99, 180, 118) in my render, which is `#63b476`, and (100, 180, 119) in the target. The target is a JPEG. 2,563 pixels differ by more than 8 levels, and all of them are less than 8px from an edge. The largest difference is 187 levels, at (163, 164) and (169, 161), on the round end of the bar: light in my render, almost navy in the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 60,871 pixels change. Adding `px` is not enough: body no longer fills the height, it is 0px high, and 17,675 pixels change. The CSS Battle judge gives the official code a 100% match.
