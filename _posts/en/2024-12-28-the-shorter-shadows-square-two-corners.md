---
title: "The shorter shadows square two corners: a three-color C in 141 characters"
ref: 2024-12-28
permalink: /2024/12/28/the-shorter-shadows-square-two-corners/
description: "How html and body share two shadows, and how a zoom that counts twice on body keeps the right corners round, in the December 28, 2024 CSS Battle target."
target: /assets/targets/2024-12-28.png
target_url: https://cssbattle.dev/play/T7vfD1qKa2jhLoigyDsl
colors: ["#61a74f", "#ea9a52", "#aa3440", "#3f4869"]
player: jrojko
chars: 141
score: 704.33
match: 100
code: |
  <style>*{margin:0 67%0 0;background:#61A74F;zoom:.8;box-shadow:0-79q#EA9A52,0 79q#AA3440}&{margin:30%138;background:#3F4869;border-radius:3ch
---

The December 28 target shows a block letter C on a slate blue background. The top bar is orange, the bottom one is red, and a green square joins them on the left. The bars have round corners, except the two that touch the square. Juraj Rojko gives the same two shadows to html and to body. The ones of html are the two bars, round everywhere. The ones of body are shorter, because the zoom counts twice there. They fill the two corners next to the square, and leave the outer ones round.

Use **Teaching colors** to tell the shadows of body from the bars.

{% include animations/2024-12-28.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                        /* html and body */
  margin: 0 67%0 0;        /* for body: 59.2px of width left */
  background: #61A74F;     /* for body: the green square */
  zoom: .8;                /* 0.8 on html, 0.64 on body */
  box-shadow:
    0-79q#EA9A52,          /* an orange copy, above */
    0 79q#AA3440           /* a red copy, below */
}
& {                        /* html only */
  margin: 30%138;          /* 179.2 × 60px, in the middle */
  background: #3F4869;     /* goes to the whole canvas */
  border-radius: 3ch       /* 19.2px in my Chrome */
```

## How it works

### 1. Two boxes, two rules

There is only a `<style>` tag. The browser puts it in head, and neither is displayed. That leaves html and body.

`*` matches both. `&`, outside any other rule, matches html. The two selectors have the same specificity, zero, so the last rule wins: html takes its margins and its background from `&`. It keeps the zoom and the shadows of `*`. body only has the first rule.

| | html | body |
| --- | --- | --- |
| margin | `30%138` | `0 67%0 0` |
| background | `#3F4869` | `#61A74F` |
| radius | `3ch` | none |
| shadows | 79q up, 79q down | the same |
| zoom, in all | 0.8 | 0.8 × 0.8 = 0.64 |

`zoom` works on a box and on everything in it. body is in html, so it is zoomed twice.

### 2. html is in the middle

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read in pixels, html fills the height of the window minus its margins, and body fills the height of html.

The zoom shrinks the 138, to 138 × 0.8 = 110.4px. It does not shrink the 30%: they are 30% of the 400px of the window, so 120px. html is 400 − 2 × 110.4 = 179.2px wide, and 300 − 2 × 120 = 60px high.

Its blue background goes to the whole canvas. The box itself shows nothing, but it still has a size, and shadows.

### 3. body is the green square

The four values of `0 67%0 0` are top, right, bottom and left. 67% of the width of html is 120.1px. That leaves 59.2px on the left for body, over the full height of html.

| | x | y | size |
| --- | --- | --- | --- |
| html | 110.4 to 289.6 | 120 to 180 | 179.2 × 60px |
| body | 110.4 to 169.5 | 120 to 180 | 59.2 × 60px |

### 4. Two copies of html

A shadow without blur is a copy of the box. A `q` is a quarter of a millimeter, so `79q` is 74.65px. On html, the zoom brings it to 59.7px, almost the height of the box. The orange copy lands right above html, the red one right below.

`3ch` is three times the width of a 0. In my Chrome, that is 24px, and 19.2px after the zoom. The shadows follow the shape of html: each copy has four round corners. Two of the eight should be square: the ones that touch the green square.

### 5. Two shorter copies of body

body has the same list, but 74.65 × 0.64 = 47.8px. Its copies are as wide as the green square, and have no radius.

They move by less than the 60px of body, so a part of each copy stays under it. A browser never paints a shadow under its own box, and here the green would cover it anyway. What shows is a block of 59.2 × 47.8px above the square, and another one below.

body is painted after html. So the orange block goes over the orange bar, and the red one over the red bar. Each one fills the empty corner next to the green square.

### 6. Why they have to be shorter

If the copies of body moved by 59.7px too, they would reach the far edge of the bars. They would then square the outer corners as well. I checked, with the zoom on html only: the C has four square corners on its left side.

With the second zoom, the orange block starts at y = 72.2. The curve of the outer corner goes from y = 60.3 to y = 79.5. So the block does overlap the end of the curve, but at that height the curve is only 1.4px away from the edge.

| | y, at the top | y, at the bottom |
| --- | --- | --- |
| shadow of html, visible part | 60.3 to 120 | 180 to 239.7 |
| shadow of body, visible part | 72.2 to 120 | 180 to 227.8 |

### 7. Against the target

I give each pixel of the target the closest of the four colors. On straight edges, the target and my render change color at the same places:

| | x | y |
| --- | --- | --- |
| orange bar | 110 to 290 | 60 to 120 |
| green square | 110 to 170 | 120 to 180 |
| red bar | 110 to 290 | 180 to 240 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows draws the bars and repairs their corners. With the shadows in the rule of html (141 characters too), body has none, the two corners next to the square stay round, and 322 pixels change.
- One `border-radius` can't do it on html alone, because both copies get the same corners. With the shadows on html and `3ch 3ch 3ch 0` (151 characters), the bottom left corner is square on both bars. That is right for the orange one and wrong for the red one: 443 pixels change.
- The zoom has to be in the first rule. In the rule of html (141 characters too), body is only zoomed once, the outer left corners become square, and 393 pixels change.
- `zoom:.8;` costs 8 characters. Without it, with `63q`, `30%110` and `5vw` to keep the sizes, the code takes 133 characters, but the outer left corners are square too, and 829 pixels change.
- The rule of html has to come last. Placed first (141 characters too), it loses its margins and its background to `*`. Almost everything is green, and 116,400 pixels change.
- `30%` needs no space after it. `150` does, and gives the same picture once zoomed, in 142 characters. The 120px of the target can't be written as `120`: the zoom would make them 96px, and 17,596 pixels change.
- `67%` needs no space after it either. With `187`, the same picture takes 142 characters. With `66%`, body is one column of pixels wider, and 62 pixels change.
- The zeros around `67%` remove the default margins of body. `margin-right:67%` is one character longer, and body keeps its 8px margins on the other sides: 1,275 pixels change.
- `79q` is one character shorter than `75px`, and it is there twice. With `75px`, the code takes 143 characters, and 626 pixels change, because the outer edges of the bars move by 0.28px. With `78q`, 680 pixels change. With `80q`, 1,276.
- `3ch` is one character shorter than `24px`, for the same picture. The radius after the zoom is what counts: `20px` gives 16px, and 340 pixels change.
- The radius has to be on html only. In the first rule (141 characters too), body and its shadows are round as well, and 481 pixels change.
- A `%`, a minus sign or a `#` saves a space. With one in `67% 0`, in `30% 138` or in `0 -79q`, the same picture takes 142 characters each time. With one before the `#` of both shadows, it takes 143.
- `&` is three characters shorter than `html`: the same picture takes 144 characters. The 0 of `0.8` would make 142.
- The 138 has no unit. With `px`, the same picture takes 143 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 150 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its orange is mostly `#ea9a53`, and its green `#61a74e`. With each pixel given to the closest of the four colors, 74 pixels differ from the target in my Chrome (version 159 when this was written). All of them are in the round corners, less than 0.8px away from an edge.

The bars go from y = 60.28 to y = 239.72. So in my render, the rows y = 60 and y = 239 are a mix of the bar and the background.

If you zoom in on the outer left corners, you can find the start of the shadows of body: a small step of one pixel in the curve.

The radius depends on the default font. In my Chrome it is Times, 16px, where a 0 is 8px wide. With Arial on html, `3ch` is 26.7px before the zoom, and 322 pixels change. With 16px monospace, it is 28.9px, and 424 pixels change.

Everything fits in the window, so the page does not scroll.

The page must have no doctype. With one, `30%138` is ignored and html has no height. Without a height, its shadows show nothing: only the blue is left, and 24,805 pixels change. With `px` after the 138, html still has no height, and I get the same blue canvas. With heights of 75px on html and 93.75px on body as well, I get the picture of the official code again. The CSS Battle judge gives the official code a 100% match.
