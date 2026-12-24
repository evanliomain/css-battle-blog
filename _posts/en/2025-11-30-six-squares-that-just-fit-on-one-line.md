---
title: "Six squares that just fit on one line: a chain in 138 characters"
ref: 2025-11-30
permalink: /2025/11/30/six-squares-that-just-fit-on-one-line/
description: "How six empty images with the same border, two of them stretched and two of them turned, draw the chain of the November 30, 2025 CSS Battle target."
target: /assets/targets/2025-11-30.png
target_url: https://cssbattle.dev/play/UCThiLXsujCIQkvlQg9P
colors: ["#e38f66", "#f7f3d7"]
player: emohdaziz
chars: 138
score: 707.36
match: 100
code: |
  <img><img x><img y><img y><img x><img><stYle>&{background:#e38f66;margin:107-18;*{*{border:38Q solid#f7f3d7}[y]{scale:1 2}[x]{rotate:45deg
---

The November 30 target shows a cream chain on a salmon background, from the left edge to the right edge: a small square, a diamond, a large square, a diamond, a small square. Mohamed Ali draws it with six empty images. They all have the same border, which makes six identical squares on one line. Two are then stretched to make the large square, and two are turned to make the diamonds.

Use **Teaching colors** to tell the six images apart, and **Wide view** to see what goes past the canvas.

{% include animations/2025-11-30.html lang=page.lang %}

## The code, spaced out

```css
<img><img x><img y><img y><img x><img>   /* six images, no src */
<stYle>                         /* same tag as <style> */
& {                             /* html */
  background: #e38f66;          /* the whole canvas */
  margin: 107-18;               /* 107px top and bottom, -18px on the sides */
  * {                           /* head and body */
    * {                         /* what is inside: the images */
      border: 38Q solid#f7f3d7  /* 35px drawn: a 70px square */
    }
    [y] {
      scale: 1 2                /* 70 × 140px */
    }
    [x] {
      rotate: 45deg             /* a diamond */
```

## How it works

### 1. An empty image is only a border

The browser adds html, head and body. The six images are in body, and so is the `<style>` tag, which is not displayed.

Outside any other rule, `&` matches html. The first `*` inside it matches head and body, and the second one what they contain. So the border goes to the images, not to body.

The images have no `src`. In my Chrome, their content is 0 × 0px, and only the border is left. `38Q` is 35.9px, and the browser rounds a border down to a whole pixel: 35px. The left and right borders meet in the middle, and so do the top and bottom ones. The result is a solid square of 70 × 70px.

### 2. Six squares, exactly one line

Images sit on a line, like the letters of a word. There is no space between the tags, so there is no gap between the squares. Six squares need 6 × 70 = 420px, more than the width of the canvas.

The margin of -18px makes html wider than the canvas: 400 + 2 × 18 = 436px. body keeps its default margin of 8px, and 436 − 2 × 8 = 420px are left. The six squares fit, with nothing to spare. The line goes from x = -10 to x = 410, so the canvas cuts 10px off the first and the last square.

For the height, 107px for html and 8px for body put the top of the line at y = 115. It ends at y = 185, and its middle is the middle of the canvas, y = 150.

### 3. Two images make the large square

`[y]` matches the elements that have a `y` attribute. The attribute needs no value.

`scale:1 2` keeps the width and doubles the height, around the center of the image. Each one becomes 70 × 140px, from y = 80 to y = 220. They are side by side, so together they make a square of 140 × 140px.

### 4. Two images make the diamonds

`rotate:45deg` turns the two `x` images around their centers. The diagonal of the square becomes horizontal: 70 × √2 = 99px from one tip to the other.

The turn does not change the place kept on the line, which is still 70px wide. So each diamond goes 14.5px past it on each side, over the squares next to it. Everything has the same color, and these tips do not show. Between two squares, a diamond is cut off at its left and at its right, and it touches each neighbor over 29px.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| small squares | 0 to 60, 340 to 400 | 115 to 185 | 60 × 70px each |
| diamonds | 60 to 130, 270 to 340 | 100.5 to 199.5 | 70 × 99px each |
| large square | 130 to 270 | 80 to 220 | 140 × 140px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The large square takes two images, but no margin. With a single `<img y>` and `scale:2;margin:0 35`, the same picture takes 141 characters. The margin is needed there, because scaling an image does not push its neighbors away: without it (129 characters), 11,064 pixels change.
- `scale:1 2` has to leave the width alone. With `scale:2` (136 characters), the two images overlap, the large square becomes 210px wide, and 5,460 pixels change.
- `38Q` is one character shorter than `35px`. Its neighbors do not work: `37Q` draws 34px, and 4,316 pixels change. `39Q` draws 36px, the six squares need 432px, the last one goes to the next line, and 11,938 pixels change.
- The -18px have no slack either. With `107-17` (138 characters too), body is 418px wide, the last square goes to the next line, and 9,342 pixels change.
- The second `*{` keeps the border off body. With only one (136 characters), head and body take the border too, and 34,329 pixels change. `img{` in place of `*{*{` gives the same picture, also in 138 characters.
- `<img>` is longer than `<a>`, but it is empty and it can be turned. With `<a>` in place of `<img>` (126 characters), each box keeps the height of a line of text and is 88px high. `scale` and `rotate` do nothing on these boxes, and 21,132 pixels change.
- No space between the images. With one (143 characters), there are 4px between the squares, the last one goes to the next line, and 12,862 pixels change.
- No space in `107-18`: the minus sign is enough to start the second value. With a space, the same picture takes 139 characters.
- The margin has no unit: without a doctype, the browser reads it as pixels. With `107px -18px`, the same picture takes 143 characters.
- No space before the `#` of the border. With it, the same picture takes 139 characters.
- Nothing is closed at the end. With `}}}</stYle>` added, the same picture takes 149 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 560 pixels differ from the target, 280 on each diamond. All of them are on its slanted edges, less than half a pixel away from the line. The horizontal and vertical edges are identical.

The page must have no doctype. With one, the margin without a unit is ignored, and 59,410 pixels change. With `107px -18px`, the doctype changes nothing.

Watch out for scrollbars too. html is wider than the canvas, so the page can scroll. If the scrollbars take up room in the 400 × 300px window, body gets narrower, and the last square goes to the next line. I render the page with the scrollbars hidden. The CSS Battle judge gives the official code a 100% match.
