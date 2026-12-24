---
title: "Two square dashes under body: two brackets and four bars in 127 characters"
ref: 2026-01-19
permalink: /2026/01/19/two-square-dashes-under-body/
description: "How a very thick dashed border and the four corners of a border image draw the January 19, 2026 CSS Battle target."
target: /assets/targets/2026-01-19.png
target_url: https://cssbattle.dev/play/bCMIdSPnf1z5Gl8Cuq7z
colors: ["#de9473", "#f9eaf1", "#394257"]
player: pindaros
chars: 127
score: 719.23
match: 100
code: |
  <style>*{background:#DE9473}&{margin:80 10;border:75q dashed#F9EAF1;*{border-image:conic-gradient(#394257)50%/32%25%;margin:-40
---

The January 19 target shows two pale pink brackets that face each other on a salmon background. Each one holds two blue-gray bars. Pindaros draws a very thick dashed border on html, and only two dashes fit: two squares. body covers their inner part with the color of the background, and the squares become brackets. The four bars are the corners of a border image on body.

Turn on **Teaching colors** to see the background of body, which has the same color as the canvas.

{% include animations/2026-01-19.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  background: #DE9473;
}
& {                              /* html */
  margin: 80 10;
  border: 75q dashed #F9EAF1;    /* two dashes of 140 × 140px */
  * {                            /* body */
    border-image:
      conic-gradient(#394257)    /* an image with a single color */
      50%                        /* cut into four corners */
      / 32% 25%;                 /* corners 25% wide, 32% high */
    margin: -40;                 /* 40px more on each side */
  }
}
```

## How it works

### 1. Three rules, two elements

`*` reaches html and body. `&`, outside any other rule, is html. The nested `*` means "an element inside html": it matches body, but not html.

The `*` rules also reach head and style, but these are not displayed.

### 2. A border that fills html

The canvas is 400 × 300px. With margins of 80px and 10px, the box of html goes from x = 10 to 390 and from y = 80 to 220: 380 × 140px.

`75q` is 70.87px, and Chrome uses 70px for the border. The top and bottom borders take 70 + 70 = 140px, the whole height. The inside of html is 240px wide and 0px high: a line at y = 150.

### 3. Two square dashes

In my Chrome, a dash is twice as long as the border is thick, when there is enough room. With a border of 40px, I measure dashes of 80px. With 70px, they are 140px long.

The top side is 380px wide. A side starts and ends with a dash, and 380 − 2 × 140 = 100. A third dash doesn't fit in 100px, so the middle stays empty. The bottom side is the same, right below.

The left and right sides are 140px high, the length of one dash, and I see no gap in them. So the border gives two full squares of 140 × 140px, with a gap of 100px.

### 4. body covers the inner part

body starts from the line inside html. Its margin of -40 makes it 40px larger on each side: 240 + 80 = 320px wide, and 0 + 80 = 80px high. It goes from x = 40 to 360 and from y = 110 to 190.

There is no doctype, so the page is in quirks mode. That is why body fills the height of html, and why `80 10` and `-40` work without a unit.

The background of html goes to the whole canvas, under the border. The one of body stays in its box, in front of the border of html. It hides 110 × 80px of each square. What is left is a bracket, 30px thick.

### 5. A border image without a border

body has no border. But `border-image` has its own widths, after the `/`, and Chrome paints the image with them. Without `/32%25%`, the width is the one of the border, 0, and the bars are gone.

The image is a gradient with a single color. It is as large as the box of body, 320 × 80px.

### 6. Only the corners

`50%` cuts the image at 50% from each side. The four corners take 160 × 40px each, so the whole image. Nothing is left for the edges or for the middle.

With `40%`, the edges are painted too, and 12,800 more pixels are blue-gray.

### 7. From corners to bars

`32%25%` is the size of the border image: first the top and bottom, then the left and right. The percentages use the box of body:

- 25% of 320px is 80px: the width of a bar.
- 32% of 80px is 25.6px: its height. Chrome paints 25px.

Each corner of the image is resized to 80 × 25px, in its corner of body. The salmon background of body shows between them.

| Shape | On the target |
| --- | --- |
| Left bracket | x = 10 to 150, y = 80 to 220, 30px thick, open to the right |
| Right bracket | x = 250 to 390, y = 80 to 220, 30px thick, open to the left |
| Left bars | x = 40 to 120, y = 110 to 135 and 165 to 190 |
| Right bars | x = 280 to 360, y = 110 to 135 and 165 to 190 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `background` in `*` serves html and body. Written once in each of the other two rules instead, the same picture takes 144 characters.
- The background of body is needed. With the background on html only (125 characters), 9,600 pixels change: the squares are whole behind the bars.
- `dashed` makes the gap in the middle. With `solid` (126 characters), 6,000 pixels change: the brackets are joined at the top and at the bottom.
- `75q` is one character shorter than `70px`. With `70px`, the same picture takes 128 characters.
- A gradient with a single color is enough. With `#394257 0 0`, which gives it two stops, the same picture takes 131 characters.
- `32%` is rounded to the right size. With `31.25%`, which is exactly 25px, the same picture takes 130 characters. With `31%` or `33%`, a bar is 24px or 26px high.
- After a `%`, no space is needed. With `32% 25%`, the same picture takes 128 characters.
- No unit in the margins. With `80px 10px` and `-40px`, the same picture takes 133 characters.
- `&` is shorter than `html`, and `*` is shorter than `body`. With either name, the same picture takes 130 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 137 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: no pixel differs.

The page must have no doctype. With one, and with the units written, body has a height of 0. 17,600 pixels change: the two squares are whole, and the bars are gone. The CSS Battle judge gives the official code a 100% match.
