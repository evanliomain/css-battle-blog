---
title: "Four empty boxes, one list of three shadows: a watch in 157 characters"
ref: 2025-11-03
permalink: /2025/11/03/four-empty-boxes-three-shadows/
description: "How body and three empty images share one list of three shadows to draw the disc and the two columns of the November 3, 2025 CSS Battle target."
target: /assets/targets/2025-11-03.png
target_url: https://cssbattle.dev/play/eGXPg2QDiu0FBm8AqJFj
colors: ["#62306d", "#e38f66"]
player: selenit
chars: 157
score: 689.58
match: 100
code: |
  <img><img><img><style>&{background:#62306D;*{color:E38F66;border-radius:2in;margin:226 125;box-shadow:0-4cm,0 32q,0 136q;*{padding:35 13;margin:-91-44 171 40
---

The November 3 target looks like a wristwatch: a large light orange disc in the center of a purple background, with an orange column above it and another one below. Each column ends in three small round bumps, and three more stick out of the bottom of the disc. Ilya Streltsyn paints nothing in the boxes themselves. body and three empty images share one list of three shadows, and the shadows draw everything.

Use **Teaching colors** to tell the three shadows apart, and **Wide view** to see the ones that end up below the canvas.

{% include animations/2025-11-03.html lang=page.lang %}

## The code, spaced out

```css
<img><img><img>              /* three images without a source */
<style>
& {                          /* html */
  background: #62306D;       /* the canvas */
  * {                        /* body, and the images too */
    color: E38F66;           /* the color of the shadows */
    border-radius: 2in;      /* 192px, more than needed */
    margin: 226 125;         /* body: 150px wide, from y = 226 */
    box-shadow:
      0-4cm,                 /* 151.18px up */
      0 32q,                 /* 30.24px down */
      0 136q;                /* 128.5px down */
    * {                      /* the images */
      padding: 35 13;        /* 26 × 70px each */
      margin: -91-44 171 40  /* 22px apart, from y = 135 */
```

## How it works

### 1. Four empty boxes

`&` matches html, `*` inside it matches everything in html, and the second `*` matches what is inside body. So the images get the color, the radius and the shadows of the first `*`, like body. Their own rule comes later and replaces the margin.

| | x | y | size |
| --- | --- | --- | --- |
| body | 125 to 275 | 226 to 376 | 150 × 150px |
| image 1 | 165 to 191 | 135 to 205 | 26 × 70px |
| image 2 | 187 to 213 | 135 to 205 | 26 × 70px |
| image 3 | 209 to 235 | 135 to 205 | 26 × 70px |

None of them has a background. An image without a source has nothing to show either. What is left is the shadows.

### 2. The images give body its height

The images have no size of their own: the padding makes them, 2 × 13 = 26px wide and 2 × 35 = 70px high.

They sit side by side on a line. Each one takes 40 + 26 − 44 = 22px of width, so the next one starts 22px further and covers the last 4px of the one before. For the height, the line takes 70 − 91 + 171 = 150px. That is the height of body.

The -91px also lift the images out of body: 226 − 91 = 135.

### 3. One radius, a circle and three pills

`2in` is 192px. That is too much for all four boxes, so the browser scales it down until the corners fit: 75px for body, 13px for the images. body becomes a circle, and each image a pill.

### 4. Three shadows for body, only one on the canvas

The shadows have no color, so they take the one of `color`. Here is where the ones of body go:

| shadow | move | y |
| --- | --- | --- |
| `0-4cm` | 151.18px up | 74.82 to 224.82 |
| `0 32q` | 30.24px down | 256.24 to 406.24 |
| `0 136q` | 128.5px down | 354.5 to 504.5 |

The first one is the large disc. The third one is below the canvas.

The second one should show from y = 256. But a shadow is never painted under its own box, even when the box is empty. The circle of body cuts it, and only a crescent is left, below the canvas. With `0 32q` alone on body, and no shadow on the images, the canvas stays purple.

### 5. The same three shadows for the images

The images start higher, so all three of their shadows show:

| shadow | y | what it draws |
| --- | --- | --- |
| `0-4cm` | -16.18 to 53.82 | the top column |
| `0 32q` | 165.24 to 235.24 | the bumps of the disc |
| `0 136q` | 263.5 to 333.5 | the bottom column |

The three pills overlap by 4px, so they make one column, 70px wide, with three round ends. The images are cut out of their second shadow too, but the disc is behind them and fills that part.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| disc | 125 to 275 | from 75 |
| top column | 165 to 235 | down to 54 |
| bumps | 165 to 235 | down to 235 |
| bottom column | 165 to 235 | from 263 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list for four boxes. body only needs its first shadow. With `box-shadow:0-4cm` on body and the full list on the images, the same picture takes 174 characters.
- Each shadow has its job. Without the first one (151 characters), 20,219 pixels change. Without `0 32q` (151 characters), the bumps of the disc go away and 966 pixels change. Without `0 136q` (150 characters), the bottom column goes away and 2,455 pixels change.
- `color` gives its color to the three shadows. With the color written in each shadow and no `color`, the same picture takes 165 characters.
- `color:E38F66` has no `#`: quirks mode accepts it. With the `#`, the same picture takes 158 characters. The background needs its own: without it (156 characters), the canvas is no longer purple and 95,965 pixels change.
- `2in` is one character shorter than `75px`, which gives the same picture in 158 characters. `50%` is as short as `2in`, but the pills become ellipses and 1,642 pixels change.
- `4cm`, `32q` and `136q` avoid `px`. `30px` in place of `32q`, or `128px` in place of `136q`, takes 158 characters. `0-151px` in place of `0-4cm` takes 159.
- `padding` gives the images their size. With `width:26;height:70` (162 characters), my Chrome draws a thin frame around each image, and 384 pixels change.
- `<img>` is worth its letters. With three `<a>` (151 characters), the vertical margins no longer count: body is only 18px high, and 23,931 pixels change.
- The third margin of the images holds body open. With `0` in place of `171` (155 characters), body has no height, the disc goes away, and 16,591 pixels change.
- The -44px keep the images on one line. With `-91 0 171 40` (156 characters), the third image goes to a second line, and 10,813 pixels change.
- No space before a minus sign, in `0-4cm` and in `-91-44`. Each space would add one character for the same picture.
- The rules are nested. With `&{background:#62306D}& *{` at the start, the same picture takes 159 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 174 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 168 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 944 pixels differ from the target. For 162 of them, the gap is a single level out of 255. The 782 others are all on the edges of the shapes, at most 1.5px away from the outline. The sides of the columns are identical.

The page is 602px high, so it scrolls. If the scrollbar takes up room, body gets narrower: with a 15px scrollbar, I measure 135px instead of 150px.

The page must have no doctype. With one, the values without a unit and the color without a `#` are ignored, and 35,446 pixels change. Adding `px` and the `#` is not enough: body is then 154px high, and 520 pixels change. The CSS Battle judge gives the official code a 100% match.
