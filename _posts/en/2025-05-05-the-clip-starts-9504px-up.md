---
title: "The clip starts 9,504px up: a rounded S in 158 characters"
ref: 2025-05-05
permalink: /2025/05/05/the-clip-starts-9504px-up/
description: "How one bordered pill, cut by a very tall triangle and repeated upside down, draws the coral S of the May 5, 2025 CSS Battle target."
target: /assets/targets/2025-05-05.png
target_url: https://cssbattle.dev/play/HrjqdWgvZ6qLTBBYQePW
colors: ["#e3ddd2", "#d95f5b"]
player: selenit
chars: 158
score: 688.73
match: 100
code: |
  <p><dt><p><style>&{background:#A975}dt{scale:-1}p{border:solid 5vw#D95F5B;height:40;margin:80 2-26%122;border-radius:1in;clip-path:polygon(0-99in,77%45%,0%94q
---

The May 5 target shows a thick coral red line on a beige background. It has the shape of an S: three horizontal bars, joined by two round bends, with two straight ends. Ilya Streltsyn draws it with two p. Each one is an empty pill made of a border, and the same triangle cuts both. The second pill is inside a dt that is turned over, and the two pieces meet in the middle bar.

Use **Teaching colors** to tell the two pills apart, and see which part of the middle bar each one draws.

{% include animations/2025-05-05.html lang=page.lang %}

## The code, spaced out

```css
<p>                               /* the first pill */
<dt><p>                           /* the second one, inside dt */
<style>
& { background: #A975 }           /* html: brown, one third opaque */
dt { scale: -1 }                  /* turned over, with its p */
p {
  border: solid 5vw#D95F5B;       /* 20px: the thickness of the line */
  height: 40;                     /* 80px with the borders */
  margin: 80 2-26%122;            /* -26% pulls the second pill up */
  border-radius: 1in;             /* 40px in practice: round ends */
  clip-path: polygon(
    0-99in,                       /* 9,504px above p */
    77%45%,                       /* 200.2px, 36px */
    0%94q                         /* 0, 88.82px: just below p */
```

## How it works

### 1. A background that lets the white through

`#A975` is the short form of `#AA997755`. The last digit is the opacity: `55` out of `FF`, which is one third. The browser paints html over a white page. One third of brown and two thirds of white give (227, 221, 210), or `#e3ddd2`, the beige of the canvas.

### 2. Two p, one of them in a dt

A `<dt>` tag closes the p that is open before it. The second `<p>` does not close dt. So body holds the first p, then dt, and dt holds the second p. The `<style>` tag ends up in that second p, and is not displayed.

body has its usual side margins of 8px, which leaves 384px. The margins of p take 122px on the left and 2px on the right: p is 384 − 122 − 2 = 260px wide. Both p get the same rule, so they have the same size.

### 3. A pill made of a border

`5vw` is 5% of the 400px of the canvas: 20px. With a height of 40, p is 20 + 40 + 20 = 80px high. It has no background, so the inside shows the canvas.

`border-radius:1in` asks for 96px. Two corners of 96px do not fit in a height of 80px, so the browser reduces them to 40px. Both ends of p become half circles, with a radius of 40px outside and 20px inside.

### 4. The second pill, 60px lower

A percentage in a margin counts from the width of the parent, even for the bottom margin: -26% of 384px is -99.84px. The top margin of the second p goes through dt and merges with it: 80 − 99.84 = -19.84px. The second pill starts 19.84px above the bottom of the first one, so at y = 140.16, and it is painted from y = 140.

That way, the bottom border of the first pill and the top border of the second one are at the same height, from y = 140 to y = 160.

### 5. dt turns the second pill over

`scale:-1` flips dt from left to right and from top to bottom, around its center. dt goes from x = 8 to x = 392, so its center is at x = 200, the middle of the canvas. The second p, off-center in dt, changes sides:

| | x | y |
| --- | --- | --- |
| first p | 130 to 390 | 80 to 160 |
| dt | 8 to 392 | 140 to 220 |
| second p, before | 130 to 390 | 140 to 220 |
| second p, turned over | 10 to 270 | 140 to 220 |

### 6. A very tall triangle

`clip-path` keeps only what is inside the triangle. Its three points, counted from the top left corner of p, are:

| in the code | x | y |
| --- | --- | --- |
| `0-99in` | 0 | -9,504px |
| `77%45%` | 200.2px | 36px |
| `0%94q` | 0 | 88.82px |

The first point is so far up that the right side of the triangle is almost vertical. Between the top and the bottom of the top bar, it only moves from x = 329.4 to x = 329.9. It gives the bar its straight end, and removes the right end of the pill.

The lower side is slanted. It goes down to the left through the bottom border, and leaves it at x = 163.4, near the end of the left bend.

### 7. Two pieces for the middle bar

The clip of the second p turns over with it. This p keeps its right bend, its bottom bar, and the other piece of the middle bar. In my render, with only one of the two pills visible:

| row | first p | second p |
| --- | --- | --- |
| y = 145 | 139 to 218 | 216 to 250 |
| y = 150 | 144 to 199 | 197 to 257 |
| y = 155 | 152 to 180 | 178 to 261 |

The two pieces overlap by 2px on each row. They have the same color, so the slanted joint does not show. The whole S goes from x = 70 to x = 330 and from y = 80 to y = 220.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One far point replaces two corners. With `0 0,77%0,` in place of `0-99in,`, the end of the bar is exactly vertical, but the code takes 160 characters. 80 pixels change, all on the two straight ends.
- The point has to be very far. With `0-9in` (157 characters), the two ends lean by several pixels, and 246 pixels change.
- `-26%122` needs no space after the `%`. With `-100 122`, the same picture takes 159 characters.
- The bottom margin does the overlap for both p. With `0` in its place (157 characters), the second pill starts at y = 240, and 7,947 pixels change.
- dt is there because it is as wide as body, so its center is the center of the canvas. Without `<dt>`, and with `p+p{scale:-1}` (155 characters), the second p turns around its own center and does not move to the left. 9,097 pixels change.
- `scale:-1` is a half turn. With `rotate:180deg`, the same picture takes 163 characters.
- `94q` sets where the two slanted cuts meet. With `90q` (158 characters too), a gap opens across the middle bar, and 407 pixels change. With `99q`, the pieces stick out of the bends, and 147 pixels change.
- `#A975` is two characters shorter than `#E3DDD2`. With the opaque color, the flat areas are the same. Only 237 pixels on the edges change, by one level out of 255.
- This color has to be painted once, so the rule is on `&`, not on `*`. With `*` (158 characters too), body, dt and the two p add their own layers, and 74,430 pixels change.
- `5vw` is one character shorter than `20px`, and `1in` one shorter than `40px`. Each of these gives the same picture in 159 characters.
- The height and the margins have no unit. With `px`, the same picture takes 167 characters.
- No space before the `#` of the border. With it, the same picture takes 159 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 168 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is `#e3ddd1`, not `#e3ddd2`. To compare, I give each pixel to the closer of the two colors. In my Chrome (version 159 when this was written), 76 pixels then differ from the target. All of them touch an edge of the line, and all but three are on the bends or next to them.

The page is 392px high, more than the canvas. If a scrollbar takes 15px of the width, the pills are only 245px wide, the two slanted cuts no longer meet, and 8,471 pixels change. The page must also have no doctype: with one, the height and the margins without a unit are ignored, and 25,068 pixels change. The CSS Battle judge gives the official code a 100% match.
