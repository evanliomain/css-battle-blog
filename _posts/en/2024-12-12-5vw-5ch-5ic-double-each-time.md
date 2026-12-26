---
title: "5vw, 5ch, 5ic, double each time: three pink squares in 96 characters"
ref: 2024-12-12
permalink: /2024/12/12/5vw-5ch-5ic-double-each-time/
description: "How one empty tag with four shadows, and the same number in three units, draws the three squares of the December 12, 2024 CSS Battle target."
target: /assets/targets/2024-12-12.png
target_url: https://cssbattle.dev/play/l1GOeycqE5l1dLfB6tEX
colors: ["#6255aa", "#cf81af"]
player: tsaeko
chars: 96
score: 760.21
match: 100
code: |
  <i style=color:CF81AF;box-shadow:61q+87q+0+5vw,44vh+34vh+0+5ch,281q+150q+0+5ic,0+0+0+9in#6255AA>
---

The December 12 target shows three pink squares on a purple background. Their tops are on the same line, and each one is twice as wide as the one on its left: 40, 80, then 160px. Tsaeko draws them with one empty tag, which is only a point, and its shadows. The size of the squares is written `5vw`, `5ch` and `5ic`: the number stays the same, and the unit doubles each time.

Use **Teaching colors** to tell the four shadows apart.

{% include animations/2024-12-12.html lang=page.lang %}

## The code, spaced out

```css
<i style=
  color:CF81AF;            /* pink: the first three shadows */
  box-shadow:
    61q+87q+0+5vw,         /* 20px on each side of its center */
    44vh+34vh+0+5ch,       /* 40px */
    281q+150q+0+5ic,       /* 80px */
    0+0+0+9in#6255AA       /* 864px, under the others: the background */
>
```

This version is only for reading. In the real code, the value of `style` has no space and no line break.

## How it works

### 1. A tag that is only a point

`<i>` normally puts text in italics. Here it holds nothing, so I measure a box of 0 × 0px. It is at (8, 8), because body has a margin of 8px.

The value of `style` has no quotes, so a space would end it. The code uses `+` signs instead: a sign starts a new number, and `61q+87q+0+5vw` is read as four lengths.

### 2. A shadow makes a square out of a point

The four lengths of a shadow are its move to the right, its move down, its blur, and its spread. The spread makes the shadow larger on each side.

The shadow of a point has no size of its own. With a spread of 20px, it goes 20px to the left, 20px to the right, 20px up and 20px down: a square of 40 × 40px. So the first two lengths give the center of the square, and the last one gives half of its side.

### 3. Three units that double

| spread | one unit | in pixels | square |
| --- | --- | --- | --- |
| `5vw` | 1% of the width of the window: 4px | 20px | 40 × 40px |
| `5ch` | the width of a 0: 8px | 40px | 80 × 80px |
| `5ic` | the width of the character 水: 16px | 80px | 160 × 160px |

`vw` depends on the window, which is 400px wide. The two others depend on the font. These are the values in my Chrome, with its default font at 16px.

### 4. Three centers

The point is at (8, 8), so 8px are added to each move:

| in the code | center in my render | center on the target |
| --- | --- | --- |
| `61q+87q` | (65.64, 90.20) | (66, 90) |
| `44vh+34vh` | (140, 110) | (140, 110) |
| `281q+150q` | (273.51, 149.73) | (274, 150) |

The centers go down from left to right, by as much as the squares grow. 90 − 20, 110 − 40 and 150 − 80 all give 70: this is the line where the three squares start.

For the middle square, the moves are 132 and 102px. Both are multiples of 3, and `1vh` is 3px here: `44vh` and `34vh` are exact. The four other moves (58, 82, 266 and 142px) are not a whole number of `vh` or `vw`. The code writes them in quarters of a millimeter: `1q` is 0.945px, so there is always a whole number of `q` less than half a pixel away.

### 5. The background is a shadow too

Nothing in the code gives a background to the page. The last shadow stays on the point, and grows by `9in`, or 864px. It covers the whole canvas. As the last of the list, it is under the three others.

It is the only one with a color of its own. The three others take the one of the text, `CF81AF`. The page has no doctype: it is in quirks mode, where `color` accepts a color without its `#`, even in a `style` attribute.

The page does not scroll: shadows don't count in its size.

### 6. Against the target

| square | render, x | target, x | render, y | target, y |
| --- | --- | --- | --- | --- |
| small | 45.64 to 85.64 | 46 to 86 | 70.20 to 110.20 | 70 to 110 |
| middle | 100 to 180 | 100 to 180 | 70 to 150 | 70 to 150 |
| large | 193.51 to 353.51 | 194 to 354 | 69.73 to 229.73 | 70 to 230 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `5vw`, `5ch` and `5ic` are each one character shorter than `20px`, `40px` and `80px`. With pixels for these three, the same picture takes 99 characters.
- `5em` and `5pc` are 80px too. In place of `5ic`, each gives the same picture, in 96 characters too.
- With the six moves in pixels, `58px+82px`, `132px+102px` and `266px+142px`, the code takes 102 characters. 800 pixels change, and the render is then identical to the target.
- `140q+108q` is as long as `44vh+34vh`, but less exact: 320 pixels change around the middle square.
- The tag has to be empty. With a letter in it (97 characters), the box is 7.11 × 18px, and the squares grow by as much. The box also leaves a white hole at the top left: a shadow is not painted under its own box. 7,960 pixels change.
- `<i` is short, and it doesn't fill the line. With `<p` (96 characters too), the box is 384px wide, the squares stretch past the right side of the canvas, and 9,541 pixels change. With `<img`, the same picture takes 98 characters.
- The `0` before the spread is the blur. Without the one of the first shadow (94 characters), `5vw` becomes the blur. A point without spread has nothing to blur: the small square is gone, and 1,681 pixels change.
- `color` serves three times. With `#CF81AF` on each of the three shadows instead, the same picture takes 104 characters.
- `color` does without its `#`. With it, the same picture takes 97 characters. The last shadow keeps its own: with `9in+6255AA` (96 characters too), the whole list is ignored and the page is white.
- The background has to come last. With that shadow at the front of the list (96 characters too), it covers the three squares, and only purple is left.
- `4in` would be just too short: 384px from x = 8 stop at x = 392, and a white strip of 8px is left on the right. `5in` is enough, and gives the same picture in 96 characters too.
- Without the last shadow (79 characters), the page stays white, and 86,798 pixels change. With `<body bgcolor=6255AA text=CF81AF>` in place of the last shadow and of `color`, the same picture takes 99 characters.
- No quotes around `style`. With quotes, and spaces in place of the `+` signs, the same picture takes 98 characters. With spaces and no quotes (96 characters too), `style` stops at the first space, and the page is white.
- There is no `<style>`. With everything in an `i{` rule, and nothing closed at the end, the same picture takes 98 characters.
- The last `>` is needed. Without it (95 characters), the tag is never finished, and the page stays white. The element itself is never closed: with `</i>`, the same picture takes 100 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 800 pixels differ from the target. They are all along the edges of the small square (160) and of the large one (640). These edges fall between two pixels, so Chrome mixes pink and purple there. The largest difference is 69 levels out of 255. The middle square is identical.

The default font counts, because of `ch` and `ic`. With Arial, still at 16px, a 0 is 8.9px wide: the middle square goes from 80 to 89px, and 1,700 pixels change. The large one doesn't move. With the default font at 20px, both grow, and 17,020 pixels change.

With a doctype, the color without its `#` is ignored: the three squares turn black, and 34,002 pixels change. With the `#` added, the doctype no longer changes anything. The CSS Battle judge gives the official code a 100% match.
