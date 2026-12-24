---
title: "Four boxes, five squares: a cross in 129 characters"
ref: 2026-02-01
permalink: /2026/02/01/four-boxes-five-squares/
description: "How two empty images, two empty paragraphs and the space between them draw the February 1, 2026 CSS Battle target."
target: /assets/targets/2026-02-01.png
target_url: https://cssbattle.dev/play/LxRezYDIoEbdKZ1KCZsm
colors: ["#fade8b", "#000000", "#df9473"]
player: nicktheromaniancoder
chars: 129
score: 716.98
match: 100
code: |
  <img><img><p><p><style>&{background:#FADE8B;* *{border:11q solid;margin:92-2 0 62;padding:40}p{background:#A045;margin:-47%37%241
---

The February 1 target shows a cross made of five squares with thick black outlines, on a pale yellow background. The top and bottom squares are salmon, the other three are yellow like the background. Nick draws it with four boxes only: two empty images and two empty paragraphs. The fifth square, in the middle, is the space left between them.

With **Teaching colors**, the borders of the images and those of the paragraphs have different colors. **Wide view** shows the second paragraph going above the canvas before it comes down.

{% include animations/2026-02-01.html lang=page.lang %}

## The code, spaced out

```css
<img><img><p><p>
<style>
& {                        /* html */
  background: #FADE8B;     /* the whole canvas */
  * * {                    /* the images and the paragraphs */
    border: 11q solid;     /* 10px, black */
    margin: 92 -2 0 62;    /* for the images */
    padding: 40            /* an 80px square without content */
  }
  p {
    background: #A045;     /* red at 33%: salmon on the yellow */
    margin: -47% 37% 241   /* top, sides, bottom */
```

## How it works

### 1. Four boxes in body

`<img>` has no content and no closing tag. The second `<p>` closes the first one. So body has four children: two images, then two paragraphs. The `<style>` tag is inside the second paragraph, and it is not displayed.

`&`, at the top level, is html. Its background covers the whole canvas. `* *`, inside it, reads as `& * *`: any element inside another element, itself inside html. head and body are only inside html, so the rule leaves them alone. body keeps its default margin of 8px.

`& * *` weighs nothing. `& p` weighs one tag, so it wins for the margin of the paragraphs. The order of the two rules does not matter: with the `p` rule first, the code has the same length and gives the same picture.

### 2. 100px without any content

The images have no source, and their content measures 0 × 0. The padding of 40px on each side makes a square of 80px. `11q` is 10.4px, and the browser rounds a border down to a whole number of pixels: 10. The box is 80 + 10 + 10 = 100px wide and tall.

No color is given for the border, so it takes the color of the text: black.

### 3. Two images on one line

The images follow each other like two letters, and there is no space between the tags.

- The first one starts at x = 8 + 62 = 70, and at y = 8 + 92 = 100.
- It ends at x = 170. Its right margin of -2 and the left margin of the second one leave -2 + 62 = 60px.
- The second one goes from x = 230 to 330.

The line stops at y = 200, right at the bottom of the images. This comes from the page having no doctype. In my Chrome, with a doctype and `px` on the lengths that need it, the line keeps some room for the bottom of the letters, and what follows starts at y = 204.

### 4. A paragraph 100px wide

A paragraph normally takes the whole width of body, 384px. The side margins are percentages of this width: 37% is 142.1px on each side. They leave 99.8px. The padding and the borders already take 100px, so no width is left for the content. The box is 100px wide, and it starts at x = 8 + 142.1 = 150.1.

It has no text, so its height is 100px as well.

### 5. Up, then down

A margin in percent uses the width of body, even at the top. -47% of 384 is -180.5px.

- Without a top margin, the first paragraph would start below the images, at y = 200. It starts at 200 - 180.5 = 19.5, painted at 20.
- Between the two paragraphs, the bottom margin of the first one and the top margin of the second one become a single one: 241 - 180.5 = 60.5px. The second paragraph starts at 19.5 + 100 + 60.5, just above 180.

Below the second paragraph, the 241px are there too. The page is 521px tall, and the canvas only shows the first 300.

### 6. The middle square

The four boxes leave a square of 60 × 60px between them, from x = 170 to 230 and from y = 120 to 180. The images lend it their inner borders on the left and on the right. The paragraphs lend it the bottom border of the first one and the top border of the second one.

Next to it, each image overlaps each paragraph on 20 × 20px. In each of these four corners, 10px are covered by the side border of the paragraph, and the other 10px by the border of the image. The corner is all black.

### 7. The salmon

`#A045` has four digits: it is `#AA0044` with an opacity of `55`, which is 33%. Over the yellow, it gives `#df9473`.

The paragraphs are blocks, and the images are inline. The browser paints the backgrounds and the borders of blocks first, then inline content, even when it comes earlier in the code. So the images are in front, and the red never covers their black lines. To check, I put the paragraphs in front, with `position:relative`: 400 pixels of the images' borders turn dark brown, 100 in each corner.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes.

- One rule gives the four boxes their size and their border. With `img,p` instead of `* *`, in a rule of its own after the one of html, the same picture takes 131 characters.
- The second `*` is needed. With only one (127 characters), body also gets the border, the padding and the margins, and 31,472 pixels change.
- `padding:40` gives the width and the height at once. `width:80;height:80` takes 137 characters. The images then have a content of 80 × 80px, my Chrome draws a thin gray line around it, and 632 pixels change.
- `11q` is one character shorter than `10px`.
- `-2` has the same length as a space and a `0`. With `92 0 0 62`, the second image is 2px too far to the right, and 640 pixels change.
- `-47%` has the same length as `-180`, but the `%` needs no space after it. `-180 37%240` gives the same picture with 130 characters. So does `-47%142 241`.
- `241` makes up for the half pixel of `-47%`. With `240`, the length is the same, but the bottom square is one pixel too high, and 320 pixels change.
- `#A045` is 2 characters shorter than `#DF9473`, which gives the same picture.
- Without a color, the border is black. `solid#000` takes 133 characters.
- A minus sign needs no space before it. With `92 -2`, the same picture takes 130 characters.
- Without a doctype, margins and paddings need no unit. With `92px -2px 0 62px`, `40px` and `241px`, the same picture takes 140 characters.
- The paragraphs are not closed. With `<p></p><p></p>`, the same picture takes 137 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 139 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the edges are in the exact place. Only the salmon is not quite the same: `#df9473` in my render, `#de9473` in the target. It is one level of red, on the 12,400 salmon pixels.

The page is taller than the canvas. If your browser shows a scroll bar that takes some width, the percentages change: with a 15px bar, the two salmon squares move 5px to the left, the top one goes 7px down and the bottom one 14px down. The images do not move. The CSS Battle judge gives the official code a 100% match.
