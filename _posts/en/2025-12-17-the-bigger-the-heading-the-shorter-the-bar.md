---
title: "The bigger the heading, the shorter the bar: an app window in 206 characters"
ref: 2025-12-17
permalink: /2025/12/17/the-bigger-the-heading-the-shorter-the-bar/
description: "How three empty images, three empty headings and one CSS variable draw the dots and the bars of the December 17, 2025 CSS Battle target."
target: /assets/targets/2025-12-17.png
target_url: https://cssbattle.dev/play/PD1RVCBVhUGKYXTqJOpR
colors: ["#45b45b", "#194247", "#fabc0d", "#e3473c"]
player: levito
chars: 206
score: 656.15
match: 100
code: |
  <img><img y><img><h1 y><h2><h4><style>*{padding:10;background:var(--b,#45B45B)}&>*{&,img{margin:0 10 4%0;border-radius:5vw}margin:50 60;background:#194247}[y]{--b:#FABC0D;+*{--b:#E3473C;~*{margin:10 0 0 5em
---

The December 17 target shows a dark app window with rounded corners on a green background. At its top left are three dots: green, yellow and red. Below them, three bars, yellow, red and green, end at the same place on the right, and each one is longer than the one above. Veit Lehmann draws the dots with three empty images and the bars with three empty headings. All three headings have the same left margin, `5em`, but not the same font size, so each bar gets its own length.

Use **Teaching colors** to tell the window, the images and the headings apart.

{% include animations/2025-12-17.html lang=page.lang %}

## The code, spaced out

```css
<img><img y><img>               /* the three dots */
<h1 y><h2><h4>                  /* the three bars */
<style>
* {
  padding: 10;                  /* 10 + 0 + 10 = 20px */
  background: var(--b,#45B45B)  /* green, unless --b exists */
}
& > * {                         /* body */
  &, img {                      /* body and the images */
    margin: 0 10 4%0;           /* 10px on the right, 9.6px below */
    border-radius: 5vw          /* 20px */
  }
  margin: 50 60;                /* body only: replaces the margin above */
  background: #194247
}
[y] {                           /* second image, h1 */
  --b: #FABC0D;
  + * {                         /* third image, h2 */
    --b: #E3473C;
    ~ * {                       /* h1, h2, h4 */
      margin: 10 0 0 5em        /* 1em = 32px, 24px, 16px */
```

## How it works

### 1. Six empty elements, all siblings

The browser adds html, head and body. The three images and the three headings are all children of body. No heading is closed, but the start of a new heading closes the one before it, so h1, h2 and h4 are siblings. The `<style>` tag ends up inside h4, and it is not displayed.

The images have no file and the headings have no text. In my Chrome, their content is 0px high. `padding:10` adds 10px on each side, so each of them is 20px high. The images are 20px wide too. The headings are blocks: they take the width that is available.

### 2. body is the window

Outside any other rule, `&` matches html, so `&>*` matches its children: head, which is not displayed, and body.

html has a padding of 10px, like everything else. body adds a margin of `50 60`. The window starts at x = 10 + 60 = 70 and at y = 10 + 50 = 60. Its width is 400 − 2 × 70 = 260px. The page has no doctype, so it is in quirks mode, where body fills the height that is left: 300 − 2 × 60 = 180px.

### 3. The dots share a rule with the window

`&,img` matches body and the images inside it. Both get `border-radius:5vw`, 5% of the 400px of the canvas: 20px. That is the radius of the corners of the window. An image is only 20px wide, so there is no room for two radii of 20px. The browser cuts them down to 10px, and the image becomes a disc.

The rule also gives a margin to both, but `margin:50 60` comes later with the same specificity, so it wins on body. The images keep theirs: 10px on the right, between the dots, and 4% below. A percentage in a margin is a part of the width of the parent. Here, that is the inside of body, 240px, and 4% of it is 9.6px.

### 4. Same margin, three lengths

`[y]+*~*` matches the siblings after the third image: h1, h2 and h4. They all get `margin:10 0 0 5em`.

In a margin, 1em is the font size of the element itself. The browser gives a different one to each heading, and it does not matter that there is no text. All the bars end at x = 320, 10px before the edge of the window. Only their start moves:

| | font size | left margin | x | width |
| --- | --- | --- | --- | --- |
| h1 | 32px | 160px | 240 to 320 | 80px |
| h2 | 24px | 120px | 200 to 320 | 120px |
| h4 | 16px | 80px | 160 to 320 | 160px |

The bigger the heading, the shorter the bar.

The dots end at y = 90. Then come the 9.6px below the images and the 10px above h1, so the first bar starts at y = 109.6. Chrome paints it at 110. The next bars come 30px and 60px lower: 20px of bar and 10px of margin each time.

### 5. One background, four colors

Every element has the background `var(--b,#45B45B)`: the value of `--b`, or green if `--b` does not exist.

- html, the first image and h4 have no `--b`. They are green, and the background of html covers the whole canvas.
- `[y]` matches the second image and h1: yellow.
- `[y]+*` matches the element right after each of them, the third image and h2: red.
- body has its own background, the dark `#194247`.

A variable is passed on to children, not to siblings. That is why h4, just after the red h2, is green again.

On the target, I measure:

| | x | y | color |
| --- | --- | --- | --- |
| window | 70 to 330 | 60 to 240 | `#194247` |
| dots | 80 to 100, 110 to 130, 140 to 160 | 70 to 90 | green, yellow, red |
| first bar | 240 to 320 | 110 to 130 | `#fabc0d` |
| second bar | 200 to 320 | 140 to 160 | `#e3473c` |
| third bar | 160 to 320 | 170 to 190 | `#45b45b` |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The three lengths cost a single declaration. With three `h1` instead of `h1`, `h2` and `h4` (206 characters too), all the bars are 80px wide, and 2,400 pixels change.
- `--b` is shorter to write than `background`, and it is set twice. With `background` in each rule and no variable, the same picture takes 211 characters.
- The attribute `y` is used twice, and so is the rule that follows it. One selector colors a dot and a bar.
- `~*` sits inside `+*`, so it starts from the third image and only matches the headings. Placed one level higher, in `[y]` (206 characters too), it also matches the third image, which moves from x = 140 to x = 220, and 672 pixels change.
- With `h1,h2,h4{` instead of the nested `~*{`, the same picture takes 213 characters.
- `<p>` is one character shorter than `<h4>` and has the same font size, 16px. But a `<p>` does not close h2: it ends up inside it, it inherits the red, and 8,960 pixels change.
- `4%0` needs no space. With `10 0`, the same picture takes 207 characters.
- `5vw` is one character shorter than `20px`, which gives the same picture in 207 characters. The unit is needed: quirks mode does not accept `border-radius:10`. Nothing is rounded any more, and 820 pixels change.
- `&,img` sits inside `&>*`. With two rules side by side, `&>*,img{` and `&>*{`, the same picture takes 208 characters.
- `margin:50 60` has to come after that nested rule. With the two declarations of body written first (207 characters), body gets the margin of the images, and 68,602 pixels change.
- There is no space between the images. A space is text, and it takes room: with one after each of the first two images (208 characters), the dots move apart, the bars go down, and 3,472 pixels change.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 216 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 217 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 353 pixels differ from the target. All of them are on the edges of the four round corners and of the three dots, less than 1px away from the curve. The straight edges are identical.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 49,914 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 143.6px high, the bars are 4px lower, and 12,310 pixels change. The CSS Battle judge gives the official code a 100% match.
