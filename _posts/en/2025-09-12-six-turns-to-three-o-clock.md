---
title: "Six turns to three o'clock: a yellow clock in 199 characters"
ref: 2025-09-12
permalink: /2025/09/12/six-turns-to-three-o-clock/
description: "How one radial gradient, seen through four turned strips, and the shadow of an empty image draw the clock of the September 12, 2025 CSS Battle target."
target: /assets/targets/2025-09-12.png
target_url: https://cssbattle.dev/play/S777cDYs3i8iZJ2UqSNJ
colors: ["#f3da7a", "#d24444"]
player: beo
chars: 199
score: 660.03
match: 100
code: |
  <dl><dl><dl><dl><img><style>img{padding:30 40;translate:-75q;box-shadow:5vw 5vw#F3DA7A}&,dl{background:radial-gradient(1q,#D24444 7.2em,#F3DA7A 0 143q,#D24444);*{height:20;font:14q'';offset:ray(45deg
---

The September 12 target shows a pale yellow clock on a red background: a ring, eight marks and two hands at a right angle. Beo nests six boxes and turns each one 45° inside the one before. One radial gradient draws the ring on html, then the marks on four thin strips. The sixth box is an empty image, and its shadow makes the hands.

Use **Teaching colors** to tell the four strips apart, and **Wide view** to see where they go past the canvas.

{% include animations/2025-09-12.html lang=page.lang %}

## The code, spaced out

```css
<dl><dl><dl><dl><img>          /* five boxes, one inside the other */
<style>
img {
  padding: 30 40;              /* with the 20px height: 80 × 80px */
  translate: -75q;             /* 70.9px back, along the axis of the last dl */
  box-shadow: 5vw 5vw#F3DA7A   /* the hands */
}
&, dl {                        /* html and the four dl */
  background:
    radial-gradient(
      1q,                      /* a tiny circle */
      #D24444 7.2em,           /* red up to 115.2px on html, 95.2px on dl */
      #F3DA7A 0 143q,          /* yellow up to 135.1px */
      #D24444                  /* then red */
    );
  * {                          /* body, the four dl and img */
    height: 20;
    font: 14q'';               /* 1em = 13.2px */
    offset: ray(45deg          /* centered, then turned */
```

## How it works

### 1. html makes the ring

`&` matches html, and its background fills the canvas. The gradient is red up to `7.2em`. On html, 1em is 16px: 7.2 × 16 = 115.2px. Then it is yellow up to `143q`, which is 135.1px, and red again.

The `0` before `143q` means "no earlier than the stop before". The yellow starts right where the red ends, so the edge is sharp. The last red has no position: it goes to 100%, the end of the circle of `1q`. That is less than 1px from the center, so it moves up to 135.1px. This edge is sharp too.

### 2. Six boxes that turn

The browser adds html and body. The tags go one inside the other: body, four dl, then img. The `<style>` tag is not displayed.

`&,dl{…;*{…}}` matches everything inside html or inside a dl. So these six boxes all get `height:20`, the small font and `offset:ray(45deg)`.

The ray starts from the center of the parent, and the center of the box goes there. `45deg` is counted from straight up, clockwise. The box then lines up with the ray: its horizontal axis points up and to the right. That is a turn of 45° to the left.

A box takes its children along when it turns, so the turns add up. I measured the corners of the boxes. They all have their center at (200, 150), before the `translate` of img:

| box | total turn | what it draws |
| --- | --- | --- |
| body | 45° | nothing |
| first dl | 90° | top and bottom marks |
| second dl | 135° | top left and bottom right |
| third dl | 180° | left and right |
| fourth dl | 225° | top right and bottom left |
| img | 270° | the two hands |

body has no background. It only adds its 45°.

### 3. The same gradient, a smaller font

body is 400 − 2 × 8 = 384px wide, because of its default margins. The four dl have the same width, and they are 20px high. Each one is a thin strip through the center of the clock.

They have the same gradient as html, also centered. But `font:14q''` makes their text smaller: 14q is 13.23px. So `7.2em` is now 7.2 × 13.23 = 95.2px. `143q` does not depend on the font: the yellow still stops at 135.1px.

On a strip, the yellow is 20px longer toward the center than on the ring. That gives two marks, 20px wide, that stick out inside the ring by 20px. The rest of the strip is red, like the canvas. The strips only cross near the center, where they are all red, so they do not hide each other's marks.

### 4. An empty image, 80px wide

img has no source, so its content is 0px wide. `height:20` still counts. With the padding, the box is 40 + 40 = 80px wide and 30 + 20 + 30 = 80px high.

`translate:-75q` moves it by 70.9px. This happens along the axes of its parent, the fourth dl, which is turned by 225°. There, going back means going up and to the right on the screen. 70.9px on a diagonal is 50.1px to the right and 50.1px up.

### 5. A shadow in an L

The shadow is the same square, moved 20px to the right and 20px down. But it turns with img, by 270°. On the screen, it goes 20px down and 20px to the left.

A box shadow is never painted under its own box, even when the box is transparent. The box hides a square of 60 × 60px in the corner of the shadow. What is left is an L with two arms of 80px, 20px thick: the hands. On the target, they go from x = 190 to 270 and from y = 80 to 160.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `font:14q''` changes one number in the gradient, without a second gradient. With the gradient written twice, `7.2em` for html and `95.2px` for dl, the same picture takes 259 characters. With a variable, `var(--a,7.2em)` and `--a:95.2px`, it takes 208.
- The two quotes are an empty font name. Without them (197 characters), the declaration is ignored, 1em stays at 16px everywhere, the marks disappear, and 3,342 pixels change. `font-size:14q` gives the same picture in 202 characters.
- `&,dl` keeps the background away from img. With `*` instead (196 characters), img gets a red background that covers the top right mark, and 665 pixels change.
- `&` is shorter than `html`: with `html`, the same picture takes 202 characters.
- `offset` centers and turns. With `rotate:45deg` (195 characters), the boxes turn but are not centered, and 12,081 pixels change.
- The number of dl matters for the marks and for the hands. With three (195 characters), two marks are missing, the hands are turned by 45°, and 5,355 pixels change.
- img has a width of 0 on its own. With `<p>` (195 characters), the box takes the width of its parent, and 4,528 pixels change. It needs a `width:0`, and the same picture takes 203 characters.
- `1q` ends the gradient at once. With `circle` (203 characters), the last red goes to the corner of the box, the yellow fades out slowly, and 62,639 pixels change. With a `0` on the last red, the same picture takes 205 characters.
- `5vw` is one character shorter than `20px`. With `20px 20px`, the same picture takes 201 characters.
- The rule of the six boxes is nested. With `}* *{` instead of `;*{`, the same picture takes 201 characters.
- The height and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 205 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 210 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,266 pixels differ from the target. All of them are on the edges of the shapes. On my render, the gradient goes from red to yellow in one step, while the target has a few pixels in between. The hands are 0.1px too far right and too high.

The strips are wider than the page once turned, so the page can scroll. If your browser shows scrollbars that take up 15px, html is smaller, and the whole clock moves 7.5px to the left and 7.5px up.

The page must have no doctype. With one, html is only 41px high, the ring no longer has the right shape, and 27,954 pixels change. Adding `px` is not enough: 28,939 pixels change. The CSS Battle judge gives the official code a 100% match.
