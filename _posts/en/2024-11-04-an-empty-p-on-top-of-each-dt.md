---
title: "An empty p on top of each dt: a hollow pyramid in 125 characters"
ref: 2024-11-04
permalink: /2024/11/04/an-empty-p-on-top-of-each-dt/
description: "How seven boxes of the same height, two of them empty p that a dt closes, draw the hollow pyramid of the November 4, 2024 CSS Battle target."
target: /assets/targets/2024-11-04.png
target_url: https://cssbattle.dev/play/ojcpdfoPpkvaFCqyaBpt
colors: ["#2f5a76", "#f5bb60"]
player: eguiluz
chars: 125
score: 721.52
match: 100
code: |
  <p><dt><dl><p><dt><p><style>*{background:#2f5a76;margin:170 0-170;*{border-inline:10vw solid#f5bb60;height:40;translate:0-5pc
---

The November 4 target shows an orange-yellow staircase on a dark blue background. It goes up from both bottom corners and meets at the top center, like a hollow pyramid. Two of the steps on each side are twice as high as the others. David Eguiluz draws everything with boxes of the same height, 40px. A tall step is two boxes, one below the other: an empty p, and the dt that closes it. Each level of nesting goes up by 80px more than the one before.

Use **Teaching colors** to tell the p from the dt, and **Wide view** to see where the boxes start, below the canvas.

{% include animations/2024-11-04.html lang=page.lang %}

## The code, spaced out

```css
<p>                                     /* empty: the dt closes it */
<dt><dl>                                /* the dl is inside the dt */
<p>                                     /* empty too */
<dt><p>                                 /* the last p is inside the dt */
<style>
* {
  background: #2f5a76;                  /* html's goes to the whole canvas */
  margin: 170 0-170;                    /* top, sides, bottom */
  * {                                   /* the seven boxes, not html */
    border-inline: 10vw solid#f5bb60;   /* 40px on the left and on the right */
    height: 40;
    translate: 0-5pc                    /* 80px up, on top of the parent's move */
```

## How it works

### 1. The tags make the rows

The browser adds html, head and body. No tag is closed in the code, so the HTML parser decides:

- a p can't hold a dt, so `<dt>` closes the open p, which stays empty;
- a dt can hold a dl, and a dl can hold a p or a dt;
- the `<style>` tag ends up in the last p.

I looked at the page that Chrome builds:

```html
<body>
  <p></p>
  <dt>
    <dl>
      <p></p>
      <dt>
        <p>
```

head and style are not displayed. Seven boxes are left, on five levels: body, then p and dt, then dl, then p and dt again, then the last p. That is 1, 2, 1, 2 and 1 boxes. All of them are 40px high, and the steps are 40, 80, 40, 80 and 40px high.

### 2. Each level is 80px narrower

`10vw` is 10% of the 400px of the canvas: 40px. `border-inline` puts it on the left and on the right. A box sits between the two borders of its parent, so each level loses 80px of width: 400, 320, 240, 160 and 80px.

At the last level, 80px are just enough for the two borders. They touch, and make the block at the top.

### 3. 170px, only twice

`170 0-170` is read as three values: 170px at the top, 0 on the sides, -170px at the bottom. This replaces the default margins of body, p and dl.

- **html** starts at y = 170.
- **body** starts 170px lower, at y = 340. The first box of each level has the same 170px at the top, but nothing separates it from the top of its parent. All these margins merge into one, and count only once.
- **Between a p and its dt**, the -170px at the bottom of one and the 170px at the top of the other merge too. Their sum is 0: the dt starts right where the p ends.

Without `translate`, the seven boxes are packed in three rows below the canvas, from y = 340 to y = 460.

### 4. 80px more at each level

`5pc` is 80px, and `translate:0-5pc` moves a box up by 80px. It takes everything inside along. So unlike the margins, these moves add up:

| level | boxes | y before | total move | y after |
| --- | --- | --- | --- | --- |
| 1 | body | 340 | -80px | 260 |
| 2 | p | 340 | -160px | 180 |
| 2 | dt | 380 | -160px | 220 |
| 3 | dl | 380 | -240px | 140 |
| 4 | p | 380 | -320px | 60 |
| 4 | dt | 420 | -320px | 100 |
| 5 | p | 420 | -400px | 20 |

### 5. What the empty p is for

80px is two rows. The first box of a level lands two rows above its parent, and leaves an empty row between them.

With the two empty p taken out, that is what I see: body at y = 260, dt at 180, dl at 100, dt at 20, and the last p at -60, outside the canvas. Every other row is empty.

The p comes first, so it takes the place of the dt and pushes it one row down, into the empty row. Everything inside the dt goes down with it. The next level then lands just above the p.

### 6. Against the target

On the target, I measure:

| made by | y | x |
| --- | --- | --- |
| last p | 20 to 60 | 160 to 240 |
| p and dt | 60 to 140 | 120 to 160, 240 to 280 |
| dl | 140 to 180 | 80 to 120, 280 to 320 |
| p and dt | 180 to 260 | 40 to 80, 320 to 360 |
| body | 260 to 300 | 0 to 40, 360 to 400 |

The code gives exactly these values. Two steps in a row touch by a corner.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Two empty p make the tall steps, for 6 characters. Without them (119 characters), 22,400 pixels change. With `dt{height:80` instead, `margin:150 0` and `translate:0-100%`, the same picture takes 129 characters.
- `<p>` is one character shorter than `<dt>`, and the next `<dt>` closes either one. With `<dt>` in place of the two empty p, the same picture takes 127 characters.
- `<dt>` closes the p by itself. With a `</p>` after each empty p, the same picture takes 133 characters.
- The dl keeps the second dt inside the first one. With `<dt>` in its place (125 characters too), it closes the first dt, only three levels are left, and 22,400 pixels change.
- A div closes a p too, but not another div. With `<p><div><div><p><div><p>`, the same picture takes 128 characters.
- The last p makes the block at the top. Without it (122 characters), the block is missing, and 3,200 pixels change.
- The -170 matters. With `margin:170 0` (121 characters), each dt starts 170px below its p, and 19,200 pixels change.
- The margin is on html too, so 170 counts twice. With `160 0-160`, everything is 20px higher, and 16,000 pixels change.
- `translate` moves the content along, without a `position`. With `position:relative;top:-5pc`, the same picture takes 136 characters. Without any move (109 characters), all the boxes are below the canvas, and 22,400 pixels change.
- `5pc` is one character shorter than `80px`. With `0-80px`, the same picture takes 126 characters. `translate` needs the unit: with `0-80` (124 characters), it is ignored, and 22,400 pixels change.
- The second `*` keeps the border away from html. With a single rule (123 characters), html becomes a level too, and 17,600 pixels change.
- That second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 127 characters.
- `border-inline` sets the two sides together. With `border:solid#f5bb60;border-width:0 10vw`, the same picture takes 133 characters. With `border` alone (118 characters), the boxes also get a top and a bottom, and 32,000 pixels change.
- The background is in the first `*`. The boxes inside html hide nothing with it: with `&{background:#2f5a76}` for html only, the same picture takes 127 characters.
- `0-170`, `0-5pc` and `solid#f5bb60` need no space. With any one of the three spaces, the same picture takes 126 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 131 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 135 characters.

## If you try it at home

The target is a JPEG image: its colors are slightly off, by one level in the flat areas and by up to 10 levels near the edges. Leaving that out, every pixel of my render has the right color, blue or orange-yellow (Chrome version 159 when this was written). It is the same with two screen pixels per CSS pixel. The default font changes nothing: with a 40px monospace font on html, I get the same picture.

html goes from y = 170 to y = 470, so the page can scroll. The staircase is at the top of the page.

The page must have no doctype. With one, the margins and the height without a unit are ignored. The boxes have no height, everything is blue, and 22,400 pixels change. With a doctype and `px`, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
