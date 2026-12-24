---
title: "The margin of the tab opens the gap: a folder in 124 characters"
ref: 2025-12-15
permalink: /2025/12/15/the-margin-of-the-tab-opens-the-gap/
description: "How two boxes made of borders, html and body, and one margin in percent draw the folder icon of the December 15, 2025 CSS Battle target."
target: /assets/targets/2025-12-15.png
target_url: https://cssbattle.dev/play/31cMU96X4BSQxoJRkWak
colors: ["#0b2429", "#ce6f4a"]
player: eguiluz
chars: 124
score: 722.68
match: 100
code: |
  <style>*{background:#0b2429;border:32Q solid#ce6f4a;margin:-60 80 9%0;border-radius:5vw}&{border-width:30 0 120;margin:80 90
---

The December 15 target shows an orange folder on a dark blue background. A tab sticks out at the top left, and a horizontal gap cuts the folder in two. David Eguiluz uses no tag for the shapes. The borders of html make the back and the front of the folder. body is empty: its borders make the tab, and its bottom margin opens the gap.

Use **Teaching colors** to tell html from body.

{% include animations/2025-12-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  background: #0b2429;          /* the canvas, and the gap */
  border: 32Q solid#ce6f4a;     /* drawn 30px thick */
  margin: -60 80 9%0;           /* body: up, narrower, and the gap */
  border-radius: 5vw            /* 20px */
}
& {                             /* html only */
  border-width: 30 0 120;       /* the back and the front, no sides */
  margin: 80 90                 /* 220px wide, starts at y = 80 */
```

## How it works

### 1. Two boxes, one rule

The code has no tag except `<style>`. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it. body is empty.

`*` gives both of them the same background, border, margins and radius. `&`, outside any other rule, matches html. It then changes two things for html: the widths of its borders and its margins. The margins written in `*` are only used by body.

The two selectors have the same specificity: the last rule wins. With the `&` rule placed first, html takes the values of `*`, and 50,906 pixels change.

### 2. html makes the back and the front

90px on each side leave 400 − 2 × 90 = 220px. `border-width:30 0 120` gives html 30px at the top, nothing on the sides, and 120px at the bottom:

- the top border is the back of the folder;
- the bottom border is the front.

The 80px margins at the top and at the bottom would leave 140px for html. Its two borders alone need 150px. So html is as high as its borders plus its content, and only the top margin matters: html starts at y = 80.

### 3. body makes the tab

`1Q` is 0.945px, so `32Q` is 30.24px. Chrome rounds the thickness of a border down: 30px on each side of body.

body is empty, so its content is 0px high. The top and bottom borders touch, and the box is 30 + 30 = 60px high. All of it is border: the background of body never shows.

- 80px on the right leave a width of 220 − 80 = 140px, and 0 on the left keeps body on the left side of html.
- Inside the top border of html, body would start at y = 110. With -60px, it starts at y = 50.

The top half of body sticks out of html. The bottom half covers the top border of html. body is painted after html, and it has the same color, so the two join.

### 4. The bottom margin makes the gap

body is 60px high and moves up by 60px. Alone, it would leave nothing inside html, and the two borders of html would touch. The bottom margin is what is left. A margin in percent is counted on the width of the parent, even at the bottom: 9% of 220px is 19.8px.

So the content of html is 19.8px high. No box covers it, and it shows the background. Chrome draws a gap of 20 whole pixels, from y = 110 to y = 130.

### 5. The round corners

`5vw` is 5% of the 400px of the canvas: 20px. Both boxes get this radius on their four corners, but only five of the eight corners show: two on the tab, one at the top right of the back, two at the bottom of the front.

- The tab covers the top left corner of html. The left side of the folder looks straight.
- The two bottom corners of the tab lie on the top border of html, in the same color.

The sides of the gap have square corners. The inner corner of a border is only round when the radius is larger than the borders. Here, the radius is 20px and the borders are 30px and 120px thick.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| tab, above the back | 90 to 230 | 50 to 80 | 140 × 30px |
| back | 90 to 310 | 80 to 110 | 220 × 30px |
| gap | 90 to 310 | 110 to 130 | 220 × 20px |
| front | 90 to 310 | 130 to 250 | 220 × 120px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The margins of body are written in `*`, and html replaces them with its own. With a separate `>*{` for body, nested in the `&` rule, the same picture takes 127 characters.
- `9%0`: after a `%`, the space can go. With `20 0`, the same picture takes 125 characters.
- 9% is the right value. With `8%0` (124 characters too), the gap is 18px high, and 950 pixels change.
- Without a gap, `margin:-60 80 0 0` (124 characters too), the front moves up by 20px, and 8,870 pixels change.
- Without the -60px, `margin:0 80 9%0` (122 characters), body stays inside html and pushes the front down by 60px. 25,872 pixels change.
- Without the 80px, `margin:-60 0 9%` (122 characters), the tab is as wide as the folder, and 2,576 pixels change.
- `32Q` is one character shorter than `30px`. With `30px`, the same picture takes 125 characters. With `31Q` or `33Q` (124 characters too), 1,025 or 1,238 pixels change.
- `border:30 solid` without a unit does not work: the whole declaration is ignored. `border-width` accepts `30 0 120` without a unit, because the page has no doctype and is in quirks mode. With `px` on `border-width` and on the margins, the same picture takes 136 characters.
- `5vw` is one character shorter than `20px`: with `20px`, the same picture takes 125 characters. Without the radius (106 characters), 576 pixels change.
- `&` is three characters shorter than `html`: 127 characters with `html{`.
- No space before the `#` of the border. With it, the same picture takes 125 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 226 pixels differ from the target:

- 180 are on the edges of the five round corners, less than 1px away from the curve;
- 10 are on the left edge of the back, at x = 90, from y = 90 to y = 99. There, the bottom left corner of the tab and the top left corner of html are both round, and the background shows a little between them. On the target, this edge is straight. With a tab whose bottom corners are square, these 10 pixels are identical to the target;
- 36 are along the two bottom corners of the tab. They differ by a single level out of 255, which the eye can't see.

The page must have no doctype. With one, the values without a unit are ignored, and 64,128 pixels change. The CSS Battle judge gives the official code a 100% match.
