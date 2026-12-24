---
title: "One disc, gray on html, red on body: a shield with a hole in 164 characters"
ref: 2025-06-16
permalink: /2025/06/16/one-disc-gray-on-html-red-on-body/
description: "How a single gradient, read with two font sizes, draws the shield and the two discs of the June 16, 2025 CSS Battle target."
target: /assets/targets/2025-06-16.png
target_url: https://cssbattle.dev/play/i2Xtvrnt48vJsZOEyL1G
colors: ["#d95362", "#d9d9d9"]
player: jrojko
chars: 164
score: 683.8
match: 100
code: |
  <style>*{background:radial-gradient(1q,#4443 2.5lh,#D95362 0 56em,#D9D9D9)6vw -42q/43vw;*{font:5%/0'';clip-path:polygon(7.3%7%,50%7%,50%46vw,93%46vw,50%279q,7.3%65%
---

The June 16 target shows a light gray shield on a rosy red background. It points down, and its top right quarter is missing. There is a red disc inside the shield, and a gray disc of the same size where the quarter is missing. Juraj Rojko gives the same gradient to html and to body. On html, it draws gray discs on red. On body, the font is tiny, and the same gradient draws red discs on gray. A `clip-path` then cuts the shield out of body.

Use **Teaching colors** to tell the discs of html from the ones of body, and **Wide view** to see the tiles that go past the canvas.

{% include animations/2025-06-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                               /* html, and everything inside */
  background: radial-gradient(
    1q,                           /* a circle, not an ellipse */
    #4443 2.5lh,                  /* html: 45px, body: 0 */
    #D95362 0 56em,               /* html: 896px, body: 44.8px */
    #D9D9D9                       /* everything past that */
  ) 6vw -42q / 43vw;              /* 24px, -39.69px, 172px wide */
  * {                             /* inside html: body */
    font: 5%/0'';                 /* em: 0.8px, lh: 0 */
    clip-path: polygon(
      7.3% 7%,                    /* top left */
      50% 7%,                     /* top, in the middle */
      50% 46vw,                   /* the inner corner */
      93% 46vw,                   /* the point on the right */
      50% 279q,                   /* the point at the bottom */
      7.3% 65%                    /* bottom left */
```

## How it works

### 1. One gradient, two pictures

`*` matches html and body, so both get the same background. But two stops of the gradient depend on the font: `2.5lh` is 2.5 times the line height, and `56em` is 56 times the font size.

The inner `*` only matches what is inside html. head and style are not displayed, so body is the only visible one. `font:5%/0''` gives it a font size of 5% of 16px, which is 0.8px, and a line height of 0. html keeps the browser's font. In my Chrome, I measure:

| | `2.5lh` | `56em` |
| --- | --- | --- |
| html | 45px | 896px |
| body | 0 | 44.8px |

The second color is written `#D95362 0 56em`. A stop can't start before the previous one, so the `0` is moved up to the end of the first color: 45px on html, 0 on body. The edge between the two colors is sharp.

### 2. html: gray discs on red

On html, the first color fills a disc with a radius of 45px. `#4443` is the short form of `#44444433`: a dark gray at 20%. Under html, there is only the white page: 0.8 × 255 + 0.2 × 68 = 217.6. The gray of the target, `#d9d9d9`, is 217. In my Chrome, the disc is a mix of `#d9d9d9` and `#dadada` pixels.

Then comes the red, up to 896px. The corners of the tile are less than 173px away from the center, so the last color never shows on html.

### 3. body: red discs on gray

On body, the first color stops at 0: it is gone. The red fills a disc with a radius of 44.8px. After that, everything is `#D9D9D9`. This time the gray has to be opaque, because it covers the red of html.

The last color has no position, so it goes to the end of the gradient. With `1q`, the end is less than 1px from the center, before the `56em` of the red. It is moved up to the end of the red, and this edge is sharp too.

### 4. The tiles, 8px apart

`43vw` is 172px, the width of a tile. The height is not given, and a gradient has no size of its own, so the tile takes the height of its box: 300px on html, 284px on body. The first tile starts 24px to the right and 39.69px up. The tiles then repeat in both directions.

body has its default margin of 8px, and no doctype means quirks mode, where body fills the height. Its box is 384 × 284px and starts at (8, 8).

| | x of the centers | y of the centers |
| --- | --- | --- |
| html | 24 + 86 = 110, then 282 | -39.69 + 150 = 110.31 |
| body | 8 + 24 + 86 = 118, then 290 | 8 − 39.69 + 142 = 110.31 |

The margin moves the discs of body 8px to the right. Vertically, nothing moves: the 8px of margin make up for the tile, which is 16px shorter.

The red disc of the target is centered at x = 118 and the gray one at x = 282. So the first comes from body, and the second from html. They are 164px apart, 8px less than the width of a tile.

### 5. Six points for the shield

The percentages of the `clip-path` count from the box of body, 384 × 284px. With its 8px added, the points are here on the canvas:

| point | x | y |
| --- | --- | --- |
| `7.3%7%` | 36.03 | 27.88 |
| `50%7%` | 200 | 27.88 |
| `50%46vw` | 200 | 192 |
| `93%46vw` | 365.12 | 192 |
| `50%279q` | 200 | 271.62 |
| `7.3%65%` | 36.03 | 192.6 |

The cut removes the second disc of body, at x = 290, and lets the one of html show at x = 282. The first disc of html, at x = 110, is hidden behind the shield.

On the target, the shield starts at x = 36 and y = 28. Its inner edges are at x = 200 and y = 192. The red disc goes from x = 73 to 163, the gray one from x = 237 to 327, and both go from y = 65 to 155.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gradient is written once. With one gradient for html and another one for body, written as `background-image`, and no more `font`, the code takes 198 characters, and 108 pixels change.
- `2.5lh` can't be `45px`, even if html gives the same length. With `45px` (163 characters), the see-through gray comes back on the disc of body, and 6,466 pixels change.
- `56em` can't be `45px` either. With it (164 characters too), the red also stops at 45px on html. The whole background turns gray, and 74,140 pixels change.
- The `/0` removes the first color from body. Without it (162 characters), a gray disc, 40px wide, shows in the middle of the red one, and 1,304 pixels change.
- The two quotes are an empty font name. `font` needs one: without the quotes (162 characters), my Chrome ignores the declaration. The shield is red on red, and 40,214 pixels change.
- `5%` is two characters shorter than `.8px`, for the same picture.
- `1q` makes the gradient a circle, and also gives it a very close end. Without it (161 characters), the discs of html are ovals, and 38,880 pixels change. With `circle` (168 characters), the discs of html are right, but body fades slowly from red to gray, and 33,983 pixels change.
- The `0` before `56em` is two characters, with its space. Without it (162 characters), the first two colors blend, and 80,338 pixels change. Writing `2.5lh` again in its place gives the same picture in 168 characters.
- `#4443` is two characters shorter than `#D9D9D9`. With the opaque gray, 3,789 pixels change, by a single level out of 255. For the last color, `#4443` does not work: the shield turns dark red, and 33,984 pixels change.
- `46vw` is one character shorter than `184px`. `65%` would be one shorter again (162 characters for the two points), but the edge falls at y = 192.6 instead of 192, and 394 pixels change.
- `1q`, `6vw` and `43vw` each save one character on `1px`, `24px` and `172px`, for the same picture.
- `-42q` and `279q` each save one character on `-40px` and `264px`. The picture is not quite the same: 360 pixels change with `-40px`, and 431 with `264px`.
- The rules are nested. With `*{…}* *{…`, the same picture takes 166 characters.
- No space after a `%` in the polygon. With the six spaces, the same picture takes 170 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 175 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,169 pixels differ from the target by more than one level out of 255. They are on the edges of the two discs, on the left edge of the shield, and on the edges from y = 192 down. The left edge falls at x = 36.03, so its column of pixels is not quite gray. The discs are centered at y = 110.3, against 109.8 on the target. The slope on the right meets y = 192 at x = 365.1, against 363.3 on the target. Inside the gray disc on the right, 3,691 more pixels differ by one level: those are the `#dadada` ones.

The page must have no doctype. With one, the shield disappears, the discs become gray stripes as high as the canvas, and 59,679 pixels change. The CSS Battle judge gives the official code a 100% match.
