---
title: "Three empty tags, three line heights: a printer in 147 characters"
ref: 2025-12-03
permalink: /2025/12/03/three-empty-tags-three-line-heights/
description: "How three empty boxes, made only of a border in lh and a hard shadow, draw the printer of the December 3, 2025 CSS Battle target."
target: /assets/targets/2025-12-03.png
target_url: https://cssbattle.dev/play/v72DYjuoXnGlxoqWRrtf
colors: ["#c8ad17", "#222222", "#eeeeee"]
player: emohdaziz
chars: 147
score: 698.53
match: 100
code: |
  <p><h2><h5><stYle>&{background:#c8ad17;margin:67 152;*{*{border:1.3lh solid#eee;box-shadow:0 0 0 5vw#222}h2{margin:-22-50;border-radius:12Q 12Q 0 0
---

The December 3 target shows a printer on a mustard yellow background. It is light gray, with a thick dark outline. Some paper sticks out at the top, the body has two round corners, and a sheet comes out at the bottom. Mohamed Ali draws it with three empty tags: p, h2 and h5. No height is written anywhere. Each box is only made of its border, and the border follows the line height of the tag.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2025-12-03.html lang=page.lang %}

## The code, spaced out

```css
<p><h2><h5>                     /* three empty boxes, one after the other */
<stYle>
& {                             /* html */
  background: #c8ad17;
  margin: 67 152;               /* a narrow column in the middle */
  * {
    * {                         /* p, h2 and h5 */
      border: 1.3lh solid#eee;  /* 23, 36 and 19px in my Chrome */
      box-shadow: 0 0 0 5vw#222 /* a dark ring, 20px thick */
    }
    h2 {
      margin: -22-50;           /* closer to the others, and wider */
      border-radius: 12Q 12Q 0 0
```

## How it works

### 1. Three tags, never closed

`<h2>` closes the open p, and `<h5>` closes the open h2. So the three boxes are siblings in body. The `<style>` tag ends up inside h5, but it is not displayed: h5 stays empty.

Outside any other rule, `&` matches html. The first `*` matches everything inside html. The second one matches what is inside those elements: p, h2, h5 and style. body is left out, because its only parent is html.

### 2. An 80px column

html has a margin of 152px on the left and on the right. body keeps the 8px margin of the browser. The width left is 400 − 2 × 152 − 2 × 8 = 80px, from x = 160 to x = 240.

At the top, 67 + 8 = 75px. p has a margin of 16px by default, but the page has no doctype, so it is in quirks mode. There, this first margin does not count, and p starts at y = 75.

### 3. One border, three heights

An empty box has no height. With a border, its top border and its bottom border touch, and the box is twice as high as the border is thick.

`1lh` is the line height of the element. The headings have their own font size, so `1.3lh` is not the same for each tag. In my Chrome, I measure:

| | font size | line height | 1.3lh | border | height of the box |
| --- | --- | --- | --- | --- | --- |
| p | 16px | 18px | 23.4px | 23px | 46px |
| h2 | 24px | 28px | 36.4px | 36px | 72px |
| h5 | 13.28px | 15px | 19.5px | 19px | 38px |

Chrome only keeps the whole pixels of a border. The left and right borders have the same color: the box looks like a plain light gray rectangle.

### 4. The outline is a shadow

`box-shadow:0 0 0 5vw#222` has no offset and no blur. Its last length, 5% of 400px, makes it stick out by 20px on every side. Each box gets a dark ring around it, and the ring takes no room in the page.

### 5. h2 gets wider and closer

`-22-50` is read as two values, `-22` and `-50`.

- On the sides, -50px makes h2 wider: 80 + 2 × 50 = 180px, from x = 110 to x = 290.
- At the top, the 16px margin of p and the -22px of h2 merge: 16 − 22 = -6px. h2 starts 6px above the bottom of p, at y = 115.
- At the bottom, h5 has a default margin of 22.18px. With the -22px of h2, almost nothing is left. h5 starts right under h2.

`12Q` is 11.34px. Only the two top corners of h2 are round. The ring follows the same curve, larger.

### 6. The order of the tags does the stacking

The boxes are painted in the order of the code, each with its shadow.

- The ring of h2 starts at y = 95. It hides the bottom of p and of its ring. Only 20px of the gray of p stay visible.
- The ring of h5 is painted over h2. It cuts a notch in the bottom of the printer.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| paper, with its outline | 140 to 260 | 55 to 95 | 120 × 40px visible |
| gray of the paper | 160 to 240 | 75 to 95 | 80 × 20px |
| printer, with its outline | 90 to 310 | 95 to 205 | 220 × 110px |
| gray of the printer | 110 to 290 | 115 to 185 | 180 × 70px |
| sheet, with its outline | 140 to 260 | 165 to 245 | 120 × 80px |
| gray of the sheet | 160 to 240 | 185 to 225 | 80 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `1.3lh` gives three heights at once. With `23px` for everyone (146 characters), the three boxes are 46px high, and 11,652 pixels change. With `border-width:36` added on h2 and `border-width:19` on h5, the same picture takes 181 characters.
- The choice of the tags sets the sizes. With h4 in place of h5 (147 characters too), the sheet is 46px high, and 1,600 pixels change. With h6, it is 32px high, and 1,200 pixels change.
- `outline:5vw solid#222` is three characters shorter than the shadow. But the outlines are painted after all the boxes: the one of p crosses the printer, and 4,431 pixels change.
- The second `*{` keeps body out. Without it (145 characters), body gets a border and a ring too, and 28,265 pixels change. With `p,h2,h5{` in place of `*{*{`, the same picture takes 151 characters.
- The rules are nested. Written side by side, with `* * *{` for the three boxes, the same picture takes 149 characters.
- The margin of h2 does two jobs. Without it (133 characters), h2 is as narrow as the others and does not move up, and 25,338 pixels change. With `-22` alone (144 characters), h2 is only 124px wide, and 9,307 pixels change.
- The rounding costs 26 characters. Without it (121 characters), 520 pixels change.
- The three tags are not closed. With `</p>`, `</h2>` and `</h5>`, the same picture takes 161 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 156 characters. `-22-50` does not need a space, but `-22px -50px` does.
- `5vw` is one character shorter than `20px`, which gives the same picture in 148 characters.
- No space before the two `#`. With them, the same picture takes 149 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 158 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 871 pixels differ from the target. 720 of them are on horizontal edges that are 2px too low: the bottom of the printer, inside and outside, and the top of the sheet, inside and outside. In my Chrome, h2 is 72px high and h5 38px high. The target shows 70px and 40px. If I set the borders to 35px for h2 and 20px for h5, those 720 pixels match. The 151 others stay: they are all on the edges of the two round corners.

The page must have no doctype. With one, the margins without a unit are ignored, and 78,796 pixels change. With a doctype and `px`, the margin of p counts again: the whole printer moves down by 8px, and 9,110 pixels change. The CSS Battle judge gives the official code a 100% match.
