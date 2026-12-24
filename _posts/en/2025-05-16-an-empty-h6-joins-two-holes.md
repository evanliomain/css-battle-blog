---
title: "An empty h6 joins two holes: three overlapping rings in 135 characters"
ref: 2025-05-16
permalink: /2025/05/16/an-empty-h6-joins-two-holes/
description: "How one border shared by html and two p's, and an empty h6 in the background color, draw the overlapping rings of the May 16, 2025 CSS Battle target."
target: /assets/targets/2025-05-16.png
target_url: https://cssbattle.dev/play/EtLIlg5jRnzB1KqKFiBh
colors: ["#5a9f48", "#000000"]
player: selenit
chars: 135
score: 710.47
match: 100
code: |
  <p><p><h6><style>&,p{border:solid 32q;border-radius:1in;margin:80 100;*{background:#5A9F48;*{height:80;margin:-240 37}p{margin:-93-8 63
---

The May 16 target shows three black rings on a green background, like a link of a chain. A wide one lies behind. Two round ones lie in front, one above the other, and their holes are joined by a straight passage. Ilya Streltsyn gives the same ring to html and to two empty p's. An empty h6, in the color of the background, then opens the passage.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see where h6 comes from.

{% include animations/2025-05-16.html lang=page.lang %}

## The code, spaced out

```css
<p><p><h6>                   /* three empty boxes in body */
<style>
&, p {                       /* html and the two p's */
  border: solid 32q;         /* 30px, black */
  border-radius: 1in;        /* 96px, reduced to 70px */
  margin: 80 100;            /* html: 200 × 140px */
  * {                        /* body, p, h6 */
    background: #5A9F48;     /* the canvas, and the color that hides */
    * {                      /* p and h6 */
      height: 80;
      margin: -240 37        /* h6: 50px wide, lifted by 240px */
    }
    p {
      margin: -93-8 63       /* p: 140px wide, lifted, then spaced */
```

## How it works

### 1. One rule for three rings

Outside any other rule, `&` matches html. So `&,p` gives the same border and the same round corners to html and to the two p's. No color is written: the border takes the color of the text, black.

The `<style>` tag ends up inside h6 and is not displayed. I measure these boxes, borders included:

| | x | y | size |
| --- | --- | --- | --- |
| html | 100 to 300 | 80 to 220 | 200 × 140px |
| first p | 130 to 270 | 25 to 165 | 140 × 140px |
| second p | 130 to 270 | 135 to 275 | 140 × 140px |
| h6 | 175 to 225 | 98 to 178 | 50 × 80px |

### 2. html is the wide ring

100px on each side leave 200px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 80 = 140px.

`32q` is 30.24px, and Chrome draws a border of 30px. `1in` is 96px. Two corners of 96px do not fit in a height of 140px, so the browser reduces them all to 70px. The left and right sides become half circles. Inside, the radius is 70 − 30 = 40px.

### 3. The p's are round

Inside the borders of html, 140px are left. body has its default margin of 8px, so it is 124px wide. The `-8` of the p's gives these 8px back on each side: 124 + 2 × 8 = 140px.

The height is 80 + 2 × 30 = 140px. The p's are square, their corners are reduced to 70px too, and each one is a circle with a hole of 80px.

### 4. Vertical margins that add up

Nothing separates these margins, so they collapse: a positive one and a negative one add up.

- The first p: the 8px of body and -93 give -85px. It starts at 110 − 85 = 25.
- The second p: the 63 below the first p and its own -93 give -30px. It starts at 165 − 30 = 135.
- h6: the 63 below the second p and -240 give -177px. It starts at 275 − 177 = 98.

The second p covers the first one by 30px, exactly the thickness of a border. The bottom of the first ring ends at y = 165, right where the hole of the second one starts.

### 5. The backgrounds hide the bars of html

The background is written in `*`, inside the first rule: it goes to body and to what it contains, not to html. As html has none, the background of body goes to the whole canvas.

The two p's are painted after html. Their green background hides the top bar and the bottom bar of the wide ring, which would cross their holes. Only its two sides are left. With see-through p's, 4,168 pixels change.

### 6. h6 does two jobs

37px on each side of the 124px leave a width of 50px. h6 is painted last. It covers the place where the two round rings meet, from x = 175 to x = 225, and the two holes become one. With a see-through h6, 1,849 pixels change.

It also keeps html low. In quirks mode, html fills the window, but it still grows when its content needs more room. Without h6, the margin of 63px below the second p goes down to y = 338. With the bottom border, html ends at y = 368 and is 288px high. The margins of h6 bring the end of the content back up, and html stays at 140px.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| wide ring, outer edges | 100 to 300 | hidden |
| round rings, outer edges | 130 to 270 | 25 to 275 |
| their holes | 160 to 240 | 55 to 245 |
| passage | 175 to 225 | 126 to 174 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `&,p` writes the ring once. With `&` alone and the border and the radius written again for p, the same picture takes 168 characters.
- With `&` alone and nothing added for p (133 characters), the two p's have no ring, and 18,525 pixels change.
- The rules are nested. With `*`, `&,p`, `p,h6` and `p` written side by side, the same picture takes 138 characters.
- h6 is only a tag: its size and its color come from the rules around it. Without the tag (131 characters), html grows, the passage is closed, and 10,620 pixels change.
- With `margin:0 37` for h6 (132 characters), h6 stays below the canvas and html is 376px high: 10,685 pixels change.
- h6 only has to cover the meeting point of the rings. I tried both ends of the range: -212 and -244 give the same picture, -211 changes 4 pixels, and -245 changes 2.
- The `-8` makes the circles. With `-93 0 63` (135 characters too), the p's are only 124px wide, and 4,123 pixels change.
- Without the `63` (132 characters), the bottom margin is -93 as well. The second p starts at y = 72 instead of 135, and 14,545 pixels change.
- `32q` is one character shorter than `30px`, and `1in` one shorter than `70px`. Each of these gives the same picture in 136 characters.
- No space in `-93-8`: the minus sign is enough. With a space, the same picture takes 136 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 152 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 146 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,529 pixels differ from the target. All of them are on the edges of the curves, less than 1px away from them. With `30px` in place of `32q`, or `70px` in place of `1in`, the count is the same.

The page must have no doctype. With one, the margins and the height without a unit are ignored, and 63,503 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 60px high, and 5,599 pixels change. The CSS Battle judge gives the official code a 100% match.
