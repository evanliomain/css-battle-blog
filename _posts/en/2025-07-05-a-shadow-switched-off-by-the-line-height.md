---
title: "A shadow switched off by the line height: a search bar in 115 characters"
ref: 2025-07-05
permalink: /2025/07/05/a-shadow-switched-off-by-the-line-height/
description: "How one list of two shadows, on html and on body, draws the search bar, its cursor and the yellow background of the July 5, 2025 CSS Battle target."
target: /assets/targets/2025-07-05.png
target_url: https://cssbattle.dev/play/9pmoNJO6U1Dl2415Kii0
colors: ["#394257", "#f0cd48", "#ffffff"]
player: h_blierzt
chars: 115
score: 733.67
match: 100
code: |
  <stylE>*{margin:30%30;box-shadow:0 0 0 .6em#394257,0 0 0 9lh#F0CD48;border-radius:9q;*{margin:13 99%4%19;font:9q/0'
---

The July 5 target shows a white search bar on a yellow background. Its border is dark blue, with round corners. Inside, on the left, a small dark blue vertical bar looks like a text cursor. H_Bliertz gives the same two shadows to html and to body. Around html, they make the border and the yellow background. Around body, the first one makes the cursor, and a line height of 0 brings the second one down to nothing.

Use **Teaching colors** to tell the four shadows apart, and **Wide view** to see how far the yellow ones go past the canvas.

{% include animations/2025-07-05.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html and body */
  margin: 30%30;                /* html: 340 × 60px */
  box-shadow:
    0 0 0 .6em#394257,          /* html: 9.6px, body: 5.1px */
    0 0 0 9lh#F0CD48;           /* html: 162px, body: 0 */
  border-radius: 9q;            /* 8.5px */
  * {                           /* body */
    margin: 13 99%4%19;         /* 0px wide, 33.4px high */
    font: 9q/0'                 /* small font, line height of 0 */
```

## How it works

### 1. The box of html

`margin:30%30` gives two margins. The first one is for the top and the bottom. A margin in % is a share of the width, even at the top: 30% of 400px is 120px. The second one is 30px, on the left and on the right.

The page has no doctype, so it is in quirks mode. A number without a unit is read as pixels there, and html fills the height of the window, minus its margins. It is 400 − 2 × 30 = 340px wide and 300 − 2 × 120 = 60px high.

### 2. Two shadows around html

Both shadows have no offset and no blur. They only have a spread: they go past the box by the same distance on all sides. Their sizes depend on the font, and html keeps the one of the browser, 16px.

- `.6em` is 0.6 × 16 = 9.6px. This is the border of the bar.
- `lh` is the line height. In my Chrome, it is 18px here, so `9lh` is 162px. This is the yellow background. The box starts 120px from the top and 30px from the left, so 162px are enough to go past the canvas on every side.

The first shadow of the list is painted on top. That is why the dark one stays visible over the yellow one.

### 3. The white is the canvas

Nothing in the code is white. An outer shadow is not painted under its own box, and html has no background. So the 340 × 60px of the box stay empty, and the white of the page shows. With `background:red` added to `*`, the inside of the bar turns red.

`border-radius:9q` is 8.5px (1q is a quarter of a millimeter, 0.945px). It rounds the box, and the shadows follow it.

### 4. A body with no width

`margin:13 99%4%19` reads as 13px at the top, 99% on the right, 4% at the bottom and 19px on the left. For body, the % are shares of the width of html, 340px:

- 99% is 336.6px. With the 19px on the left, the total is 355.6px, more than the 340px there are. The width can't be negative: it is 0;
- 4% is 13.6px. body fills the height of html, minus its margins: 60 − 13 − 13.6 = 33.4px.

So body is only a vertical line, at x = 49, from y = 133 to y = 166.4.

### 5. The same shadows, other sizes

The selector `*` also gives the two shadows to body. But `em` and `lh` are computed for each box, with its own font. `font:9q/0'` changes both for body:

| | font | line height | `.6em` | `9lh` |
| --- | --- | --- | --- | --- |
| html | 16px | 18px | 9.6px | 162px |
| body | 8.5px | 0 | 5.1px | 0 |

The dark shadow goes 5.1px past the line on all sides. It makes a bar of 10.2 × 43.6px: the cursor. Its corners are square, even with the `border-radius`: on a box with no width, there is no room for a radius.

The yellow shadow of body has a spread of 0, around a box with no width: nothing is left of it. This is what the `/0` is for. Without it, the line height of body is 9px in my Chrome, and `9lh` is 81px. body is painted over html, so a yellow block covers the left of the bar, up to x = 130.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| bar, with its border | 20 to 380 | 110 to 190 | 360 × 80px |
| white part | 30 to 370 | 120 to 180 | 340 × 60px |
| cursor | 44 to 54 | 128 to 172 | 10 × 44px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows serves two boxes. With a `box-shadow:0 0 0 5.1px#394257` for body instead of the `font`, the same picture takes 134 characters.
- `lh` and `em` have the same length, but not the same effect. With `9em` (115 characters too), `/0` no longer acts on the yellow shadow. It is 76.5px around body, and 8,269 pixels change.
- Without `/0` (113 characters), 8,232 pixels change. Without the whole `font` (104 characters), both shadows of body are as large as those of html, and 14,712 pixels change.
- `.6em` is as long as `10px`, but it gives two sizes. With `10px` (115 characters too), the cursor is 20px wide, and 1,526 pixels change.
- The `%` sign needs no space after it. `30%30` is one character shorter than `120 30`, and `99%4%19` one shorter than `321 4%19`. Each of these two gives the same picture in 116 characters.
- `4%` instead of `13` also saves a space. With `99%13 19` (116 characters), the bottom of the cursor moves by 0.6px, and 24 pixels change.
- The `99%` is what makes the cursor. With `0` in its place (114 characters), body is 321px wide, and its shadow draws a second outline inside the bar. 3,590 pixels change.
- The second `*` is inside the first rule. It matches everything inside html, and body is the only one of these boxes that is displayed. With `body` in its place, the same picture takes 118 characters.
- The `font` shorthand needs a font name. The `'` opens an empty one, and nothing closes it. Without this `'` (114 characters), the whole declaration is dropped, and 14,712 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 121 characters.
- No space before the `#` of the colors. With the two spaces, the same picture takes 117 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 126 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,046 pixels differ from the target. All of them are on the edges of the border and of the cursor. The border is 9.6px thick in my render and 10px on the target. The cursor is 10.2 × 43.6px in my render and 10 × 44px on the target. No edge is more than 0.5px away, except in the round corners, where I did not measure the gap.

If you save the code in a file, do not leave a line break at the end. A line break inside an open quote makes the `font` declaration invalid, and 14,712 pixels change. The page must have no doctype either: with one, the margins with a number without a unit are ignored, and 77,334 pixels change. The CSS Battle judge gives the official code a 100% match.
