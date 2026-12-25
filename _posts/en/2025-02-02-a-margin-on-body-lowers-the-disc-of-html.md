---
title: "A margin on body lowers the disc of html: a stepped bar over a disc in 135 characters"
ref: 2025-02-02
permalink: /2025/02/02/a-margin-on-body-lowers-the-disc-of-html/
description: "How a gradient on html and three shadows of an invisible body draw the teal stepped bar and the violet disc of the February 2, 2025 CSS Battle target."
target: /assets/targets/2025-02-02.png
target_url: https://cssbattle.dev/play/LTYpGIPGySVG1ZgvBB25
colors: ["#46487c", "#eed9d9", "#469dba"]
player: 7R9WlalkmnObnjX3U0aolPmO0vO2
chars: 135
score: 710.47
match: 100
code: |
  <style>&{background:radial-gradient(1q,#46487C,60px,#a443);*{color:469DBA;margin:45%30%0 60;box-shadow:64q -45vw#EED9D9,64q -64q,0-30vw
---

The February 2 target shows a teal bar on a pale pink background. A square stands on its left end, and another one hangs under its right end. A dark violet disc sits between the bar and the bottom edge. VerenaBerg paints the disc on html, and the bar with three shadows of body. body itself paints nothing, but its top margin does two jobs: it places the shadows, and it lowers the disc.

Use **Teaching colors** to tell the three shadows apart, and **Wide view** to see html go below the canvas.

{% include animations/2025-02-02.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                              /* html */
  background: radial-gradient(
    1q,                          /* a circle */
    #46487C,                     /* violet from the center */
    60px,                        /* a hint: up to here */
    #a443                        /* pink beyond */
  );
  * {                            /* body */
    color: 469DBA;               /* the teal of the shadows */
    margin: 45%30%0 60;          /* 180px, 120px, 0, 60px */
    box-shadow:
      64q -45vw#EED9D9,          /* a pink cover, in front */
      64q -64q,                  /* teal, to the right */
      0-30vw                     /* teal, straight up */
```

## How it works

### 1. Two boxes

`&` outside of any rule is the root of the page, html. The nested `*` matches everything inside html. head and style are matched too, but they are not displayed. So body is the only box that gets this rule.

`margin:45%30%0 60` has four values. The percentages are taken from the width, 400px, even for the top:

- top: 45% of 400 = 180px;
- right: 30% of 400 = 120px;
- bottom: 0;
- left: 60px.

The width of body is 400 − 60 − 120 = 220px. The page has no doctype, so it is in quirks mode, and body fills the height that is left: 300 − 180 = 120px. body has no background and no text: it is see-through.

### 2. A margin that makes html taller

In quirks mode, html fills the window: 300px. The top margin of body comes on top of that. Here is what I read with three values of this margin:

| top margin | html | body | center of the disc |
| --- | --- | --- | --- |
| `0` | 300px high | y = 0 to 300 | y = 150 |
| `25%` | 400px high | y = 100 to 300 | y = 200 |
| `45%` | 480px high | y = 180 to 300 | y = 240 |

The background of html covers the whole canvas, but its image has the size of html, 400 × 480px. The gradient is centered in it, at (200, 240). The next copy of the image would start at y = 480, below the canvas. There is only one disc to see.

### 3. A length alone between two commas

`60px` has no color. This is a color hint: it tells where the middle of the mix between two colors falls. The last color has no position, so it is at the end of the gradient, at `1q`, or 0.945px. A position cannot come before the previous one, so the pink moves up to 60px, right on the hint.

The mix would start at the center and end at 60px, and its middle is at 60px too. Nothing is mixed: the violet stays flat up to 60px, then the pink starts. The solution of [February 6]({{ '/2025/02/06/one-triangle-turns-two-rings-into-a-ribbon/' | relative_url }}) uses the same trick. There, a `0` after the next color brings it onto the hint. Here, the size `1q` does it, with no `0`.

### 4. A see-through pink

`#a443` is `#aa4444` with an opacity of `33`, or 51 ÷ 255 = 20%. The page behind is white:

- red: 0.2 × 170 + 0.8 × 255 = 238;
- green and blue: 0.2 × 68 + 0.8 × 255 = 217.6.

The pink of the target is `#eed9d9`, or 238, 217, 217. My Chrome paints a fine mix of `#eed9d9` and `#eedada`. One level out of 255 does not show.

### 5. Three copies of body

Each shadow is a copy of the box of body, 220 × 120px, moved and not blurred. `64q` is 60.47px, `45vw` is 180px and `30vw` is 120px.

| shadow | x | y | color |
| --- | --- | --- | --- |
| `64q -45vw#EED9D9` | 120.47 to 340.47 | 0 to 120 | pink |
| `64q -64q` | 120.47 to 340.47 | 119.53 to 239.53 | teal |
| `0-30vw` | 60 to 280 | 60 to 180 | teal |

The two last ones have no color of their own. They take the one of `color`, `469DBA`. In quirks mode, `color` accepts a color without its `#`.

### 6. No shadow under body

A shadow is never painted under its own box, even if the box is see-through. body goes from x = 60 to 280 and from y = 180 to 300. The bottom of the second shadow is cut there. Below y = 180, only the part on the right is left, from x = 280 to 340.47: this is the square under the right end of the bar.

The disc goes from x = 140 to 260 and from y = 180 to 300. It fits in the box of body, so no shadow touches it.

### 7. The pink cover

The first shadow of the list is painted in front of the others. It is in the color of the background, and it covers the third shadow from x = 120.47 to 280, above y = 120. What is left of the top is the square on the left, from x = 60 to 120.47.

It also hides the first 0.47px of the second shadow. The top of the bar is straight, at y = 120.

### 8. Against the target

| | computed | on the target |
| --- | --- | --- |
| bar, sides | x = 60 to 340.47 | x = 60 to 340 |
| bar, top and bottom | y = 120 to 180 | y = 120 to 180 |
| square on the left, right side | x = 120.47 | x = 120 |
| square on the right, bottom | y = 239.53 | y = 240 |
| disc | x = 140 to 260 | x = 140 to 260 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `64q` is one character shorter than `60px` or `15vw`, and it is used three times. With `60px` three times, the edges are at 120, 240 and 340, 301 pixels change, and the code takes 138 characters.
- `45vw` and `30vw` are each one character shorter than `180px` and `120px`. Each of these gives the same picture in 136 characters.
- `45%30%0 60` needs only one space. With `180 120 0 60`, the same picture takes 137 characters.
- The left margin cannot be left out. With `margin:45%30%0` (132 characters), it is 30% like the right one, body is narrower, and 13,117 pixels change.
- The color written once in `color` saves one character. With `#469DBA` in each of the two teal shadows and no `color`, the same picture takes 136 characters.
- `469DBA` saves its `#`: with it, the same picture takes 136 characters. This works for `color`, not for the background. With `46487C` in the gradient (134 characters), the whole background is dropped, and 69,720 pixels change.
- `#a443` is two characters shorter than `#EED9D9`. With the latter in the gradient, the code takes 137 characters, and 34,611 pixels change by one level.
- The pink shadow needs an opaque color. With `#a443` there (133 characters), the teal shows through, and 26,520 pixels change.
- The hint saves nothing: `#46487C,60px` and `#46487C 60px` have the same length, and both give the same picture in 135 characters.
- `1q` is shorter than `circle`, and it lets the pink go without a position. With `circle,#46487C 60px,#a443 0`, the same picture takes 141 characters. With no size at all (132 characters), the last color goes to the corner of the image, the disc turns into a wide blur, and 69,717 pixels change.
- The pink shadow has to come first. In last place (135 characters too), the teal ones hide it, and 9,661 pixels change. In the middle (135 characters), the second shadow sticks out by 0.47px above the bar, and 221 pixels change.
- `0-30vw` and `-45vw#EED9D9` do without a space. Each space would add a character for the same picture.
- The space in `64q -45vw` and in `64q -64q` is needed. Without either one (134 characters), the browser reads a single number with an unknown unit. The whole `box-shadow` is dropped, and 39,826 pixels change.
- `&` and `*` are short names for html and body. With `html{`, or with `body{`, the same picture takes 138 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 145 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 34,987 pixels differ from the target. 34,555 of them are off by one level out of 255, almost all in the pink of the gradient. The other 432 are on edges:

- 241 on the three edges placed by `64q`: x = 120.47, x = 340.47 and y = 239.53. My Chrome mixes teal and pink there, up to 80 levels away from the target;
- 191 on the edge of the disc, less than 1px from it. In my Chrome, the edge of the gradient is not smoothed, and the one of the target is.

Nothing depends on the font: with another font and another size on html, no pixel changes.

The page must have no doctype. With one, the margin is ignored because `60` has no unit, and so is the color without its `#`. html is only 8px high, its background repeats every 8px, and 48,772 pixels change. With `60px` and `#469DBA`, body is 0px high and has no shadow to show, html is 180px high, and 50,415 pixels change. The CSS Battle judge gives the official code a 100% match.
