---
title: "Smaller box, wider band: a stepped cross in 111 characters"
ref: 2024-10-24
permalink: /2024/10/24/smaller-box-wider-band/
description: "How the four corners of one border-image, painted on html and then on a zoomed body, draw the stepped cross of the October 24, 2024 CSS Battle target."
target: /assets/targets/2024-10-24.png
target_url: https://cssbattle.dev/play/eqm6iJjO6KGCtiDfItnT
colors: ["#f3ac3d", "#434b92"]
player: jrojko
chars: 111
score: 738.87
match: 100
code: |
  <style>*{margin:-50 0;background:#F3AC3D;border-image:conic-gradient(#434B92 0 0)50%/186q;*{margin:405;zoom:.26
---

The October 24 target shows an orange-yellow cross on a dark blue background. It touches the four edges of the canvas, and it gets wider toward the center, step by step. Juraj Rojko gives html and body the same yellow background and the same four blue corners. What is left between the corners is a cross. On body, `zoom:.26` makes the corners shrink much more than the box, so the smaller box has the wider cross.

Use **Teaching colors** to tell html and body apart, and **Wide view** to see the parts of html above and below the canvas.

{% include animations/2024-10-24.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: -50 0;                /* html: 400 × 400px */
  background: #F3AC3D;          /* yellow: what the corners leave */
  border-image:
    conic-gradient(
      #434B92 0 0               /* one plain color */
    )
    50%                         /* slice: only the corners are left */
    /186q;                      /* 175.7px, then 45.7px on body */
  * {                           /* body only */
    margin: 405;                /* 105.3px once zoomed */
    zoom: .26
```

## How it works

### 1. What the target asks for

On the target, I measure two yellow crosses, both centered on (200, 150):

| | x | y |
| --- | --- | --- |
| thin cross, upright band | 175 to 225 | 0 to 300 |
| thin cross, lying band | 0 to 400 | 125 to 175 |
| wide cross, upright band | 150 to 250 | 55 to 245 |
| wide cross, lying band | 105 to 295 | 100 to 200 |

So the picture is two crosses, one on top of the other. The thin one has bands of 50px. The wide one has bands of 100px, and it fits in a square of 190px.

### 2. Two boxes, two levels of `*`

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches both. The second one, nested in the first, only matches what is inside another element: body, but not html. So body has the same background and the same image as html, but its own margin and its zoom.

### 3. Four corners and nothing else

Neither box has a border. The image still shows, because `border-image` gives its own width, `186q`. A `q` is a quarter of a millimeter, 0.945px, so this is 175.7px.

The gradient has a single color, with two positions, `0 0`: the image is plain blue. A border image is cut into nine pieces: four corners, four sides and a middle. Here, the cuts are at `50%` from each edge, so they meet in the center. Nothing is left for the sides, nor for the middle. Only the four corners are painted, over the yellow background.

So each box is a yellow rectangle with four blue squares in its corners. What you see between them is a yellow cross.

### 4. html has to be a square

The page has no doctype, so it is in quirks mode. The margins without a unit are read in pixels, and html fills the height of the window, minus its margins. They are negative here, so they add up: 300 + 2 × 50 = 400px. html is a square of 400px, from y = -50 to y = 350.

The corners need this room. Without the margin, html is only 300px high, and two corners ask for 351.5px. The browser then reduces them all until they fit. I measure 150px in width and in height. The left and right corners are 100px apart, but the top and bottom ones touch: the lying band is gone.

With 400px both ways, the corners keep their size. Chrome paints them at 175px, without the fraction: with `175.9px`, I get the same picture, and with `176px`, they grow by one pixel. The bands are 400 − 2 × 175 = 50px, both ways.

### 5. body, seen through the zoom

`zoom:.26` multiplies the lengths of body by 0.26: its margins, and the width of its image.

| | written | on body |
| --- | --- | --- |
| margin | 405 | 105.3px |
| corners | 186q | 45.7px |

In quirks mode, body fills html, minus its margins. That leaves 400 − 2 × 105.3 = 189.4px, in width and in height. Chrome paints the box on whole pixels, from x = 105 to x = 295 and from y = 55 to y = 245: a square of 190px. The corners are painted at 45px, again without the fraction.

### 6. Smaller box, wider band

body is not a small copy of html. The corners are at 26% of their size, but the box is not: its size is what the margins leave.

| | box | corner | band |
| --- | --- | --- | --- |
| html | 400px | 175px | 50px |
| body | 190px | 45px | 100px |

The box is a bit less than half as big. The corners are almost four times smaller. So the band of body is twice as wide as the one of html.

### 7. The staircase

body is painted after html. Its yellow square covers a piece of each blue corner of html, 70 × 70px. Then its own corners put 45 × 45px of blue back.

In the top left, the edge of the yellow goes from x = 175 to 150, then 105, and from y = 55 to 100, then 125. The two steps are 25 and 45px wide, and 45 and 25px high. The staircase is the same if you swap the two directions.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The nested rule draws the wide cross with 22 characters. Without it (89 characters), 27,500 pixels change.
- The zoom sets two sizes at once. With the real sizes on body, `margin:105;border-image-width:48q`, the same picture takes 125 characters.
- Two decimals are needed. With `.25`, 3,008 pixels change. With `.27`, 2,912. With `.3` (110 characters), 10,867.
- The margin of body has some room. With 402, 403 or 404 in place of 405, I get the same picture. With 401, 564 pixels change, and with 406, 556.
- The margin of html can't go. Without it (98 characters), the lying band is gone, and 25,000 pixels change.
- The `0` has to stay too. With `margin:-50` (109 characters), html is 500px wide. The upright band is then 150px wide, and 25,000 pixels change.
- `186q` is one character shorter than `175px`, which gives the same picture. With `185q` or `187q`, 640 pixels change.
- The width needs its unit. A number alone is a multiple of the border, so a multiple of zero. With `186` (110 characters), the blue is gone, and 76,000 pixels change.
- `50%` is the smallest cut that leaves nothing for the sides. With `49%`, the sides are painted too, and 34,000 pixels change.
- A slice in plain pixels would be zoomed as well. With `200`, half of html, the image of html is right. But on body, the cut falls at 52px out of 189, the sides show up, and 18,000 pixels change.
- `0 0` makes a gradient out of a single color. With the color written twice, `#434B92,#434B92`, the same picture takes 115 characters.
- `conic-gradient` is one character shorter than `linear-gradient`. With a plain color, the picture is the same.
- The rules are nested. With `*{` and `* *{` written one after the other, the same picture takes 113 characters.
- The margins have no unit. With `px`, the same picture takes 115 characters.
- No space between the `)` and `50%`. With it, the same picture takes 112 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 121 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the edges are in the exact place. The blue is identical. The yellow is `#f3ac3d` in my render and `#f3ac3c` in the target: one level of blue, on 44,000 pixels. With `#F3AC3C` in the code, not a single pixel differs.

html goes down to y = 350, so the page can scroll by 50px.

The page must have no doctype. With one, the margins without a unit are ignored, and 75,996 pixels change. Adding `px` is not enough: html and body no longer fill the height, body has no height at all, and 70,384 pixels change. The CSS Battle judge gives the official code a 100% match.
