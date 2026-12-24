---
title: "One 2.8em, two headings: a table and two squares in 117 characters"
ref: 2025-12-08
permalink: /2025/12/08/one-2-8em-two-headings/
description: "How three empty headings with the same border draw the band, the two squares and the two bars of the December 8, 2025 CSS Battle target."
target: /assets/targets/2025-12-08.png
target_url: https://cssbattle.dev/play/lhbxjlVW3vpeGb7nOD9i
colors: ["#7dddeb", "#2a4cac"]
player: selenit
chars: 117
score: 731.15
match: 100
code: |
  <h6><h3><h1><style>&{background:#7DDDEB;* *{border:solid 32q#2A4CAC;margin:40 22-20}h6,h1{height:2.8em;border-block:0
---

The December 8 target shows a wide dark blue band on a light blue background. Two vertical bars go down below its ends, like the legs of a table. Two small squares sit above the same ends. Ilya Streltsyn draws it all with three empty headings, one per row, and gives them the same border. The first and the last one lose their top and bottom borders, and get the same height: `2.8em`. Their font sizes are different, so one makes squares and the other makes long bars.

Use **Teaching colors** to tell the three headings apart, and **Wide view** to see the last one go past the canvas before it finds its place.

{% include animations/2025-12-08.html lang=page.lang %}

## The code, spaced out

```css
<h6><h3><h1>                       /* three rows, siblings in body */
<style>
& {                                /* html */
  background: #7DDDEB;             /* goes to the whole canvas */
  * * {                            /* the headings, not body */
    border: solid 32q#2A4CAC;      /* 30.24px, drawn 30px wide */
    margin: 40 22-20               /* top 40, sides 22, bottom -20 */
  }
  h6, h1 {
    height: 2.8em;                 /* 30px for h6, 89.6px for h1 */
    border-block: 0                /* only the sides are left */
```

## How it works

### 1. Three headings, one after the other

No heading is closed in the code. But the start of a heading closes the heading that is open, so h6, h3 and h1 are siblings, all children of body. The `<style>` tag ends up inside h1, and it is not displayed.

Outside any other rule, `&` matches html. Inside `&{…}`, `* *` matches the elements that are inside another element of html. body is a child of html, so it is not matched. The headings are inside body, so they are.

### 2. One margin for the sides, the top and the gaps

`22-20` is read as two values: 22 and -20. So the margin is 40px at the top, 22px on the sides and -20px at the bottom.

- **Sides**: body keeps its default margin of 8px. 8 + 22 = 30px, and each heading is 400 − 2 × 30 = 340px wide.
- **Top**: the margin of body and the one of h6 touch, so they merge. The larger one wins, and h6 starts at y = 40.
- **Gaps**: the bottom margin of a heading and the top margin of the next one merge too. When one is negative, they are added: 40 − 20 = 20px.

### 3. The same 2.8em, two heights

In `height`, 1em is the font size of the element. The browser gives a different one to each heading, and it does not matter that there is no text.

| | font size | 2.8em |
| --- | --- | --- |
| h6 | 10.72px | 30.02px |
| h1 | 32px | 89.6px |

On the target, the squares are 30px high and the bars 90px. The font size of h1 is almost three times the one of h6, so one value is enough for both.

`border-block:0` removes the top and bottom borders of h6 and h1. Only the left and right ones are left, 30px wide. Between them there is no background, so the light blue of html shows. h6 makes the two squares, and h1 makes the two bars.

Both rules set the border of h6 and h1. The second one wins because a tag name weighs more than any number of `*`. The order does not matter: with the two rules swapped, no pixel changes.

### 4. The band is only border

h3 is not in the second rule. It keeps its four borders and has no height. It is empty, so its content is 0px high: the top border touches the bottom one. 30 + 30 = 60px, the height of the band.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| squares (h6) | 30 to 60, 340 to 370 | 40 to 70 | 30 × 30px each |
| band (h3) | 30 to 370 | 90 to 150 | 340 × 60px |
| bars (h1) | 30 to 60, 340 to 370 | 170 to 260 | 30 × 90px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One height in em does the work of two. With `height:30` for both and `h1{height:90` added at the end, the same picture takes 127 characters.
- `2.8em` is the right value to one decimal. With `2.7em`, 1,100 pixels change, and with `2.9em`, 1,040 pixels change.
- The band needs an h3, not a shorter `<p>`. A p does not close h6, so it ends up inside it: the code takes 116 characters, and 32,240 pixels change.
- `* *` leaves body out. With `*` alone (115 characters), body gets the border and the margin too, and 52,200 pixels change.
- The rules are nested. With the three rules side by side, `&{`, `* * *{` and `h6,h1{`, the same picture takes 119 characters.
- `&` is three characters shorter than `html`.
- `border-block:0` is shorter than setting the widths again. With `border-width:0 32q`, the same picture takes 121 characters.
- The -20px sets the gaps apart from the top margin. With `margin:20 22` (114 characters), the gaps are right but the whole drawing is 20px too high, and 18,400 pixels change. With `margin:40 22` (114 characters), the top is right but the gaps are 40px.
- `32q` is one character shorter than `30px`. With `31q`, the borders are only 29px wide, and 1,152 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 124 characters.
- No space before the `#` of the border, and none before the minus sign of the margin. With either one, the same picture takes 118 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 127 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs.

body goes 12px below the canvas, so the page can scroll. If your frame shows a scrollbar, it takes some width. With a 15px one, the right side of the drawing moves 15px to the left. My renders hide the scrollbars.

The page must have no doctype. With one, the margins without a unit are ignored, and 20,768 pixels change. With a doctype and `px` on the three margins, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
