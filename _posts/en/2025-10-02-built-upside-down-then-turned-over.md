---
title: "Built upside down, then turned over: a headset with two eyes in 231 characters"
ref: 2025-10-02
permalink: /2025/10/02/built-upside-down-then-turned-over/
description: "How one border, one list of radii with a variable, a reflection and scale:-1 draw the coral headset of the October 2, 2025 CSS Battle target."
target: /assets/targets/2025-10-02.png
target_url: https://cssbattle.dev/play/3yzGbToCiX03M5ANhtv6
colors: ["#ed736e", "#fff6e4"]
player: levito
chars: 231
score: 644.25
match: 100
code: |
  <p><style>*{scale:-1;border:5ch solid#ED736E;border-radius:var(--r,0 0)5in 5in}p{--r:;margin:-90 40;scale:.15.3}&{margin:30 90 90;border-top:0;background:#FEC8;>*{--r:6in 0;margin:-60 140 70;-webkit-box-reflect:right 35vw;font:5vw'
---

The October 2 target shows a coral headset on a cream background: a thick headband, two large ear cups, and two small oval eyes in the middle, like a ghost. Veit Lehmann draws the headband with html, one ear cup with body and one eye with p. A reflection makes the other cup and the other eye. All of it is built upside down, and `scale:-1` turns it over.

Use **Teaching colors** to tell the boxes from their copy, and **Wide view** to see where they are before they turn over.

{% include animations/2025-10-02.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty: one eye */
<style>
* {                             /* html, body and p */
  scale: -1;                    /* flipped both ways */
  border: 5ch solid#ED736E;     /* 40px on html, 50px on body and p */
  border-radius: var(--r, 0 0)5in 5in
}
p {
  --r:;                         /* empty: only 5in 5in is left */
  margin: -90 40;
  scale: .15.3                  /* 100 × 100px becomes 15 × 30px */
}
& {                             /* html */
  margin: 30 90 90;             /* 220 × 180px */
  border-top: 0;                /* open on one side */
  background: #FEC8;            /* see-through, goes to the canvas */
  > * {                         /* body */
    --r: 6in 0;                 /* 6in 0 5in 5in */
    margin: -60 140 70;         /* 100 × 130px */
    -webkit-box-reflect: right 35vw;  /* a copy, 140px further */
    font: 5vw'                  /* 5ch is now 50px */
```

## How it works

### 1. Three boxes

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p. `*` gives all three the same border, the same list of radii and the same `scale`.

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 310 | 30 to 210 | 220 × 180px |
| body, before any `scale` | 270 to 370 | -30 to 100 | 100 × 130px |
| body | 30 to 130 | 140 to 270 | 100 × 130px |
| p, before any `scale` | 360 to 460 | -70 to 30 | 100 × 100px |
| p | 162.5 to 177.5 | 135 to 165 | 15 × 30px |

### 2. html is a U

The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins, 300 − 30 − 90 = 180px. Its width is 400 − 2 × 90 = 220px.

`5ch` is five times the width of a 0. In my Chrome, that is 40px on html. `border-top:0` removes the top border: two legs and a bottom bar are left.

### 3. One list of radii, three shapes

`border-radius:var(--r,0 0)5in 5in` changes with `--r`. The four values go clockwise from the top left corner.

| | `--r` | the list | the shape |
| --- | --- | --- | --- |
| html | does not exist: the fallback | `0 0 5in 5in` | only the bottom is round |
| body | `6in 0` | `6in 0 5in 5in` | one square corner |
| p | empty | `5in 5in` | all four corners are round |

An empty variable is not a missing one. `--r:;` exists, so `var()` does not use the fallback: it puts nothing there.

`5in` is 480px, far too much for these boxes. The browser then shrinks all the radii of a box by the same factor, until they fit:

- on html, the two bottom corners share 220px: 110px each. The inside of the border has a radius of 110 − 40 = 70px;
- on body, the two 5in corners share 100px: 50px each. The 6in one keeps the same ratio: 60px;
- on p, 50px everywhere: a disc.

### 4. body and p are only borders

body has a font of `5vw`, which is 20px. In my Chrome, `5ch` is 50px there. Its margins of 140px on each side leave no width at all, so the left and right borders touch: a block of 2 × 50 = 100px. For the height, body fills the 140px inside html, minus its margins: 140 + 60 − 70 = 130px.

p takes the font of body, so its borders are 50px too. With nothing inside, it is a disc of 100 × 100px. `scale:.15.3` replaces the `-1` of `*`, and squashes the disc into an oval of 15 × 30px.

### 5. The reflection

`-webkit-box-reflect:right 35vw` makes a mirror copy of body on its right, after a gap of 140px. p is inside body, so the eye is copied as well. This is the right side of body before its `scale`.

### 6. Turned over twice

`scale:-1` flips a box left to right and top to bottom, around its center. That is a half-turn.

- body turns over first. Its box stays in place, but its copy goes from the right to the left, and the eyes come down between the legs of the U.
- html then turns over with everything in it. The U becomes the headband. The box of body goes from the top right to the bottom left, and its copy is back on the right.

body has turned over twice, so it is the right way up: its 6in corner is at the top left. The ear cups cover the ends of the legs of html, from y = 140 to y = 210.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| headband | 90 to 310 | from 30 |
| ear cups | 30 to 130, 270 to 370 | 140 to 270 |
| eyes | 163 to 178, 223 to 238 | 135 to 165 |

### 7. A see-through background

`#FEC8` is `#FFEECC` at 53% opacity. The background of html goes to the whole canvas, over white. In my Chrome, that gives `#fff6e4`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids writing three lists. With `border-radius:5in` on `*`, then a full list on html and another on body, the same picture takes 254 characters.
- p inherits the `--r` of body. Without `--r:;` (226 characters), the eyes get a square corner too, and 230 pixels change.
- Without the fallback, with `var(--r)` (227 characters), the whole declaration fails on html. The headband has square corners, and 7,656 pixels change.
- `scale:-1` puts the round corners of html at the top, so that html and body can both end their list with `5in 5in`. Without it, html needs `5in 5in 0 0`, body needs a full list and other margins, and the code takes 240 characters. 694 edge pixels then change, by one color level at most.
- `scale` has to be on body as well. On html only (231 characters too), the ear cup is upside down, and its copy and the eyes are off the canvas. 10,613 pixels change.
- Without the reflection (200 characters), the right cup and one eye are missing, and 8,875 pixels change. With `left` (230 characters), the copy is off the canvas, and 8,911 pixels change.
- `scale` makes real ovals. With `margin:-55 82.5;border-width:15 7.5` in place of the margin and scale of p (241 characters), the radii are 7.5px both ways. The eyes are pills with straight sides, and 218 pixels change.
- `.15.3` needs no space: the second dot starts a new number. With a space, the same picture takes 232 characters.
- `font:5vw'` opens a font name that is never closed. With `font-size:5vw`, the same picture takes 235 characters. Without a font (221 characters), the cups are only 80px wide, the eyes are smaller and higher, and 6,248 pixels change.
- `6in` makes one corner rounder. With `5in 0` (231 characters too), it is 50px like the other two, and 1,046 pixels change.
- Without `border-top:0` (218 characters), a bar closes the headband at the bottom, and 12,547 pixels change.
- `>*` matches body, but not p. With `*` (230 characters), p has its own reflection too: there are four eyes, and 1,045 pixels change. With `body`, the same picture takes 233 characters.
- `35vw` is one character shorter than `140px`. With `140px`, the same picture takes 232 characters.
- `#FEC8` is two characters shorter than the opaque `#FFF6E4`. With that one (233 characters), 694 edge pixels change, by one color level at most.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 247 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 242 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the background is `#fff6e4`, and the one of the target is `#fef6e2`. The two are very close, but the whole background differs: 86,426 pixels in all. With `background:#FEF6E2`, 1,417 pixels still differ. All of them are on the edges of the shapes, less than 2px away from the line.

The page must have no doctype. With one, the margins without a unit are ignored, and 57,106 pixels change. Adding `px` is not enough: html and body no longer fill the height, the ear cups are only 100px high, and 6,418 pixels change. The CSS Battle judge gives the official code a 100% match.
