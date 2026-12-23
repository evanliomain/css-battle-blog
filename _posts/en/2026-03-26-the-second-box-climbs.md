---
title: "The second box climbs over the first: eight half discs in 105 characters"
ref: 2026-03-26
permalink: /2026/03/26/the-second-box-climbs/
description: "How two empty paragraphs, four dotted borders and one clip-path draw the March 26, 2026 CSS Battle target, two columns of cream half discs on red."
target: /assets/targets/2026-03-26.png
target_url: https://cssbattle.dev/play/sIshsq26NAqhlzp8UoHm
colors: ["#a82828", "#fef6e2"]
player: levito
chars: 105
score: 747.04
match: 100
code: |
  <p><p><style>&{background:#A82828}p{margin:90 22-530;border-block:35vw dotted#FEF6E2;clip-path:inset(25%0
---

The March 26 target shows two columns of cream half discs on a red canvas, with a thin red slit in the middle. Veit Lehmann draws them with two empty paragraphs. Each one has a dotted border at the top and at the bottom, with dots so big that only two fit. A negative margin sends the second paragraph above the first, and one `clip-path` cuts all the discs in half.

Use **Teaching colors** to tell the four borders apart, and **Wide view** to see the two boxes stick out of the canvas.

{% include animations/2026-03-26.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                                /* two empty boxes */
<style>
& {                                   /* html */
  background: #A82828;                /* the whole canvas */
}
p {
  margin: 90 22 -530;                 /* top, sides, bottom */
  border-block: 35vw dotted #FEF6E2;  /* top and bottom: 140px dots */
  clip-path: inset(25% 0              /* keeps the middle half */
```

## How it works

### 1. A red canvas

At the top level, outside any rule, `&` means the root element: html. The background of html is not limited to its box, it paints the whole canvas. I checked by giving html a 50px margin: the canvas stays red up to its corners.

### 2. The first p

CSS Battle pages have no doctype, so they are in quirks mode, where a margin without a unit is in px. `90 22-530` holds three values, because the minus sign starts a new number: 90px at the top, 22px on each side, −530px at the bottom.

- On the sides, body has its default margin of 8px. 8 + 22 = 30, so the p goes from x = 30 to 370. It is 340px wide.
- At the top, the 8px of body and the 90px of the p touch each other. They collapse: only the bigger one counts, and the p starts at y = 90, not 98.

The p has nothing to show inside, so its content is 0px tall. All its height comes from its borders.

### 3. Two dots per border

`border-block` is the top border and the bottom border. `35vw` is 35% of the 400px width: 140px. The box is 2 × 140 = 280px tall, from y = 90 to 370.

A dotted border is a row of round dots, as wide as the border. Here, they are discs 140px across. My Chrome puts one at each end. That leaves 340 − 2 × 140 = 60px between them, which is too small for a third one. So each border draws two discs, from x = 30 to 170 and from x = 230 to 370.

One p gives four discs: two centered on y = 160, two on y = 300. They touch at y = 230.

### 4. The second p climbs

Between the two p, the bottom margin of the first and the top margin of the second collapse too. When one is negative, they are added up: 90 − 530 = −440px. The first p ends at y = 370, so the second starts at 370 − 440 = −70. It ends at y = 210.

It is the same box, 160px higher. Its discs are centered on y = 0 and y = 140, and they touch at y = 70.

The second p has −530px at the bottom as well. There, the margin collapses with the one of body, and body gets taller: 732px, down to y = 822. It has no background, so this doesn't show. With 0 for this margin, the two p stay in the same place.

### 5. Half of each disc

`clip-path:inset(25%0` removes 25% of the box at the top and at the bottom, and nothing on the sides. 25% of 280 is 70px: exactly half a disc. The top border keeps the lower half of its discs, the bottom border keeps their upper half.

- The first p keeps y = 160 to 300: the four half discs under the slit.
- The second p keeps y = 0 to 140: the four half discs above it.

### 6. The red slit

The part kept in the second p ends at y = 140, the part kept in the first starts at y = 160. The 20px in between are the bare canvas.

This is also the only place where the clip shows. The other two cuts are at y = 0 and y = 300, on the edges of the canvas. Without the `clip-path`, the discs of the two p overlap in the middle and fill the slit. 5,600 pixels change, and all of them are between y = 140 and 160.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- `<p><p>` is 6 characters for two boxes, with no closing tags. With a single `<p>` (102 characters), the top half of the picture is empty, and 31,134 pixels change.
- One margin places both boxes. Without `-530` (101 characters), the second p starts at y = 460, below the canvas, and the same 31,134 pixels change.
- The boxes can also go in the other order, with the first p on top: `margin:-78 22-120`. But it takes one more minus sign, so 106 characters. The boxes land in the same places, and only 40 pixels change, on the round edges. It needs −78 to get to −70, because of the 8px of body.
- Dotted borders draw discs without any `border-radius` or gradient. With `solid` (104 characters), each border is a full strip, and 34,555 pixels change.
- `border-block` is long, but `border` (99 characters) also adds the left and right sides. The round edges disappear, and 17,755 pixels change.
- `35vw` is one character shorter than `140px`, which gives the same picture in 106. `148q` is as short as `35vw`, but it is 139.84px, and my Chrome rounds a border down to a whole pixel: 139px. 5,601 pixels change.
- `25%0` needs its zero. With `inset(25%` (104 characters), the clip also removes 85px on each side, and 39,566 pixels change.
- `25%` is also shorter than `70px`: with `inset(70px 0`, the same picture takes 107 characters.
- `&` is html in one character. With `html{`, the same picture takes 108 characters.
- No space is needed before a minus sign, before `#` or after `%`. With `22 -530`, with ` #FEF6E2` or with `25% 0`, the same picture takes 106 characters each time.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 115 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same half discs as the target, with the same flat colors and the same straight edges. 1,636 pixels differ from the target by more than 8 in one channel, up to 145, and all of them are within 0.62px of the edge of a disc. The CSS Battle judge gives the official code a 100% match.
