---
title: "Two thirds of a border blend in: two facing blocks in 84 characters"
ref: 2025-02-13
permalink: /2025/02/13/two-thirds-of-a-border-blend-in/
description: "How one border on html and body, and a negative margin on body, draw the two facing blocks of the February 13, 2025 CSS Battle target."
target: /assets/targets/2025-02-13.png
target_url: https://cssbattle.dev/play/b7Z7XfdAXFbEOBuT0a7Q
colors: ["#00b0c8", "#183539"]
player: levito
chars: 84
score: 779.62
match: 100
code: |
  <style>*{margin:30;border-inline:30vw solid#183539;*{margin:60-80;background:#00B0C8
---

The February 13 target shows two very dark green blocks on a turquoise background. They face each other, and each one has a part that sticks out toward the center. A narrow slit keeps them apart. Veit Lehmann gives the same 120px border to html and to body. The border of body lies over the one of html for 80px, in the same color, so only the last 40px show. A negative margin sets this overlap, and it opens the slit too.

Use **Teaching colors** to tell the border of html from the border of body.

{% include animations/2025-02-13.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                      /* html and body */
  margin: 30;                            /* html: 340 × 240px */
  border-inline: 30vw solid#183539;      /* 120px, left and right only */
  * {                                    /* body only */
    margin: 60-80;                       /* body: 260 × 120px */
    background: #00B0C8                  /* goes to the whole canvas */
```

## How it works

### 1. html draws the two blocks

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it. The first `*` matches both. The nested one matches what is inside another element: here, body only.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read in pixels, and html fills the height of the window, minus its margins. With `margin:30`, html is 400 − 2 × 30 = 340px wide and 300 − 2 × 30 = 240px high, borders included.

`border-inline` draws the left and right borders only. `30vw` is 30% of the 400px of the canvas: 120px. That makes two blocks of 120 × 240px, with 340 − 2 × 120 = 100px between them.

### 2. body gets the same border

body matches both rules. Its margin is the nested one, which comes later. It has no other border, so it keeps the first one: 120px on each side.

`60` is the margin at the top and at the bottom. In quirks mode, body fills html too, minus its own margins: 240 − 2 × 60 = 120px. It goes from y = 90 to y = 210. The two top margins add up, 30 + 60: the margins of html, the root of the page, never collapse with those of body.

### 3. The negative margin slides body, then opens the slit

There are only 100px between the borders of html, and the two borders of body take 240px. Without a negative margin, body starts at x = 150 and spills to the right.

Each negative margin gives body more room. But a box is never narrower than its own borders, so the first pixels only move it. The slit opens after -70px:

| side margin of body | body, from x to x | slit |
| --- | --- | --- |
| 0 | 150 to 390 | none |
| -40px | 110 to 350 | none |
| -70px | 80 to 320 | none |
| -75px | 75 to 325 | 10px |
| **-80px** | **70 to 330** | **20px** |
| -90px | 60 to 340 | 40px |

At -80px, body is 100 + 2 × 80 = 260px wide. The 260 − 2 × 120 = 20px left inside are the slit.

### 4. Two thirds of the border blend in

body is painted after html, so its borders cover those of html. The left one goes from x = 70 to x = 190, and the block of html stops at x = 150. Over 80px, dark green is painted on dark green. The last 40px stick out: this is the part that goes toward the center. The right side is its mirror image.

I checked with a red border on body: 28,800 pixels turn red. With a see-through border instead, only 9,600 pixels change. The 19,200 others, two thirds, lie over the blocks of html.

### 5. The background of body goes everywhere

Only body has a background. When html has none, the browser paints the one of body on the whole canvas. With a white background on html, body keeps its own to itself: all the turquoise turns white, except the slit.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| two blocks | 30 to 150, 250 to 370 | 30 to 270 | 120 × 240px each |
| parts that stick out | 150 to 190, 210 to 250 | 90 to 210 | 40 × 120px each |
| slit | 190 to 210 | 90 to 210 | 20 × 120px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The overlap saves a second thickness. With a border of just 40px on body, `border-width:10vw;margin:60 0`, the same picture takes 101 characters. With the whole border written a second time for body, it takes 116.
- `zoom` can also make the border of body thinner. With `zoom:.5;margin:120-40`, the same picture takes 93 characters.
- `-80` does two jobs: it centers body and it opens the slit. With `margin:60 0` (83 characters), body spills to the right, and 4,800 pixels change. With `margin:60-70` (84 characters), body is centered, but the slit is closed: 2,400 pixels change.
- `60` makes body shorter than html. With `margin:0-80` (83 characters), the parts that stick out are as high as the blocks, and 9,600 pixels change.
- The nested rule comes after the shared margin. Placed at the very start of the first rule (84 characters too), it loses: body gets the margin of html, and 15,600 pixels change.
- `border-inline` avoids the top and the bottom. With `border` (77 characters), 28,200 pixels change. With `border-block:0` added after it, the same picture takes 92 characters.
- `30vw` is one character shorter than `120px`. The `30` of the margin and the `30` of `30vw` have nothing in common: one is 30px, the other 120px. The border needs its unit. With `30` (82 characters) or `30%` (83 characters), the whole declaration is ignored, and all the dark green is gone: 67,200 pixels change.
- `60-80` and `solid#183539` need no space: the minus sign and the `#` are enough to start a new value. With both spaces, the same picture takes 86 characters.
- The rules are nested. Written side by side, `*{` then `* *{`, they give the same picture in 86 characters. With `body{` for the nested rule, it takes 87.
- The margins have no unit, thanks to quirks mode. With `px`, the same picture takes 91 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 94 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target. The page has no text, and nothing depends on the font: with a 60px monospace font on every element, I get the same picture.

The page must have no doctype. With one, the margins without a unit are ignored, and 69,120 pixels change. Adding `px` is not enough: html and body no longer fill the height, html is only 60px high, body has no height at all, and 52,800 pixels change. The CSS Battle judge gives the official code a 100% match.
