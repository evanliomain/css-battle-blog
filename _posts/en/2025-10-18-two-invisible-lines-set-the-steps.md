---
title: "Two invisible lines set the steps: a Y with stepped wings in 138 characters"
ref: 2025-10-18
permalink: /2025/10/18/two-invisible-lines-set-the-steps/
description: "How four nested boxes, drawn with their borders only, and two no-break spaces make the green Y of the October 18, 2025 CSS Battle target."
target: /assets/targets/2025-10-18.png
target_url: https://cssbattle.dev/play/BNqeBbXB31LayJyfmGNA
colors: ["#ffeb99", "#4a9a86"]
player: levito
chars: 138
score: 707.36
match: 100
code: |
   <dl> <p><style>&{background:#FD59}*{margin:90 185 30;border:5vh solid#4A9A86;*{height:30;margin:-75-170;border-width:0 100;*{margin:12-70
---

The October 18 target shows a green Y on a pale yellow background: a vertical stem in the center, and on each side a wing that goes up and out in three steps. Veit Lehmann uses four boxes, one inside the other, and draws everything with their borders. html is the stem. body, dl and p are the three rows of the wings, wide borders around an empty middle.

The code contains two characters you cannot see: no-break spaces (U+00A0), one at the very start and one after `<dl>`. Each one counts in the 138 characters, and step 5 shows what they are for. Use **Teaching colors** to tell the four boxes apart.

{% include animations/2025-10-18.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<dl>                     /* a real no-break space, then a list */
&nbsp;<p>                      /* another one, then p inside dl */
<style>
& { background: #FD59 }        /* html: goes to the whole canvas */
* {                            /* all the boxes */
  margin: 90 185 30;           /* html: 30 × 180px */
  border: 5vh solid#4A9A86;    /* 15px: html is all border */
  * {                          /* body, dl and p */
    height: 30;                /* one row */
    margin: -75 -170;          /* body: up, and 340px wide */
    border-width: 0 100;       /* only the sides, 100px each */
    * {                        /* dl and p */
      margin: 12 -70           /* 30px in, 30px down */
```

## How it works

### 1. Four boxes, one inside the other

The first no-break space is text, so the browser opens body right away. Then dl goes in body, p in dl, and the style tag in p. head and style are not displayed. Four boxes are left: html, body, dl and p.

The rules are nested in the same way:

- `*` matches the four boxes;
- the second `*` matches what is inside another element: body, dl and p;
- the third one matches what is two levels down: dl and p.

`*` weighs nothing, so when two rules set the same property, the last one wins. The color and the style of the border are written once, for everybody.

In my Chrome, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 185 to 215 | 90 to 270 | 30 × 180px |
| body | 30 to 370 | 30 to 60 | 340 × 30px |
| dl | 60 to 340 | 60 to 90 | 280 × 30px |
| p | 90 to 310 | 90 to 120 | 220 × 30px |

### 2. html is all border

The margins leave 400 − 2 × 185 = 30px for the width. The page has no doctype, so it is in quirks mode: margins without a unit are read in px, and html fills the height of the window, minus its margins. That makes 300 − 90 − 30 = 180px.

`5vh` is 5% of the 300px of the canvas: 15px. The left border and the right border take 2 × 15 = 30px, the whole width. There is no inside left, only a green bar.

### 3. body spreads out from nothing

The inside of html is 0px wide. A negative margin makes a box wider than its parent: body gets 0 + 2 × 170 = 340px, centered on the stem.

`border-width:0 100` removes the top and bottom borders, and makes the side ones 100px wide. The 140px in the middle stay empty. With `height:30`, the two side borders are blocks of 100 × 30px.

The inside of html starts at y = 105, under its top border. The margin of -75px moves body up to y = 30.

### 4. 30px in at each step

dl is inside body, between the two borders. There are 140px there, and the margin of -70px gives 140 + 2 × 70 = 280px. On each side, dl goes back over 70px of a border that is 100px wide. So it starts 100 − 70 = 30px further in.

p follows the same rule inside dl. Between the borders of dl, 280 − 2 × 100 = 80px are left, and p gets 80 + 2 × 70 = 220px: 30px less on each side again. Its borders are 100px wide as well, so 220 − 200 = 20px stay empty in the middle.

### 5. What the two no-break spaces do

A plain space between two blocks makes nothing. A no-break space is a real character: it makes a line of text, 18px high in my Chrome, with nothing to see on it.

- The first one is in body, before dl. dl comes after the line, then after its margin: 18 + 12 = 30px lower than the top of body.
- The second one is in dl, before p. It moves p down by 30px in the same way.

The line does a second thing: it keeps the margins apart. Without it, the top margin of a box merges with the one of its parent. I measured the top of each box:

| | body | dl | p |
| --- | --- | --- | --- |
| official code | 30 | 60 | 90 |
| without the first space | 42 | 42 | 72 |
| without the second one | 30 | 60 | 60 |
| without both | 42 | 42 | 42 |

With a plain space in place of a no-break space, I get the same positions as without it.

### 6. The stem fills the gap

The row of p has a hole of 20px in the middle, from x = 190 to x = 210. On the target, there is none: this row is green from x = 90 to x = 310.

html fills it. It starts at y = 90, like p, and it goes from x = 185 to x = 215. p has no background, so html shows through.

### 7. A yellow with four digits

`#FD59` is `#FD5` with an opacity of 9/15, so 60%. The background of html goes to the whole canvas, over the white page. The result is `#ffeb99`, a much paler yellow.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Without the first no-break space (137 characters), 9,780 pixels change. Without the second one (137 characters), 7,500 pixels change. Without both (136 characters), 15,300 pixels change.
- A plain space does not replace them. In place of the first one, 9,780 pixels change, and in place of the second one, 7,500, still with 138 characters. With two dots (138 characters), the boxes are in the right place, but the dots show: 16 pixels change.
- `#FD59` is a pale yellow in five characters. With `#FFEB99`, the same picture takes 140 characters.
- The background is on html only. On `*` (136 characters), the see-through yellow is painted again in the middle of the three rows, and 7,200 pixels change.
- The third `*` serves two boxes. With `dl,p` in its place, the same picture takes 141 characters.
- `dl` can hold p, and its name has two letters. With `<p>` in its place (137 characters), the second p closes the first one, the two boxes are no longer nested, and 6,660 pixels change.
- Without the last rule (123 characters), dl and p also get the margins of body, they go up past the top of the canvas, and 12,060 pixels change.
- The rules are nested. Written side by side, with `*{`, `* *{` and `* * *{`, the same picture takes 144 characters.
- `5vh` is one character shorter than `15px`. With `15` (137 characters), the `border` is refused, and nothing green is left: 23,100 pixels change.
- The margins, the height and the border width have no unit. That also saves spaces: `-75-170` is read as two numbers, but `-75px-170px` is not two lengths, it needs a space. With `px`, the same picture takes 158 characters.
- No space before the `#` of the border. With it, the same picture takes 139 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 149 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the shapes are identical to the target. Only the yellow is slightly different: `#ffeb99` in my render, `#ffea9b` on the target, so one level on the green and two on the blue.

The page must have no doctype. With one, the numbers without a unit are ignored, and 63,236 pixels change. Adding `px` is not enough: html no longer fills the height, the stem stops at y = 120, and 4,500 pixels change. With `height:150px` on html as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
