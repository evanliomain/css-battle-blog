---
title: "The cover sticks out of its box: a lime staircase in 186 characters"
ref: 2025-05-30
permalink: /2025/05/30/the-cover-sticks-out-of-its-box/
description: "How two empty p elements, four shadows each and a one-color border image draw the lime green staircase of the May 30, 2025 CSS Battle target."
target: /assets/targets/2025-05-30.png
target_url: https://cssbattle.dev/play/0vykyZTG2qnzn9FhibSo
colors: ["#594c94", "#bfe33a"]
player: selenit
chars: 186
score: 667.94
match: 100
code: |
  <p><dt><p><style>&,p{padding:40;border-image:conic-gradient(#594C94)1/50%/11q 5vw}dt{scale:-1}p{margin:70 192-150;border-radius:9q;color:BFE33A;box-shadow:0 74q,63q 95q,-5ch 53q,-63q 11q
---

The May 30 target shows a lime green staircase on a violet background. It goes from the top left to the bottom right, in steps of rounded rectangles, with a narrow column in the middle. Turned upside down, the picture stays the same. Ilya Streltsyn draws half of it with the four shadows of an empty p, and turns a second p over for the other half. On each p, a border image wider than the box hides the part of the shadows that is not wanted.

Use **Teaching colors** to tell the four shadows and the cover apart.

{% include animations/2025-05-30.html lang=page.lang %}

## The code, spaced out

```css
<p>                       /* the bottom right half */
<dt><p>                   /* the top left half: a p inside dt */
<style>
&, p {                    /* html and the two p */
  padding: 40;
  border-image: conic-gradient(#594C94) 1 / 50% / 11q 5vw
                          /* one flat color, 10.4px and 20px outside the box */
}
dt { scale: -1 }          /* half a turn around the center of the canvas */
p {
  margin: 70 192 -150;    /* no width left; pulls dt up by 150px */
  border-radius: 9q;      /* 8.5px, for the shadows */
  color: BFE33A;          /* the color of the shadows */
  box-shadow:
    0 74q,                /*   0px,   69.9px */
    63q 95q,              /*  59.5px, 89.8px */
    -5ch 53q,             /* -40px,   50.1px */
    -63q 11q              /* -59.5px, 10.4px */
```

## How it works

### 1. A p, then a p inside dt

No tag is closed. A p cannot contain a dt, so `<dt>` closes the first p. The second p opens inside dt, and `<style>` ends up in that second p. body has two children:

- the first p, empty;
- dt, which holds the second p, empty too on screen.

The two p get the same rule. Only dt makes a difference between them.

### 2. A border image with one color

Outside any other rule, `&` matches html. So `&,p` gives the same padding and the same border image to three boxes.

`conic-gradient(#594C94)` is a gradient with a single color: a flat image. The rest of the value says how to use it:

- `1` cuts 1px off each side of the image, to make the corners and the edges;
- `50%` is the width of the border image. Each corner takes half of the width and half of the height: the four corners fill the whole area;
- `11q 5vw` is how far the image goes outside the box: 10.4px at the top and at the bottom, 20px on the sides.

There is no border at all here, and none is needed. With the `50%` removed, the width depends on the border, which is 0: no violet is painted anywhere.

On html, the box is 400 × 300px and the image 440 × 320.8px. It covers the canvas.

### 3. Where the first p sits

html has a padding of 40px, and body has the default margin of 8px on the sides. body is 304px wide, from x = 48 to x = 352.

The side margins of p ask for 2 × 192 = 384px. That is more than 304px, so p has a width of 0. Only its padding is left: 2 × 40 = 80px, in both directions. p goes from x = 48 + 192 = 240 to x = 320, and from y = 40 + 70 = 110 to y = 190.

### 4. Four shadows in the color of the text

None of the four shadows has a color. They take the one of the text, `BFE33A`. Each one is a copy of the 80 × 80px box, with its 8.5px corners, moved by the two given lengths:

| shadow | x | y |
| --- | --- | --- |
| `0 74q` | 240 to 320 | 179.9 to 259.9 |
| `63q 95q` | 299.5 to 379.5 | 199.8 to 279.8 |
| `-5ch 53q` | 200 to 280 | 160.1 to 240.1 |
| `-63q 11q` | 180.5 to 260.5 | 120.4 to 200.4 |

1q is a quarter of a millimeter, 0.945px. `5ch` is 40px in my Chrome.

### 5. The cover is bigger than the box

The first, the third and the fourth shadow go up too high on the right side of the column. The border image of p hides that part. It is painted over the shadows of p, and it sticks out of the box: 80 + 2 × 20 = 120px wide, 80 + 2 × 10.4 = 100.8px high. In my Chrome, it fills the pixels from x = 220 to x = 340 and from y = 100 to y = 200.

Below y = 200, three shadows are left: the bottom steps. To the left of x = 220, the fourth shadow makes the bottom of the column. The round corners are only for the shadows: the cover keeps its square corners.

### 6. dt turns the second p over

The bottom margin of -150px pulls up what comes next. It adds up with the 70px at the top of the second p: 70 − 150 = -80px, the height of the first p. The second p lands exactly on the first one, at y = 110.

dt is as wide as body and 80px high: from x = 48 to x = 352, from y = 110 to y = 190. Its center is at (200, 150), the center of the canvas. `scale:-1` flips it in both directions around that point, which is the same as half a turn. The second p goes to x = 80 to 160, with its shadows and its cover.

The column is shared. The fourth shadow of the first p gives its bottom, down to y = 200.4. The one of the second p gives its top, from y = 99.6.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top left block | 20 to 100 | 20 to 100 |
| next two steps | to 160, then to 200 | from 40, then from 60, down to 100 |
| column | 180 to 220 | 100 to 200 |
| two steps on the right | from 200, then from 240 | from 200, down to 240, then to 260 |
| bottom right block | 300 to 380 | 200 to 280 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of four shadows draws both halves. Without `dt{scale:-1}` (174 characters), the second p stays on top of the first one, and 12,820 pixels change.
- dt is there for its center. With two p side by side and `p+p{scale:-1}` (183 characters), the second p turns around its own center instead of the one of the canvas, and 25,787 pixels change.
- `scale:-1` is shorter than a rotation. With `rotate:.5turn`, the same picture takes 191 characters.
- `<dt>` closes the first p on its own. With a `</p>`, the same picture takes 190 characters.
- `&,p` shares the padding and the border image. With one rule for html, painted by a plain `background`, and everything else in the rule of p, the same picture takes 214 characters.
- The border image goes outside the box, a background does not. With `background:#594C94` in its place (155 characters), the top of the shadows shows around the two boxes, and 4,972 pixels change. Without `/11q 5vw` (178 characters), 4,841 pixels change.
- The outset needs its two values. With `5vw` alone (182 characters), the cover sticks out by 20px on every side: it hides the start of the steps, and 2,400 pixels change.
- `conic-gradient` accepts a single color. So does `linear-gradient`, but the same picture then takes 187 characters.
- The color is written once, on the text. With the color in each of the four shadows, the same picture takes 201 characters.
- The -150px bring dt back up. Without them (182 characters), dt starts at y = 260 instead of 110, and 26,142 pixels change.
- `5vw` and the `11q` of the border image, and `74q`, are one character shorter than `20px`, `10px` and `70px`, and so is `5ch` compared with `40px`. Each of these gives the same picture in 187 characters.
- `63q 95q` is not exactly `60px 90px`. With the pixels (188 characters), 447 pixels change, on the edges of the shapes.
- No unit on the padding and on the margins, and no `#` on the text color: quirks mode accepts both. With `px`, the same picture takes 195 characters. With the `#`, it takes 187.
- No space in `192-150`: the minus sign is enough. With a space, the same picture takes 187 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 195 characters.

## If you try it at home

The target image is compressed: its flat colors vary a little near the shapes. So I only count the pixels where red, green or blue is more than 30 levels away. In my Chrome (version 159 when this was written), there are 565 of them, along the edges and in the round corners.

The units explain most of it. `63q` is 59.5px, and the target puts its edges on whole pixels. With the four shadows at `0 70px,60px 90px,-40px 50px,-60px 10px`, a radius of `10px` and an outset of `10px 5vw`, 153 pixels are left.

The page must have no doctype. With one, the values without a unit and the color without a `#` are ignored, and 110,056 pixels change. Adding `px` and the `#` is not enough: html no longer fills the height, it is only 88px high, and 41,174 pixels change. The CSS Battle judge gives the official code a 100% match.
