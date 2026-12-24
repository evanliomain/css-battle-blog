---
title: "The smaller heading hides its line: a tree list in 160 characters"
ref: 2025-08-28
permalink: /2025/08/28/the-smaller-heading-hides-its-line/
description: "How three shadows shared by two h1, one h4 and two p draw the square, the lines and the bars of the August 28, 2025 CSS Battle target."
target: /assets/targets/2025-08-28.png
target_url: https://cssbattle.dev/play/5OEh8pFFdkiA3RJvztNc
colors: ["#b6ebe7", "#724faf"]
player: eguiluz
chars: 160
score: 687.05
match: 100
code: |
  <h1><h1><h4><p><p><style>*{background:#b6ebe7;padding:25;*{*{color:724faf;margin:77 87-177;box-shadow:0 32q,-42Q 10px#b6ebe7,-3.1ch 1.25ch;*{margin:-5 105-70-95
---

The August 28 target looks like a tree list on a pale turquoise background. A small purple square sits at the top left. Thin lines link it to two of the three horizontal bars in a column on its right. David Eguiluz draws everything with one list of three shadows, shared by five empty boxes. The trick is in the tags: two h1 and one h4. The third shadow is sized in `ch`, so it follows the size of the text. Around an h1, it sticks out and makes a line. Around the h4, it stays hidden, and the top bar gets no line.

Use **Teaching colors** to tell the three shadows apart: the second one has the color of the background.

{% include animations/2025-08-28.html lang=page.lang %}

## The code, spaced out

```css
<h1><h1><h4>                     /* three headings, one after the other */
<p><p>                           /* two p inside the h4 */
<style>
* {
  background: #b6ebe7;
  padding: 25;                   /* empty boxes, 50px high */
  * {
    * {                          /* the headings and the p */
      color: 724faf;             /* the color of shadows 1 and 3 */
      margin: 77 87-177;         /* each heading goes 50px higher */
      box-shadow:
        0 32q,                   /* bars and square: 30.24px down */
        -42Q 10px#b6ebe7,        /* background color: hides the next one */
        -3.1ch 1.25ch;           /* lines: 49.6px and 20px in an h1 */
      * {                        /* the p only */
        margin: -5 105-70-95     /* 50 × 50px, on the left */
```

## How it works

### 1. Five empty boxes

The tags are never closed. A new heading closes the heading before it, so h1, h1 and h4 are siblings. A p does not close a heading, so the first p stays inside the h4. The second p closes the first one. The `<style>` tag ends up in the second p and is not displayed.

The stars are nested. The third `*` needs two ancestors: it matches the headings and the p, but not body. The fourth `*` needs three: it only matches the p, and the `<style>` tag.

All the boxes are empty. Their height is only their padding: 25 + 25 = 50px.

html and body have the same padding of 25px, and body keeps its default margin of 8px. With the 87px of the headings, that is 25 + 8 + 25 + 87 = 145px on each side. The headings are 400 − 2 × 145 = 110px wide.

| | x | y |
| --- | --- | --- |
| first h1 | 145 to 255 | 135 to 185 |
| second h1 | 145 to 255 | 85 to 135 |
| h4 | 145 to 255 | 35 to 85 |
| first p | 75 to 125 | 55 to 105 |
| second p | 75 to 125 | 35 to 85 |

### 2. The headings climb

The bottom margin of a heading and the top margin of the next one collapse: 77 − 177 = -100px. The next heading starts 100px above the bottom of the one before. It is 50px high, so it sits just above it. The three headings are stacked from the bottom to the top.

### 3. First shadow: the bars

`0 32q` moves the shadow down by 30.24px (1Q is 0.945px). A shadow has the size of its box, but it is not painted under it. What is left is a strip at the bottom, 110px wide and 30.24px high.

The bar of a heading falls on the heading below. That heading comes earlier in the code, so it is painted first, and the bar goes over it. This gives three bars, one every 50px.

### 4. Third shadow: the size of the text

1ch is the width of a 0. In my Chrome, it is 16px in an h1 (32px bold text) and 8px in the h4 (16px bold text). So the same shadow has two positions:

| | to the left | down |
| --- | --- | --- |
| h1 | 3.1 × 16 = 49.6px | 1.25 × 16 = 20px |
| h4, p | 3.1 × 8 = 24.8px | 1.25 × 8 = 10px |

### 5. Second shadow: the cover

`-42Q 10px#b6ebe7` has the color of the background. The first shadow of a list is painted on top, the last one at the bottom. So the second shadow hides the third one. It is in pixels and in Q, so it goes to the same place around every box: 39.69px to the left, 10px down.

Around an h1, the third shadow goes further by 49.6 − 39.69 = 9.91px on the left and 20 − 10 = 10px at the bottom. An L is left: a vertical line and a horizontal line. The two L are on top of each other and make one long vertical line with two branches.

Around the h4, the third shadow only goes 24.8px to the left, and down by the same 10px. The second shadow, the first one and the box hide all of it. The top bar gets no line, like on the target.

### 6. Two p make the square

The content of the h4 is 60px wide. The side margins of the p make it 60 − 105 + 95 = 50px wide, and move it 95px to the left.

The first p starts at y = 55. Between the two p, the margins of -70px and -5px collapse, and the most negative one wins: the second p starts at 105 − 70 = 35. These margins also keep the h4 from growing: it stays 50px high.

Each p has the same three shadows. The first one shows 30.24px under its box: from y = 105 for the first p, from y = 85 for the second. Together, they make a square of 50px, and it also covers the top of the vertical line. The p inherit the text size of the h4, so their third shadow stays hidden too.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| square | 75 to 125 | 85 to 135 | 50 × 50px |
| bars | 145 to 255 | 85 to 115, 135 to 165, 185 to 215 | 110 × 30px each |
| vertical line | 95 to 105 | 135 to 205 | 10 × 70px |
| horizontal lines | 105 to 145 | 145 to 155, 195 to 205 | 40 × 10px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The h4 is what removes a line. With a third `<h1>` in its place (160 characters too), the top bar gets a line, and two more stick out on the left of the square. 1,750 pixels change.
- `1.25ch` is 20px in an h1, but `20px` does not do the same job. With it (158 characters), the shadow is also 20px lower around the h4 and the p: a line reaches the top bar, two others stick out on the left of the square, and 700 pixels change.
- The same goes for `-3.1ch`. With `-50px` (159 characters), the shadows of the two p stick out as a vertical strip, 10px wide, on the left of the canvas. 840 pixels change.
- The order of the shadows matters. With the turquoise one at the end (160 characters too), it hides nothing: the L become full blocks, and 5,350 pixels change. Without it (143 characters), 5,350 pixels change too.
- Without the third shadow (146 characters), the lines are gone, and 1,550 pixels change.
- The purple is written once, in `color`: a shadow with no color takes the one of the text. With `#724faf` in the two shadows and no more `color`, the same picture takes 161 characters.
- `color:724faf` has no `#`: quirks mode accepts it. With the `#`, the same picture takes 161 characters. The shadow does not accept it: with `10px b6ebe7` (160 characters), the whole `box-shadow` is ignored and the canvas is empty.
- The headings have to climb. With `77 87-77` (159 characters), they go down, and each one hides the bar and the horizontal line of the one before. 16,509 pixels change.
- One p is not enough. With only one (157 characters), the square loses its top 20px.
- The padding is the only thing that gives the boxes a height. Without it (149 characters), nothing is drawn.
- No space before a minus sign in the margins. With the three spaces, the same picture takes 163 characters.
- `32q` is one character shorter than `30px`.
- The h1 are not closed. With two `</h1>`, the same picture takes 170 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 179 characters.
- Nothing is closed at the end. With `}}}}</style>` added, the same picture takes 172 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 548 pixels differ from the target, all on the edges of the shapes. The shapes are the same, but some edges do not fall on whole pixels: 30.24px, 39.69px and 49.6px instead of 30, 40 and 50. With `30px`, `-40px` and `-3.125ch` (164 characters), no pixel differs from the target.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and the canvas is empty. The CSS Battle judge gives the official code a 100% match.
