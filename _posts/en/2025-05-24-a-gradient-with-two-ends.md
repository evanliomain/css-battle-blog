---
title: "A gradient with two ends: a wristwatch in 163 characters"
ref: 2025-05-24
permalink: /2025/05/24/a-gradient-with-two-ends/
description: "How one radial gradient, painted on four boxes with three different fonts, draws the dial, the straps and the marks of the May 24, 2025 CSS Battle target."
target: /assets/targets/2025-05-24.png
target_url: https://cssbattle.dev/play/9leyzc3mjABLZpgaVnzP
colors: ["#d95f5b", "#282828"]
player: selenit
chars: 163
score: 684.6
match: 100
code: |
  .<h4><p>.<style>*{+*{font:1em/6 a;margin:40 170;*{rotate:90deg;font:8px/75%a}border-radius:1in}background:radial-gradient(6ch,#D95F5B 62%,0,#282828 104%2lh,#D95F5B
---

The May 24 target shows a black wristwatch on a rosy red background. The dial is a thick ring, with four small marks inside. The two straps go up and down, with round ends. Ilya Streltsyn writes a single radial gradient and gives it to every element. Its black part has two ends: one follows the font size, the other follows the line height. With a different font on each box, the same gradient draws the dial, the straps and the marks.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see how far the gradient of body would go. In steps 5 to 7, a magnifier shows the inside of the dial at double size.

{% include animations/2025-05-24.html lang=page.lang %}

## The code, spaced out

```css
.<h4><p>.                       /* two dots of text: they make lines */
<style>
* {                             /* every element */
  + * {                         /* body: it comes after head */
    font: 1em/6 a;              /* 16px, line height of 96px */
    margin: 40 170;             /* 60 × 220px */
    * {                         /* h4 and p */
      rotate: 90deg;            /* h4: 90°, p: 90° + 90° */
      font: 8px/75%a            /* line height of 6px */
    }
    border-radius: 1in          /* 96px, reduced to 30px */
  }
  background: radial-gradient(  /* html, body, h4 and p */
    6ch,                        /* 48px, or 24px in h4 and p */
    #D95F5B 62%,
    0,                          /* a hint: no fade */
    #282828 104%2lh,            /* two ends, the further one wins */
    #D95F5B
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html, head and body. The h4 is not closed when the p starts, so p goes inside h4. The `<style>` tag ends up inside p. head and style are not displayed, so four boxes are left: html, body, h4 and p.

`+*` matches an element that comes right after another one. I checked: only body matches, because it follows head. h4 is the first element of body, and style is the first one of p. Text does not count.

The `*` inside this rule matches everything in body: h4, p, and style, which is not displayed. The background is outside, so it goes to every element.

### 2. A gradient with two ends

The gradient is a circle, in the center of each box. `6ch` is six times the width of a 0. In my Chrome, a 0 is half of the font size, with the fonts used here. `lh` is the line height.

The colors go this way:

- red up to 62%;
- `0` alone is a color hint. It says where the middle of the fade is. It cannot come before the stop at 62%, so it moves there. The fade has no room left, and black starts at once;
- black up to 104%, then up to `2lh`. A stop cannot go back. If `2lh` is before 104%, it moves to 104%. So the further of the two ends wins;
- red again. This last color has no position, so it is at 100%. That is before 104%, so it moves too, and the change is sharp.

These are the values in my Chrome:

| | font size | red up to | 104% | 2lh | black stops at |
| --- | --- | --- | --- | --- | --- |
| html | 16px | 29.76px | 49.92px | 36px | 49.92px |
| body | 16px | 29.76px | 49.92px | 192px | 192px |
| h4 and p | 8px | 14.88px | 24.96px | 12px | 24.96px |

### 3. html draws the dial

html is 400 × 300px, so the center of its gradient is at (200, 150). It draws a black ring, from 29.76px to 49.92px. On the target, the dial goes from x = 150 to x = 250, and its hole from x = 170 to x = 230.

### 4. body draws the straps

The page has no doctype, so it is in quirks mode: body fills the height of the window, minus its margins. That makes 400 − 2 × 170 = 60px by 300 − 2 × 40 = 220px. The center is still at (200, 150), so the hole of body falls exactly on the hole of html.

`font:1em/6 a` gives a line height of 6 × 16 = 96px, so `2lh` is 192px. The corners of body are 114px from the center. The black covers the whole box, except the hole. The hole is as wide as the box: it cuts the black in two straps.

`1in` is 96px. It is too much for a box 60px wide, so the browser reduces it to 30px. The two ends are half circles.

### 5. Two dots to place the boxes

The first dot is a text at the top of body. It makes a line of 96px. h4 comes below, after its margin of 1.33em, the default one: 40 + 96 + 1.33 × 8 = 146.64px.

The second dot is in p. At `8px/75%`, its line is 6px high. So p and h4 are both 60 × 6px, at the same place. In my Chrome, they are painted from y = 147 to y = 153. The marks of the target have the same rows.

### 6. Two marks per box, two turns

In h4 and p, the gradient is half as big. The box is only 6px high, so it keeps two small pieces of the ring, 10px long, one on each side. The rest of the box is red, on the red of the hole.

`rotate:90deg` goes to h4 and to p. h4 turns by 90° and takes p with it. p turns by 90° more, so 180° in all. h4 is vertical, p is horizontal. On the target, I measure:

| | x | y |
| --- | --- | --- |
| left and right marks | 175 to 185, 215 to 225 | 147 to 153 |
| top and bottom marks | 197 to 203 | 125 to 135, 165 to 175 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Two positions on one color, `104%2lh`, make the browser pick the further one. With `max(104%,2lh)`, the same picture takes 169 characters.
- Without `2lh` (160 characters), body only has the ring of html, and the straps disappear: 6,903 pixels change. Without `104%` (159 characters), the ring of html starts to fade at 36px, h4 and p fade too, and 2,142 pixels change.
- 104% is more than 100%, so the last red needs no position. With `100%` and `2lh`, the dial is smaller by 1.92px all around, and 380 pixels change.
- The hint, `0,`, takes two characters. With `#282828 0,#282828 104%2lh` in its place, the same picture takes 171 characters. Without it (161 characters), the red fades to black, and 5,270 pixels change.
- `ch` follows the font. With `50px`, `60%` and `100%` (164 characters), the gradient keeps its size in h4 and p, the four marks disappear, and 292 pixels change.
- h4 has the right margin. With h3, whose margin is 8px, the marks go up by 3px and 220 pixels change. With h5, the margin is 13.36px: they go down by 2px, and 150 pixels change.
- Without the first dot (162 characters), h4 starts at the top of body, and 688 pixels change. Without the second one (162 characters), h4 and p have no height, there are no marks, and 244 pixels change.
- `75%` needs no space before the `a`. With `6px a`, the same picture takes 164 characters.
- `border-radius` comes after the nested rule, where no `;` is needed before it. Placed after the margin, it gives the same picture in 164 characters.
- The background comes last, so its parenthesis can stay open. With the background first, and the nested rule last in its own block, the same picture takes 164 characters.
- `+*` is two characters shorter than `body`. With `body`, the same picture takes 165 characters.
- `1in` is one character shorter than `30px`, which gives the same picture in 164 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 173 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 432 pixels differ from the target. 422 of them are less than 1px away from the curves of the dial and of the straps. The straight edges of the marks are identical.

The 10 others are the two dots of text. They are black, and they show a little: the first one on the top strap, around (172, 92), the second one next to the right mark, around (229, 148). With a transparent text color, 422 pixels are left.

The page must have no doctype. With one, the margins without a unit are ignored, and 46,449 pixels change. Adding `px` is not enough: body is only 112.63px high, and 13,787 pixels change. The CSS Battle judge gives the official code a 100% match.
