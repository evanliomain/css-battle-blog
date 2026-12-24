---
title: "Thirteen turns for nothing: a percent sign in 165 characters"
ref: 2025-08-12
permalink: /2025/08/12/thirteen-turns-for-nothing/
description: "How two empty images and a paragraph turned by 86 radians in 3D draw the percent sign of the August 12, 2025 CSS Battle target."
target: /assets/targets/2025-08-12.png
target_url: https://cssbattle.dev/play/mqb7m5IBWG7O0MUNeR1j
colors: ["#7e6293", "#ffffff"]
player: jrojko
chars: 165
score: 683
match: 100
code: |
  <img a><img><p><style>[a]{margin:42 70 80 67}img{border-radius:2in;padding:30 15}&>*{background:#7E6293;*{border:solid 32q#FfF}p{margin:-130 87;rotate:26 45-68 86rad
---

The August 12 target shows a white percent sign on a purple background: a slanted bar between two narrow rings. Juraj Rojko draws it with two images that have no file and one empty paragraph. The rings are the borders of the images. The bar is a flat band, turned by 86 radians around a slanted axis. That makes thirteen full turns, which change nothing, and a bit more, which does all the work.

With **Teaching colors**, the two images, the margins and the paragraph each have their own color.

{% include animations/2025-08-12.html lang=page.lang %}

## The code, spaced out

```css
<img a><img><p>
<style>
[a] {                            /* the first image */
  margin: 42 70 80 67            /* places both images */
}
img {
  border-radius: 2in;            /* far too large: 45px in the end */
  padding: 30 15                 /* the hole: 30 × 60px */
}
& > * {                          /* body (and head, not displayed) */
  background: #7E6293;           /* the whole canvas */
  * {                            /* the images and p */
    border: solid 32q #FfF       /* 30px in the end */
  }
  p {                            /* the bar */
    margin: -130 87;
    rotate: 26 45 -68 86rad      /* axis x y z, then the angle */
```

## How it works

### 1. Who gets what

The first image has an attribute named `a`. The `<style>` sits inside the paragraph, and is not displayed.

Outside any other rule, `&` matches html. So `&>*` matches its children: head, which is not displayed, and body. html has no background, so the purple of body fills the whole canvas.

The `*` inside is one level deeper: it matches what is placed in body, not body itself. The two images and p have a border, and body has none.

### 2. An image with no file

Without a `src`, the content of each image is 0 × 0px. The rest makes the box:

- the padding `30 15` opens a rectangle of 30 × 60px;
- the border is `32q`, or 30.24px, which my Chrome rounds down to 30px.

The box is 30 + 2 × 30 = 90px wide and 60 + 2 × 30 = 120px high.

The images have no background, so the hole shows the canvas. I checked by giving the images and p a red background: the two holes turn red. The bar stays white.

### 3. A radius that is too large

`2in` is 192px. Two corners of 192px don't fit on a side of 90px, so the browser shrinks all the radii until they do: 90 / 2 = 45px. The top and the bottom become half circles, with 120 - 2 × 45 = 30px of straight side between them.

Inside the border, the radius is 45 - 30 = 15px, half the width of the hole. So the hole has the same kind of shape: two half circles, and 30px of straight side.

### 4. One margin for two images

Only the first image has margins: 42px at the top, 70px on the right, 80px at the bottom, 67px on the left. body keeps its default margin of 8px.

- The first image starts at x = 8 + 67 = 75 and y = 8 + 42 = 50.
- The second one is on the same line, 70px further right: x = 75 + 90 + 70 = 235. There is no space between the two tags, so nothing else sets them apart.

Images rest on the baseline of the line with the bottom of their margin. The first one has 80px of margin below it, the second one has none. So the second one goes down by 80px, to y = 130.

### 5. A paragraph made of borders

p has nothing to display. Its content is 0px high, so the top and bottom borders touch: 2 × 30 = 60px of solid white.

body is 400 - 16 = 384px wide. The side margins of 87px leave 384 - 174 = 210px. The line of images ends at y = 250. The top margin of -130px brings p up to y = 120.

Before the rotation, p is a band of 210 × 60px, centered at (200, 150), the center of the canvas.

### 6. 86 radians

`rotate` takes three numbers and an angle. The numbers are the direction of an axis: 26 to the right, 45 down, and 68 into the screen. The axis goes through the center of p.

A full turn is 2π, or 6.28rad. 86 / 6.28 is 13.69: p makes 13 full turns, which bring it back to the start, and there are 4.32rad left, or 247.4°. Nothing is animated: only the end position is painted.

There is no perspective, so I only see the box projected flat on the screen. The matrix gives where each side ends up:

| Side of p | Horizontally | Vertically | Length on screen |
| --- | --- | --- | --- |
| 210px | -53.76px | 200.49px | 207.57px |
| 60px | -30.76px | -0.07px | 30.76px |

- The long side hardly gets shorter, and leans by 15.01° from the vertical.
- The short side loses almost half of its length, and ends up horizontal, within 0.1px.

So the bar is a parallelogram, with horizontal ends 30.76px wide, going from y = 49.72 to 250.28.

A plain angle can't do that: it keeps the right angles and the 60px. In 3D, one declaration turns the box, squeezes it and slants it.

### 7. On the target

The rings are 90 × 120px. They start at (75, 50) and (235, 130). Their holes are 30 × 60px. The bar goes from y = 50 to 250. I measure a width of 31.06px along a row, and sides that lean by 15.0°.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes by that much.

- The 13 turns save characters. The angle that is left needs decimals: with `4.32rad`, the code takes 167 characters, and 256 pixels change. In degrees, `-113deg` takes 166 characters, and 551 pixels change.
- The sign of the angle matters. With `-86rad` (165 characters too), the bar is only 107.74px high, and 7,262 pixels change.
- The axis needs its two-digit numbers. With `3 5-8 86rad` (162 characters), the ends of the bar tilt by 3.3°, and 823 pixels change.
- A plain angle is shorter, but it draws something else. With `rotate:105deg` (157 characters), the band has the right slope but stays a rectangle, 60px thick, and 6,958 pixels change.
- The same flattening can be written as a matrix. With `transform:matrix(-.256,.955,-.513,0,0,0)`, the same picture takes 184 characters.
- The minus sign separates two numbers. With a space before it, `45 -68`, the same picture takes 166 characters.
- `&>*` is one character shorter than `body`, for the same picture. With `&` alone (163 characters), body gets the border too: a white frame shows up, the shapes move, and 61,490 pixels change.
- The border is written once for three elements. With `p,img` instead of the inner `*`, the same picture takes 169 characters.
- `2in` only has to be large enough. With `45px`, the exact radius, the same picture takes 166 characters.
- `32q` is rounded down to 30px. With `30px`, the same picture takes 166 characters.
- The margins stay on one image. Without the attribute, and with the margins in the `img` rule (159 characters), the two images don't fit on one line any more: the second one goes below the first, and 14,587 pixels change.
- The page has no doctype, so lengths can go without a unit. With `px` everywhere it is missing, the same picture takes 181 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 175 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,146 pixels differ from the target by more than 8 on one channel.

- 64 are at the two ends of the bar, on the rows y = 49 and y = 250. The bar is 200.56px high, and sticks out by 0.28px at the top and at the bottom.
- The 1,082 others are along the slanted sides and the round parts of the rings, less than 1px away from the edge.

The page is taller than the canvas. If your browser shows a scroll bar that takes some width, p gets narrower: with a page 15px narrower, the bar is 14.32px less high. With a doctype, the lengths without a unit are ignored, and 26,976 pixels change. With `px` added, the bar still ends up 4px lower, and 1,154 pixels change. The CSS Battle judge gives the official code a 100% match.
