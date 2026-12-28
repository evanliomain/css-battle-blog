---
title: "A shadow slips between two dots: a notched 8 in 116 characters"
ref: 2024-10-12
permalink: /2024/10/12/a-shadow-slips-between-two-dots/
description: "How one rule shared by html and body, with two giant dotted outlines and a shadow in the color of the background, draws the notched 8 of the October 12, 2024 CSS Battle target."
target: /assets/targets/2024-10-12.png
target_url: https://cssbattle.dev/play/9ZiNUY8h2Ceg3704ejep
colors: ["#3f4869", "#61a74e"]
player: selenit
chars: 116
score: 732.41
match: 100
code: |
  <style>*{outline:dotted 35vw#61A74E;background:#3F4869;box-shadow:-50vw -40vw#3F4869;translate:0 185q;*{margin:-85 0
---

The October 12 target shows a green 8 with a notch, on a slate blue background. Two discs of the same size overlap, one above the other. The lower left quarter of the upper disc is missing, down to the top of the lower disc. Ilya Streltsyn draws it with html and body only, and gives them the same rule. Each one has a huge dotted outline, and a single dot of each outline is in the canvas. The shadow of body, in the color of the background, passes over the first dot and under the second one.

Use **Wide view** to see the fourteen other dots, and **Teaching colors** to see what the shadow covers.

{% include animations/2024-10-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  outline: dotted 35vw#61A74E;   /* 140px: eight huge dots */
  background: #3F4869;           /* the canvas */
  box-shadow:
    -50vw -40vw#3F4869;          /* 200px left, 160px up */
  translate: 0 185q;             /* 174.8px down */
  * {                            /* body */
    margin: -85 0                /* back up by 85px */
```

## How it works

### 1. Two boxes, one rule

The browser adds html, head and body. The `<style>` tag goes in head, which is not displayed. Two boxes are left: html, and body inside it. The first `*` matches both. The nested `*` matches what is inside another element, so body but not html.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read in pixels. html fills the height of the window, and body fills html, minus its own margins. A negative margin makes body higher: 300 + 2 × 85 = 470px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 174.8 to 474.8 | 400 × 300px |
| body | 0 to 400 | 264.6 to 734.6 | 400 × 470px |

### 2. Dots of 140px

`35vw` is 35% of the 400px of the canvas: 140px. The outline is painted around the box, and its dots are as wide as it is thick.

Chrome puts one dot at each corner and one in the middle of each side. That makes eight dots for html, and eight for body. On the top side, their centers are at x = -70, x = 200 and x = 470. The two corner dots stop right at the edges of the canvas. Only the one in the middle falls inside, from x = 130 to x = 270.

### 3. The same move, counted twice

Without the move, html fills the canvas, and its outline is all around it, outside.

- html moves down by `185q`. A `q` is a quarter of a millimeter, so that is 174.8px. The middle dot of its top side goes from y = 34.8 to y = 174.8. This is the upper disc.
- body is inside html, so it moves along with it. It has the same `translate`, so it moves down again by 174.8px. That is too far: the two discs would not even touch.
- The margin of -85px pulls body back up: 174.8 − 85 = 89.8px. The dot of body is 89.8px below the one of html. This is the lower disc, from y = 124.6 to y = 264.6.

The other dots of the two outlines are all outside the canvas: on the left, on the right, or below.

### 4. The shadow slips in between

The shadow of body is a copy of its box, 400 × 470px. `-50vw` moves it by half the width of the canvas, so its right edge is at x = 200. `-40vw` moves it 160px up, so its top edge is at y = 264.6 − 160 = 104.6. Its corner is almost at the center of the upper disc.

It has the color of the background, and it erases what it covers. In my render, it is painted over the dot of html, but under the dot of body:

- the upper disc loses its lower left quarter;
- the lower disc stays whole.

`translate` plays a part in this order. In a test copy, I put the two boxes at the same place with margins only, with a body 200px high. The shadow then goes under the dot of html too, and the upper disc stays whole. With `scale:1` added to body, a transform that moves nothing, the cut is back.

### 5. What can't be seen

The rule is shared, so html has a shadow too. It starts at y = 14.8 and stops at x = 200, right behind the upper disc. But it is under html's own outline, so it erases nothing. body also has a background. It starts at y = 264.6, where the lower disc ends.

If I remove this shadow, or this background, no pixel moves by more than 1 level out of 255.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| upper disc | 130 to 270 | 35 to 175 |
| lower disc | 130 to 270 | 125 to 265 |
| cut | left of 200 | below 105 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. For the other variants, I count a pixel as changed when one of its channels moves by more than 8.

- One rule draws both discs. body only needs a margin.
- The outline is outside the box, and takes no room. With `border` (115 characters), the dots come into the boxes, and 47,699 pixels change.
- `dotted` makes the shapes round. With `solid` (115 characters), 63,815 pixels change.
- Without the `translate` (99 characters), all the dots are outside the canvas. There is no green left, and 25,279 pixels change.
- 185 is the whole number of `q` closest to 175px. `175px` takes 117 characters, and moves the shapes by 0.2px to 0.4px: 497 pixels change. With `184q` or `186q` (116 characters each), 1,259 and 1,263 pixels change.
- Without the shadow (86 characters), the 8 has no notch, and 2,077 pixels change.
- The space in `-50vw -40vw` is needed. Without it (115 characters), Chrome ignores the whole shadow, and the same 2,077 pixels change.
- With `margin:0` on body (112 characters), the lower disc is 85px too low and runs off the canvas. 15,967 pixels change.
- The `0` of `margin:-85 0` keeps body 400px wide. With `margin:-85` (114 characters), body is 570px wide, and its top side no longer has a dot in the middle. 44,305 pixels change.
- With the same margin on html as well, without the nested rule (114 characters), everything moves up by 85px, and 18,580 pixels change.
- The two rules are nested. Side by side, with `* *{` or `&>*{` for body, the same picture takes 118 characters.
- `35vw`, `-50vw` and `-40vw` are one character shorter than `140px`, `-200px` and `-160px`. Each of these gives the same picture in 117 characters.
- The margin has no unit. With `-85px`, the same picture takes 118 characters.
- No space before a `#`. With one, the same picture takes 117 characters, for the outline as for the shadow.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 126 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off around the edges. To compare, I give each pixel the closest of the two colors. In my Chrome (version 159 when this was written), 132 pixels then differ from the target. All of them are on the round edges of the two discs, less than 0.6px away from the curve.

The page is taller than the canvas, so it scrolls. My renders hide the scroll bar. With a visible one, 15px wide in my Chrome, html is only 385px wide. The discs and the cut no longer move by the same amount, and 8,616 pixels change, scroll bar included.

The page must have no doctype. With one, the margin without a unit is ignored, html is only 8px high, and 13,859 pixels change. Adding `px` is not enough: html and body are then 0px high. Their bottom dots come into the canvas, the shadow has no height either and cuts nothing, and 8,404 pixels change. The CSS Battle judge gives the official code a 100% match.
