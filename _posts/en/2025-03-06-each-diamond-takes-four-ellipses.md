---
title: "Each diamond takes four ellipses: three bands and two diamonds in 124 characters"
ref: 2025-03-06
permalink: /2025/03/06/each-diamond-takes-four-ellipses/
description: "How one repeated radial gradient and one border on html and body draw the three red bands and the two diamonds of the March 6, 2025 CSS Battle target."
target: /assets/targets/2025-03-06.png
target_url: https://cssbattle.dev/play/OYqZTU2ZrRz6cKPmrRKf
colors: ["#e8ad6d", "#de6b67"]
player: selenit
chars: 124
score: 722.68
match: 100
code: |
  <style>*{border-inline:solid 90q#E8AD6D;*{background:radial-gradient(#DE6B67 87%,#E8AD6D 0)5in/68%486q;zoom:24%;margin:0 166
---

The March 6 target shows three coral red bands on a light orange background: a wide one in the middle and a narrower one on each side. Two small orange diamonds sit on the middle band, one above the other. Ilya Streltsyn paints a single image, a red ellipse with orange corners, and lets it repeat. Where four images touch, their corners make a diamond. The borders of html and body do the rest.

Use **Teaching colors** to tell the borders of html from those of body, and **Wide view** to see the images go past the canvas.

{% include animations/2025-03-06.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                 /* html and body */
  border-inline: solid 90q#E8AD6D;  /* 85px left and right */
  * {                               /* body */
    background:
      radial-gradient(
        #DE6B67 87%,                /* a red ellipse */
        #E8AD6D 0)                  /* orange right after: the corners */
      5in                           /* 115.2px after the zoom */
      / 68% 486q;                   /* images of 156.4 × 110.2px */
    zoom: 24%;                      /* shrinks the lengths of body */
    margin: 0 166                   /* 40px after the zoom */
```

## How it works

### 1. Two boxes, one border

The code is a single `<style>` tag. The browser adds html, head and body, and puts the tag in head. head and style are not displayed, so two boxes are left: html and body.

The first `*` matches both. Each one gets a border on the left and on the right, `90q` wide: 85px. The nested `*` matches what is inside html, so body but not html.

On html, the two borders are the orange sides of the target, from x = 0 to 85 and from x = 315 to 400.

### 2. The zoom makes the thin stripes

`zoom:24%` is on body only. It shrinks its lengths, borders and margins included:

- the borders: 24% of 85 is 20.4px, and Chrome draws 20px;
- the margins: 24% of 166 is 39.8px.

html has 230px left between its borders. body takes 40px less on each side, so it goes from x = 125 to x = 275. Its two borders are the thin orange stripes.

The page has no doctype, so it is in quirks mode. There, `166` without a unit is read as pixels, and html and body fill the height of the canvas. That is why the borders go from top to bottom.

### 3. An ellipse that misses the corners

By default, a radial gradient is an ellipse with the proportions of its image, and 100% is the ellipse that goes through the four corners. Here the red stops at 87%, before the corners. The orange has the position `0`, lower than 87%, so it starts right where the red stops, with a sharp edge.

At 87%, the ellipse goes past the four sides of the image but doesn't reach the corners. A small piece of orange is left in each of them.

### 4. The background leaves body

html has no background. In that case, the browser takes the one of body and paints it on the whole canvas. That is why there is red between the borders of html and those of body, outside body. If I give html a white background, these two bands turn white.

On the canvas, the image is sized and placed from the inside of the borders of html, 230 × 300px. The lengths still have the zoom of body:

| | |
| --- | --- |
| width | 68% × 230 = 156.4px |
| height | 24% of `486q` = 110.2px |
| horizontal position | 24% of `5in` = 115.2px |
| vertical position | centered, (300 − 110.2) / 2 = 94.9px |

The percentage is not a length: the zoom doesn't change it.

### 5. Four corners, one diamond

The background repeats. Everywhere four images touch, four orange corners make a diamond. One of these points is at x = 85 + 115.2 = 200.2 and y = 94.9. The others are 156.4px further on the sides and 110.2px further up and down:

| | meeting points |
| --- | --- |
| x | 43.8, 200.2, 356.6 |
| y | -15.3, 94.9, 205.1, 315.3 |

The diamonds at x = 43.8 and x = 356.6 are behind the borders of html. Those at y = -15.3 and y = 315.3 are out of the canvas, and nothing of them shows in my render. Two are left, on the middle band.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| red bands | 85 to 125, 145 to 255, 275 to 315 | 0 to 300 |
| top diamond | 179 to 220 | 80 to 110 |
| bottom diamond | 179 to 220 | 190 to 220 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border does two jobs, thanks to the zoom. Without the zoom, body needs its own `border-width:0 20`. With `1.2in/68%116.64q` and `margin:0 40`, the same picture takes 137 characters.
- With `&` in place of the first `*` (124 characters too), only html has borders. The thin stripes are gone, and 12,000 pixels change.
- `border-inline` is needed to keep the top and the bottom free. With `border` (117 characters), 35,647 pixels change. With `border` and then `border-width:0 90q`, the same picture takes 132 characters.
- The `0` after the second color makes the edge sharp. Without it (122 characters), the red slowly turns orange after 87%, and 1,349 pixels change. With `87%` in place of `0`, the same picture takes 126 characters.
- `87%` sets the size of the diamonds. With `86%` they grow and 509 pixels change, with `88%` they shrink and 423 pixels change.
- `5in` puts a meeting point in the middle. With `0` (122 characters), the points are at x = 85 and x = 241.4, and 3,236 pixels change.
- `5in` is two characters shorter than `480px`, and `90q` one shorter than `85px`. Each of these gives the same picture, in 126 and 125 characters.
- Without `486q` (120 characters), the image is as high as the canvas. The diamonds move to its top and bottom edges, and 3,107 pixels change.
- The rules are nested. With `*{…}` and `* *{…}` side by side, the same picture takes 126 characters. With `body` in place of the second `*`, 127.
- The margin has no unit. With `px`, the same picture takes 126 characters.
- No space before the `#` of the border. With it, the same picture takes 125 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 134 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 305 pixels differ from the target. All of them are on the edges of the two diamonds, at most 2.1px away. The diamonds of the target have straight sides. Those of the code are arcs of ellipses: they bend in by 1px, and their left and right tips go a little further. The bands are identical.

The page must have no doctype. With one, the margin without a unit is ignored, body has no height and html is only 1.9px high: the bands disappear, and 62,794 pixels change. Adding `px` is not enough: html and body have no height at all, and 63,135 pixels change. The CSS Battle judge gives the official code a 100% match.
