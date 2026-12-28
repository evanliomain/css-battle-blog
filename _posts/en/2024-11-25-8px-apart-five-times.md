---
title: "8px apart, five times: a letter F in 128 characters"
ref: 2024-11-25
permalink: /2024/11/25/8px-apart-five-times/
description: "How the same 5em gives two arm lengths on an empty h3 and an empty h6, in the November 25, 2024 CSS Battle target."
target: /assets/targets/2024-11-25.png
target_url: https://cssbattle.dev/play/Rn4n4ZI0WDtznGBqqjmi
colors: ["#e8ad6d", "#7e6293"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <h3><h6><style>*{background:#E8AD6D;*{border:32q solid#7E6293;border-radius:32q;margin:30 55%30 120;*{margin:-30-24 60;width:5em
---

The November 25 target shows a big purple letter F on a light orange background. All its strokes are 60px thick, and their ends are round. Ilya Streltsyn makes the stem with body, the long arm with an empty h3 and the short arm with an empty h6. Both headings have the same width, `5em`. But the text of the h3 is 8px bigger than the text of the h6, and five times 8px is exactly the difference between the two arms.

Use **Teaching colors** to see where each box starts and ends: the left ends of the arms are hidden in the stem.

{% include animations/2024-11-25.html lang=page.lang %}

## The code, spaced out

```css
<h3>                            /* the long arm, empty */
<h6>                            /* the short arm, empty */
<style>
* {                             /* every element */
  background: #E8AD6D;          /* the canvas */
  * {                           /* body, h3 and h6 */
    border: 32q solid#7E6293;   /* 30px on each side */
    border-radius: 32q;         /* round ends */
    margin: 30 55%30 120;       /* body: 60 × 240px */
    * {                         /* h3 and h6 */
      margin: -30-24 60;        /* both start at x = 126 */
      width: 5em                /* 93.6px on the h3, 53.6px on the h6 */
```

## How it works

### 1. Four boxes, three nested rules

The browser adds html, head and body. A heading can't hold another heading, so `<h6>` closes the h3. The two headings follow each other in body. The `<style>` tag ends up inside the h6. head and style are not displayed. Four boxes are left: html, body, h3 and h6.

Each nested `*` goes one level deeper. The first one matches everything, the second one leaves html out, and the third one leaves body out too. In my Chrome, I measure:

| | margin | border | text | x | y |
| --- | --- | --- | --- | --- | --- |
| html | 0 | none | 16px | 0 to 400 | 0 to 300 |
| body | 30px 220px 30px 120px | 30px | 16px | 120 to 180 | 30 to 270 |
| h3 | -30px -24px 60px | 30px | 18.72px | 126 to 279.6 | 30 to 90 |
| h6 | -30px -24px 60px | 30px | 10.72px | 126 to 239.6 | 120 to 180 |

All the elements have the orange background. The one of html goes to the whole canvas. The three others are hidden by their borders: with a red background on body, h3 and h6, no pixel changes.

### 2. body is two borders side by side

`55%` is a part of the 400px of the canvas: 220px. With 120px on the left, body has 400 − 120 − 220 = 60px left.

1q is a quarter of a millimeter, or 0.945px. `32q` is 30.24px, and Chrome rounds a border down to a whole pixel: 30px. The left border and the right border take the 60px. The inside of body is 0px wide, and the box is a solid bar.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read in pixels, and body fills the height of the window, minus its margins: 300 − 30 − 30 = 240px.

The radius is 30.24px too. Two of them don't fit in 60px, so the browser reduces them to 30px. Both ends of the bar are half discs.

### 3. The headings are only borders too

The h3 and the h6 get the same border and the same radius. They are empty, so their content is 0px high. The top border and the bottom border make 30 + 30 = 60px, the thickness of the arms.

The third rule replaces the margin of the second one. The inside of body starts at y = 60, under its top border:

| | height | y |
| --- | --- | --- |
| top margin of the h3 | -30px | 60 to 30 |
| h3 | 60px | 30 to 90 |
| between the two | 60 − 30 = 30px | 90 to 120 |
| h6 | 60px | 120 to 180 |
| bottom margin of the h6 | 60px | 180 to 240 |

Two margins that touch each other merge. When one of them is negative, it is subtracted from the other: 30px are left between the arms.

### 4. The same 5em, two lengths

`em` is the size of the text. By default, the text of an h3 is 1.17 times the one of body, and the text of an h6 is 0.67 times. With 16px, that is 18.72px and 10.72px.

The width doesn't include the borders, so I add 60px:

| | 5em | with the borders | on the target |
| --- | --- | --- | --- |
| h3 | 5 × 18.72 = 93.6px | 153.6px | ends at x = 280 |
| h6 | 5 × 10.72 = 53.6px | 113.6px | ends at x = 240 |

1.17 − 0.67 = 0.5, so the two texts are 16 / 2 = 8px apart. Five times 8px is 40px. This is the difference in length between the two arms of the target.

The headings have no text. They are only there for its size.

### 5. Why -24px

The inside of body starts at x = 150, after its left border. With -24px, the headings start at x = 126. The h3 ends at 126 + 153.6 = 279.6 and the h6 at 126 + 113.6 = 239.6. Chrome paints these edges on whole pixels: 280 and 240, as on the target.

The left end of each arm is round too, but it doesn't show. It goes from x = 126 to x = 156, and the stem goes from x = 120 to x = 180, in the same purple.

At the top, the round corner of body stops at x = 150, and the straight edge of the h3 only starts at x = 156. In between, the top edge of the letter dips by 0.15px. In my render, a few pixels are lighter there, by 6 levels out of 255 at most.

### 6. Against the target

On the target, I measure:

| | x | y |
| --- | --- | --- |
| stem | 120 to 180 | 30 to 270 |
| long arm | up to 280 | 30 to 90 |
| short arm | up to 240 | 120 to 180 |

I read the same numbers on my render.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The two headings bring two text sizes. With two `<p>` and a width for each, `width:94;+*{width:54`, the same picture takes 137 characters.
- With two `<p>` and the same `5em` (126 characters), both arms are 140px long, and 2,648 pixels change. `width:80` with the h3 and the h6 (127 characters) gives these two arms of 140px too.
- The h6 has to be an h6. With `<h5>` (128 characters), the short arm ends at x = 252.4, and 826 pixels change. With `<h4>` (128 characters), it ends at x = 266, and 1,696 pixels change.
- `<h6>` closes the h3 on its own. With `<p>` (127 characters), nothing closes the h3: the p goes inside it, the h3 is 150px high, and 6,912 pixels change.
- The order matters. With `<h6><h3>` (128 characters), the short arm is at the top, and 5,080 pixels change.
- The -24px are a precise choice. With `-23` or `-25` (128 characters each), the arms move by 1px, and 551 or 557 pixels change. With `-30` (128 characters), they start right at the edge of the stem but end 6px too early, and 1,219 pixels change.
- The 60px make the space between the arms. Without them, `margin:-30-24` (125 characters), the h6 goes up by 60px, over the h3, and 5,054 pixels change.
- Without the width (118 characters), the two arms are discs of 60px, and 8,872 pixels change. Without the radius (110 characters), all the corners are square, and 1,698 pixels change.
- `32q` is one character shorter than `30px`, and it is there twice. With `30px`, the same picture takes 130 characters.
- `55%30` needs no space after the `%`. With `220 30`, the same picture takes 129 characters.
- `-30-24` needs no space: the minus sign starts a new number. No space either before the `#` of the border. Each of these spaces would make 129 characters.
- The rules are nested. Written side by side, with `* *{` and `* * *{`, the same picture takes 134 characters.
- The margins have no unit. With `px`, the same picture takes 141 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 139 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same letter as the target, in the same place. The target image is a JPEG, and its colors vary a little around the letter. 1,649 pixels differ from it by more than 8 in one channel, none of them more than 9.7px from an edge. The 43 that differ by more than 40 are all less than 0.5px away from the edges.

The arms follow the default size of the text. With `html{font-size:20px}`, they end at x = 303 and x = 253, and 2,366 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 55,222 pixels change. With `px` added, no pixel changes: the headings and their margins already make a body of 240px. The CSS Battle judge gives the official code a 100% match.
