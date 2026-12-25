---
title: "A dash out of sight, a gap that hides: four orange blocks and two squares in 107 characters"
ref: 2025-01-28
permalink: /2025/01/28/a-dash-out-of-sight-a-gap-that-hides/
description: "How one dashed border with a variable inside, on html and on body, draws the blocks and the squares of the January 28, 2025 CSS Battle target."
target: /assets/targets/2025-01-28.png
target_url: https://cssbattle.dev/play/8Gjx84Dtq5yoT1zgbptT
colors: ["#2d3464", "#d08825", "#fade8b"]
player: h_blierzt
chars: 107
score: 744.26
match: 100
code: |
  <stylE>*{margin:0-29;border:var(--b,90q#D08825)dashed;background:#2D3464;*{margin:0-186 0-56;--b:69q#FADE8B
---

The January 28 target shows four orange blocks in the corners of a navy background. In the middle row, there are two pale yellow squares: one against the left edge, the other a little right of the center. H_Bliertz draws all of it with one dashed border, on html and on body. A variable changes its thickness and its color. body has a third dash that nobody sees, and the gap before it hides a piece of orange.

Use **Teaching colors** to tell the borders apart, and **Wide view** to see the third dash.

{% include animations/2025-01-28.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                                    /* html and body */
  margin: 0 -29;                       /* html: 458px wide */
  border: var(--b, 90q#D08825) dashed; /* html: 85px, orange */
  background: #2D3464;                 /* the canvas, and the box of body */
  * {                                  /* body */
    margin: 0 -186 0 -56;              /* 530px wide */
    --b: 69q#FADE8B                    /* body: 65px, pale yellow */
```

## How it works

### 1. Two boxes, wider than the canvas

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it. The first `*` matches both. The nested `*` only matches what is inside html, so its rule goes to body.

Negative margins make a box wider:

- html has 400 + 2 × 29 = 458px. It goes 29px past the canvas on each side.
- Between the side borders of html, 288px are left. body gets 288 + 56 + 186 = 530px. It starts right at the left edge of the canvas, and goes 130px past the right one.

| | x | y | size |
| --- | --- | --- | --- |
| html | -29 to 429 | 0 to 300 | 458 × 300px |
| inside of html | 56 to 344 | 85 to 215 | 288 × 130px |
| body | 0 to 530 | 85 to 215 | 530 × 130px |

### 2. One border, two values

`var(--b,90q#D08825)` reads the variable `--b`, or what follows the comma when it does not exist. The thickness and the color travel together:

- html has no `--b`. Its border is `90q#D08825 dashed`.
- body has one. Its border is `69q#FADE8B dashed`.

`q` is a quarter of a millimeter. 90q are 85.04px and 69q are 65.2px. Chrome rounds the thickness of a border down to a whole pixel: 85px and 65px.

### 3. html: four blocks, and two sides in the way

CSS does not say how long a dash is: the browser decides. In my Chrome, a dash is twice as long as the border is thick. For html, that is 170px.

The top border is 458px long. It gets one dash at each end, and a gap of 458 − 2 × 170 = 118px, from x = 141 to x = 259. The bottom border is the same. These are the four blocks, cut by the edges of the canvas.

The left and right borders are 300px long. There is no room for two dashes of 170px, and Chrome paints them solid. In the middle row, they show 56px of orange on each side of the canvas. The target has none there: body has to hide them.

### 4. body: two borders that touch

body has no content, so there is nothing between its top and bottom borders. Each one is 65px thick. Together, they make a row of 130px, exactly what is left between the borders of html: 85 + 65 + 65 + 85 = 300px, the height of the canvas.

The dashes are 2 × 65 = 130px long. They are at the same place in both borders, one right above the other. Two dashes of 130 × 65px make a square of 130 × 130px.

### 5. Three dashes and two gaps

Along the 530px of body, my Chrome puts three dashes, and shares the rest between two gaps: (530 − 3 × 130) / 2 = 70px.

| | x | |
| --- | --- | --- |
| first dash | 0 to 130 | the left square |
| gap | 130 to 200 | navy |
| second dash | 200 to 330 | the other square |
| gap | 330 to 400 | navy, over the orange |
| third dash | 400 to 530 | off the canvas |

The left and right borders of body are 130px long, just one dash. They are solid. The left one is inside the first square, and the right one is off the canvas.

### 6. The gap that hides

The background is on `*`, so html and body both have it. The one of html goes to the whole canvas. body paints its own in its box, borders included, so it shows in the gaps of the dashes.

This matters on the right. The side of html goes from x = 344 to x = 429, and body covers it with navy. With a see-through body, 7,280 pixels turn orange: 56 × 130px. On the left, the first square does the job.

This is also why body is so wide. With `margin:0 14 0-56`, it is 330px wide, with two dashes and one gap of 70px. The two squares are exactly the same. But body stops at x = 330, and the same 7,280 pixels turn orange. The third dash is never seen, but it lets the second gap reach the edge of the canvas.

### 7. Against the target

| | render | target |
| --- | --- | --- |
| blocks, in x | 0 to 141, 259 to 400 | 0 to 141, 259 to 400 |
| blocks, in y | 0 to 85, 215 to 300 | 0 to 85, 215 to 300 |
| squares, in x | 0 to 130, 200 to 330 | 0 to 130, 200 to 330 |
| squares, in y | 85 to 215 | 85 to 215 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids a second border. With `border:90q dashed#D08825` for html and `border:69q dashed#FADE8B` for body, the same picture takes 109 characters.
- The fallback saves a declaration. With `--b:90q#D08825` on the first `*` and `var(--b)`, the same picture takes 111 characters.
- `dashed` stays outside the variable, because both boxes need it. Written in both values, the same picture takes 115 characters.
- `dashed` comes after the parenthesis, so it needs no space. With `dashed var(--b,90q#D08825)`, the same picture takes 108 characters.
- With `solid` (106 characters), the gaps are filled. All the navy is gone, and 38,260 pixels change.
- The -186 is there for the second gap. With `margin:0-56` on body (101 characters), body is only 400px wide. Its three dashes all fit in the canvas, with gaps of 5px, and 18,200 pixels change.
- The width of body is precise. With `0-187 0-56` (107 characters too), it is 531px wide, the gaps are 70.5px, and 260 pixels change along the edges of the second square.
- The -29 places the blocks. With `margin:0` (104 characters), html is 400px wide, its dashes are only 160px long with a gap of 80px, and body starts at x = 29. 17,770 pixels change.
- The background has to be on both boxes. In the rule of body only (107 characters too), it goes to the canvas and body paints nothing in its box. The 7,280 orange pixels come back.
- `90q` and `69q` are each one character shorter than `85px` and `65px`. Each of these gives the same picture in 108 characters.
- `*{` for body is three characters shorter than `body{`, which gives the same picture in 110 characters. With `}* *{` after the first rule, the same picture takes 109 characters.
- The minus sign separates two values: `0-29`, `0-186` and `0-56`. With a space in any one of them, the same picture takes 108 characters.
- No space before a `#` either: `90q#D08825` and `69q#FADE8B`. With one in either of them, the same picture takes 108 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, a space is needed again before each minus sign, and the same picture takes 116 characters.
- The capital `E` of `<stylE>` saves nothing. Upper and lower case are the same in a tag name, and `<style>` gives the same picture in 107 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 117 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target. body goes past the canvas on the right, so the page can scroll sideways, by 130px.

The page must have no doctype. With one, the margins without a unit are ignored: html is 400px wide, body gets back its default margin of 8px and is only 214px wide, and 42,460 pixels change. With `px` on the margins, the picture is the same again, even with a doctype. The heights don't need quirks mode here: they are only borders, and the borders add up to 300px. The CSS Battle judge gives the official code a 100% match.
