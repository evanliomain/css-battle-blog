---
title: "The golden ratio runs both ways: two staircases in 150 characters"
ref: 2025-01-12
permalink: /2025/01/12/the-golden-ratio-runs-both-ways/
description: "How two inset shadows on six nested boxes, with a font that shrinks and a line height that grows, draw the two Fibonacci staircases of the January 12, 2025 CSS Battle target."
target: /assets/targets/2025-01-12.png
target_url: https://cssbattle.dev/play/4uHWbv9gxA4oilPBz1vK
colors: ["#668884", "#eed9d9"]
player: selenit
chars: 150
score: 695.76
match: 100
code: |
  <dl><dl><dl><p><style>*{margin:30;*{margin:0}padding:40 0 0;background:#668884;color:EED9D9;box-shadow:inset.717lh 0,inset -23.45em 0;font:62%/1.62lh'
---

The January 12 target shows two pale pink staircases on a gray-green background. The one on the left gets wider towards the bottom, the one on the right towards the top. Their steps are 21, 34, 55, 89, 144 and 233px wide: six Fibonacci numbers in a row, each about 1.62 times the one before. Ilya Streltsyn nests six boxes and gives them all the same two inner shadows. At each level, the line height is multiplied by 1.62 and the font size by 0.62. One shadow follows the first, the other follows the second.

Use **Teaching colors** to tell the two shadows apart, and to see the boxes that cover each other.

{% include animations/2025-01-12.html lang=page.lang %}

## The code, spaced out

```css
<dl><dl><dl><p>                 /* html > body > dl > dl > dl > p */
<style>
* {                             /* the six boxes */
  margin: 30;                   /* html: 340 × 240px */
  * {
    margin: 0                   /* no margin for the five others */
  }
  padding: 40 0 0;              /* each box starts 40px below its parent */
  background: #668884;          /* hides the parent, except its first row */
  color: EED9D9;                /* the color of the shadows */
  box-shadow:
    inset.717lh 0,              /* strip on the left: 20.9px to 233.3px */
    inset -23.45em 0;           /* strip on the right: 232.6px to 21.3px */
  font: 62%/1.62lh'             /* em × 0.62, lh × 1.62 at each level */
```

## How it works

### 1. Six boxes, one inside the other

The browser adds html, head and body. A dl can contain another dl, and a dl can contain a p. The `<style>` tag ends up inside p. head and style are not displayed, so six boxes are left: html, body, three dl and p. That makes one box per row.

The page has no doctype, so it is in quirks mode. There, a margin or a padding without a unit is in pixels.

- `margin:30` leaves 400 − 60 = 340px of width for html. In quirks mode, html also fills the height of the window, minus its margins: 300 − 60 = 240px.
- The nested `*{margin:0}` matches everything inside html. It comes after `margin:30`, so it wins there. It also removes the default margins of body, dl and p.
- `padding:40 0 0` leaves 40px empty at the top of each box, then comes its child.

All the boxes have the same width and the same bottom. Only the top changes, and the heights add up: 6 × 40 = 240px.

| | y | height | row still visible |
| --- | --- | --- | --- |
| html | 30 to 270 | 240px | 30 to 70 |
| body | 70 to 270 | 200px | 70 to 110 |
| first dl | 110 to 270 | 160px | 110 to 150 |
| second dl | 150 to 270 | 120px | 150 to 190 |
| third dl | 190 to 270 | 80px | 190 to 230 |
| p | 230 to 270 | 40px | 230 to 270 |

### 2. Two strips per box

An inner shadow without blur, moved to the right, leaves a plain strip on the left side of the box. Moved to the left, it leaves a strip on the right side. The code writes one of each.

No color is written in the shadows, so they take the color of the text. That is `EED9D9`: quirks mode accepts it without the `#`.

### 3. Each box covers the rest

The strips go down to the bottom of their box. But an inner shadow is painted under the children, and each child has a plain background. It covers all of its parent, except for the 40px of padding. So one row of each pair of strips stays visible.

The background of html goes to the whole canvas. That is the frame around the staircases, in the same color.

### 4. A unit that grows, a unit that shrinks

`font:62%/1.62lh'` sets the font size, then the line height. Both are measured on the parent:

- `62%` is 62% of the font size of the parent. For html, that is the 16px of the browser.
- In a line height, `1.62lh` is 1.62 times the line height of the parent. For html, my Chrome starts from 18px.

So `lh` grows from one box to the next, while `em` shrinks:

| | `1em` | `1lh` | left, `.717lh` | right, `23.45em` |
| --- | --- | --- | --- | --- |
| html | 9.92px | 29.16px | 20.9px | 232.6px |
| body | 6.15px | 47.24px | 33.9px | 144.2px |
| first dl | 3.81px | 76.53px | 54.9px | 89.4px |
| second dl | 2.36px | 123.97px | 88.9px | 55.4px |
| third dl | 1.47px | 200.84px | 144.0px | 34.4px |
| p | 0.91px | 325.36px | 233.3px | 21.3px |

From the first dl on, my Chrome reports a font size of 6px, its minimum. The `em` of the shadows still follows the real size: I read 89.42px on the first dl, which is 23.45 × 3.81.

The lone quote at the end is the name of the font. It opens a text that never closes, and the browser reads an empty name. `font` needs a name to be valid.

### 5. Why 62% and 1.62

In the Fibonacci sequence, each number is the sum of the two before it: 21 + 34 = 55, 34 + 55 = 89, and so on. The ratio between two neighbors gets close to the golden ratio, 1.618. Here, 34 ÷ 21 = 1.619, and 233 ÷ 144 = 1.618.

To go up the sequence, multiply by 1.618. To go down, divide by 1.618, which is the same as multiplying by 0.618. The decimals are the same: the golden ratio is the only positive number whose inverse is itself minus 1. That is why the code has `62%` on one side of the slash and `1.62` on the other.

The two staircases use the same six numbers, in opposite orders. Turned by half a turn, each one lands on the other.

### 6. Against the target

The rows are identical. For the widths, all the edges are less than half a pixel away:

| row | left, target | left, computed | right, target | right, computed |
| --- | --- | --- | --- | --- |
| 1 | 21px | 20.91px | 233px | 232.62px |
| 2 | 34px | 33.87px | 144px | 144.23px |
| 3 | 55px | 54.87px | 89px | 89.42px |
| 4 | 89px | 88.89px | 55px | 55.44px |
| 5 | 144px | 144.00px | 34px | 34.37px |
| 6 | 233px | 233.28px | 21px | 21.31px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadows are written once. With the twelve exact widths in two variables that each level replaces, `*{--a:34px;--b:-9pc;*{…`, and no more `font`, the code takes 248 characters. 440 pixels change, all on the edges of the steps.
- With the same widths on every row, `inset 21px 0,inset -233px 0` and no `font`, the code takes 130 characters. It draws two plain bands, and 37,920 pixels change.
- The line height needs its `lh`. With `62%/1.62` (148 characters), it is 1.62 times the font size of the box itself, and it does not grow any more. The left strips go from 11.5px down to 7px, and 21,400 pixels change.
- The quote can't go. Without it (149 characters), the browser ignores the whole `font`. The two strips are then too wide for the box, all the rows are pink, and 35,720 pixels change.
- The quote is also the shortest name. With `62%/1.62lh a`, the same picture takes 151 characters.
- `font` sets both sizes at once. With `font-size:62%;line-height:1.62lh`, the same picture takes 166 characters.
- The decimals of the shadows are useful, because an error on html grows or shrinks with the strip. With `.72lh` (149 characters), the first step is 21.0px, but the last one is 234.3px, and 400 pixels change. With `-23em` (147 characters), the widest step on the right is 228.2px, and 720 pixels change.
- `*{margin:0}` can't go. Without it (139 characters), each box loses 30px on each side, the page is 480px high, and 34,650 pixels change.
- Its place matters too. Written before `margin:30` (150 characters too), it loses, and the same 34,650 pixels change. Written at the end, it needs a second quote to close the font name first, and the same picture takes 151 characters.
- It is nested. With `}* *{margin:0}*{` in the middle, the same picture takes 154 characters.
- `padding` needs its two zeros. With `padding:40` (146 characters), each box is also 80px narrower than its parent, and 41,090 pixels change.
- The background is on all the boxes. With `&{background:#668884}` for html only (152 characters), the strips of the parents show through, and 26,360 pixels change.
- The text color is written once for two shadows. With `#EED9D9` in each shadow and no `color`, the same picture takes 151 characters. With a `#` in `color`, it takes 151 too.
- `<p>` ends the nest and saves one character. With a fourth `<dl>`, the same picture takes 151 characters. With four `<p>` (147 characters), they follow each other in body instead of being nested, and 18,600 pixels change.
- Without `<p>` (147 characters), the last row shows the strips of body, and 9,960 pixels change.
- `inset.717lh` needs no space: the dot starts a number. With the space, the same picture takes 151 characters. The one before `-23.45em` has to stay. Without it (149 characters), the browser reads a single word, the shadows disappear, and 46,320 pixels change.
- No `;` after the `}` of the nested rule. With it, the same picture takes 151 characters.
- The margin and the padding have no unit. With `px`, the same picture takes 154 characters.
- Nothing is closed at the end. With `'}</style>` added, the same picture takes 160 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 440 pixels differ from the target. They are eleven columns of 40 pixels, on the edges of the steps, where the width is not a whole number. The only edge that is identical is the one of 144px on the left. Chrome 134, released in March 2025, gives exactly the same picture.

The left staircase depends on the screen. With two screen pixels for one CSS pixel, my Chrome starts from a line of 18.5px instead of 18px. The last step on the left is then 239.8px wide. The right staircase does not change.

There is no text, and the name of the font does not matter here: with `arial` in place of the quote, I get the same picture.

The page must have no doctype. With one, the margin, the padding and the color are ignored, the boxes are 0px high, and 46,320 pixels change. With a doctype, `px` and a `#` before the text color, I get the same picture. The CSS Battle judge gives the official code a 100% match.
