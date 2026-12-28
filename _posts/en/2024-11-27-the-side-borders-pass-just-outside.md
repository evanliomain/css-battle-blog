---
title: "The side borders pass just outside: a triangle cut in two in 93 characters"
ref: 2024-11-27
permalink: /2024/11/27/the-side-borders-pass-just-outside/
description: "How the thick borders of body, their small hole and a clip-path with three points draw the cut triangle of the November 27, 2024 CSS Battle target."
target: /assets/targets/2024-11-27.png
target_url: https://cssbattle.dev/play/D30iY2RXIaNJxX8Jsuec
colors: ["#c0d6e8", "#d95362"]
player: selenit
chars: 93
score: 764.86
match: 100
code: |
  <style>* *{border:solid 130q#D95362;background:#16A4;clip-path:polygon(50%29q,80%272q,20%272q
---

The November 27 target shows a tall pink-red triangle on a pale gray-blue background, with a horizontal band missing. A small triangle is left at the top, and a trapezoid at the bottom. Ilya Streltsyn draws it with body alone. Its borders are so thick that they almost fill it: only a small hole is left in the middle. A clip-path then cuts a triangle out of it. The hole makes the missing band. It is just a little wider than the triangle, so the side borders never show.

Use **Teaching colors** to tell the side borders from the top and bottom ones.

{% include animations/2024-11-27.html lang=page.lang %}

## The code, spaced out

```css
<style>
* * {                         /* body */
  border: solid 130q#D95362;  /* 122px in my Chrome, on all four sides */
  background: #16A4;          /* a see-through blue, on the whole canvas */
  clip-path: polygon(
    50% 29q,                  /* the tip: (200, 35.4) */
    80% 272q,                 /* bottom right: (315.2, 265) */
    20% 272q                  /* bottom left: (84.8, 265) */
```

## How it works

### 1. One box on screen

`* *` matches every element that is inside another one: head, `<style>` and body, but not html. head and `<style>` are not displayed, so only body is left.

body keeps its default margin, 8px in Chrome. The page has no doctype, so it is in quirks mode, where body fills the height of the window, minus its margins. It goes from x = 8 to x = 392, and from y = 8 to y = 292: 384 × 284px.

### 2. Four borders and a small hole

A `q` is a quarter of a millimeter, about 0.945px. `130q` is 122.8px, and my Chrome paints 122px.

Two borders take 244px. This is what they leave in the middle:

- in width, 384 − 244 = 140px, from x = 130 to x = 270;
- in height, 284 − 244 = 40px, from y = 130 to y = 170.

Without the clip-path, the picture is a big pink-red rectangle, with a hole of 140 × 40px.

### 3. Three points

The clip-path keeps only the inside of a triangle. By default, its points are counted from the corner of the box, borders included. Here, that is (8, 8).

| | in the box | on the canvas |
| --- | --- | --- |
| tip | 192, 27.4 | (200, 35.4) |
| bottom right | 307.2, 257 | (315.2, 265) |
| bottom left | 76.8, 257 | (84.8, 265) |

The bottom of the triangle is the flat edge of the trapezoid, at y = 265. body goes on down to y = 292, but the clip-path removes the rest.

### 4. The side borders stay outside

The triangle gets wider on its way down. It is 95px wide at the top of the hole, and 135px at the bottom. The hole is 140px wide. So the band is empty from one slanted edge to the other, with 2.5px to spare on each side at y = 170.

Below the hole, the side borders do not come closer. In the corner of a box, two borders share the room along a slanted line. Here, this line moves 1px to the side for each pixel down, and the edge of the triangle only 0.5px. They drift apart.

I checked it with green side borders: no pixel of the picture changes. The small triangle is a piece of the top border, and the trapezoid a piece of the bottom one.

There is not much room left. With side borders of 124px, the picture is still the same. At 125px, 2 pixels change, in the two top corners of the trapezoid.

### 5. A background that is not cut

html has no background. In that case, the browser gives the one of body to the whole canvas. The clip-path of body does not cut it: the blue goes up to the edges.

The hole has no color of its own, it shows the canvas. When I give html a white background, body keeps its blue for itself. The canvas is white, and only the missing band is still blue.

`#16A4` is short for `#1166AA44`. The last digit is the opacity, about 27%. On the white of the page, my Chrome paints `#c0d6e8`.

On the target, I measure:

| | y | x at the top | x at the bottom |
| --- | --- | --- | --- |
| small triangle | 35 to 130 | 200 | 152 to 247 |
| trapezoid | 170 to 265 | 132 to 268 | 85 to 315 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `border` is enough, because the side borders are cut away. With `border-block`, which only makes the top and bottom ones, the same picture takes 99 characters.
- `#16A4` is a short way to write a pale color. With the opaque `#C0D6E8`, the same picture takes 95 characters.
- `* *` is one character shorter than `body`, which gives the same picture in 94 characters. A single `*` is not enough (91 characters): html gets the border and the clip-path too, and 106,067 pixels change.
- The default margin of body does a part of the work. With `margin:0;` added (102 characters), the hole is 56px high, and 6,322 pixels change.
- `130q` is one character shorter than `122px`, which gives the same picture in 94 characters. With `140q` (93 characters too), the border is 132px thick, the band is only 20px high, and 2,338 pixels change.
- `272q` is one character shorter than `257px`. With `257px` twice, the same picture takes 95 characters.
- A percentage needs no space after it. With `307.2px 272q,76.8px 272q` for the two bottom points, the same picture takes 102 characters. With a space after each `%`, it takes 96.
- No space before the `#` of the border. With it, the same picture takes 94 characters.
- Nothing is closed at the end, not even the parenthesis of `polygon`. With `)}</style>` added, the same picture takes 103 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the background is `#c0d6e8`, and the one of the target is `#c0d6e7`: one level of blue apart. Beyond that, 513 pixels differ. All of them are on the slanted edges, less than 1px away from the line. The target smooths these edges with a single color, `#d37483`, one pixel per row. The horizontal edges are identical.

The height of the hole depends on the window. In a window 320px high instead of 300, the band is 60px high.

The page must have no doctype. With one, body no longer fills the height. It is only 244px high, its two borders touch, and the band disappears: 7,572 pixels change. With `height:40px` added to the rule, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
