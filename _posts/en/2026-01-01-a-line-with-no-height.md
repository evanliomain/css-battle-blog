---
title: "A line with no height: two pierced Xs in 142 characters"
ref: 2026-01-01
permalink: /2026/01/01/a-line-with-no-height/
description: "How four empty images on two lines, with a negative margin that puts one line on the other, draw the January 1, 2026 CSS Battle target."
target: /assets/targets/2026-01-01.png
target_url: https://cssbattle.dev/play/2KupYkcntZudnUXHlLq1
colors: ["#f7cb70", "#7c3219"]
player: gunnar
chars: 142
score: 703.34
match: 100
code: |
  <body bgcolor=F7CB7><img><img><img><img><style>img{padding:20;border-block:64q solid#7C3219;rotate:45deg;margin:62 28-60%92;+*+*{rotate:-45deg
---

The January 1 target shows two brown X shapes side by side on an ochre yellow background. Each one is made of four rectangles around a small empty diamond. Gunnar Bittersmann draws them with four empty images, two per line. A negative margin takes away the height of the first line, so the second pair lands exactly on the first one. Then the two pairs turn in opposite directions.

Use **Teaching colors** to tell the two pairs apart, and **Wide view** to see where the second line would be without the negative margin.

{% include animations/2026-01-01.html lang=page.lang %}

## The code, spaced out

```css
<body bgcolor=F7CB7>                 /* #f7cb70 */
<img><img><img><img>                 /* two per line */
<style>
img {
  padding: 20;                       /* an empty 40 × 40 square */
  border-block: 64q solid #7C3219;   /* a bar above, a bar below */
  rotate: 45deg;
  margin: 62 28 -60% 92;             /* top, right, bottom, left */
  + * + * {                          /* images 3 and 4 */
    rotate: -45deg
```

## How it works

### 1. An empty image, two bars

An `<img>` with no file has no content: I measure 0 × 0. It still sits on a line of text, and it keeps its padding, its borders and its margins. `padding:20` puts 20px on each side: this makes an empty square of 40 × 40.

`border-block` sets the top and bottom borders only. `64q` is 60.47px, and Chrome draws 60px. Each image is therefore 40px wide and 160px high: a bar of 40 × 60, a gap of 40 × 40, and another bar of 40 × 60.

### 2. Two images per line

body keeps its default margin of 8px, so its lines go from x = 8 to x = 392: 384px. With its left and right margins, an image takes 92 + 40 + 28 = 160px. Two of them take 320px. A third one would need 480px, so it goes to the next line. There is no space between the tags, so there is no gap between the images.

Before any rotation, I measure:

| | x | y | center |
| --- | --- | --- | --- |
| images 1 and 3 | 100 to 140 | 70 to 230 | (120, 150) |
| images 2 and 4 | 260 to 300 | 70 to 230 | (280, 150) |

The top is at 70: 8px for body, and 62px of margin.

### 3. A line with no height

Images 3 and 4 are on the second line, but at the same height as the first two. This is the work of `-60%`, the bottom margin. A margin in percent is a share of the width of the parent, even at the top and at the bottom. Here this is 60% of 384px: −230.39px.

From the top margin to the bottom border, an image takes 62 + 160 = 222px. The bottom margin takes away more than that. Nothing is left for the first line, and the second one starts at the same y.

The exact value does not matter, as long as it is large enough. With `-58%` or `-99%`, no pixel changes. With `-57%`, the margin is −218.88px: images 3 and 4 are 3px lower, and 2,778 pixels change.

### 4. One pair turns the other way

`rotate` turns each image around its own center. Images 1 and 2 turn by 45° clockwise: their bars go to the top right and to the bottom left.

In the nested rule, `+*+*` means `img+*+*`: an element that comes right after another one, which comes right after an image. Images 3 and 4 match. The `<style>` element matches too, but it is not displayed. Images 3 and 4 turn by 45° the other way, and give the two other arms.

### 5. An empty diamond in the middle

The two images of an X have the same center, so their empty squares cover each other exactly, once turned. This square stands on a corner: it is a diamond, 56.57px wide and high. The bars start at its edges, so the four rectangles only touch by their corners. Nothing hides the background there: the images have no background.

Each X is 141.42px wide and high. The first one goes from x = 49.29 to x = 190.71, the second one from x = 209.29 to x = 350.71. Both go from y = 79.29 to y = 220.71.

### 6. Five digits for a color

`bgcolor` is an old attribute, and it accepts almost anything as a color. `F7CB7` only has five digits: Chrome adds a zero at the end, and I measure `#f7cb70`. The background of the target is `#f7cb71`, one level of blue away.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `F7CB7` saves the last digit of the color. With `F7CB71` (143 characters), 100,821 pixels change, by a single level.
- `padding:20` gives the image its size and its hole in one declaration. With `width:40;height:40` instead (150 characters), Chrome draws a light gray outline around the empty square, and 867 pixels change.
- `border-block` leaves the sides alone. With `border` (136 characters), each image is 160px wide, and only one fits per line. The four land on the same spot, and give a single tilted frame: 25,496 pixels change. With `border:solid#7C3219;border-width:64q 0`, the same picture takes 151 characters.
- `64q` is one character shorter than `60px`, for the same picture.
- Without the negative margin (`62 28 0 92`, 141 characters), images 3 and 4 are 222px lower, and each X loses two of its arms. 10,509 pixels change. With `-50%` (142 characters), they are 30px lower, and 13,710 pixels change.
- The `%` sign needs no space after it. With `-240`, the same picture takes 143 characters, because a space has to come before `92`.
- No space before the minus sign, in `28-60%`. With one, the same picture takes 143 characters.
- No unit in the padding and in the margins: quirks mode accepts it. With `padding:20px`, the same picture takes 144 characters. With `margin:62px 28px -60%92px`, it takes 149.
- `+*+*` skips the first two images. With `+*` (140 characters), image 2 turns the other way too, and the second X only keeps one of its two diagonals: 5,682 pixels change. With `&:nth-child(n+3)`, the same picture takes 154 characters.
- The second rule is nested. With `}img+*+*{` instead of `;+*+*{`, the same picture takes 145 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 152 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are at the same place as in the target. 101,736 pixels differ, but 99,502 of them by a single level: this is the blue of the background. Only 1,346 pixels differ by more than 10 levels, all along the slanted edges.

The page must have no doctype. With one, the padding and the margins are ignored, and the images are 0px wide: nothing is left but the background. With the `px` added, 25,212 pixels still change, because the height of the text now counts in each line. With `line-height:0` on body and `vertical-align:top` on the images as well, the picture is the same as mine again. The CSS Battle judge gives the official code a 100% match.
