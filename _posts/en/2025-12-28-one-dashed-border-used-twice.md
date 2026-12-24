---
title: "One dashed border, used twice: six blocks on two stems in 98 characters"
ref: 2025-12-28
permalink: /2025/12/28/one-dashed-border-used-twice/
description: "How html and body draw the two columns of the December 28, 2025 CSS Battle target with one dashed border, two margins and one scale."
target: /assets/targets/2025-12-28.png
target_url: https://cssbattle.dev/play/TQ5YYBnyq8rIuAm5DUNB
colors: ["#74b15c", "#1a552b"]
player: selenit
chars: 98
score: 757.19
match: 100
code: |
  <style>*{border-inline:dashed 64q#1A552B;margin:-52 90;*{background:#74B15C;margin:-18;scale:2.5.5
---

The December 28 target shows two dark green columns on a light green background. Each one is a stem that goes from top to bottom, with three wider blocks on it. Ilya Streltsyn writes a single dashed border, and html and body both get it. On html, it makes the two stems. On body, widened and flattened by `scale`, it makes the six blocks.

Use **Teaching colors** to tell html from body, and **Wide view** to see the dashes that go past the canvas.

{% include animations/2025-12-28.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html and body */
  border-inline: dashed 64q #1A552B;   /* left and right, 60px */
  margin: -52 90;                  /* html: the stems */
  * {                              /* body: the blocks */
    background: #74B15C;           /* goes to the canvas */
    margin: -18;
    scale: 2.5 .5;                 /* wider, and half as high */
```

## How it works

### 1. Two elements, one border

The page has no visible tag. The `<style>` ends up in head, which is not displayed. Only html and body are left.

The outer `*` matches both, so both get the border. `border-inline` draws only the left and the right sides here. `64q` is 60.47px, and Chrome draws 60px.

The nested `*` needs an element inside another one. It matches body, not html. On body, its margin of -18 replaces the outer one.

### 2. The box of html

The margins of 90 leave 400 − 90 − 90 = 220px of width: 60 for each border, and 100 between them.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. With margins of -52, that is 300 + 52 + 52 = 404px. html goes from y = -52 to y = 352, past the canvas at the top and at the bottom.

### 3. The dashes of html

I measure dashes of 120px, twice the width of the border. A border of 404px holds three of them, with two gaps of 22px:

| | y |
| --- | --- |
| first dash | -52 to 68 |
| gap | 68 to 90 |
| second dash | 90 to 210 |
| gap | 210 to 232 |
| third dash | 232 to 352 |

The canvas cuts the first and the last one.

### 4. The box of body

body starts from the inside of html, 100 × 404px. With margins of -18, it sticks out by 18px on each side: 136 × 440px.

Its borders are 60px wide too, so only 136 − 60 − 60 = 16px are left between them. Its dashes are also 120px long. In 440px, three of them leave two gaps of 40px.

### 5. The scale

`scale:2.5.5` holds two numbers: 2.5 for the width, .5 for the height. body changes size around its center, which is the center of the canvas, (200, 150).

| | before | after |
| --- | --- | --- |
| body | 136 × 440 | 340 × 220 |
| one dash | 60 × 120 | 150 × 60 |
| gap between two dashes | 40 | 20 |
| space between the two borders | 16 | 40 |

body now goes from x = 30 to x = 370, and from y = 40 to y = 260. Its dashes are the six blocks: x from 30 to 180 and from 220 to 370, y from 40 to 100, from 120 to 180 and from 200 to 260.

### 6. The stems between the blocks

body is painted over html. Its first and third rows of blocks cover the gaps of html, from 68 to 90 and from 210 to 232. Between the blocks, from 100 to 120 and from 180 to 200, the second dash of html shows. So the stems look unbroken: 60px wide, from x = 90 to 150 and from x = 250 to 310.

This works because body does not paint its background in its own box. html has no background, so the one of body goes to the canvas. It covers the whole canvas, and it is behind the two borders.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- html and body are free: they exist without any tag.
- The border is written once, for both. The nested rule only changes what differs.
- `scale` turns the same border into another shape. Without it (86 characters), the dashes of body stay 60px wide and 120px high, and 44,160 pixels change.
- `2.5.5` needs no space: the second dot starts a new number. With `2.5 .5`, the same picture takes 99 characters. With `2.5` alone (96 characters), body also gets 2.5 times higher, the blocks become two plain columns, and 21,600 pixels change.
- The -52 on html also makes body higher, so -18 is enough on its four sides. With `margin:0 90` for html and `margin:-70-18` for body, the same picture takes 99 characters. With `0 90` and -18 (96 characters), each border has only two dashes, and 30,960 pixels change.
- The background is in the nested rule. In the outer one, the code is just as long, but html has a background too. body then paints its own, which hides the stems between the blocks: 4,800 pixels change. With the background on html only, `&{background:#74B15C}*{…`, the same picture takes 100 characters.
- `border` is 7 characters shorter than `border-inline` (91 characters), but it also draws the top and the bottom sides, and 29,680 pixels change.
- `64q` is one character shorter than `60px`. With `60px`, the same picture takes 99 characters.
- No unit in the margins: quirks mode reads them as pixels. With `px`, the same picture takes 104 characters.
- The rules are nested. With `}*>*{` for body, the same picture takes 100 characters. With `}body{`, it takes 101.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 108 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs.

The page must have no doctype. With one, the margins are ignored, and 69,360 pixels change. With the `px` added, 68,400 pixels still change: nothing gives html and body a height, and only the background is left. With `height:404px` for html and `height:440px` for body as well, the picture is the same as the target again. The CSS Battle judge gives the official code a 100% match.
