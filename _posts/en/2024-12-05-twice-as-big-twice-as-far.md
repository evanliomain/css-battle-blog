---
title: "Twice as big, twice as far: three two-tone discs in 148 characters"
ref: 2024-12-05
permalink: /2024/12/05/twice-as-big-twice-as-far/
description: "How two borders on a 50px box, one side margin and one scale that doubles and flips draw the three discs of the December 5, 2024 CSS Battle target."
target: /assets/targets/2024-12-05.png
target_url: https://cssbattle.dev/play/q7WJY8CGPdVUIJJQSb3W
colors: ["#f1eba7", "#7f6293", "#de6b67"]
player: jrojko
chars: 148
score: 697.6
match: 100
code: |
  <p><style>*{margin:125 325;width:50;background:#DC26;border-radius:50%;border-block:solid 27q;border-color:7F6293 0 DE6B67;*{scale:2-2;margin:-25-75
---

The December 5 target shows three discs in a row on a pale yellow background: a big one, a medium one and a small one. They touch, and each one is cut into a purple half and a coral red half. The medium one has its colors upside down. Juraj Rojko draws the same small disc three times, with html, body and an empty p. body doubles in size and flips, with p inside it, then p doubles and flips again. The size doubles at each step, and so does the distance to the next disc.

Use **Teaching colors** to put a frame around each of the three boxes.

{% include animations/2024-12-05.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* body > p, empty: the big disc */
<style>
* {                                 /* html, body and p */
  margin: 125 325;                  /* html: 50 × 50px */
  width: 50;                        /* for the three boxes */
  background: #DC26;                /* see-through, goes to the whole canvas */
  border-radius: 50%;
  border-block: solid 27q;          /* top and bottom, 25px each */
  border-color: 7F6293 0 DE6B67;    /* top, sides, bottom */
  * {                               /* body and p, not html */
    scale: 2-2;                     /* twice as big, upside down */
    margin: -25-75                  /* 75px to the left of the parent */
```

## How it works

### 1. What the target asks for

On the target, I measure:

| | x | y | diameter | top half |
| --- | --- | --- | --- | --- |
| big disc | 25 to 225 | 50 to 250 | 200px | purple |
| medium disc | 225 to 325 | 100 to 200 | 100px | coral |
| small disc | 325 to 375 | 125 to 175 | 50px | purple |

All three are cut along the same line, y = 150. Each diameter is half of the previous one.

### 2. A disc made of two borders

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p. The first `*` matches all of them.

html is 50px wide, and its left margin puts it at x = 325. The page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins: 300 − 125 − 125 = 50px.

`border-block` draws the top border and the bottom border, and nothing on the sides. `27q` is 25.51px, and Chrome rounds a border down to a whole pixel: 25px. The two borders take the whole 50px, and they meet at y = 150 with nothing between them. With `border-radius:50%`, the square becomes a disc.

Why borders? The background of html doesn't stay in its box, it goes to the whole canvas. The borders do stay in the box.

### 3. The same disc, 75px further left

The nested `*` matches only what is inside another element: body and p. It gives them their own margin, `-25-75`.

Inside the borders of html, there is no height left: its content starts at y = 150. The -25px move body up to y = 125, level with html. body has no height left inside either, so the same -25px work again for p.

The -75px move each box 75px to the left of its parent. The margin on the right is -75px too, but the width is already set, so it moves nothing.

Without the `scale`, here are the three boxes, all from y = 125 to y = 175:

| | x | center |
| --- | --- | --- |
| html | 325 to 375 | 350 |
| body | 250 to 300 | 275 |
| p | 175 to 225 | 200 |

There are 25px between two discs.

### 4. body doubles, and takes p along

`scale:2-2` means 2 across and -2 from top to bottom: twice as big, and upside down. body grows around its center, (275, 150), by 25px on each side. It fills the 25px on its right and touches html.

p is inside body, so everything doubles for it too: its size, and its distance to the center of body. It was 75px away, it is now 150px away. Its center goes from x = 200 to x = 275 − 150 = 125.

### 5. p doubles once more

p has the same `scale`, around its own center. It comes on top of the one of body:

| | size | flips | x | y |
| --- | --- | --- | --- | --- |
| html | 50px | 0 | 325 to 375 | 125 to 175 |
| body | 50 × 2 = 100px | 1 | 225 to 325 | 100 to 200 |
| p | 50 × 2 × 2 = 200px | 2 | 25 to 225 | 50 to 250 |

After the first `scale`, the gap between body and p is 50px. p then grows by 50px on each side, and touches body. Flipped twice, it has its purple at the top again, like html. Only body has its colors upside down.

### 6. Colors without a hash sign

In quirks mode, `border-color` accepts colors without a `#`. With three values, the first one is for the top, the second one for the sides and the third one for the bottom.

There is no border on the sides, but the order asks for a value. `0` is a color here: Chrome adds the missing zeros and reads `#000000`. With `1`, I read `rgb(0, 0, 1)`. This color never shows: with `F00`, a red, no pixel changes.

The purple of the target is `#7e6293`, and the code has `7F6293`, one level off. Without a `#`, `7E6293` doesn't work: in CSS, it is a number in scientific notation, 7 followed by 6,293 zeros. The whole declaration is ignored, and the three discs are black. `7D6293` works, as it has no E after the 7.

### 7. A see-through background

`#DC26` is the yellow `#ddcc22` at 40%. Over the white of the page, it gives `#f1eba7`. The one of html goes to the whole canvas.

body and p have it too, but their borders cover it. With `background:0` for body and p, 48 pixels change, by 7 levels out of 255 at most. They are at the left and right ends of the two bigger discs.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The nested rule needs only two declarations for two more discs. Without the `scale` (138 characters), the three discs stay at 50px, and 37,894 pixels change.
- The minus sign of `2-2` costs one character. With `scale:2` (146 characters), the medium disc has its purple at the top like the two others, and 8,014 pixels change.
- `scale:-2` (147 characters) flips from left to right as well. p goes to the right of body, over html, and 40,783 pixels change.
- The -75px count twice, once for body and once for p. With `margin:-25 0` (147 characters), the three discs have the same center, p hides the two others, and 57,260 pixels change.
- The -25px count as well. With `0-75` (146 characters), html and body get taller, a hole opens between their borders, and 46,315 pixels change.
- `<p>` brings the biggest disc for 3 characters. Without it (145 characters), 31,732 pixels change.
- Without the `0` in the middle (146 characters), the coral goes to the sides, where there is no border. The three discs are all purple, and 20,887 pixels change.
- The `#` can be saved because the colors are in `border-color`. With `border-block:solid 27q#DE6B67;border-top-color:7F6293`, the same picture takes 150 characters. With `border-top` and `border-bottom`, it takes 155.
- `7F6293` saves a character. The exact purple of the target needs its `#`: with `#7E6293 0#DE6B67`, the code takes 149 characters, and the purple changes by one level.
- With `border` in place of `border-block` (142 characters), black borders appear on the sides, and 44,949 pixels change.
- `27q` is one character shorter than `25px`, which gives the same picture in 149 characters. With `26q`, the borders are 24px and a slit opens in the discs: 5,758 pixels change. With `28q`, they are 26px, html gets taller, and 4,917 pixels change.
- Without the `border-radius` (130 characters), the discs are squares, and 11,986 pixels change.
- `#DC26` is two characters shorter than the opaque `#F1EBA7`. With it (150 characters), 596 pixels change on the edges of the discs, by 7 levels at most.
- `width:50` is written once for three boxes. The margins could give the width, with `125 25 125 325` and `-25 75-25-75`, in 152 characters. 574 pixels then change on the edges of the discs, by one level.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 150 characters.
- `2-2` and `-25-75` need no space: the minus sign starts a new number. With the two spaces, the same picture takes 150 characters.
- The margins and the width have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 159 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 158 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 99,740 pixels differ from the target, almost all by a single level. The yellow is `#f1eba7` in my render and `#f2eaa8` in the target, and the purple is `#7f6293` in place of `#7e6293`. Only 1,245 pixels differ by more than one level. All of them are on the edges of the discs, less than 1px away from the curves.

The page is wider than the canvas. The right margin of html is 325px too, so the page is 325 + 50 + 325 = 700px wide, and it can scroll by 300px.

The page must have no doctype. With one, the margins, the width and the colors of the borders are ignored, and 92,034 pixels change. Adding `px` is not enough: the borders are black, and 41,778 pixels change. With `#7F6293 #000 #DE6B67` as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.
