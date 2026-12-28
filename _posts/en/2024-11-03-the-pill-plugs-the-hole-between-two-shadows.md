---
title: "The pill plugs the hole between two shadows: a jellyfish in 151 characters"
ref: 2024-11-03
permalink: /2024/11/03/the-pill-plugs-the-hole-between-two-shadows/
description: "How the dotted border of html, two shadows and a stretched dashed border draw the jellyfish of the November 3, 2024 CSS Battle target."
target: /assets/targets/2024-11-03.png
target_url: https://cssbattle.dev/play/J3kPet1EJ0U2qglpE9tl
colors: ["#2d3464", "#d95362", "#c0d6e7"]
player: selenit
chars: 151
score: 694.85
match: 100
code: |
  <style>&{border-top:dotted 5em;color:C0D6E7;margin:110 120;background:#2D3464;*{margin:42 20;border:dashed 9q#D95362;scale:1 3.75;box-shadow:0-9q,0-34q
---

The November 3 target looks like a jellyfish on a navy background. A pale blue block has a round bulge on each side, and five coral red bars hang under it. Ilya Streltsyn draws it with html and body only. The bars are the dashed border of body, stretched. The block is two shadows of body, and they don't touch: there is a hole between them. The dotted border of html is a pill that plugs this hole, and its two ends make the bulges.

Use **Teaching colors** to tell the pill and the two shadows apart: in the real colors, they are one single shape.

{% include animations/2024-11-03.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  border-top: dotted 5em;       /* 80px: a pill, 160 × 80px */
  color: C0D6E7;                /* for the pill and the shadows, no # */
  margin: 110 120;              /* 160px wide */
  background: #2D3464;          /* goes to the whole canvas */
  * {                           /* body */
    margin: 42 20;              /* 120px wide, centered on y = 240 */
    border: dashed 9q#D95362;   /* 8px: five dashes on top, five below */
    scale: 1 3.75;              /* 16px high, then 60px */
    box-shadow:
      0-9q,                     /* bottom of the block */
      0-34q                     /* top of the block */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. The `<style>` tag goes in head, which is not displayed. Two boxes are left: html, and body inside it.

`&` outside any other rule matches html. `*` inside `&{…}` matches what is in html, and only body is displayed there.

| | x | y | size |
| --- | --- | --- | --- |
| html | 120 to 280 | 110 to 290 | 160 × 180px |
| body, before the scale | 140 to 260 | 232 to 248 | 120 × 16px |
| body, after the scale | 140 to 260 | 210 to 270 | 120 × 60px |

The widths come from the margins: 400 − 2 × 120 = 160px, then 160 − 2 × 20 = 120px.

The height of html comes from what it holds: its 80px border, then body and its margins, 42 + 16 + 42 = 100px. That makes 180px.

### 2. Two dots make a pill

`5em` is 5 × 16 = 80px. A dotted border draws round dots, as wide as it is thick. html is 160px wide, so there is room for exactly two dots.

Two discs that touch would leave a notch at the top and at the bottom, in the middle. In my Chrome, there is none: the border is one pill, 160px wide and 80px high. I tried other widths, with the same border:

| width | what Chrome draws |
| --- | --- |
| 159px | one disc |
| 160px | one pill |
| 161px | two discs, 1px apart |

The pill goes from y = 110 to y = 190.

### 3. Five dashes on top, five below

body is empty. In height, there is nothing but its top border and its bottom border. `9q` is 8.5px, and Chrome rounds a border down to whole pixels: 8px. So body is 16px high.

In my Chrome, a dash is twice as long as the border is thick: 16px. The 120px of the top border hold five dashes and four gaps of 10px: 5 × 16 + 4 × 10 = 120. The bottom border gets the same ones, right under the first ones. Together, they make five squares of 16 × 16px.

The left and right borders are only 16px long, just enough for one dash. They sit in the first and the last square, and don't show.

### 4. body is stretched

`scale:1 3.75` keeps the width and multiplies the height by 3.75. The squares become bars of 16 × 60px.

The scale works from the center of body. It is at 110 + 80 + 42 + 8 = 240px. So the bars go from 240 − 30 = 210 to 240 + 30 = 270.

### 5. The shadows are stretched too

A shadow is a copy of the box, here with no blur. A negative offset moves it up. The scale also applies to the shadows, both to their height and to their offsets:

| | offset | after the scale | y |
| --- | --- | --- | --- |
| `0-9q` | -8.5px | -31.9px | 178.1 to 238.1 |
| `0-34q` | -32.1px | -120.5px | 89.5 to 149.5 |

Each one is 120px wide and 60px high, like body.

They have no color of their own, so they take the one of `color`. The dotted border has none either: the pill and the shadows get the same pale blue.

### 6. Nothing under body

The first shadow should go down to y = 238.1. But a browser never paints a shadow under its own box, even when the box is see-through. It stops at y = 210, where body starts.

That is why the gaps between the bars stay navy. They show the canvas.

### 7. The hole and the pill

The second shadow stops at y = 149.5 and the first one starts at y = 178.1. Between the two, 28.6px are missing. The pill goes from y = 110 to y = 190, so it covers the whole hole.

Its straight edges matter here. Two separate discs would leave a notch at x = 200, right in the hole.

The pill is also 20px wider than the shadows on each side. That is what makes the bulges.

I took the pill away, and put its 80px back in the margin at the top. 5,634 pixels change: the hole opens, and the bulges are gone.

### 8. On the target

| | x | y |
| --- | --- | --- |
| block | 140 to 260 | 90 to 210 |
| bulges, at their widest | 120 to 280 | 150 |
| bars | 140 to 156, 166 to 182, 192 to 208, 218 to 234, 244 to 260 | 210 to 270 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `color` for three shapes. With `#C0D6E7` written in the border and in each shadow, and no more `color`, the same picture takes 159 characters.
- `C0D6E7` works without its `#`: quirks mode accepts that in `color`. With it, the same picture takes 152 characters. The two others have to keep theirs. Without the one of `background` (150 characters), the canvas is white, and 98,953 pixels change.
- `dotted` makes the round ends. With `solid` (150 characters), html draws a rectangle, and the 1,353 pixels of its corners change.
- The 120 has to be exact. With `margin:110 119` (151 characters too), html is 162px wide, the pill splits into two discs 2px apart, and body is 2px wider. 1,301 pixels change.
- The dashes can't do without the scale. A 30px border alone, `32q` (139 characters), also makes body 60px high, but its dashes are longer too. The bars merge into one block, and 10,837 pixels change.
- Without the scale (138 characters), body stays 16px high, and 8,157 pixels change. With `scale:1 4` (148 characters), the bars are 64px high, and 1,960 pixels change.
- `scale` is a property of its own. With `transform:scaleY(3.75` at the very end, where the parenthesis can stay open, the same picture takes 160 characters.
- Both shadows are needed. Without `0-34q` (145 characters), the top of the block is missing, down to the pill: 2,618 pixels. Without `0-9q` (146 characters), it is the bottom, from the pill to the bars: 2,619 pixels.
- The border can stay on four sides, since the left and right ones don't show. With `border-block`, the same picture takes 157 characters.
- `5em` is one character shorter than `80px`, and the `9q` of the border one shorter than `8px`. Each of these gives the same picture in 152 characters.
- The 42 sets how low the bars and the shadows sit. With 41 (151 characters too), both go up by 1px, and 680 pixels change.
- `0-9q` needs no space: the minus sign starts a new number. With a space in both shadows, the same picture takes 153 characters. A space before the `#` of the border also costs one character.
- The rule of body is nested. With `}&>*{` in place of `;*{`, the same picture takes 153 characters. With `body{` in place of `*{`, it takes 154.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 159 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 161 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 431 pixels differ from the target:

- 120 are in the row y = 89. The block starts at 89.5 in my render, and at 90 on the target;
- 120 are in the row y = 178, where the first shadow starts over the pill. They are off by 1 level out of 255;
- the 191 others are on the curves of the bulges, less than 1px away from them.

With `0-2pc` in place of `0-34q`, also 151 characters, the shadow moves by 32px, which the scale turns into 120px. The block starts at y = 90, and 311 pixels differ.

The page is 400px high, more than the canvas. If your browser shows a scrollbar that takes 15px, html is only 145px wide. The pill becomes a single disc, and 12,719 pixels change.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 55,618 pixels change. With `px` on the margins and the `#`, the same picture comes back. The CSS Battle judge gives the official code a 100% match.
