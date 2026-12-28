---
title: "Four millimeters straighten the curve: two rings on a square frame in 168 characters"
ref: 2024-11-17
permalink: /2024/11/17/four-millimeters-straighten-the-curve/
description: "How one small shadow, moved by exactly what it loses in size, gives straight edges to the two rings of the November 17, 2024 CSS Battle target."
target: /assets/targets/2024-11-17.png
target_url: https://cssbattle.dev/play/eLaJNqP1BRy0ojijMpqj
colors: ["#d96c7e", "#ffffff"]
player: jrojko
chars: 168
score: 680.66
match: 100
code: |
  <p><style>*{margin:105 155;border:solid 32q#fff;background:#D96C7E;*{margin:-100;height:40;width:40;border-radius:50%;box-shadow:4mm 4mm 0-4mm#fff;*{margin:100;scale:-1
---

The November 17 target shows a white figure on a pink background: a square frame in the center, a ring at its top left and another one at its bottom right. The rings don't just touch the frame. Next to it, their round edge goes straight. Juraj Rojko draws the frame with html, and the rings with body and p. Each ring has a shadow, a smaller disc moved by four millimeters. It fills the small gap between the curve and the frame.

Use **Teaching colors** to see the shadows. In the final picture, they are white on white.

{% include animations/2024-11-17.html lang=page.lang %}

## The code, spaced out

```css
<p>                                /* body > p, empty: the second ring */
<style>
* {                                /* html, body and p */
  margin: 105 155;                 /* html: 90 × 90px */
  border: solid 32q#fff;           /* 30px in my Chrome */
  background: #D96C7E;             /* the canvas */
  * {                              /* body and p */
    margin: -100;                  /* body: to the top left */
    height: 40;
    width: 40;                     /* 100 × 100px with the border */
    border-radius: 50%;            /* rings */
    box-shadow: 4mm 4mm 0-4mm#fff; /* a smaller disc, right and down */
    * {                            /* p */
      margin: 100;                 /* to the bottom right */
      scale: -1                    /* its shadow goes left and up */
```

## How it works

### 1. Three boxes, three levels

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed. Three boxes are left, one inside the other: html, body and p.

The first `*` matches all three, the second one body and p, the third one only p. So all three have the same border and the same background. body and p also share their size, their radius and their shadow.

| | x | y | size |
| --- | --- | --- | --- |
| html | 155 to 245 | 105 to 195 | 90 × 90px |
| body | 85 to 185 | 35 to 135 | 100 × 100px |
| p | 215 to 315 | 165 to 265 | 100 × 100px |

### 2. html is the frame

On the sides, 400 − 2 × 155 = 90px. The page has no doctype, so it is in quirks mode, and html fills the height of the window minus its margins: 300 − 2 × 105 = 90px.

1q is a quarter of a millimeter, so `32q` is 30.24px. My Chrome draws a border of 30px. A square hole of 30px is left, from (185, 135) to (215, 165).

### 3. The rings start from the corners of the hole

body is 40 + 2 × 30 = 100px wide and high. Without its margin, it would start at the top left corner of the hole, at (185, 135). With -100px, it goes back by exactly its own size. Its box ends where the hole starts.

p is inside body, and the inside of body starts at (115, 65). With a margin of 100px, p starts at (215, 165). That is the bottom right corner of the hole.

So the two boxes touch the hole by two opposite corners, and each one covers a corner of the frame, 30 × 30px.

### 4. What the round corner leaves out

With `border-radius:50%`, the two boxes become rings. Take body. Its right edge touches x = 185 at y = 85, then it curves away. When it gets to the top of the frame, at y = 105, it is at x = 180.8: 4.2px are missing.

On the target, there is no such gap. The right edge of the ring goes straight down to the frame, along x = 185. In the same way, its bottom edge goes straight to the frame, along y = 135.

### 5. A smaller disc in the same corner

`4mm 4mm 0-4mm` reads like this: 4mm to the right, 4mm down, no blur, and a spread of -4mm. 4mm is 15.12px.

- The spread takes 15.12px off every side. The shadow is a disc of 69.8px. Its radius goes from 50 to 34.9px, so it stays round.
- The offset moves it by 15.12px to the right and down.

On the right and at the bottom, the two cancel out. The shadow comes back to x = 185 and y = 135, the edges of the box. But it touches x = 185 at y = 100.1, not at y = 85. That is 15px closer to the frame.

The ring is good at the start of the edge, the shadow at the end. By calculation, the two together are never more than 0.7px away from the straight line. At the top of the frame, it is 0.3px.

I painted the shadow of body red: it shows on 332 pixels. 266 of them are on the frame, which is white already. The other 66 fill the two gaps.

### 6. Half a turn for p

The ring of p needs its straight edges at the top left. But p gets the same shadow as body, to the right and down.

`scale:-1` flips p on both axes, around its center. It is the same as half a turn. The ring looks the same, and the shadow goes to the left and up, against the frame. The scale is in the last rule, so body doesn't have it.

### 7. On the target

| | x | y |
| --- | --- | --- |
| frame | 155 to 245 | 105 to 195 |
| hole of the frame | 185 to 215 | 135 to 165 |
| rings | 85 to 185, 215 to 315 | 35 to 135, 165 to 265 |
| holes of the rings | 115 to 155, 245 to 285 | 65 to 105, 195 to 235 |

My render has the same boxes.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadow takes 29 characters, for a small detail. Without it (139 characters), 131 pixels change: the edges next to the frame are round.
- A square corner is shorter to write: `border-radius:50%50%0`, with no shadow, takes 143 characters. But the border then has a square corner inside too. The hole of each ring gets one, and 288 pixels change.
- The spread has to be there. With `4mm 4mm#fff` (162 characters), the shadow is as large as the ring, it sticks out, and 2,225 pixels change.
- `4mm` is one character shorter than `15px`, and it is there three times. With `15px`, the code takes 171 characters, and 31 pixels change, by 9 levels out of 255 at most.
- `3mm` is too close to the ring: by calculation, 1px is missing at the frame. `5mm` leaves 1.1px in the middle of the edge. Both take 168 characters too, and change 72 and 57 pixels.
- `scale:-1` is shorter than a second shadow. With `box-shadow:-4mm -4mm 0-4mm#fff` in its place, the code takes 190 characters, and 163 pixels change, by 2 levels at most. With `rotate:180deg`, the same picture takes 173 characters.
- Without `scale:-1` (159 characters), the shadow of p is on the wrong side, and 503 pixels change. Placed in the rule of body (168 characters too), it turns p twice, and p goes to the top left, almost out of the canvas: 7,314 pixels change.
- `32q` is one character shorter than `30px`. With `30px`, the same picture takes 169 characters.
- `height:40;width:40` is longer than `padding:20`. But with the padding (160 characters), body has no width of its own: the negative margins stretch it to 230px, and 31,820 pixels change.
- The background is in the first rule, for all three boxes. For html only, with `&{background:#D96C7E}`, the code takes 170 characters, and only edges change: 132 pixels, by 50 levels at most.
- Each number has no unit, thanks to quirks mode. With `px`, the same picture takes 180 characters.
- No space before a `#`, or before the minus sign of `0-4mm`. With any one of these three spaces, the same picture takes 169 characters.
- The rules are nested. With `*{`, `* *{` and `p{` one after the other, the same picture takes 170 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 179 characters.

## If you try it at home

The pink of the target is `#d96c7b`. The one of the code is `#D96C7E`, 3 levels of blue away, so the whole background differs a little. With `#D96C7B` in the code, 887 pixels differ from the target in my Chrome (version 159 when this was written). All of them are on the curves, less than 1px away from an edge of a ring or of a shadow.

Some are on the straight edges next to the frame. From y = 87 to y = 104, my column x = 184 is slightly pink, by 76 levels out of 255 at most. On the target, it is fully white. This is the small gap of section 5.

The page does not scroll, and nothing depends on the font: with a 60px monospace font on every element, I get the same picture.

The page must have no doctype. With one, the numbers without a unit are ignored, and 60,813 pixels change. Adding `px` is not enough: html is only 60px high, the frame has no hole, and 2,995 pixels change. With a height of 30px on html as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
