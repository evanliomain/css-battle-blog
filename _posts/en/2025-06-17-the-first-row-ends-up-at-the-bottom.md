---
title: "The first row ends up at the bottom: a wall with six windows in 136 characters"
ref: 2025-06-17
permalink: /2025/06/17/the-first-row-ends-up-at-the-bottom/
description: "How two empty p, a negative margin and two shadows each draw the six windows of the June 17, 2025 CSS Battle target."
target: /assets/targets/2025-06-17.png
target_url: https://cssbattle.dev/play/j8oIHllnFNB1EED2LAYL
colors: ["#f4dcbf", "#556d7f", "#3c342a"]
player: jrojko
chars: 136
score: 709.43
match: 100
code: |
  <p><p><style>*{margin:50 45;padding:10;background:#556D7F}&,p{background:#F4DCBF;color:3C342A}p{margin:40 70-100;box-shadow:-63q 0,63q 0
---

The June 17 target shows a blue-gray rectangle on a cream background, like a wall with six windows. There are two rows of three. The windows on the sides are dark brown, and the ones in the middle are cream, like the background. Juraj Rojko draws the wall with body, and each row with an empty p. The p is the middle window, and its two shadows are the dark ones. A negative margin then puts the second p above the first one.

Use **Teaching colors** to tell the two p and their shadows apart.

{% include animations/2025-06-17.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                          /* two empty p, one per row */
<style>
* {                             /* html, body and both p */
  margin: 50 45;
  padding: 10;
  background: #556D7F           /* only body keeps it */
}
&, p {                          /* html and both p */
  background: #F4DCBF;          /* the canvas and the middle windows */
  color: 3C342A                 /* the color of the shadows */
}
p {
  margin: 40 70 -100;           /* 40px wide, and the second p goes up */
  box-shadow: -63q 0, 63q 0     /* a copy on each side */
```

## How it works

### 1. Three rules, four boxes

The browser adds html, head and body. A new `<p>` closes the one before it, so the two p are siblings inside body. The `<style>` tag ends up inside the second one. head and style are not displayed, so four boxes are left: html, body and the two p.

- `*` matches all of them;
- `&`, outside any other rule, matches html;
- `p` matches the two p.

`p` is stronger than `*`. But `&` is not: in my Chrome, it weighs as little as `*`, and the last rule written wins. Here, `&,p` comes after `*`, so html and the two p turn cream. body is the only one left in blue-gray.

| | x | y | size |
| --- | --- | --- | --- |
| html | 45 to 355 | 50 to 250 | 310 × 200px |
| body | 100 to 300 | 110 to 190 | 200 × 80px |
| first p | 180 to 220 | 160 to 180 | 40 × 20px |
| second p | 180 to 220 | 120 to 140 | 40 × 20px |

### 2. The same margins twice make the wall

html and body share `margin:50 45` and `padding:10`. On the left, that makes 45 + 10 + 45 = 100px before body starts. At the top, 50 + 10 + 50 = 110px.

There is no doctype, so the page is in quirks mode. There, html and body fill the height of the window, minus their margins. html is 300 − 2 × 50 = 200px high. Its padding leaves 180px inside, and body takes 180 − 2 × 50 = 80px.

The background of html goes to the whole canvas. That is why its edges can't be seen.

### 3. A window made of padding

The padding of body leaves 200 − 2 × 10 = 180px of width inside. With 70px of margin on each side, a p is 180 − 2 × 70 = 40px wide.

The p have no text, so their height comes from the padding only: 2 × 10 = 20px.

### 4. The second p goes above the first one

The inside of body starts at y = 110 + 10 = 120. The first p has a top margin of 40px, so it starts at y = 160 and ends at y = 180. It is the bottom row.

Between the two p, the bottom margin of the first one, -100px, meets the top margin of the second one, 40px. They merge into a single margin. When one is positive and the other one negative, the browser adds them: 40 − 100 = -60px. The second p starts at y = 180 − 60 = 120. It is the top row.

The second p also ends with -100px. In total, the two p take 40 + 20 − 60 + 20 − 100 = -80px: nothing pushes the bottom of body, and it stays 80px high.

### 5. Two shadows, two dark windows

Each p has two shadows. They have no blur, so each one is an exact copy of the box, moved to the left or to the right. A `q` is a quarter of a millimeter, 0.945px, so `63q` is 59.53px.

| | x in the code | x on the target |
| --- | --- | --- |
| left windows | 120.47 to 160.47 | 120 to 160 |
| middle windows | 180 to 220 | 180 to 220 |
| right windows | 239.53 to 279.53 | 240 to 280 |

The shadows have no color. In that case, they take the color of the text, here `color:3C342A`. It has no `#`: quirks mode accepts that for `color`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `margin:40 70-100` puts the rows in reverse order, but it keeps body at the right height. With `margin:0 70 20` (134 characters), the first p is on top and the windows are in the same places. But the two p now take 80px, body grows to 100px, and 4,000 pixels change.
- Without the -100 (132 characters), the second row starts at y = 220, body is 180px high, and 21,640 pixels change.
- No space before `-100`: the minus sign is enough to start a new value. With a space, the same picture takes 137 characters.
- `&,p` gives the cream to html and to the p in one go. With one rule for `&` and the background written again in the rule of `p`, the same picture takes 153 characters.
- The `p` of `&,p` costs two characters. With `&` alone (134 characters), the middle windows are blue-gray like the wall, and 1,600 pixels change.
- The order of the rules matters. With `&,p` written before `*` (136 characters too), html gets the blue-gray, the whole background with it, and 104,000 pixels change.
- The color of the shadows is written once, without a `#`. With `#3C342A` in each shadow and no `color`, the same picture takes 137 characters. There, the `#` is needed: without it, the whole `box-shadow` is ignored, and 3,280 pixels change.
- With `color:#3C342A`, the same picture takes 137 characters.
- `63q` is one character shorter than `60px`. With `60px` twice (138 characters), the edges of the dark windows are sharp, and 160 pixels change.
- `padding:10` gives the p their size and separates the boxes. Without it (125 characters), the p have no height, body goes up to y = 0, and 32,880 pixels change.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 149 characters. The space before `-100px` is then needed: `70px-100px` is not read as two values.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 145 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is `#f4ddbe`, not `#f4dcbf`. To compare, I give each pixel to the closest of the three colors. In my Chrome (version 159 when this was written), no pixel then differs from the target. In exact values, 1,464 pixels are more than 10 levels out of 255 away, and none is more than 42 levels away.

The page must have no doctype. With one, the margins, the padding and the color of the shadows are ignored, body has no height, and only the cream is left. Adding `px` and the `#` is not enough: body no longer fills the height, it is only 20px high, and 8,460 pixels change. The CSS Battle judge gives the official code a 100% match.
