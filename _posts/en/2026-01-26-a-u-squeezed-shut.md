---
title: "A U squeezed shut: a trident and two bars in 121 characters"
ref: 2026-01-26
permalink: /2026/01/26/a-u-squeezed-shut/
description: "How one border without a top draws a trident and two bars in the January 26, 2026 CSS Battle target."
target: /assets/targets/2026-01-26.png
target_url: https://cssbattle.dev/play/JgRWl8HW7JykAFby14ha
colors: ["#e3ddd2", "#5370d9"]
player: jrojko
chars: 121
score: 726.24
match: 100
code: |
  <img><img><style>*{margin:50 120;background:#A975;border:solid 32q#5370D9;border-top:0;*{margin:0 20;*{margin:0-420 0 100
---

The January 26 target shows a blue trident on a beige background: three prongs on a base, the middle one twice as wide, with a small bar on each side at the top. Juraj Rojko draws it with one border for four boxes. This border has no top, so it makes a U. On html, the U is open. On body and on two empty images, it has no room inside: it becomes a solid block.

With **Teaching colors**, html, body and the two images each have their own color. The **Wide view** shows where the line of images goes, on the left of the canvas.

{% include animations/2026-01-26.html lang=page.lang %}

## The code, spaced out

```css
<img><img>
<style>
* {                              /* everything */
  margin: 50 120;                /* html keeps this one */
  background: #A975;             /* a brown at one third */
  border: solid 32q #5370D9;     /* 30px in the end */
  border-top: 0;                 /* a U */
  * {                            /* all but html */
    margin: 0 20;                /* body keeps this one */
    * {                          /* what body holds */
      margin: 0 -420 0 100;      /* places both images */
```

## How it works

### 1. Three nested stars

The page holds html, body, the two images and `<style>`, which sits in body and is not displayed.

- `*` matches everything. The background and the border are only written here, so every box gets them.
- The second `*` matches what is inside another element: all but html.
- The third `*` is one level deeper: the images, and `<style>`.

Each level only changes the margin. The three selectors have the same weight, so the last rule that matches wins: html keeps `50 120`, body keeps `0 20`, and the images keep `0-420 0 100`.

### 2. html, the open U

The side margins of 120px leave 400 - 240 = 160px. There is no doctype, so html also fills the height of the window, minus its margins: 300 - 100 = 200px. The box goes from (120, 50) to (280, 250).

The border is `32q`, or 30.24px, which my Chrome rounds down to 30px. `border-top:0` then removes the top one. Three sides are left: two thin columns and a base. Inside, there is room for 100 × 170px.

### 3. body, the shut U

Without a doctype, body fills the height of html too: 170px. For the width, its margins of 20px leave 100 - 40 = 60px, and its two side borders take 30px each. The content is 0px wide.

The two sides of the U touch, and body is a solid block of 60 × 170px, from x = 170 to 230. This is the middle prong. A gap of 20px is left on each side, which is the margin of body.

The bottom of body touches the base of html, at y = 220. The two boxes look like one shape.

### 4. An image is a U with nothing in it

The images have no file, and their content is 0 × 0px. Only the border is left: 30 + 30 = 60px wide, and 30px high. Again, a solid block.

They rest on the baseline of the line of text, at y = 80. Their top is at y = 50, level with body and html.

### 5. One margin, two places

`0-420 0 100` is four values: 0 at the top, -420px on the right, 0 at the bottom, 100px on the left. Both images have it.

The content of body is 0px wide, so the line starts at x = 200, the center of the canvas.

- The first image is pushed 100px to the right. It goes from x = 300 to 360.
- Its right margin takes the line back by 420px, to x = -60.
- The second one is pushed 100px to the right too. It goes from x = 40 to 100.

So the first image is the right bar, and the second one is the left bar. Each image moves the line by 100 + 60 - 420 = -260px, and this is the distance between the two bars.

### 6. A see-through background

`#A975` has four digits, and the last one is the opacity. It is the short way to write `#AA997755`: a brown at 33.3%.

The background of html goes to the whole canvas. Over the white page, the brown gives a beige: `#e3ddd2`, the same on all 91,200 pixels around the blue.

body and the images have this background too, on top of the first one. It would make a darker beige. But they are made of borders only, and the blue is opaque: it hides everything. I checked by giving a red background to body and the images: no pixel changes.

### 7. On the target

All the edges fall on whole pixels.

| Shape | Position | Size |
| --- | --- | --- |
| Left bar | (40, 50) | 60 × 30px |
| Left prong | (120, 50) | 30 × 170px |
| Middle prong | (170, 50) | 60 × 170px |
| Right prong | (250, 50) | 30 × 170px |
| Right bar | (300, 50) | 60 × 30px |
| Base | (120, 220) | 160 × 30px |

The boxes touch at most, they never cover each other. So the painting order doesn't matter here.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes by that much.

- `border-top:0` costs 13 characters with its semicolon. Without it (108 characters), html gets a lid, body starts 30px lower, the images become squares of 60px, and 12,000 pixels change.
- It has to come after `border`, which sets the four sides. Before it, with `border-top:0;border:solid 32q#5370D9` (121 characters too), the lid is back, and the same number of pixels change.
- The three sides can be written another way. With `border:solid#5370D9;border-width:0 32q 32q`, the same picture takes 127 characters.
- `32q` is rounded down to 30px. With `30px`, the same picture takes 122 characters. `31q` is rounded down to 29px: a slit of 4px opens in the middle of body, and 1,872 pixels change. In this slit, I can see the darker beige of body, `#d0c6b4`.
- The translucent color is shorter. With `#E3DCD1`, the color of the target, the same picture takes 123 characters.
- The nested `*` are shorter than names. With `body` for the second one, the same picture takes 124 characters. With `img` for the third one, it takes 123.
- Nesting saves the closing braces. With three separate rules, `*{…}body{margin:0 20}img{margin:0-420 0 100`, the same picture takes 126 characters.
- The minus sign separates the values. With a space, `0 -420`, the same picture takes 122 characters.
- The second image costs 5 characters. Without it (116 characters), the left bar is missing, and 1,800 pixels change.
- The page has no doctype, so lengths can go without a unit. With `px` on the five values that need one, the same picture takes 131 characters.
- Nothing is closed at the end. With `}}}</style>`, the same picture takes 132 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the edges are in the exact place. Only the beige is not quite the same: `#e3ddd2` in my render, `#e3dcd1` in the target. It is one level of green and one level of blue, too little to see.

With a doctype, the lengths without a unit are ignored. With `px` added, html and body no longer fill the height: html is 94px high instead of 200, and the prongs are cut short. The CSS Battle judge gives the official code a 100% match.
