---
title: "A gap on html, none on body: five gray rectangles in 95 characters"
ref: 2025-10-29
permalink: /2025/10/29/a-gap-on-html-none-on-body/
description: "How one thick dashed border, with gaps on html and none on body, draws the five gray rectangles of the October 29, 2025 CSS Battle target."
target: /assets/targets/2025-10-29.png
target_url: https://cssbattle.dev/play/vfpXSL1MXAQjK5o4cXRa
colors: ["#4763b1", "#d9d9d9"]
player: h_blierzt
chars: 95
score: 761.74
match: 100
code: |
  <stylE>*{border:dashed 30vw#4763B1;margin:0-370;*{background:#CCCB;margin:-142 299;scale:.66.29
---

The October 29 target shows five light gray rectangles on blue: one at the top, one at the bottom, one on the left, one on the right, and a small one in the center. H_Bliertz does it the other way around: the gray is the canvas, and all the blue is border. html and body share one very thick dashed border. On html, it has gaps. On body, which is much smaller, it has none.

Use **Teaching colors** to tell html from body, and **Wide view** to see how far html goes past the canvas.

{% include animations/2025-10-29.html lang=page.lang %}

## The code, spaced out

```css
<stylE>                            /* ends up in head */
* {                                /* html and body */
  border: dashed 30vw#4763B1;      /* 120px, dashes of 240px */
  margin: 0-370;                   /* html: 1140 × 300px */
  * {                              /* body */
    background: #CCCB;             /* goes to the canvas */
    margin: -142 299;              /* 302 × 344px */
    scale: .66.29                  /* 199.3 × 99.8px on screen */
```

## How it works

### 1. Two boxes, one border

The page has no visible tag. The `<style>` ends up in head, which is not displayed. Only html and body are left.

The outer `*` matches both, so both get the border. `30vw` is 30% of the 400px of the canvas: 120px. The nested `*` matches what is inside another element: body, but not html. It gives body its own margin, a background and a `scale`.

### 2. The gray is the canvas

html has no background. In that case, the one of body goes to the whole canvas, and body no longer paints it in its own box.

`#CCCB` is short for `#CCCCCCBB`: a light gray, 73% opaque. It is painted once, over the white of the page. The result is an opaque light gray, `#d9d9d9` on the target.

### 3. html: four dashes, three gaps

The margins of -370px add up on both sides: html is 400 + 2 × 370 = 1140px wide, from x = -370 to x = 770. The page has no doctype, so it is in quirks mode, and html fills the 300px of the height.

In my Chrome, the dashes of a 120px border are 240px long, twice the thickness. Over 1140px, there are four of them. The 180px that are left make three gaps of 60px. I measured them by moving html sideways:

| | x |
| --- | --- |
| first dash | -370 to -130 |
| gap | -130 to -70 |
| second dash | -70 to 170 |
| gap | 170 to 230 |
| third dash | 230 to 470 |
| gap | 470 to 530 |
| fourth dash | 530 to 770 |

Only the middle gap is on the canvas. The top and the bottom borders both have it: these are the top and bottom rectangles.

Between the two borders, 300 − 2 × 120 = 60px are left, from y = 120 to y = 180. The left and right borders of html are off the canvas, so the canvas shows there from edge to edge. body will cut this band in two.

### 4. body: no gap at all

html has 900 × 60px left inside its borders. For body:

- the width is 900 − 2 × 299 = 302px;
- in quirks mode, body fills the height of html, and its negative margins add up: 60 + 2 × 142 = 344px.

body has the same dashed border, but its sides are too short for a gap. In my tests with a 120px border, a side of 480px is solid, and the gap appears at 481px. So the border of body looks like a solid one. Inside it, a slot of 62 × 104px is left.

### 5. The scale puts it at the right size

`.66.29` is two numbers: a number can't have two dots, so the second dot starts a new one. body shrinks around its center, which is the center of the canvas, (200, 150).

| | before | after | x | y |
| --- | --- | --- | --- | --- |
| body | 302 × 344px | 199.3 × 99.8px | 100.3 to 299.7 | 100.1 to 199.9 |
| slot | 62 × 104px | 40.9 × 30.2px | 179.5 to 220.5 | 134.9 to 165.1 |

The slot was taller than it was wide. It is now a small flat rectangle.

### 6. Five views of the same canvas

body is painted over html, in the same blue. It covers the center of the horizontal band, and the ends of the two gaps. The canvas shows in five places. On the target, I measure:

| | what it is | x | y | size |
| --- | --- | --- | --- | --- |
| top | a gap of html | 170 to 230 | 0 to 100 | 60 × 100px |
| bottom | a gap of html | 170 to 230 | 200 to 300 | 60 × 100px |
| left | the inside of html | 0 to 100 | 120 to 180 | 100 × 60px |
| right | the inside of html | 300 to 400 | 120 to 180 | 100 × 60px |
| center | the inside of body | 180 to 220 | 135 to 165 | 40 × 30px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border, written once, makes all the blue. The gray needs no shape: it is what the border leaves.
- `dashed` only matters on html. With `solid` (94 characters), the top and bottom rectangles are filled, and 12,775 pixels change: these 12,000 pixels, and some more on the edges of body.
- The -370 sets the number of dashes. With `0-300` (95 characters too), html is 1000px wide: it has three dashes and two gaps of 140px, with a dash in the center. 56,760 pixels change.
- Without this margin (82 characters), html is only 400px wide, its border is solid, and body lands off the canvas. 32,640 pixels change.
- Without the `scale` (82 characters), body is higher than the canvas, and 23,000 pixels change.
- Both values of `scale` count. With `.66` alone (92 characters), body is 227px high, and 9,972 pixels change. With `.66.3` (94 characters), it is 103.2px high instead of 99.8px, and 612 pixels change.
- The -142 makes body and its slot higher at the same time. With `0 299` (92 characters), body has no height left inside its borders, html grows to 480px, and 48,856 pixels change.
- `#CCCB` gives the gray in 5 characters. `#D9D9D9` takes 7, for a code of 97 characters. The three-digit `#CCC` (94 characters) is darker, and 25,380 pixels change.
- The background is in the nested rule. In the outer one, the code is just as long, but html has a background too. body then paints its own: a second see-through layer makes the center rectangle darker, and 1,460 pixels change.
- `30vw` is one character shorter than `120px`, which gives the same picture in 96 characters.
- `.66.29` and `0-370` need no space. With one in either of them, the same picture takes 96 characters. The same goes for a space before the `#` of the border.
- The rules are nested. With `}* *{` for body, the same picture takes 97 characters. With `}body{`, it takes 98.
- No unit in the margins: quirks mode reads them as pixels. With `px`, the same picture takes 101 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 105 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the gray comes out as `#dadada`, one level out of 255 away from the target, on the 25,200 pixels of the five rectangles. With `#D9D9D9` in the code, only 330 pixels differ. They are all in four columns of pixels, on the left and right edges of body and of its slot, which are less than half a pixel away from the ones of the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 61,420 pixels change. Adding `px` is not enough: html and body no longer fill the height, and 38,010 pixels change. With `height:60px` for html and `height:104px` for body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
