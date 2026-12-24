---
title: "A plus and a period finish the drawing: four discs and a cross in 153 characters"
ref: 2025-10-05
permalink: /2025/10/05/a-plus-and-a-period-finish-the-drawing/
description: "How one dotted border on body, a plus sign and a period draw the four discs and the cross of the October 5, 2025 CSS Battle target."
target: /assets/targets/2025-10-05.png
target_url: https://cssbattle.dev/play/jtkTuDKSIzeMig3roFbO
colors: ["#ac5353", "#222222"]
player: h_blierzt
chars: 153
score: 693.06
match: 100
code: |
  <h1>+<p>.<stylE>&>*{background:#AC5353;font:460%a;margin:40 110;border:dotted;color:#222;border-width:60 0 180;*{margin:-64%48;*{margin:-321%21;font:1lh'
---

The October 5 target shows a large, almost black disc on a muted brick red background. A thin cross stands on it. A medium disc sits at each end of its horizontal bar, and a small disc at the top. H_Bliertz draws the three biggest discs with a single border: a dotted one, on body. The cross is a `+` and the small disc is a period, both typed in the page.

Use **Teaching colors** to tell the border from the two characters, and **Wide view** to see the boxes that go past the canvas.

{% include animations/2025-10-05.html lang=page.lang %}

## The code, spaced out

```css
<h1>+                       /* the cross, bold */
<p>.                        /* the small disc, inside the h1 */
<stylE>
& > * {                     /* body (and head, not displayed) */
  background: #AC5353;      /* goes to the canvas */
  font: 460% a;             /* 73.6px */
  margin: 40 110;           /* 180px wide */
  border: dotted;
  color: #222;              /* the text and the border */
  border-width: 60 0 180;   /* top, sides, bottom */
  * {                       /* h1 */
    margin: -64% 48;        /* 115.2px up, 84px wide */
    * {                     /* p */
      margin: -321% 21;     /* 269.6px up, 42px wide */
      /* the size of the period: a line of the h1 */
      font: 1lh'
```

## How it works

### 1. Three boxes, one inside the other

Nothing is closed in the HTML. The h1 is still open when p starts, so p goes inside the h1, and `<style>` goes inside p. style and head are not displayed.

Outside any other rule, `&` matches html. So `&>*` matches body, the first nested `*` reaches the h1, and the innermost `*` gives p its own margin and font. In my Chrome, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| body | 110 to 290 | 40 to 280 | 180 × 240px |
| h1 | 158 to 242 | -15.2 to 78.2 | 84 × 93.4px |
| p | 179 to 221 | -115.8 to 78.2 | 42 × 194px |

html has no background of its own, so the one of body goes to the whole canvas.

### 2. One border, three discs

`margin:40 110` leaves 400 − 2 × 110 = 180px for body. `border:dotted` sets the style, then `border-width:60 0 180` sets the thickness: 60px at the top, nothing on the sides, 180px at the bottom.

The dots of a thick dotted border are round, and as wide as the border is thick. So the thickness sets the size of the discs:

- at the top, two dots of 60px, with 60px between them: 3 × 60 = 180px;
- at the bottom, one dot of 180px, the whole width of body.

The content of body takes no height, as the next sections show. The two borders touch: 60 + 180 = 240px.

### 3. The cross is a plus sign

`font:460%a` is 460% of the default 16px: 73.6px. The browser makes an h1 bold and twice as big as its parent, so the `+` is 147.2px. There is no font named `a` on my computer, and my Chrome uses Times.

The `+`, with the blank around it, is 83.9px wide. The side margins of 48px leave 180 − 2 × 48 = 84px for the h1. The character fills its box, and body is centered, so the `+` is centered too.

Without its vertical margins, the h1 would start under the top border, at y = 100. Its line is 169px high and would push the big disc down. A margin in % is counted on the width of the parent, even at the top: 64% of 180px is 115.2px. So the h1 moves up to y = -15.2. The same margin at the bottom takes back the room that is left, and body has an empty height again.

The ends of the `+` go more than 8px into the two medium discs, so the horizontal bar has no visible end.

### 4. The small disc is a period

p comes after the `+`, on the next line. `1lh`, used as a font size, is the line height of the parent. In my Chrome this is 169px. The `font` shorthand also takes the bold away.

p goes up by 321% of the width of the h1: 3.21 × 84 = 269.6px. The period ends up above the `+`. The side margins of 21px leave 84 − 2 × 21 = 42px, and the period is 42.25px wide with its blank.

### 5. One color for the text and the border

`border:dotted` has no color. In that case, a border takes the color of the text. So `color:#222` paints the three discs of the border, the `+` and the period.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| large disc | 110 to 290 | 100 to 280 | 180px |
| medium discs | 110 to 170, 230 to 290 | 40 to 100 | 60px |
| small disc | 190 to 210 | 20 to 40 | 20px |
| vertical bar | 195 to 205 | down to 100 | 10px thick |
| horizontal bar | 170 to 230 | 65 to 75 | 10px thick |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border makes three discs. With `border-top:60px dotted` and `border-bottom:45vw dotted`, the same picture takes 166 characters.
- `border:dotted` comes before `border-width`, because it resets the thickness. `border-style:dotted` gives the same picture, in 159 characters.
- The 0 in `60 0 180` removes the sides. With `60 180` (151 characters), body gets borders of 180px on the left and on the right, and 35,658 pixels change.
- The color is written once. With `border:dotted#222` and no `color` (146 characters), the text turns black, and 2,626 pixels change. With the color in both places, the same picture takes 157 characters.
- `<h1>` makes the `+` bold and doubles its size. With `<div>` (154 characters), the `+` is only 73.6px and not bold, and 2,654 pixels change.
- `&>*` keeps html out. With `*` (151 characters), html gets the margins and the border too, every box goes down one level, and 35,574 pixels change. `body` in place of `&>*` gives the same picture in 154 characters.
- The rules are nested. With `}h1{` and `}p{`, the same picture takes 154 characters.
- After a `%`, no space is needed: `460%a`, `-64%48`, `-321%21`. With `4.6em a`, the same picture takes 155 characters. With `-115 48`, it takes 154.
- `1lh` is two characters shorter than `169px`: the same picture takes 155 characters with it. Without any font on p (143 characters), the period is bold, 147.2px, and higher. 749 pixels change.
- Without `font:460%a` (142 characters), the `+` is only 32px, and 2,327 pixels change.
- Without the margin of p (138 characters), p pushes the big disc 132.6px down, and 20,891 pixels change.
- The lengths have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 165 characters.
- `font` needs a family after the size. A single `'` opens a string with an empty name, and the end of the code closes it. With `1lh a`, the same picture takes 154 characters.
- Nothing is closed at the end. With `'}}}</style>` added, the same picture takes 165 characters.

## If you try it at home

The `+` and the period come from the font, and my Chrome (version 159 when this was written) does not use one that fits. 2,570 pixels differ from the target. 1,488 of them are around the `+` and the period, the 1,082 others are less than 1px away from the edge of one of the three big discs. With Times, the bars of my `+` are 15px thick and not 10, the horizontal one goes from y = 71.3 to y = 86.4, and the period from x = 197.1 to x = 216.

I also tried Times New Roman in place of both fonts. The picture gets closer: the bars are at most 9.5px thick, from x = 195.5 and from y = 65.5, and the period goes from x = 191 to x = 209.4. But its top is at y = 22.9 and not 20, and 1,410 pixels differ.

The page must have no doctype. With one, the lengths without a unit are ignored, and 37,389 pixels change. With a doctype and `px`, I get the same picture as without one. The CSS Battle judge gives the official code a 100% match.
