---
title: "A space reopens two tags: two three-color leaves in 176 characters"
ref: 2024-10-15
permalink: /2024/10/15/a-space-reopens-two-tags/
description: "How one space makes the browser open a and i a second time, and draws the six boxes of the October 15, 2024 CSS Battle target with four tags."
target: /assets/targets/2024-10-15.png
target_url: https://cssbattle.dev/play/Ib0rytKb1MjXK8sOCAc3
colors: ["#0b2429", "#f3ac3a", "#9a8437", "#1a4341"]
player: gabriele19
chars: 176
score: 674.74
match: 100
code: |
  <p><a><i><p> <style>a{--x:#3537}i{--x:#1A4341;padding:60}p{+p{scale:-1;margin:-90 220}--x:#F3AC3A}*{margin:0 0 30 30;border-radius:106q 0;float:right;background:var(--x,#0B2429
---

The October 15 target shows two big leaves on a very dark blue-green background, one in the top right corner, the other in the bottom left corner. Each one is made of three nested leaves: orange, olive, dark green. That makes six shapes, but Gabriele writes only four tags: a p with an a and an i inside, then an empty p. A single space, just before `<style>`, makes the browser open a and i again in the second p.

Use **Teaching colors** to tell p, a and i apart, and **Wide view** to see html and body, which go far past the left edge of the canvas.

{% include animations/2024-10-15.html lang=page.lang %}

## The code, spaced out

```css
<p><a><i><p>                    /* a and i are not closed, a space follows */
<style>
a { --x: #3537 }                /* translucent green, olive over the orange */
i {
  --x: #1A4341;                 /* dark green */
  padding: 60                   /* 120 × 120px, the only size in the code */
}
p {
  + p {                         /* the second p */
    scale: -1;                  /* half a turn */
    margin: -90 220             /* from (0, 120) to (180, 300) */
  }
  --x: #F3AC3A                  /* orange, for both p */
}
* {                             /* html, body, p, a and i */
  margin: 0 0 30 30;            /* 30px at the bottom and on the left */
  border-radius: 106q 0;        /* 100.16px, on two opposite corners */
  float: right;
  background: var(--x, #0B2429  /* the canvas color when there is no --x */
```

## How it works

### 1. The space opens a and i again

A p can't hold another p, so the second `<p>` closes the first one, with the a and the i inside it. But the code never closed a and i. They are formatting tags, like b or u, and HTML has a special rule for them: when text comes next, the browser first opens them again.

Here, the text is a single space. I looked at the page that Chrome builds, with and without it:

| | in the first p | in the second p |
| --- | --- | --- |
| with the space | a, and i inside it | a, and i inside it, then the space |
| without the space | a, and i inside it | nothing but `<style>` |

`<style>` alone opens nothing. With the space, four tags give six elements, and the second p is a copy of the first one. The space itself takes no room: i has the same size in both p.

### 2. One size, then 30px at each level

i has 60px of padding on each side: 120 × 120px. This is the only size in the code.

Everything floats, so each box shrinks around what it holds, margins included. `margin:0 0 30 30` adds 30px at the bottom and 30px on the left:

- a holds i and its margin: 120 + 30 = 150px;
- p holds a and its margin: 150 + 30 = 180px.

There is no margin at the top or on the right, so the three boxes share their top right corner. An a and an i are normally inline. `float:right` also turns them into blocks, so their size counts in both directions.

The page has no doctype, so it is in quirks mode, where a padding or a margin without a unit is in pixels.

### 3. Two round corners

`106q` is 100.16px, because a `q` is a quarter of a millimeter. With two values, the first one is for the top left and bottom right corners, the second one for the two others. So `106q 0` makes a leaf: two round corners, two square ones.

The radius does not change from one level to the next. The straight part of each side is what is left: about 80px for p, 50px for a, 20px for i.

### 4. The second p goes below, then up

On the second p, `margin:-90 220` replaces the margin of `*`. With 220px on each side, it needs 180 + 2 × 220 = 620px. There is no room for that next to the first p, so it goes below:

- the first p ends at y = 180, and its margin at y = 210;
- the -90px bring the second p up to 210 − 90 = 120;
- the 220px on the right leave its right edge at 400 − 220 = 180.

It covers x from 0 to 180 and y from 120 to 300, right in the corner of the canvas. The -90px at the bottom also count: body stays 210px high, and the page does not scroll.

### 5. Half a turn in place

At this point, a and i are still in the top right corner of the second p. `scale:-1` flips it in both directions, which is half a turn around its center, (90, 210). p does not move, and its round corners swap places. a and i go to the bottom left corner.

| | first p | second p, before the turn | second p, after |
| --- | --- | --- | --- |
| p | 220 to 400, 0 to 180 | 0 to 180, 120 to 300 | 0 to 180, 120 to 300 |
| a | 250 to 400, 0 to 150 | 30 to 180, 120 to 270 | 0 to 150, 150 to 300 |
| i | 280 to 400, 0 to 120 | 60 to 180, 120 to 240 | 0 to 120, 180 to 300 |

These are the positions in x, then in y, measured in my Chrome.

### 6. One background, a variable for each level

`background` is written once, for all the boxes. It reads `--x`, and p, a and i each give it a value.

html and body have no `--x`. They take the value after the comma, `#0B2429`. The background of html goes to the whole canvas. html and body float too, and they are wider than the canvas: html goes from x = -250 to x = 400, body from x = -220 to x = 400. They also have round corners, but they have the color of the canvas, so you can't see them.

`#3537` has four digits. The last one is the opacity: 7 out of 15, or 47%. This green is painted over the orange of p, and the mix is `#9a8437` in my render. On the target, the olive is `#998235`.

### 7. Against the target

| | on the target |
| --- | --- |
| first leaf | x from 220 to 400, y from 0 to 180 |
| second leaf | x from 0 to 180, y from 120 to 300 |
| orange and olive bands, on the straight sides | 30px |

The positions are the same in my render.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Without the space (175 characters), the second p has no a and no i. It is empty, its size is 0, and the second leaf is gone: 28,325 pixels change.
- The space can't be a letter. With a dot in its place (176 characters too), a and i open again, but the line of text makes the second leaf 18px taller, and 5,707 pixels change. A line break gives the same picture.
- Only formatting tags open again. With `<c>`, an unknown tag, in place of `<a>` (176 characters too), the second p only gets the i, and 16,692 pixels change. With two unknown tags, c and d, both have to be written in each p: 181 characters for the same picture.
- Just writing a and i again, with `<p><a><i><p><a><i>` (181 characters), adds one level too many: the second p holds an i, an a and an i, one inside the other. 18,697 pixels change.
- One margin line makes the two steps of 30px. With a padding on p and a, `p,a{padding:0 0 30 30}`, `margin:0` on `*` and `-60 220` on the second p, the code takes 190 characters. 364 pixels change, by a single color level.
- The variable saves writing `background` four times. With the four backgrounds, the same picture takes 189 characters.
- The value after the comma counts. With `var(--x` (168 characters), html and body have no background, the canvas is white, and 64,232 pixels change.
- `#3537` is two characters shorter than an opaque olive. With `#9A8437` (178 characters), 565 pixels change, by 2 color levels at most, all on the curves.
- A variable goes down to the children. Without the `--x` of i (164 characters), i takes the one of a. The green is painted twice, the center turns to `#6a6e35`, and 20,507 pixels change.
- `--x:#F3AC3A` comes after the nested rule, so it needs no semicolon. Written first, it takes 177 characters for the same picture. With a separate `p+p` rule, it takes 177 too.
- `*` comes last, and `var(` is never closed. With this rule at the start, the parenthesis has to be closed, and the same picture takes 177 characters.
- `scale:-1` is shorter than `rotate:180deg` or `rotate:.5turn`: with either one, the same picture takes 181 characters. Without the turn (167 characters), 18,726 pixels change.
- Without the margin of the second p (161 characters), it stays below the first one, on the right, and 42,904 pixels change.
- `106q` is one character shorter than `100px`, for 0.16px more. The radius needs its unit: with `100` (175 characters), it is ignored, all the corners are square, and 21,759 pixels change.
- The margins and the padding have no unit. With `px`, the same picture takes 186 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 186 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 36,955 pixels differ from the target. For 34,821 of them, the gap is 2 color levels at most: the orange and the olive are not exactly the same. The 2,134 others are all on the curves, less than 1px away. The straight edges are in the same place.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, the leaves are gone, and 56,688 pixels change. With `px` added, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
