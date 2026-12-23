---
title: "Two Ls, one offset: a frame missing two corners in 109 characters"
ref: 2026-03-06
permalink: /2026/03/06/two-ls-one-offset/
description: "How four shadows of html draw a navy frame, its gray middle and the green around it: the March 6, 2026 CSS Battle target."
target: /assets/targets/2026-03-06.png
target_url: https://cssbattle.dev/play/faAAILKBmFayOBeS2iTI
colors: ["#5dc392", "#243d83", "#d9d9d9"]
player: levito
chars: 109
score: 741.54
match: 100
code: |
  <style>&{margin:30 55 60 85;box-shadow:inset -32q 32q,-32q 32q,inset 0 3in#CCCB,0 0 0 1in#5DC392;color:243D83
---

The March 6 target shows a light gray rectangle in a thick navy frame, on green. Two corners of the frame are missing: the top left one and the bottom right one. So the frame is really two Ls that only touch by a point. Veit Lehmann draws everything with four shadows of html. The first two have the same offset: one paints an L inside the box, the other an L outside.

Use **Teaching colors** to tell the four shadows apart, and **Wide view** to see where the third one hides its hole.

{% include animations/2026-03-06.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                          /* html */
  margin: 30 55 60 85;       /* a box of 260 × 210px */
  box-shadow:
    inset -32q 32q,          /* navy L inside: top and right */
    -32q 32q,                /* navy L outside: left and bottom */
    inset 0 3in #CCCB,       /* gray in the whole box */
    0 0 0 1in #5DC392;       /* green, 96px around the box */
  color: 243D83              /* the navy of the first two shadows */
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8 levels out of 255, compared with my render of the official code.

### 1. One box, off center

At the top level, `&` is the root, html. Nothing else is used: body is empty and has no background, and the picture is the same with `display:none` on it.

CSS Battle pages have no doctype, so they are in quirks mode. There, margins work without a unit, and html fills the height of the page, minus its margins.

- html is 400 − 85 − 55 = 260px wide, and 300 − 30 − 60 = 210px tall.
- It goes from x = 85 to 345, and from y = 30 to 240.

Its center is at (215, 135), 15px too far right and 15px too high. The shadow in step 3 sticks out on the other side, and this puts the whole drawing back in the center.

### 2. An L inside

An `inset` shadow is painted inside the box, around a hole. With no blur and no spread, the hole has the size of the box. Without an offset, there would be nothing to see.

`-32q 32q` moves the hole 30.24px to the left and 30.24px down. It uncovers two bands: one at the top of the box, one on the right. They are 30.24px thick, and make an L.

### 3. An L outside

The second shadow has the same offset, but no `inset`. It is a copy of the box, moved 30.24px to the left and 30.24px down. A shadow is never painted under its own box, even when the box is transparent. Only the part that sticks out is left: an L on the left and at the bottom.

The hole of the first shadow and the copy of the second one are the same rectangle. The first shadow paints what is in the box but not in this rectangle. The second one paints what is in this rectangle but not in the box. What the two share stays empty: this is the middle of the frame, and it is 230 × 180px on the target.

The two missing corners are in neither rectangle. They are squares of 30 × 30px on the target.

### 4. One navy for two shadows

These two shadows have no color. In that case, a shadow takes the `color` of its element. The navy is written once, for both.

### 5. A hole that falls out of the box

`inset 0 3in` moves the hole straight down, by 288px. The box is only 210px tall. The hole goes from y = 318 to 528, below the box, which ends at y = 240. So the shadow fills the whole inside with one flat color.

`#CCCB` is a translucent gray: `#ccc` with an opacity of B, or 11/15 = 73%. Behind it, there is only the white page, because the outer shadows stop at the edges of the box. 73% of 204 and 27% of 255 give 218: the gray is `#dadada` in my Chrome.

### 6. Green everywhere else

The last shadow has no offset and no blur, but it has a spread of `1in`. It is the box, 96px bigger on each side: from x = −11 to 441, and from y = −66 to 336. The canvas is covered. This shadow is not painted under the box either, so the inside stays gray.

### 7. First on top

In a list of shadows, the first one is on top. The order matters twice:

- The navy L inside comes before the gray. With the gray first, it covers this L, and 13,609 pixels change.
- The navy L outside comes before the green. With the green first, it covers that L, and 13,670 pixels change.

## Golf notes

- `color` holds the navy for two shadows. With `#243D83` in each shadow and no `color`, the same picture takes 110 characters.
- In quirks mode, `color` accepts a hex color without its `#`. With the `#`, the same picture takes 110 characters.
- This does not work in `box-shadow`. With ` 5DC392` instead of `#5DC392`, same length, the whole property is dropped. The canvas is all white, and 120,000 pixels change.
- `32q` is one character shorter than `30px`, and it is there four times. With `30px`, the code takes 113 characters.
- `3in` only has to reach the height of the box, 210px. With `2in`, same length, the hole comes back in through the bottom: a white strip of 18px shows, and 4,140 pixels change. With `210px`, the same picture takes 111 characters.
- `1in` only has to reach the largest margin, 85px. With `5pc`, same length, it is 80px: a white strip of 5px is left on the left side, and 1,500 pixels change. With `85px`, the same picture takes 110 characters.
- `#CCCB` is 5 characters, and `#DADADA` is 7. With `#DADADA`, the same picture takes 111 characters.
- A `#` is enough to separate two values. With a space in `3in #CCCB` and in `1in #5DC392`, the same picture takes 111 characters.
- The margins need no unit. With `px` on each of them, the same picture takes 117 characters.
- `&` replaces `html`. With the name, the same picture takes 112 characters.
- The end of the code closes everything. With `}</style>`, the same picture takes 118 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 939 pixels are more than 8 levels away from the target. They are all on the four edges of the shifted rectangle, the one of the two navy Ls. `32q` is 30.24px, and the target has these edges at 30px. With `30px` instead of `32q`, no pixel is more than 1 level away. That last level is the gray: `#dadada` in my render, `#d9d9d9` on the target. The CSS Battle judge gives the official code a 100% match.
