---
title: "An hr standing up: twelve discs and three squares in 133 characters"
ref: 2025-06-30
permalink: /2025/06/30/an-hr-standing-up/
description: "How two dotted borders and a dashed one, on html, body and an hr 200px tall, draw the discs and the squares of the June 30, 2025 CSS Battle target."
target: /assets/targets/2025-06-30.png
target_url: https://cssbattle.dev/play/MDtNGE9Sev1z7Xa6QL0s
colors: ["#fade8b", "#d24444", "#556d7f"]
player: levito
chars: 133
score: 712.6
match: 100
code: |
  <hr size=152><style>*{margin:50 45;border:53q dotted;color:D24444;background:#FADE8B;*{margin:-50 15;color:556D7F;*{border:27q dashed
---

The June 30 target shows three identical rows on a pale yellow background: a red disc, a blue-gray disc, a blue-gray square, a blue-gray disc and a red disc. Veit Lehmann draws everything with borders, on three boxes placed one inside the other. html and body have the same dotted border, which makes the discs. The squares come from an hr, a line that is normally lying flat. Here it is 50px wide and 200px tall, and its dashed left and right borders touch.

Use **Teaching colors** to tell the three boxes apart, and to see the two halves of each square.

{% include animations/2025-06-30.html lang=page.lang %}

## The code, spaced out

```css
<hr size=152>                   /* 150px of height, without the borders */
<style>
* {                             /* html */
  margin: 50 45;                /* 310 × 200px */
  border: 53q dotted;           /* 50px dots, on html and body */
  color: D24444;                /* red, also for the border */
  background: #FADE8B;          /* the canvas, and the color that hides */
  * {                           /* body and hr */
    margin: -50 15;             /* goes over the border of the parent */
    color: 556D7F;              /* blue-gray, also for the borders */
    * {                         /* hr */
      border: 27q dashed        /* 25px dashes, 50px long */
```

## How it works

### 1. Three boxes, three levels

The browser adds html, head and body. An hr can't contain anything, so the `<style>` tag ends up next to it, in body. head and style are not displayed. That leaves three boxes, one inside the other: html, body and hr.

The rules are nested, and each `*` goes one level deeper:

- the first `*` matches everything;
- the second one matches everything inside another element, so body and hr;
- the third one starts one level lower, at hr.

When two rules set the same property, the last one wins here. So body keeps the dotted border of the first rule, but not its margins or its color.

| | x | y | size | border |
| --- | --- | --- | --- | --- |
| html | 45 to 355 | 50 to 250 | 310 × 200px | 50px, dotted |
| body | 110 to 290 | 50 to 250 | 180 × 200px | 50px, dotted |
| hr | 175 to 225 | 50 to 250 | 50 × 200px | 25px, dashed |

### 2. html: ten dots

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 50 = 200px. Its width is 400 − 2 × 45 = 310px.

1q is a quarter of a millimeter, about 0.945px. `53q` is 50.08px, and my Chrome rounds this border down to 50px. A dot is as wide as the border is thick, so each one is a 50px disc.

With the border of html alone, I count ten dots: four at the top, four at the bottom, and one in the middle of each side. On the sides, the gaps are (200 − 3 × 50) / 2 = 25px, and those are the gaps between the rows.

### 3. body: six dots over the first ones

Inside the borders of html, 210 × 100px are left. body has a margin of 15px on the sides, so it is 210 − 2 × 15 = 180px wide. At the top and bottom, its margin is -50px, exactly the thickness of the border of html. body climbs over that border and gets back to 100 + 2 × 50 = 200px, the same height as html.

It has the same border and the same height, so its dots sit in the same three rows. Between the two corner dots, 80px are left at the top and bottom, and Chrome puts no dot there. body has six dots, in two columns.

### 4. The background of body hides four dots

All the boxes have the same background. The one of html goes to the whole canvas. The one of body covers the rectangle from x = 110 to x = 290, on top of html.

The two middle dots of html, at the top and at the bottom, are inside that rectangle: they go from x = 131 to x = 182 and from x = 218 to x = 269. All four are hidden. With a see-through body, they show up between the discs and the squares, and 3,794 pixels change.

Six dots of html are left: the two red columns.

### 5. hr: a line with no inside

`size` is the old HTML attribute for the thickness of an hr. The browser takes 2px off: `size=152` gives a height of 150px. The borders come on top of that: 150 + 2 × 25 = 200px.

hr has the same margins as body. Inside the borders of body, 80px of width are left, so hr is 80 − 2 × 15 = 50px wide. And the -50px take it up over the border of body, to y = 50.

`27q` is 25.51px, painted as 25px. The left border and the right border take 2 × 25 = 50px: the whole width of hr. The content is 0px wide, so the two borders touch.

A dash is twice as long as it is thick here: 50px along the side, for 25px of thickness. Each side has three of them, with 25px gaps. The dashes on the left are level with the ones on the right, and each pair makes a 50 × 50px square.

### 6. The borders take the color of the text

No border has a color in the code. A border without a color takes the value of `color`. html has `D24444`, body and hr have `556D7F`.

These two colors have no `#`. In quirks mode, `color` accepts that. `background` does not, so `#FADE8B` keeps its `#`.

On the target, I measure:

| | x | color |
| --- | --- | --- |
| discs of html | 45 to 95, 305 to 355 | `#d24444` |
| discs of body | 110 to 160, 240 to 290 | `#556d7f` |
| squares of hr | 175 to 225 | `#556d7f` |

The three rows go from y = 50 to 100, from 125 to 175 and from 200 to 250.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `color` gives its color to the borders. With the three colors written in the borders (`dotted#D24444`, `border-color:#556D7F` and `dashed#556D7F`), the same picture takes 142 characters.
- `color` needs no `#` in quirks mode. With both of them, the same picture takes 135 characters. For the background, it is needed: without it (132 characters), the background is ignored, the page is white, the four hidden dots show up, and 90,048 pixels change.
- `size=152` sets the height right in the tag. With `height:150` in the last rule, the same picture takes 135 characters. With a `<p>` and that height, it takes 134.
- Without any height (124 characters), hr is only 50px tall. One square is left, and 5,000 pixels change: the two others.
- `53q` is one character shorter than `50px`, and `27q` one shorter than `25px`. Each of these gives the same picture in 134 characters.
- With `solid` in place of `dashed` (132 characters), hr is a full bar, and 2,500 pixels change: the two gaps between the squares.
- The rules are nested. Written side by side, with `* *{` and `* * *{`, the same picture takes 139 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 141 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 144 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,068 pixels differ from the target. All of them are on the edges of the twelve discs, less than 1px away from the circle. The three squares are identical.

The page must have no doctype. With one, the margins without a unit and the colors without a `#` are ignored, and 64,153 pixels change. With a doctype, `px` on the margins and a `#` on the colors, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
