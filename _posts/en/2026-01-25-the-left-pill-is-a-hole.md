---
title: "The left pill is a hole: a broken H in 122 characters"
ref: 2026-01-25
permalink: /2026/01/25/the-left-pill-is-a-hole/
description: "How a hole, a shadow and a box draw a broken H in the January 25, 2026 CSS Battle target."
target: /assets/targets/2026-01-25.png
target_url: https://cssbattle.dev/play/8vthESsrQhqaesGEu1VF
colors: ["#7d6391", "#ebe77e"]
player: eguiluz
chars: 122
score: 725.05
match: 100
code: |
  <style>*{background:#ebe77e;width:80;margin:95 40}&{border-radius:1in;margin:35 95;box-shadow:138Q 0#ebe77e,0 0 0 9in#539B
---

The January 25 target shows a pale yellow H on a purple background: two tall pills, and a small bar between them. The H is broken: the bar leaves the left pill and stops 10px before the right one. David Eguiluz paints the whole page yellow, then covers it with a purple shadow. The left pill is a hole in this shadow. The right pill is another shadow, and the bar is body.

With **Teaching colors**, the two shadows and body each have their own color.

{% include animations/2026-01-25.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  background: #ebe77e;       /* pale yellow */
  width: 80;
  margin: 95 40;             /* body keeps this one */
}
& {                          /* html only */
  border-radius: 1in;        /* round ends */
  margin: 35 95;             /* html keeps this one */
  box-shadow:
    138Q 0 #ebe77e,          /* the right pill */
    0 0 0 9in #539B;         /* the purple */
```

## How it works

### 1. Two rules, two boxes

The page only holds html, head, body and `<style>`. Head and `<style>` are not displayed, so html and body are the only boxes.

- `*` matches everything. html and body both get the yellow background, the width of 80px and a margin.
- `&`, outside any other rule, is html. It changes the margin, and adds the round corners and the shadows.

html gets two margins, and the last one written wins: `35 95`. body keeps `95 40`.

### 2. html, 80 × 230px

There is no doctype, so html fills the height of the window, minus its margins: 300 - 2 × 35 = 230px. The box goes from (95, 35) to (175, 265).

The radius is `1in`, or 96px. This is too much for a box 80px wide: two corners side by side would need 192px. The browser reduces all the corners to 40px, half the width. html is a pill.

### 3. A yellow page

The background of html doesn't stay in its box: it goes to the whole canvas. At this point the 400 × 300px are yellow, and the pill can't be seen.

### 4. The purple is a shadow with a hole

`0 0 0 9in#539B` is a shadow with no offset and no blur. It only has a spread: it goes 9in, or 864px, past html on all sides. This is more than enough to cover the canvas.

But a shadow is never painted under its own box. It leaves a hole the shape of html, and the yellow of the page shows through. This hole is the left pill.

I checked by giving a white background to html, with the rest unchanged: the left pill turns white, not the right one, nor the bar. The purple gets lighter, because it is see-through.

### 5. A see-through purple

`#539B` has four digits, and the last one is the opacity. It is the short way to write `#553399BB`: a purple at 73.3%.

The yellow of the page comes through and makes it grayer. The result is `#7d6391` in my render.

### 6. The right pill is the other shadow

`138Q 0#ebe77e` has an offset, but no spread. It is a copy of html, the same size and with the same round ends, moved to the right by 138Q, or 130.39px. It goes from x = 225.39 to 305.39.

In a list of shadows, the first one is on top. The yellow one comes first, so it covers the purple.

### 7. The bar is body

body is inside html. Its margin of 40px puts it at x = 95 + 40 = 135, and its width takes it to x = 215.

Without a doctype, body also fills the height of html, minus its own margins: 230 - 2 × 95 = 40px. It goes from y = 130 to 170.

body is painted after the shadows of html. Its left half is over the hole, yellow on yellow. Its right half is over the purple: this is the bar, 40 × 40px. It stops at x = 215, and the right pill starts 10px further.

### 8. On the target

| Shape | Position | Size | Made of |
| --- | --- | --- | --- |
| Left pill | (95, 35) | 80 × 230px | the hole |
| Bar | (175, 130) | 40 × 40px | body |
| Right pill | (225, 35) | 80 × 230px | the first shadow |

The ends of the pills are half circles with a radius of 40px.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes by that much.

- `&` is html in one character. With `html`, the same picture takes 125 characters.
- `&` has no more weight than `*`, so it has to come second. With the two rules swapped (122 characters too), html takes the margin `95 40`, and 39,003 pixels change.
- `width:80` is written once for two boxes. If it is moved to the second rule (122 characters too), body is 0px wide: the bar is missing, and 1,600 pixels change.
- The margin of body costs 13 characters with its semicolon. Without it (109 characters), body goes back to its default margin of 8px. It is 214px high, sticks out of the left pill by 8px, and 3,094 pixels change.
- The first shadow costs 14 characters with its comma. Without it (108 characters), the right pill is missing, and 17,260 pixels change.
- The order of the shadows matters. With the purple one first (122 characters too), it covers the yellow one, and the right pill is gone: 17,260 pixels change here too.
- `138Q` is shorter than `130px`. With `130px` (123 characters), the pill moves by 0.39px, and 562 pixels change.
- `1in` is the short way to write a big enough radius. With `40px`, the same picture takes 123 characters. `50%` is as long as `1in`, but it makes ovals: 5,904 pixels change.
- A radius needs its unit, even without a doctype. With `40` (121 characters), it is ignored: the pills have square ends, and 3,099 pixels change.
- `9in` is wider than needed. `3in` gives the same picture with the same number of characters. With `2in`, a strip of 33px stays yellow on the right, and 9,900 pixels change.
- The translucent color is shorter. With `#7e6293`, the color of the target, the same picture takes 124 characters.
- The `#` separates the values. With a space before the two in the shadows, the same picture takes 124 characters.
- The page has no doctype, so widths and margins can go without a unit. With `px` on these five values, the same picture takes 132 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 131 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the left pill and the bar are in the exact place. The right pill is 0.39px too far to the right: in the target, it goes from x = 225 to 305. In my render, the column x = 225 is a mix of yellow and purple, and so is the column x = 305. A few pixels also differ on the edge of the round ends.

The purple is almost the same: `#7d6391` in my render, `#7e6293` in the target. This is too little to see.

With a doctype, the widths and margins without a unit are ignored. Even with `px` added, html and body no longer fill the height: html is 95px high instead of 230, body is 0px high, and the bar is gone. The CSS Battle judge gives the official code a 100% match.
