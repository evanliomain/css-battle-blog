---
title: "90 degrees more at each level: a pinwheel of pills in 140 characters"
ref: 2025-11-07
permalink: /2025/11/07/90-degrees-more-at-each-level/
description: "How four nested boxes, one shadow and one rotate draw the four pills of the November 7, 2025 CSS Battle target."
target: /assets/targets/2025-11-07.png
target_url: https://cssbattle.dev/play/odJAJh3HJe3xMHpvQogt
colors: ["#fff8eb", "#81d2b0", "#da6c8e"]
player: selenit
chars: 140
score: 705.33
match: 100
code: |
  <dl><dt><dl>.<style>&{background:#FC62;margin:133 148;*{border-radius:19q;box-shadow:74q 37q 0 4vw;color:81D2B0;rotate:90deg}dl{color:DA6C8E
---

The November 7 target shows four pills on a cream background. Two are pink and horizontal, two are green and vertical. They sit around the center like a pinwheel. Ilya Streltsyn puts four boxes one inside the other, and gives them all the same shadow and the same quarter turn. The turns add up from one box to the next, so each shadow lands in a different place.

Use **Teaching colors** to tell the four boxes and their shadows apart.

{% include animations/2025-11-07.html lang=page.lang %}

## The code, spaced out

```css
<dl><dt><dl>                      /* three boxes, one inside the other */
.                                 /* a line of text: it gives the height */
<style>
& {                               /* html */
  background: #FC62;              /* see-through orange: cream over white */
  margin: 133 148;                /* 104px wide, around the center */
  * {                             /* body, dl, dt, dl */
    border-radius: 19q;           /* more than enough for a box 18px high */
    box-shadow: 74q 37q 0 4vw;    /* no blur, 16px more on every side */
    color: 81D2B0;                /* green, also for the shadow */
    rotate: 90deg                 /* on top of the turn of the parent */
  }
  dl {
    color: DA6C8E                 /* pink for the two dl */
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html, head and body. A dl can go inside a dt, so nothing gets closed: the four boxes are body > dl > dt > dl. The dot and the `<style>` tag end up in the last dl. `*` also matches head and style, but they are not displayed, so they draw nothing.

The page has no doctype, so it is in quirks mode, and `133 148` is read as pixels. That leaves 400 − 2 × 148 = 104px for html. body keeps its default margin of 8px: 104 − 2 × 8 = 88px. The first dl has default margins too, but only at the top and at the bottom. dt and the last dl have none. All four boxes are 88px wide.

At the top, body starts at 133 + 8 = 141px.

### 2. The dot gives the height

In my Chrome, a line of text is 18px high here. The dot makes one line, and dl, dt and dl take its height. The four boxes are now in the same place, 88 × 18px, centered on (200, 150), the center of the canvas.

Without the dot, the last three boxes have a height of 0, and only body keeps its 18px.

### 3. The shadow is the pill

The boxes have no background, so only their shadows show. `74q` is 69.92px and `37q` is 34.96px. The third value, 0, is the blur. The last one, `4vw`, is 16px: the shadow grows by that much on each side.

- width: 88 + 2 × 16 = 120px
- height: 18 + 2 × 16 = 50px

`19q` is 17.95px. The box is only 18px high, so the browser reduces the radius to 9px. The shadow follows the round corners of the box, with a bigger radius because it is bigger.

### 4. The turns add up

`rotate` turns a box with everything inside it. Each box turns by 90°, plus all that its parents have turned. They all turn around the same point, the center of the canvas. The single offset, about 70px to the right and 35px down, gives four positions:

| | total turn | center of the shadow | color |
| --- | --- | --- | --- |
| body | 90° | (165, 220) | green |
| dl | 180° | (130, 115) | pink |
| dt | 270° | (235, 80) | green |
| last dl | 360° | (270, 185) | pink |

After 90° or 270° the pill is vertical. After 180° or 360° it is horizontal.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| left pink pill | 70 to 190 | 90 to 140 | 120 × 50px |
| right pink pill | 210 to 330 | 160 to 210 | 120 × 50px |
| top green pill | 210 to 260 | 20 to 140 | 50 × 120px |
| bottom green pill | 140 to 190 | 160 to 280 | 50 × 120px |

### 5. Two colors, by tag name

A shadow without a color takes the color of the text. `*` sets it to green for everyone. `dl` then sets it to pink for the two dl. `dl` is a more precise selector than `*`, so it wins wherever it is: with the two rules swapped, the picture is the same.

The colors alternate because the tags do: body, dl, dt, dl.

### 6. A see-through cream

`#FC62` is `#FFCC66` at 13% opacity (2/15). The background of html goes to the whole canvas, over the white of the page. The result in my render is `#fff8eb`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One shadow is enough, thanks to `rotate`. Without it (127 characters), the four shadows are on top of each other, only one pill is left, and 17,069 pixels change.
- The dot is one character, and it gives their height to three boxes. Without it (139 characters), three of the pills are only 32px thick, with square corners, and 7,821 pixels change.
- The tag in the middle is a dt, not a dl. With `<dl><dl><dl>` (140 characters too), the top green pill becomes pink, and 5,659 pixels change.
- `4vw` is one character shorter than `16px`. With `16px`, the same picture takes 141 characters.
- `74q 37q` is two characters shorter than `70px 35px`. The price is an offset short by 0.08px and 0.04px. With the pixels (142 characters), 913 pixels change, all on the edges.
- The radius has room to spare. `9px`, `17q` and `1in` have three characters too, and each gives the same picture. Without the radius (122 characters), the corners are square, and 3,222 pixels change.
- The two text colors have no `#`: quirks mode accepts them. With it, the same picture takes 142 characters.
- `#FC62` is two characters shorter than `#FFF8EB`, the solid color it gives.
- The margins have no unit. With `px`, the same picture takes 144 characters.
- The rules are nested in `&{`. With `* *{` and `dl{` after a closed `&{…}`, the same picture takes 142 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 150 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the code does not match the target exactly:

- the dot shows. It is a small pink spot between the left pink pill and the bottom green one, near (158, 154). It is not on the target;
- the background is `#fff8eb`, and `#fff8ea` on the target;
- 1,016 pixels differ by more than that one level. Seven of them are the dot. The others are all on the edges of the pills, less than 1.3px away from the outline.

The page must have no doctype. With one, the margins without a unit and the colors without a `#` are ignored. With `px` and `#` added, the shapes are back, but the whole drawing is 8px lower. The CSS Battle judge gives the official code a 100% match.
