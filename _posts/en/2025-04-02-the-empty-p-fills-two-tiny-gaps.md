---
title: "The empty p fills two tiny gaps: a ring on two legs in 133 characters"
ref: 2025-04-02
permalink: /2025/04/02/the-empty-p-fills-two-tiny-gaps/
description: "How four boxes with the same border, html, body, an empty p and an hr, draw the block, the ring and the two legs of the April 2, 2025 CSS Battle target."
target: /assets/targets/2025-04-02.png
target_url: https://cssbattle.dev/play/IRvYlVPGbb6ZKkOx2m6P
colors: ["#5a9f48", "#394257"]
player: selenit
chars: 133
score: 712.6
match: 100
code: |
  <p><hr size=102><style>*{background:#5A9F48;border:solid 32q#394257;margin:70 25%150;*{margin:7%25-300;*{margin:-65;border-radius:2in
---

The April 2 target shows a dark slate shape on a green background: a wide block, a thick ring in front of it with a green disc inside, and two legs that go down to the bottom of the canvas. Ilya Streltsyn gives the same border to four boxes. html makes the block, body makes the legs, and an hr makes the ring. The fourth one, an empty p, is almost invisible, but it fills two tiny gaps next to the ring.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see the end of the legs.

{% include animations/2025-04-02.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* empty: it fills two small gaps */
<hr size=102>                   /* the ring: 100px high, plus its borders */
<style>
* {                             /* every box */
  background: #5A9F48;          /* the canvas, and the disc in the ring */
  border: solid 32q#394257;     /* 30px */
  margin: 70 25%150;            /* html: 200 × 80px */
  * {                           /* body */
    margin: 7%25-300;           /* 90px wide, down to y = 420 */
    * {                         /* p and hr */
      margin: -65;              /* 160px wide */
      border-radius: 2in        /* a pill and a ring */
```

## How it works

### 1. Four boxes, three levels

The browser adds html, head and body. p is still open when `<hr>` comes, and an hr can't be inside a p, so the browser closes p first. p and hr are two neighbors in body. The `<style>` tag comes after them. head and style are not displayed.

Each nested `*` goes one level down:

- the first `*` matches everything;
- the second one matches what is inside another element: body, p and hr;
- the third one matches what is two levels down: p and hr.

Each level replaces the margin of the one before. So html, body, and the pair p and hr each have their own margin. The background and the border are written once, for all of them.

| | x | y | size |
| --- | --- | --- | --- |
| html | 100 to 300 | 70 to 150 | 200 × 80px |
| body | 155 to 245 | 109.8 to 420 | 90 × 310.2px |
| p | 120 to 280 | 74.8 to 134.8 | 160 × 60px |
| hr | 120 to 280 | 69.8 to 229.8 | 160 × 160px |

My Chrome paints them on whole pixels: hr goes from y = 70 to y = 230.

### 2. html makes the block

`25%` of the 400px of the canvas is 100px on each side: 200px are left. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 70 − 150 = 80px.

`32q` is 30.24px, and Chrome makes the border 30px thick. It takes almost the whole box. Only a hole of 140 × 20px is left, from y = 100 to y = 120.

### 3. body makes the legs

body is inside this hole. With 25px on each side, it is 140 − 2 × 25 = 90px wide. Its two side borders take 30px each, with 30px of background between them: these are the legs.

For the height, body fills html too, in quirks mode, minus its own margins. The bottom one is negative, so it adds up: 20 − 9.8 + 300 = 310.2px. body stops at y = 420. Its bottom border, from y = 390 to y = 420, is off the canvas.

`7%` is a percentage of the width, even for a top margin: 7% of 140px is 9.8px. This margin sets the height of p and hr on the canvas.

### 4. size gives hr its height

`size` is an old attribute of hr. The browser counts the default border of an hr in it, 1px at the top and 1px at the bottom. So `size=102` sets a height of 102 − 2 = 100px. The code replaces that border by its own, and the height stays: 100 + 2 × 30 = 160px in all.

body leaves a width of 30px. With -65px on each side, hr is 30 + 2 × 65 = 160px wide too. It is a square, and `2in`, 192px, is more than half of it. The browser scales the radius down to 80px: hr is a circle. The inside of its border is a circle too, with a radius of 80 − 30 = 50px.

hr is painted last. Its green background hides what is behind the disc: the hole and the bottom of the block, and the top of the legs. Without it, 6,068 pixels change.

### 5. p has two jobs

p is empty. It is only made of its borders, 60px high, and its margins make it 160px wide. Its corners are round too, with a radius of 30px: it is a pill, dark all over.

First, it fills the hole of html. hr hides most of this hole, but not its two top corners. Without p on screen, two small green corners show up, at x = 130 and x = 270. Each one fits in 8 × 11px.

Then, it moves hr up. Without p, hr would start 65px above the content of body, at y = 74.8. With p, the bottom margin of p and the top margin of hr merge into one, -65px. p is 60px high, so hr starts 60 − 65 = -5px from the top of p: at y = 69.8.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| block | 100 to 300 | 70 to 150 |
| ring | 120 to 280 | 70 to 230 |
| disc | 150 to 250 | 100 to 200 |
| legs | 155 to 185, 215 to 245 | down to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `<p>` takes three characters. Without it (130 characters), hr is 5px lower, the two green corners are there, and 2,798 pixels change.
- `size=102` gives a height to hr, and not to p. With `hr{height:100` in the CSS, the same picture takes 138 characters. With `height:100` in the rule of p and hr (135 characters), p is 100px taller, hr too low, and 14,573 pixels change.
- Without `size=102` (124 characters), hr is only 60px high, like p, and 10,687 pixels change.
- `7%` can touch the next number. `10` needs a space after it, and the same picture takes 134 characters.
- It is the same for `25%`: with `100`, the same picture takes 134 characters.
- `32q` is one character shorter than `30px`, and `2in` one shorter than `80px`. Each of these gives the same picture in 134 characters.
- The third value of the first margin sets the height of html. With `70 25%` (130 characters), the block is 160px high, and 5,558 pixels change.
- -300px is more than the legs need. `-210` gives the same picture, in 133 characters too. With `-200`, the bottom border of body enters the canvas between the legs, and 300 pixels change. With `-99` (132 characters), body stops at y = 219, the legs are gone, and 4,969 pixels change.
- Without the margin of -65px (122 characters), p and hr take the margin of body: they are 60px wide, far from their place, and 14,422 pixels change.
- Without the radius (115 characters), hr is a square, and 5,161 pixels change.
- The rules are nested. With the three rules written one after the other, `*{`, `* *{` and `* * *{`, the same picture takes 139 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 144 characters.
- There is no space before the `#`, after a `%`, or before `-300`. With these four spaces, the same picture takes 137 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 144 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 911 pixels differ from the target. 818 of them are on the edges of the ring and of the disc, less than 1px away from the curve. The 93 others are on the round ends of p, in front of the block: their color is off by 1 out of 255, which can't be seen. The straight edges are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 83,088 pixels change. Adding `px` is not enough: html and body no longer fill the height, the block is 60px high, the legs are gone, and 5,836 pixels change. The CSS Battle judge gives the official code a 100% match.
