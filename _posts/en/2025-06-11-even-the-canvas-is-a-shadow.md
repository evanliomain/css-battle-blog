---
title: "Even the canvas is a shadow: three cards in 191 characters"
ref: 2025-06-11
permalink: /2025/06/11/even-the-canvas-is-a-shadow/
description: "How one list of three shadows, shared by five boxes, draws the background, the cards, the discs and the bars of the June 11, 2025 CSS Battle target."
target: /assets/targets/2025-06-11.png
target_url: https://cssbattle.dev/play/o5XdEViDmsXrAE0T80BY
colors: ["#eed9d9", "#66284a"]
player: evanliomain
chars: 191
score: 664.78
match: 100
code: |
   <p><p><p><style>&,p{color:EED9D9}*{box-shadow:inset 0 4in,-29mm 0,29mm 0;*{margin:80 160;color:66284A;border-radius:.6em;*{margin:-3 15 30;height:50;font:900%a;+*{margin:10;height:10;font:0"
---

The June 11 target shows three upright plum cards on a pale pink background. Their corners are rounded. Each card holds a disc and, below it, two thin bars, all in the color of the background. I draw everything with one list of three shadows, shared by all the boxes. The first shadow fills the box from the inside, the two others copy it to the left and to the right. Even the pink of the canvas is a shadow.

Use **Teaching colors** to see which box draws what, and **Wide view** to see the copies that land outside the canvas.

{% include animations/2025-06-11.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                          /* a line of text in body, nobody sees it */
<p><p><p>                       /* a disc and two bars */
<style>
&, p { color: EED9D9 }          /* html and the three p: pink */
* {                             /* every box */
  box-shadow:
    inset 0 4in,                /* fills the box */
    -29mm 0,                    /* a copy on the left */
    29mm 0;                     /* a copy on the right */
  * {                           /* body and the p */
    margin: 80 160;             /* body: 80 × 140px */
    color: 66284A;              /* plum, for body only */
    border-radius: .6em;        /* 9.6px on body */
    * {                         /* the three p */
      margin: -3 15 30;
      height: 50;               /* the first p: 50 × 50px */
      font: 900%a;              /* 144px, for the radius */
      + * {                     /* the second and third p */
        margin: 10;
        height: 10;             /* 60 × 10px */
        font: 0"                /* no radius */
```

## How it works

### 1. Five boxes, four nested rules

The browser adds html, head and body. The `<style>` tag ends up inside the last p. head and style are not displayed, so five boxes are left: html, body and three p.

Each `*` placed inside another one goes down one level:

- the first `*` matches everything, html included;
- the second one matches what is inside html, so body and the p;
- the third one matches what is inside body, so the three p;
- `+*` matches a p that comes after another one, so the second and the third.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 160 to 240 | 80 to 220 | 80 × 140px |
| first p | 175 to 225 | 95 to 145 | 50 × 50px |
| second p | 170 to 230 | 175 to 185 | 60 × 10px |
| third p | 170 to 230 | 195 to 205 | 60 × 10px |

### 2. A shadow in place of a background

`inset 0 4in` is an inner shadow, moved down by 4in, so 384px. It covers the box from the top, over 384px. No box here is that high: html, the highest, is 300px. The shadow fills them all.

No color is written in the shadows. A shadow with no color takes the text color of its box. So `color` is all it takes to paint:

- `&` is html: its shadow paints the whole canvas in pink;
- body gets the plum of the second rule;
- the p match that rule too, but also `p`, in the first rule. A tag name weighs more than `*`, so the p stay pink.

### 3. Two copies of each box

`-29mm 0` and `29mm 0` have no blur. They copy the shape of the box, rounded corners included, to the left and to the right. 29mm is 29 × 96 / 25.4, or 109.61px.

body becomes three cards. The first p becomes three discs, and each of the two others becomes three bars. The p are painted after body, so their copies land on top of the copies of body. The copies of html start at the edges of the canvas and go outwards: they are never seen.

### 4. A line of text to push the disc down

The code starts with a no-break space. The browser does not drop it, as it does with a plain space: it is a character, placed in body before the first p. It is invisible, but it opens a line of text. In my Chrome, that line is 18px high.

The disc starts below that line. Its margin of -3px moves it up a little: 80 + 18 − 3 = 95. That is where the disc starts on the target.

Without the no-break space, there is no line, and nothing between the top of body and the margin of the p. The -3px then go through body: body starts at y = 77, and so does the disc.

### 5. A disc, then square bars

All the boxes inside html have a radius of `.6em`, a size that follows the font:

- body has the default font, 16px: 9.6px, a rounded corner;
- on the first p, `900%` gives a font of 144px, so a radius of 86.4px. That is more than half of its 50px, and the square becomes a disc;
- on the two bars, `font:0"` gives a font of 0. The radius is 0 too, and the ends are square.

No p holds any visible text, so the size of the font changes nothing else.

### 6. The gaps

Margins that touch do not add up: the larger one wins. Between the disc and the first bar, there is 30px on one side and 10px on the other. The gap is 30px, and the bar starts at 145 + 30 = 175. Between the two bars, 10px and 10px give 10px.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| cards | 50 to 130, 160 to 240, 270 to 350 | 80 to 220 | 80 × 140px each |
| discs | 65 to 115, 175 to 225, 285 to 335 | 95 to 145 | 50 × 50px each |
| bars | 60 to 120, 170 to 230, 280 to 340 | 175 to 185, 195 to 205 | 60 × 10px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The inner shadow replaces the backgrounds. With `background:currentColor` in its place, the code takes 203 characters, and only 74 pixels change, on the round edges and at the corners of the bars.
- `4in` has to be more than 300px. With `3in` (191 characters too), the shadow stops at 288px: the last 12 rows of the canvas stay white, which is 4,800 pixels.
- `29mm` is one character shorter than `110px`, and it is written twice. With `110px`, the code takes 193 characters, and 1,166 pixels change, because the copies move by 0.39px.
- The no-break space is one character. Without it (190 characters), 10,736 pixels change.
- The `-3` puts the disc at the right height. With `0` (190 characters), the disc and the bars are 3px lower, and 3,614 pixels change.
- `font:0"` squares the bars. Without it and the `;` before it (183 characters), the ends of the bars are round, and 286 pixels change. With `border-radius:0` in its place, the same picture takes 199 characters.
- `font` needs a font family. In `font:0"`, a quote that is never closed is enough: it is an empty name. With `font:0 a`, the same picture takes 192 characters. After a `%`, the name can follow with no space: with `900% a`, it is 192 characters too.
- The rules are nested. With `*{`, `* *{`, `p{` and `p+p{` written side by side, the same picture takes 194 characters.
- The colors have no `#`: quirks mode accepts that in `color`. With both `#`, the same picture takes 193 characters.
- The margins and the heights have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 207 characters.
- Nothing is closed at the end. With the quote, the four braces and `</style>`, the same picture takes 204 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,339 pixels differ from the target. All of them touch the edge of a shape. 560 are on the straight left and right edges of the side cards and of their bars: the copies are at 109.61px, and the target has them at 110px. With `110px`, all the straight edges are identical, and 757 pixels still differ, all on the round edges.

The page must have no doctype. With one, the colors without `#` and the sizes without a unit are ignored, and the whole canvas changes. Adding `#` and `px` is not enough: html stops at y = 285, body is only 125px high, and 9,724 pixels change. The CSS Battle judge gives the official code a 100% match.
