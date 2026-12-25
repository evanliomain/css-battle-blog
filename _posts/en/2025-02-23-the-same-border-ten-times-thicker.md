---
title: "The same border, ten times thicker: five bands in 86 characters"
ref: 2025-02-23
permalink: /2025/02/23/the-same-border-ten-times-thicker/
description: "How one double border, zoomed by 10 on html and by 100 on body, draws the five green bands of the February 23, 2025 CSS Battle target."
target: /assets/targets/2025-02-23.png
target_url: https://cssbattle.dev/play/59AyfLzo2zs1ni3h4qLk
colors: ["#eac049", "#51a499"]
player: h_blierzt
chars: 86
score: 776.23
match: 100
code: |
  <stylE>*{border:double#EAC049 8q;margin:5 0;zoom:10;*{background:#51A499;margin:-9-7.2
---

The February 23 target shows five green bands on a mustard yellow background: thick, thin, thick, thin, thick. They have the same width, and they are stacked in the center. H_Bliertz does it the other way around: the green is the background, and all the yellow is border. html and body get the same double border, but body is zoomed ten times more. The border of html makes the yellow lines between the bands. The one of body makes the two yellow sides.

**Teaching colors** tell the two borders apart, and **Wide view** moves back to show the whole of body, which is much bigger than the canvas.

{% include animations/2025-02-23.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html and body */
  border: double#EAC049 8q;     /* html: 75px, body: 755px */
  margin: 5 0;                  /* html: 50px at the top and at the bottom */
  zoom: 10;                     /* html: × 10, body: × 100 */
  * {                           /* body only */
    background: #51A499;        /* goes to the whole canvas */
    margin: -9 -7.2             /* -900px and -720px */
```

## How it works

### 1. Two boxes, and a zoom that multiplies

There is only a `<style>` tag. The browser adds html, head and body, and head is not displayed. Two boxes are left: html, and body inside it.

The first `*` matches both. The second one is inside the first, so it only matches what is inside another element: body, but not html.

`zoom:10` multiplies all the lengths of an element by 10. It also applies to what the element contains. body is inside html, and it has its own `zoom:10`: its lengths are multiplied by 10 × 10 = 100.

| | zoom | border | margins |
| --- | --- | --- | --- |
| html | 10 | 75px | 50px and 0 |
| body | 100 | 755px | -900px and -720px |

### 2. html makes four lines

The page has no doctype, so it is in quirks mode. There, a margin without a unit counts as pixels, and html fills the height of the window, minus its margins. `margin:5 0` becomes 50px at the top and at the bottom: html goes from y = 50 to y = 250.

A `q` is a quarter of a millimeter, so `8q` is 7.559px. Times 10, that is 75.59px, and my Chrome rounds it down to 75px. A `double` border is split in three: a line, a gap, a line. Here, 75 ÷ 3 = 25px each.

- The top border gives two lines, from y = 50 to 75 and from y = 100 to 125.
- The bottom border gives two more, from y = 175 to 200 and from y = 225 to 250.
- 50px are left in the middle, between the two borders.

On its own, html would be a double frame, with sides too.

### 3. body makes the two sides

Times 100, `8q` is 755.9px, rounded down to 755px. The border of body is also split in three: a line of 252px, a gap of 251px, a line of 252px.

The inside of html starts at x = 75 and y = 125, and it is 250 × 50px. The negative margins make body bigger: 250 + 2 × 720 = 1,690px wide, and 50 + 2 × 900 = 1,850px high, since body fills html in quirks mode.

- On the left, body starts at 75 − 720 = -645. Its border ends 755px further, at x = 110. On the right, it starts at x = 290.
- At the top, body starts at 125 − 900 = -775. Its border ends at y = -20. At the bottom, it starts again at y = 320. Both are outside the canvas.

So the canvas only gets the inner line of body, on the left and on the right. body is painted after html, so this line hides the sides of html and the ends of its gaps. 180px are left in the middle, where the lines of html show.

### 4. The green goes behind everything

The green is on body, and html has no background. In that case, the background of body goes to the whole canvas, and body itself paints nothing. It is behind the border of html, not over it.

That is why the lines of html stay visible. If I move `background` to the first `*`, html has a background too. Then body paints its own one, over html. The four lines disappear, and only one green column of 180 × 300px is left.

On the target, I measure:

| green band | x | y | size |
| --- | --- | --- | --- |
| first | 110 to 290 | 0 to 50 | 180 × 50px |
| second | 110 to 290 | 75 to 100 | 180 × 25px |
| third | 110 to 290 | 125 to 175 | 180 × 50px |
| fourth | 110 to 290 | 200 to 225 | 180 × 25px |
| fifth | 110 to 290 | 250 to 300 | 180 × 50px |

## Golf notes

The pixel counts below compare each variant with my render of the official code. "Same picture" means 0 pixels.

- The zoom lets one border serve twice. Without any zoom, body needs its own `border-width:800q`, and the same picture takes 100 characters.
- The zoom is on both boxes, and that is shorter too. With `zoom:10` on body only, `80q`, `50 0` and `-90-72`, the same picture takes 88 characters.
- `double` gives two lines for one border. With `solid` (85 characters), the two thin bands disappear, and 9,000 pixels change.
- `8q` gives the right size in two characters. `7px` and `8px` (87 characters) are wrong: 26,160 and 26,400 pixels change. `7.55px` gives the same picture in 90 characters.
- `7.5px` alone (89 characters) is right for html, but the border of body is only 750px: the bands are 10px too wide, and 2,000 pixels change. With `-7.15` for the sides, the same picture takes 90 characters.
- For body, one unit of margin is 100px, so the sides need a decimal. With `-7` (84 characters), the bands are only 140px wide, and 8,000 pixels change.
- The top and the bottom only have to push the border out of the canvas. `-8.8` is just enough: same picture, 88 characters. `-9` does it in fewer characters. With `-8` (86 characters), the border comes in, and 19,800 pixels change.
- `margin:-9` alone (82 characters) pushes the sides out too: the frame of html is visible, and 39,000 pixels change. `margin:-7.2` alone (84 characters) turns the whole canvas yellow, and 36,000 pixels change.
- Moving `background` to the first `*` does not save anything: 86 characters too, and 18,000 pixels change.
- The minus sign separates the two numbers of `-9-7.2`. With a space, the same picture takes 87 characters.
- No space is needed before the `#`. With one, the same picture takes 87 characters. The space after the color is needed: `#EAC0498q` (85 characters) is not a color, both borders disappear, and 84,000 pixels change.
- The second rule is nested in the first. With `}* *{` instead, the same picture takes 88 characters.
- The margins have no unit. With `px`, `-9px -7.2px` needs its space back, and the same picture takes 93 characters.
- The capital E of `<stylE>` changes nothing: with `<style>`, the picture and the length are the same.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 96 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target.

This is with one screen pixel per CSS pixel. On a screen with two, Chrome rounds the borders to half a pixel: 75.5px and 755.5px. The edges move by 1px at most. Compared with the target enlarged twice, 3,024 pixels out of 480,000 differ.

Hide the scroll bars: body goes far past the right and the bottom of the canvas. With visible scroll bars of 15px, html is smaller, and 22,950 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 50,500 pixels change. Adding `px` is not enough: html and body no longer fill the height of the window, and 45,200 pixels change. The CSS Battle judge gives the official code a 100% match.
