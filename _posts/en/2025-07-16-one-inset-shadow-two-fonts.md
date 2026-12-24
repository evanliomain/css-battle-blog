---
title: "One inset shadow, two fonts: a ring in a crescent in 121 characters"
ref: 2025-07-16
permalink: /2025/07/16/one-inset-shadow-two-fonts/
description: "How a single inset shadow, measured in ch and lh, draws both the crescent and the ring of the July 16, 2025 CSS Battle target."
target: /assets/targets/2025-07-16.png
target_url: https://cssbattle.dev/play/LEktqIDBDMs00Xv8o10m
colors: ["#48bf7d", "#32295a"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 121
score: 726.24
match: 100
code: |
  <style>*{border-radius:9cm;margin:0 50;box-shadow:inset 0-5ch 0 2.8lh#48BF7D;*{background:#32295A;margin:100;font:5%/9px'
---

The July 16 target shows a large green disc on a dark purple background. A round hole, shifted towards the top, turns it into a thick crescent, closed by a thin band at the top. In the hole sits a small green disc, pierced in the same way. James Whitehead writes one inner shadow for html and body. Its lengths are in `ch` and `lh`, two units that depend on the font. body gets a smaller font, so the same shadow is thinner there.

Use **Teaching colors** to tell the two shadows apart.

{% include animations/2025-07-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body too */
  border-radius: 9cm;           /* more than half of each box: discs */
  margin: 0 50;                 /* html: 300 × 300px */
  box-shadow: inset 0-5ch 0 2.8lh#48BF7D;   /* the hole goes up by 5ch */
  * {                           /* body */
    background: #32295A;        /* goes to the whole canvas */
    margin: 100;                /* 100 × 100px */
    font: 5%/9px'               /* smaller ch, smaller lh */
```

## How it works

### 1. Two discs with the same center

The page has no doctype, so it is in quirks mode. There, html fills the height of the window and body fills html, minus their margins. The first rule applies to html and body. The nested one, `* *` once written out, only applies to what is inside html: it gives body a new margin.

| | margin | x | y | size |
| --- | --- | --- | --- | --- |
| html | `0 50` | 50 to 350 | 0 to 300 | 300 × 300px |
| body | `100` | 150 to 250 | 100 to 200 | 100 × 100px |

`9cm` is 340.2px. That is too much for both boxes, so the browser cuts the radius down to half of each side: 150px for html, 50px for body. Both are discs, centered at (200, 150).

### 2. The background leaves body

html has no background. In that case, the browser takes the one of body and paints it on the whole canvas. body then paints nothing for itself, and the only things left to draw are the shadows.

To check, I gave html a red background: the canvas turns red, and body gets its purple back, inside its own disc.

### 3. The shadow of html makes the crescent

An inset shadow is painted inside the box, around a hole. The hole has the shape of the box, made smaller by the spread, then moved by the offset. The first three lengths are the offset to the right, 0, the offset down, `-5ch`, and the blur, 0. The fourth, `2.8lh`, is the spread.

html has the default font, 16px. In my Chrome:

- `1ch`, the width of a 0, is 8px, so `-5ch` moves the hole up by 40px;
- `1lh`, the height of a line, is 18px, so the spread is 2.8 × 18 = 50.4px.

The hole has a radius of 150 − 50.4 = 99.6px. The green is 50.4 − 40 = 10.4px thick at the top, and 50.4 + 40 = 90.4px at the bottom.

### 4. The same shadow, in a smaller font

With the default font, the shadow of body would also be 50.4px thick. The disc of body only has a radius of 50px: it would be all green.

`font:5%/9px'` changes both units on body:

| | font size | `1ch` | `5ch` | `1lh` | `2.8lh` |
| --- | --- | --- | --- | --- | --- |
| html | 16px | 8px | 40px | 18px | 50.4px |
| body | 6px | 3px | 15px | 9px | 25.2px |

The hole of body has a radius of 50 − 25.2 = 24.8px, and it goes up by 15px. `ch` and `lh` do not shrink by the same amount: the first one follows the size of the font, the second one the height of the line. The code sets the two separately, on each side of the slash.

### 5. 5% that gives 6px

5% of 16px is 0.8px. But my Chrome gives body a font of 6px. With `1%` or `37%`, it is 6px too, and the picture is the same. With `50%`, it is 8px. So a small percentage is raised to 6px.

The lone quote at the end is the name of the font. `font` needs a name after the size. Here the quote opens a text that never closes, and the browser reads an empty name. That is enough to make the declaration valid.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| large disc | 50 to 350 | 0 to 300 | 300 × 300px |
| its hole | 100 to 300 | 10 to 210 | 200 × 200px |
| small disc | 150 to 250 | 100 to 200 | 100 × 100px |
| its hole | 175 to 225 | 110 to 160 | 50 × 50px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadow is written once. With one shadow for each box, both in the default font, `0-5ch 0 50px` for html and `0-5vh 0 25px` for body, the code takes 144 characters.
- Without the `font` (108 characters), body is all green, and 2,097 pixels change.
- Without the quote only (120 characters), the `font` is not valid any more. The browser ignores it, and the same 2,097 pixels change.
- The quote is shorter than a name. With `font:5%/9px a`, the same picture takes 122 characters.
- `font` sets the size and the line in one go. With `font-size:5%;line-height:9px`, the same picture takes 137 characters.
- `5%` is one character shorter than `6px`, which gives the same picture in 122 characters.
- An absolute size is not raised. `1q` (121 characters too) gives a font of 0.945px in my Chrome. The hole of body only goes up by 2.35px, and 1,394 pixels change.
- `ch` follows the 6px, `em` does not. `2.5em` (123 characters) is also 40px on html, but only 2px on body, as if the font were still 0.8px. 1,428 pixels change.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 123 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 125 characters.
- No space before the minus sign, nor before the `#`. Each of these spaces would add one character.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 132 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,457 pixels differ from the target. All of them are on the edges of the four circles, less than 1.1px away from the curve. The two holes are a little smaller than those of the target, because of the 50.4px and the 25.2px. With exactly 50px and 25px, in the 144-character version, 2,322 pixels still differ.

The page must have no doctype. With one, the margins without a unit are ignored, and 48,655 pixels change. Adding `px` is not enough: html is only 100px high, body has no height at all, and 61,314 pixels change. The CSS Battle judge gives the official code a 100% match.
