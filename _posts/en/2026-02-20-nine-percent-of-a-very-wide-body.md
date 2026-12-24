---
title: "Nine percent of a very wide body: a fish in 142 characters"
ref: 2026-02-20
permalink: /2026/02/20/nine-percent-of-a-very-wide-body/
description: "How html, body and two empty paragraphs, with one border rule for all four, draw a mint green fish in the February 20, 2026 CSS Battle target."
target: /assets/targets/2026-02-20.png
target_url: https://cssbattle.dev/play/OLQMoYRrSGz0ugFpz8AE
colors: ["#6ac0a1", "#2f434d"]
player: jrojko
chars: 142
score: 703.34
match: 100
code: |
  <p><p><style>*{margin:0-2906 0 340;border:solid 5pc#8FCA;border-block:solid 64q#0000}&{margin:30 40%30-180;background:#2F434D;p{margin:0-9%-9%
---

The February 20 target shows a mint green fish on a dark blue-gray background. It faces right. Two triangles make the tail, and one big shape with six corners makes the body and the head. Between them, there is a dark triangle. Juraj Rojko draws all of it with borders: html, body and two empty paragraphs share one border rule. Then body gets very wide, so that 9% of its width is exactly the distance the paragraphs need.

**Wide view** shows the part of html that sticks out on the left. With **Teaching colors**, each box has its own color.

{% include animations/2026-02-20.html lang=page.lang %}

## The code, spaced out

```css
<p><p>
<style>
* {                              /* html, body and both p */
  margin: 0-2906 0 340;          /* kept by body only */
  border: solid 5pc#8FCA;        /* 80px */
  border-block: solid 64q#0000   /* top and bottom: 60px, transparent */
}
& {                              /* html */
  margin: 30 40%30-180;          /* 420 × 240px */
  background: #2F434D;
  p {
    margin: 0-9%-9%              /* -240px on the sides and at the bottom */
```

## How it works

### 1. Four boxes

The first `<p>` makes the browser open body. The second `<p>` closes the first one, so the two paragraphs are side by side in the code, both in body. The style tag lands in the second one, and it is not displayed. So there are four boxes on the page: html, body in html, and two empty p in body.

### 2. Which margin goes where

All four boxes get the borders of the `*` rule. Only the margins change:

- html: at the top level, `&` is the root element. It weighs nothing, like `*`, but it comes later, so it wins.
- The two p: the nested `p` reads as `& p`. It has a tag name in it, so it beats `*`.
- body: no other rule matches it, so it keeps `margin:0-2906 0 340`.

A minus sign or a `%` is enough to end a number. `0-2906 0 340` is 0 at the top, -2906 on the right, 0 at the bottom and 340 on the left. `30 40%30-180` is 30, 40%, 30 and -180. `0-9%-9%` is 0 at the top, -9% on both sides and -9% at the bottom.

### 3. Borders cut at an angle

`5pc` is 80px. The first declaration gives an 80px mint border to all four sides. Then `border-block` replaces the top and bottom ones: `64q` is 60.47px, which Chrome rounds down to 60px, and `#0000` is transparent.

Where two borders meet, the browser cuts the corner at an angle. The transparent borders still take their share of the corner. So each side border loses a slanted piece at the top and at the bottom: 80px across for 60px down. What is left depends on the height of the content between the two transparent borders.

### 4. html: a trapezoid

In quirks mode, html fills the height of the page: 300 - 30 - 30 = 240px. Its right margin is 40% of 400, so 160px, and its right edge is at x = 240. Its left margin is -180px, so its left edge is at x = -180.

Without its two 60px borders, its content is 120px tall. Its right border is a trapezoid, from x = 160 to 240. It is 120px tall on the inside and 240px on the outside. Its left border is there too, from x = -180 to -100: off the canvas.

The background of html covers the whole canvas, as the background of the root element always does. That is the dark color of the page.

### 5. body: a triangle

The content of html starts at x = -100. With a left margin of 340px, body starts at x = 240, right against the edge of html. It is 120px tall, and its two transparent borders take all of it. The content is 0px tall, so the left border has no flat inner side. It is a triangle, with its base at x = 240 and its tip at (320, 150). That is the head of the fish.

### 6. A body 2,666px wide inside

The content of html is 260px wide. With its margins, body is 260 - 340 + 2,906 = 2,826px wide. Without its two 80px borders, that leaves 2,666px inside. body goes far off the canvas, and its right border with it: from x = 2,986 to 3,066.

A margin in percent follows the width of the parent, even at the top and at the bottom. For the two p, 9% of 2,666 is 239.94px.

- On the sides, `-9%` moves the start of each p from x = 320 to x = 80. The p are 120px tall and have no content, so their left borders are triangles too. Their tips are at x = 160, where html's border starts. Their right borders end up near x = 3,226.
- At the bottom, `-9%` pulls up what follows. The first p goes from y = 150 to 270. The second one would start at y = 270, but it moves up by 240px, to y = 30. So the first p in the code is the bottom of the tail, and the second one is the top.

### 7. The dark triangle and the color

Nothing draws the dark triangle. It is the gap between html's border and the two p, and the background shows through.

`#8FCA` is partly see-through: its last digit, `A`, is an opacity of about 67%. Over the dark background, it gives `#6ac0a1`. The visible shapes touch but never overlap, so there is no second green.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One border rule makes the trapezoid and the three triangles. Without `border-block:solid 64q#0000;` (114 characters), all the borders are full, and 72,960 pixels change.
- The very wide body saves a character. With pixels, the paragraphs need `margin:0-240-240`. The right margin of body can then be shorter, `0-320 0 340` for example, but the same picture takes 143 characters.
- That right margin has to be precise. `3e3` is one character shorter than `2906`, but 9% becomes 248.4px, and 4,254 pixels change.
- Without a negative right margin on body, `margin:0 0 0 340` (139 characters), the content of body is 0px wide. 9% of 0 is 0, the paragraphs stay at x = 320, and 38,680 pixels change.
- The second `-9%` is needed. With `margin:0-9%` (139 characters), the second p stays below the first one. The content of body becomes 240px tall, html grows as well, and 19,980 pixels change.
- With only one `<p>` (139 characters), the top of the tail is missing, and 4,880 pixels change.
- `#8FCA` is 2 characters shorter than `#6AC0A1`. With the opaque color, it is 144 characters, and the picture is the same to within 1 per channel.
- `40%` needs no space after it, but `160` does. With `30 160 30-180`, the same picture takes 143 characters.
- `5pc` is one character shorter than `80px`, and `64q` is one character shorter than `60px`. With either one in pixels, the same picture takes 143 characters.
- `&` is 3 characters shorter than `html`. With `html{`, it is 145 characters.
- `#0000` is 6 characters shorter than `transparent`, and it needs no space before it. With `64q transparent`, it is 149 characters.
- In quirks mode, margins need no unit. With `0-2906px 0 340px` and `30px 40%30px -180px`, the same picture takes 153 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 152 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are in the right place, but the slanted edges are not smoothed exactly like the target. 640 pixels differ by more than 8 in one channel. All of them are on the slanted edges, at most half a pixel away from the line. The flat colors are very close too: `#6ac0a1` instead of `#6ac09e`, and `#2f434d` instead of `#2f434e`. The CSS Battle judge gives the official code a 100% match.
