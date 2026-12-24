---
title: "The pink goes behind the U: a notched block and two discs in 122 characters"
ref: 2025-12-07
permalink: /2025/12/07/the-pink-goes-behind-the-u/
description: "How the border of html, two giant periods and a background that leaves body for the canvas draw the December 7, 2025 CSS Battle target."
target: /assets/targets/2025-12-07.png
target_url: https://cssbattle.dev/play/a8STo9oGP1M4QSlJs49M
colors: ["#e3516e", "#511818"]
player: emohdaziz
chars: 122
score: 725.05
match: 100
code: |
  . .<stYle>&{color:511818;border:solid;border-width:0 70 60;margin:25%90;*{background:#e3516e;margin:-168-2;font:356q/35vw"
---

The December 7 target shows a dark brown block on a pink background. A notch is cut in the middle of its top edge, so it looks like a wide U with a thick bottom. A brown disc sits in the notch, and another one is under the block. Mohamed Ali draws the block with the border of html, and the two discs are periods in a giant font. The pink is written on body, which covers a part of the block. But that pink goes to the canvas, behind the block, and nothing is hidden.

**Wide view** shows body, which is taller than the canvas. With **Teaching colors**, the block and the periods have their own colors.

{% include animations/2025-12-07.html lang=page.lang %}

## The code, spaced out

```css
. .                          /* the text of body: two periods */
<stYle>
& {                          /* html */
  color: 511818;             /* for the border and the text */
  border: solid;
  border-width: 0 70 60;     /* nothing at the top: a wide U */
  margin: 25% 90;            /* 220 × 100px, at (90, 100) */
  * {                        /* body */
    background: #e3516e;     /* goes to the whole canvas */
    margin: -168 -2;         /* moves the text up, sets its width */
    font: 356q/35vw "        /* 336.4px font, 140px lines */
```

## How it works

### 1. The text comes first

The code starts with `. .`. This text opens body, and the `<stYle>` tag after it ends up in body too. Tag names are not case-sensitive: `<stYle>` is a normal style tag.

`&`, at the top level, is html. The nested `*` matches everything inside html: head, body and style. Only body is displayed, so in practice the rule is for body.

### 2. html is the block

A margin in % counts on the width, even at the top. `25%` of 400 is 100px. The code has no doctype, so the page is in quirks mode. There, a number without a unit is read in px, and html fills the height of the window, minus its margins:

- width: 400 − 2 × 90 = 220px;
- height: 300 − 2 × 100 = 100px.

`border-width:0 70 60` is nothing at the top, 70px on each side and 60px at the bottom. The inside is only 220 − 2 × 70 = 80px wide and 100 − 60 = 40px high. It is open at the top: this is the notch.

### 3. body is over the block

The inside of html is 80 × 40px, and body fills it. The margins `-168-2` are negative, so they make it bigger: 80 + 2 × 2 = 84px wide and 40 + 2 × 168 = 376px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 310 | 100 to 200 | 220 × 100px |
| inside of html | 160 to 240 | 100 to 140 | 80 × 40px |
| body | 158 to 242 | -68 to 308 | 84 × 376px |

### 4. The pink goes behind

body is painted after html. If the pink stayed in the box of body, it would cover the middle of the block.

It does not stay there. html has no background, so the browser takes the one of body and paints it on the whole canvas. It is not painted in body anymore. The border of html comes on top, and nothing hides it.

I checked: with the same pink on html too, body keeps its own background, and 5,200 pixels of the block disappear. That is 84 × 100, minus the 80 × 40 of the notch.

### 5. Two periods, two lines

`356q` is 356 × 96 / 101.6 = 336.4px. In my Chrome, a period is 84.1px wide at that size, and so is a space. On one line, `. .` would take 252.3px. body has 84. The text breaks at the space, and the space itself takes no room.

Each line is `35vw` high: 35% of 400, 140px. The second period has the same x as the first one, and it is exactly 140px lower. On the target, the centers of the two discs are 140px apart too.

The first line goes from y = -68 to 72. The font is much bigger than the line, so the period is drawn below its own line, in the notch.

### 6. One color for three shapes

`border:solid` gives no color. The border then takes the `color` of html, and body inherits that same color for its text.

`511818` has no `#`. In quirks mode, `color` accepts it. The `background` shorthand does not: there, the `#` is needed.

### 7. A lone quote as a font

The `font` shorthand needs a font name after the size. Here, it is a lone `"`. It opens a string, and the end of the code closes it: the name is empty. In my Chrome, the text then uses the default font: `serif` or `Times` in its place gives the same picture. In that font, a period is round.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| block | 90 to 310 | 100 to 200 | 220 × 100px |
| notch | 160 to 240 | 100 to 140 | 80 × 40px |
| top disc | 180 to 220 | 80 to 120 | 40px wide |
| bottom disc | 180 to 220 | 220 to 260 | 40px wide |

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes at all.

- One `color` serves the border and the text. With the color written in both places, `border:solid#511818` and `color:511818` on body, the same picture takes 129 characters. With the color in the border only, the code has 116 characters, but the discs are black, and 2,278 pixels change.
- `color` needs no `#`: with it, the same picture takes 123 characters. `background` needs its own. Without it (121 characters), the canvas stays white, and 99,118 pixels change.
- The space between the periods makes the second line. Without it (121 characters), the two periods stay side by side, and 1,897 pixels change.
- `-2` keeps body narrow. With `margin:-168` (120 characters), body is 416px wide, the two periods fit on one line, and 2,557 pixels change. `-168 0` has the same length as `-168-2`, but both discs move 2px to the right, and 504 pixels change.
- `-168` moves the text up, and it also keeps the lines from stretching html. With `0-2` (119 characters), html has to hold two lines of 140px. It is 340px high, its bottom border leaves the canvas, and 21,919 pixels change.
- `/35vw` sets the distance between the discs. Without it (117 characters), each line is 386px high, html is 496px high, and 21,270 pixels change. `140px` gives the same picture in 123 characters.
- `"` is a font name in one character. Without it (121 characters), the `font` declaration is dropped, the text keeps its default size of 16px and sits above the canvas, and 2,292 pixels change. With a name like `a`, a space is needed: 123 characters for the same picture.
- `font:356q/35vw"` sets the size and the line height at once. With `font-size:356q;line-height:35vw`, the same picture takes 138 characters.
- The first `0` of `border-width:0 70 60` opens the notch. With `60 70` (120 characters), the top is closed, html is 120px high, and 9,728 pixels change. Adding `border-top:0` after it gives the same picture back, in 133 characters.
- `25%90` needs no space after the `%`. `100 90` and `25% 90` give the same picture in 123 characters. `-168-2` needs none either: with one, 123 characters too.
- `&` is 3 characters shorter than `html`, and the nested `*` 3 characters shorter than `body`. Each of them alone gives the same picture in 125 characters.
- The margins and the borders need no unit. With `px` on all of them, the same picture takes 133 characters.
- Nothing is closed at the end. With `"}}</style>`, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,660 pixels differ from the target by more than 8 on one channel. The target is a JPEG, and part of that is its compression: a clean drawing of the block and the two 40px discs differs from it on 966 pixels.

The block is at the right place. The rest comes from the discs. In my render, they are 37.3px wide instead of 40, and their centers are 12.8px further right and 3.6px higher. The font decides that. With `arial` instead of `"`, they are squares, and 1,708 pixels change. The animation shows the discs where the target has them.

The page must have no doctype. With one, my Chrome ignores the numbers without a unit and the color without a `#`. Even with `px` and `#` added, html no longer fills the height: it is a 220 × 60px bar without a notch, and 11,614 pixels change. The CSS Battle judge gives the official code a 100% match.
