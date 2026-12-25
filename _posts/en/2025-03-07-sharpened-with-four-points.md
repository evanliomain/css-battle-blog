---
title: "Sharpened with four points: a pencil in 152 characters"
ref: 2025-03-07
permalink: /2025/03/07/sharpened-with-four-points/
description: "How one gradient, one background color and a polygon with a point 4.2 billion pixels away draw the pencil of the March 7, 2025 CSS Battle target."
target: /assets/targets/2025-03-07.png
target_url: https://cssbattle.dev/play/S0BdP4dlG89KiDNuab7h
colors: ["#ffeff7", "#000000", "#deb467", "#226aa9"]
player: selenit
chars: 152
score: 693.95
match: 100
code: |
  <style>&{background:#f181;*{margin:-10;background:radial-gradient(1q,#000 54q,#DEB467)164q/53%space#226AA9;clip-path:polygon(-1e9%0,37%25%,63%50%,37%75%
---

The March 7 target shows a pencil lying on a very pale pink background and pointing right. Its blue body comes in from the left edge, its tip is tan, and the back of its black lead is round. Ilya Streltsyn paints it all as the background of body: a black disc on tan, with blue around. Then a polygon with only four points sharpens it.

Use **Teaching colors** to make the pale pink of html stand out, and **Wide view** to see the parts of body that stick out of the canvas.

{% include animations/2025-03-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  background: #f181;            /* pink, 1/15 opaque */
  * {                           /* body */
    margin: -10;                /* 420 × 320px */
    background:
      radial-gradient(
        1q,                     /* the size: a tiny circle */
        #000 54q,               /* black up to 51px */
        #DEB467)                /* then tan, right away */
      164q                      /* 155px from the left of body */
      / 53%                     /* 222.6px wide, 320px high */
      space                     /* whole images only: here, one */
      #226AA9;                  /* blue everywhere else */
    clip-path: polygon(
      -1e9% 0,                  /* 4.2 billion pixels to the left */
      37% 25%,                  /* top corner */
      63% 50%,                  /* tip */
      37% 75%                   /* bottom corner */
```

## How it works

### 1. Two boxes

The code is a single `<style>` tag. The browser adds html, head and body, and puts the tag in head. head and style are not displayed, so two boxes are left: html and body.

`&` is outside any other rule, so it matches html. The `*` nested inside it matches everything in html. Of all that, only body can be seen.

### 2. A pink that is almost not there

`#f181` has four digits, and the last one is the opacity: 1/15. The pink `#ff1188` is spread very thin over the white of the page, and the result is `#ffeff7`, the color of the target.

This background is on html, so it goes to the whole canvas.

### 3. A body 10px too big

The page has no doctype, so it is in quirks mode. There, `-10` without a unit is read as -10px, and body fills html minus its margins. The margins are negative, so they add up: 400 + 20 = 420px wide, 300 + 20 = 320px high. body sticks out of the canvas by 10px on every side.

This size gives round percentages. 25% and 75% of 320 are 80 and 240. Minus the 10px, that is y = 70 and y = 230, the two sides of the pencil.

### 4. A disc made by a stop that comes too late

In the gradient, `1q` comes first, with no color. It is not a color stop, it is the size: a circle with a radius of 0.945px.

The last color, tan, has no position. It should end up at the edge of this circle, at `1q`. But black goes up to `54q`, and a position can't be lower than the one before it. So the tan is pushed out to `54q` too. Black stops there and tan starts at once: this is a black disc with a radius of 51px, on tan.

### 5. One image, no copy

`53%` is the width of the image: 222.6px. The height is not given, so the image is as high as body, 320px. `164q` puts it 155px from the left side of body, so at x = 145 on the canvas. Vertically, it is centered.

By default, a background repeats. A copy would sit just to the left of the image, and hide the blue. `space` only draws whole images. Two of them need 445.2px, and body has 420px. There is only one, and it stays at the position given.

The rest of body has the color `#226AA9`:

| | x |
| --- | --- |
| blue | -10 to 145 |
| image | 145 to 367.6 |
| blue again | 367.6 to 410 |

The disc has its center at (256.3, 150). The blue on the right never shows: the polygon cuts it off.

### 6. Four points, the first one very far away

`clip-path` keeps what is inside the polygon. Its percentages are those of body, 420 × 320px:

| point | on the canvas |
| --- | --- |
| `-1e9%0` | far to the left, y = -10 |
| `37%25%` | (145.4, 70) |
| `63%50%` | (254.6, 150) |
| `37%75%` | (145.4, 230) |

The last three points make the tip. A body with two parallel sides needs two more points on the left. Here there is only one: `-1e9%` is minus one billion percent of 420px, so 4.2 billion pixels to the left.

Both sides of the pencil go toward this point. It is 80px higher than the top side and 240px higher than the bottom one, but so far away that it doesn't matter. By calculation, each side moves by less than 0.00001px over the canvas. They look horizontal, at y = 70 and y = 230.

The polygon closes by itself, from the last point to the first one.

### 7. The tip cuts the lead

The tip of the polygon is at x = 254.6, and the center of the disc at x = 256.3. So only a slice of the disc is left, on the left of its center: the lead. Its round back is the edge of the disc, at x = 205.2. Its two straight sides are those of the polygon.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| blue body | 0 to 145 | 70 to 230 |
| tan and black tip | 145 to between 254 and 255 | 70 to 230 |
| black lead | from 205 | 121 to 179 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One far point replaces two. With `0 25%` and `0 75%` on the left edge of body, the same picture takes 157 characters.
- `-1e9%` is as long as `-100%`. With `-100%`, both sides lean a lot, and 6,058 pixels change. With `-999%`, 928 pixels still change, and with `-1e4%`, 270.
- `1q` makes a circle and pushes the tan out to `54q`. With `circle` (156 characters), the tan goes to the farthest corner, black slowly blends into it, and 7,364 pixels change. It takes `circle` and a `0` after the tan, 158 characters, to get the same picture.
- Without `1q`, but with that `0` (151 characters), the edge is sharp again. But the gradient is an ellipse with the proportions of the image: the lead gets too high, and 116 pixels change.
- Without `space` (147 characters), a copy hides the blue, and 23,338 pixels change. With `no-repeat`, the same picture takes 156 characters.
- `53%` has to be more than half. With `50%` (152 characters too), two images fit. `space` sends them to the two sides of body and ignores `164q`, and 24,888 pixels change.
- The blue is only the background color. Without it (145 characters), the body of the pencil is as pink as the canvas, and 23,550 pixels change.
- The background of html does more than color the canvas. Without it (135 characters), the one of body goes to the canvas instead, and the polygon no longer cuts it. 89,952 pixels change.
- With `margin:0` (150 characters), body is 400 × 300px, the percentages give other points, and 4,037 pixels change. With no margin at all (141 characters), body keeps its default 8px, and 7,886 pixels change.
- `#f181` is two characters shorter than the opaque `#FFEFF7`. With the opaque color, only 195 pixels on the edges change, by 2 levels out of 255 at most.
- `54q` is one character shorter than `51px`, and `164q` one shorter than `155px`. Each of these gives the same picture in 153 characters.
- The rules are nested. With `&{…}` and `& *{…}` side by side, the same picture takes 154 characters.
- The margin has no unit. With `px`, the same picture takes 154 characters.
- No space before the `#` of the blue. With it, the same picture takes 153 characters.
- Nothing is closed at the end, not even the polygon. With `)}}</style>` added, the same picture takes 163 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 391 pixels differ from the target. All of them are on the two slanted sides of the tip and on the round back of the lead, less than 1px away from the edges. The blue body is identical.

The page must have no doctype. With one, the margin without a unit is ignored and body has no height: the pencil disappears, and 32,174 pixels change. Adding `px` gives the same empty canvas. The CSS Battle judge gives the official code a 100% match.
