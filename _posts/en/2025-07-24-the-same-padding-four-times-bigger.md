---
title: "The same padding, four times bigger: a small glass in 110 characters"
ref: 2025-07-24
permalink: /2025/07/24/the-same-padding-four-times-bigger/
description: "How one shared padding, one shared radius and a zoom on an empty p draw the small glass of the July 24, 2025 CSS Battle target."
target: /assets/targets/2025-07-24.png
target_url: https://cssbattle.dev/play/PlTclcAbU9L9EWDvbTQE
colors: ["#328fc1", "#3d2525"]
player: koda_pig
chars: 110
score: 740.2
match: 100
code: |
  <p><style>*{background:#328FC1;padding:5;border-radius:0 0 9q 9q}&>*{margin:93 170;background:#3D2525}p{zoom:4
---

The July 24 target shows a small dark brown glass in the center of a blue background. Its two bottom corners are round. Its top is hollowed out in blue: the hollow is square at the top and ends in a half disc. koda_pig gives the same padding and the same round corners to every box. body, in brown, makes the glass. An empty p, in the color of the background, makes the hollow: a zoom of 4 enlarges its padding and its corners.

Use **Teaching colors** to tell the three boxes apart. The glass is small, so the animation also shows it 2.5 times bigger, on the right.

{% include animations/2025-07-24.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty: the hollow */
<style>
* {                             /* html, body and p */
  background: #328FC1;          /* the canvas, and the color of the hollow */
  padding: 5;                   /* 5px */
  border-radius: 0 0 9q 9q      /* bottom corners: 8.5px */
}
& > * {                         /* body: 50 × 104px */
  margin: 93 170;
  background: #3D2525           /* the glass */
}
p {
  zoom: 4                       /* padding: 20px, radius: 34px */
```

## How it works

### 1. Three boxes that share everything

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

`*` gives them all the blue background, 5px of padding and two round corners at the bottom. The page has no doctype, so it is in quirks mode, and a number without a unit is read as pixels in `padding` and in `margin`. The background of html goes to the whole canvas, so its round corners never show.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 175 to 225 | 98 to 202 | 50 × 104px |
| p | 180 to 220 | 103 to 143 | 40 × 40px |

### 2. body makes the glass

Outside any other rule, `&` matches html. `&>*` matches its children, head and body, and only body is displayed.

The margins of body start inside the padding of html, so the two add up:

- on the sides, 5 + 170 = 175px, which leaves 400 − 2 × 175 = 50px;
- at the top and at the bottom, 5 + 93 = 98px. In quirks mode, body fills the height of html, which leaves 300 − 2 × 98 = 104px.

The second background replaces the blue with brown. `9q` is 9 quarters of a millimeter, or 8.5px: these are the two round corners at the bottom of the glass.

### 3. Without the zoom, p is a strip

The padding of body keeps p 5px away from its edges. p is 50 − 2 × 5 = 40px wide.

p has no visible content. Its height only comes from its own padding: 5 + 5 = 10px. The browser gives p a margin of 16px at the top and at the bottom, but in quirks mode this one does not count here: p starts right under the padding of body, at y = 103.

### 4. The zoom enlarges the padding and the corners

`zoom:4` multiplies the lengths of p by 4:

- its padding goes from 5 to 20px, so p is 20 + 20 = 40px high;
- the radius of its corners goes from 8.5 to 34px.

The width does not move. It is not written in the code: p takes the room that body leaves, and that is still 40px.

### 5. Two corners too big make a half disc

Two corners of 34px side by side would need 68px, and p is only 40px wide. The browser then shrinks them until they fit: 20px each. The two corners meet in the middle, and the bottom of p is a half disc 40px wide. I checked it: with a radius of exactly 20px on p, no pixel changes.

p is painted over body, in the color of the canvas. It hides the top of the glass, except a brown edge of 5px at the top and on the sides.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| glass | 175 to 225 | 98 to 202 | 50 × 104px |
| hollow | 180 to 220 | 103 to 143 | 40 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `zoom:4` does two jobs at once. With `padding:20;border-radius:0 0 50%50%` on p instead, the same picture takes 139 characters.
- The padding on `*` is used three times: it adds to the margins of body, it makes the brown edge, and it gives p its height. Without it (100 characters), body is 60 × 114px, p has no height, and 3,124 pixels change.
- Without the rule of p (101 characters), the hollow is only a strip 10px high, and 1,106 pixels change. Without p at all (98 characters), there is no hollow, and 1,458 pixels change.
- `&>*` is one character shorter than `body`. With `body`, the same picture takes 111 characters.
- `&>*` has to come after `*`. With the two rules swapped (110 characters too), the blue wins on body: the glass disappears, and 3,790 pixels change.
- `9q` is one character shorter than `9px`, and it is written twice. With `9px` (112 characters), 36 pixels change, on the bottom corners of the glass.
- The radius needs its unit, even in quirks mode. With `0 0 9 9` (108 characters), the declaration is ignored, every corner is square, and 260 pixels change.
- The two zeros keep the top corners square. With `9q` alone (103 characters), the top of the glass and the top of the hollow get round too, and 266 pixels change.
- The margins and the padding have no unit. With `px`, the same picture takes 116 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 119 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is #318fc2, not #328fc1. In my Chrome (version 159 when this was written), the glass and the hollow have the same edges as on the target. 42 pixels differ by more than 48 levels out of 255: 2 are the top corners of the glass, the others are along the round edges.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, the glass disappears, and 3,790 pixels change. Adding `px` is not enough: the margins of p count again, zoomed to 64px. p moves down by 64px, body becomes 178px high, and 6,466 pixels change. The CSS Battle judge gives the official code a 100% match.
