---
title: "One -6.4em, two bar lengths: a navy cross in 102 characters"
ref: 2025-09-22
permalink: /2025/09/22/one-6-4em-two-bar-lengths/
description: "How a narrow body, two empty headings and a no-break space draw the navy cross of the September 22, 2025 CSS Battle target."
target: /assets/targets/2025-09-22.png
target_url: https://cssbattle.dev/play/upBqtFnN4DS23SAHgFdV
colors: ["#fff6e2", "#161e44"]
player: eguiluz
chars: 102
score: 751.31
match: 100
code: |
   <h3><h5><style>&{background:#FB22;*{background:#161e44;margin:40 185;*{margin:31.5-6.4em 40;height:50
---

The September 22 target shows a navy cross on a cream background. A thin vertical bar goes through two thick horizontal bars, and the wider one is on top. David Eguiluz draws the vertical bar with body, and the two others with two empty headings, h3 and h5. Both headings get the same margin of `-6.4em`. Their fonts have different sizes, so the two bars have different lengths.

The code starts with a character you cannot see: a no-break space (U+00A0). It counts as one of the 102 characters, and step 3 shows what it is for. Use **Teaching colors** to tell the boxes apart.

{% include animations/2025-09-22.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<h3><h5>                /* a real no-break space, then two headings */
<style>
& {                           /* html */
  background: #FB22;          /* the cream canvas */
  * {                         /* body, but also h3 and h5 */
    background: #161e44;      /* navy for all three */
    margin: 40 185;           /* body: 30 × 220px */
    * {                       /* h3 and h5 */
      margin: 31.5-6.4em 40;  /* top, sides, bottom */
      height: 50
```

## How it works

### 1. Which boxes are there

The no-break space is text for the HTML parser, so it opens body and stays in it. h3 comes next. A heading cannot hold another heading: `<h5>` closes h3, and h5 comes after it, in body too. The style tag ends up inside h5, and it is not displayed.

Outside any other rule, `&` matches html. The first `*` matches everything inside html: body, h3 and h5. The second `*` matches what is one level deeper: h3 and h5. It comes later, so its margin replaces `40 185` on the two headings. They keep the navy background.

On the target, I measure:

| | drawn by | x | y | size |
| --- | --- | --- | --- | --- |
| vertical bar | body | 185 to 215 | 40 to 260 | 30 × 220px |
| top bar | h3 | 65 to 335 | 90 to 140 | 270 × 50px |
| lower bar | h5 | 100 to 300 | 180 to 230 | 200 × 50px |

### 2. body is the vertical bar

There is no doctype, so the page is in quirks mode, where a margin without a unit is read in px. The side margins leave 400 − 2 × 185 = 30px. In quirks mode, body also fills the height of the window, minus its margins: 300 − 2 × 40 = 220px.

The two headings do not change that height. They are wider than body, and they stick out of it on both sides.

### 3. One margin, two lengths

An empty block takes the width of its parent, here 30px. A negative side margin makes it wider.

An `em` is the font size of the element. The browser gives each heading its own size, from the 16px of body:

| | font size | 6.4em | width |
| --- | --- | --- | --- |
| h3 | 1.17 × 16 = 18.72px | 119.8px | 30 + 2 × 119.8 = 269.6px |
| h5 | 0.83 × 16 = 13.28px | 85px | 30 + 2 × 85 = 200px |

The widths of 269.6px and 200px are the ones I read in Chrome, rounded to a tenth. Chrome paints the first one from x = 65 to x = 335, so 270px.

### 4. A line with nothing on it

The no-break space makes a line of text in body. It is 18px high in my Chrome, and there is nothing to see on it.

Without this line, h3 is the first thing in body. Its top margin merges with the one of body, and only the larger of the two counts: 40px. h3 then starts at y = 40, at the very top of the vertical bar.

With the line, there is something between the two margins, and they no longer merge. h3 starts at 40 + 18 + 31.5 = 89.5px. Chrome paints it from y = 90.

### 5. 40px between the bars

The margin has three values: 31.5 at the top, `-6.4em` on the sides, 40 at the bottom. Between h3 and h5, the 40px below h3 meet the 31.5px above h5. Two margins that touch merge here too, and the larger one wins: 40px.

So h5 starts at 89.5 + 50 + 40 = 179.5px, and Chrome paints it from y = 180.

### 6. A color with an alpha

`#FB22` is `#FFBB22` with an alpha of `22`, so 34 out of 255, about 13%. On the white page, this light orange becomes cream: `#fff6e2` in my Chrome.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Two headings save a rule. With two p and lengths in px, the second p needs a margin of its own, `+*{margin:40-85`, and the same picture takes 111 characters.
- With two p and `-6.4em` (100 characters), both bars have the same length, 234px, and 3,500 pixels change.
- The order of the headings matters. With `<h5><h3>` (102 characters), the wider bar is at the bottom, and 7,000 pixels change.
- The decimal of `-6.4em` is useful. With `-6em` (100 characters), the bars are 254px and 190px long, and 1,300 pixels change.
- The no-break space costs one character. Without it (101 characters), both bars go up, and 37,600 pixels change. A plain space (102 characters) is dropped by the parser, and the same 37,600 pixels change. A period (102 characters) also makes a line, but it shows on the navy: 8 pixels change.
- A larger top margin does not replace the line. Without the no-break space and with `49.5` in place of `31.5` (101 characters), the margin still merges with the one of body. The vertical bar then starts at y = 50 with h3 at its very top, and 30,040 pixels change.
- The third value of the margin sets the gap between the bars. Without it (99 characters), the lower bar starts at y = 171, and 3,060 pixels change.
- The background is written once for three boxes, because the first `*` also matches the headings.
- The rules are nested. Written side by side, with `* *{` and `* * *{` as selectors, the same picture takes 108 characters.
- `#FB22` is two characters shorter than `#fff6e2`, which gives the same picture in 104 characters.
- No space before the minus sign: `31.5-6.4em` is read as two values. With a space, the same picture takes 103 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 113 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 113 characters.

## If you try it at home

Copy the first character too. If it is lost, or replaced by a plain space, the top bar goes up to y = 40.

In my Chrome (version 159 when this was written), the cross is identical to the target. Only the cream is slightly different: `#fff6e2` in my render, `#fef6e2` on the target, one level out of 255 on the red. It covers 92,900 pixels. With `background:#fef6e2`, no pixel differs.

The page must have no doctype. With one, the margins and the height without a unit are ignored, and 34,012 pixels change. Adding `px` is not enough: body no longer fills the height, the vertical bar stops at y = 230, and 900 pixels change. The CSS Battle judge gives the official code a 100% match.
