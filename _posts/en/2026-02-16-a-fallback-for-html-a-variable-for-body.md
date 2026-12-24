---
title: "A fallback for html, a variable for body: three nested squares in 144 characters"
ref: 2026-02-16
permalink: /2026/02/16/a-fallback-for-html-a-variable-for-body/
description: "How one list of three shadows, shared by html and body, draws the February 16, 2026 CSS Battle target, three nested squares with swapped colors."
target: /assets/targets/2026-02-16.png
target_url: https://cssbattle.dev/play/2GWqU26q1RUy38JJB8aP
colors: ["#11092d", "#4a9a86", "#ffca00"]
player: emohdaziz
chars: 144
score: 701.39
match: 100
code: |
  <style>*{background:#11092d;margin:40 145 150;color:4A9A86;*{margin:30;color:FFCA00;--x:#4a9a86}box-shadow:15ex 0,-15ex 0,0 15ex var(--x,#ffca00
---

The February 16 target shows three squares in a V, on a very dark blue. The two at the top are teal with a yellow center. The one at the bottom is yellow with a teal center. Mohamed Ali draws the six squares with six shadows, but writes only one list of three. html and body share it: html makes the big squares, body the small ones. A variable that only body has swaps the two colors at the bottom.

The two boxes themselves have the color of the canvas. With **Teaching colors**, you can see them, and each shadow has an outline in the color of its box.

{% include animations/2026-02-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                      /* html and body */
  background: #11092d;   /* very dark blue */
  margin: 40 145 150;    /* html is 110 × 110, at (145, 40) */
  color: 4A9A86;         /* teal: the side shadows of html */
  * {                    /* everything inside html: body */
    margin: 30;          /* body is 50 × 50, at (175, 70) */
    color: FFCA00;       /* yellow: the side shadows of body */
    --x: #4a9a86         /* teal: the bottom shadow of body */
  }
  box-shadow:            /* for html and body */
    15ex 0,              /* right, in the text color */
    -15ex 0,             /* left, in the text color */
    0 15ex var(--x, #ffca00   /* down, in --x, or yellow without it */
```

## How it works

### 1. Two rules for two boxes

`*` matches every element: html, head, style and body. The nested `*` matches every element inside another one, so all of them except html. head and style are not displayed. That leaves two visible boxes: html gets the outer rule only, and body gets both.

Both rules have the same weight, zero. When they set the same property, the last one in the code wins. For `margin` and `color`, that is the nested rule.

### 2. The box of html

CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px in `margin`. The three values are the top, the two sides, and the bottom.

html is 400 - 145 - 145 = 110px wide. In quirks mode it also fills the height of the window, minus its margins: 300 - 40 - 150 = 110px. The box goes from (145, 40) to (255, 150).

### 3. The box of body

In quirks mode, body fills html in the same way. With 30px on each side, it is 110 - 30 - 30 = 50px wide and tall. The box goes from (175, 70) to (225, 120), in the center of html.

### 4. Two boxes you can't see

The background of html is painted on the whole canvas. The background of body stays in its box, because html already has one. It is the same dark blue, so this 50 × 50 square doesn't show. I checked with a red background on body: a red square appears there, between the two top squares.

### 5. A line after the nested block

`box-shadow` is written after the nested block, but it still belongs to the outer `*`. So html and body both get the list.

It also keeps its place in the order: after the nested rule. I checked with a `box-shadow:none` at the end of the nested block: nothing changes, the list comes later and wins. When I write the list before the nested block instead, `none` wins and the three small squares are gone.

### 6. The two side shadows

A shadow is a copy of its box, moved by the two lengths. `15ex 0` sends one to the right and `-15ex 0` one to the left. An ex is the height of a lowercase x in the font of the element. html and body have the same font, so their shadows move by the same distance, and each small square stays in the center of its big one.

These two shadows have no color in the list, so they take the text color of their box. It is teal for html and yellow for body.

In the target, the big squares go from x = 35 to 145 and from 255 to 365. The small ones go from x = 65 to 115 and from 285 to 335.

### 7. The bottom shadow

At the bottom, the colors are the other way round. The text color would be the wrong one, so this shadow has its own: `var(--x,#ffca00`. It means: take the variable `--x`, or `#ffca00` if there isn't one.

`--x` is only set in the nested rule. A variable goes down from parent to child, never up, so html doesn't have it and takes the yellow fallback. body has it, and takes teal.

In the target, the big yellow square goes from (145, 150) to (255, 260), and the small teal one from (175, 180) to (225, 230).

### 8. Small over big

body is inside html, so it is painted after, with its shadows. The three small squares land on top of the three big ones.

### 9. With or without the #

`color` accepts a color without its `#` in quirks mode. It works for `FFCA00`, and also for `4A9A86`, which starts with a digit.

`box-shadow` doesn't have this exception. And a variable is only text, put in place before the line is read: with `--x:4a9a86`, the shadow list of body has a color that `box-shadow` can't read. The whole list is dropped, not only that shadow.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One list for two boxes. With a full `box-shadow` in each rule and no variable, the same picture takes 163 characters.
- The fallback saves a declaration. With `--x:#ffca00` in the outer rule and `var(--x` in the list, the same picture takes 148 characters.
- The list comes last, so nothing has to be closed: the end of the file closes the `var()`, the rule and the `<style>` tag. With the nested rule last, the `)` is needed, and the same picture takes 145 characters. With everything closed, it takes 154.
- `color` works without `#`, twice. With them, the same picture takes 146 characters.
- The `#` of `--x` is needed. Without it (143 characters), body loses its three shadows, and 7,650 pixels change.
- The variable is needed. Without `--x:#4a9a86` (132 characters), the small bottom square is yellow on yellow, and 2,550 pixels change.
- The fallback is needed too. With `var(--x` alone (136 characters), html has no valid color for its third shadow and loses all three, and 28,290 pixels change.
- The second `color` is needed. Without it (131 characters), the small squares at the top are teal on teal, and 5,100 pixels change.
- The outer selector has to match body too. With `&`, which is html alone, the length is the same, but body has no shadow left, and 7,650 pixels change.
- `*` is enough for body. With `body` in its place, the same picture takes 147 characters.
- Three values are enough for the margins of html, because the left one copies the right one. With `40 145 150 145`, the same picture takes 148 characters.
- In quirks mode, the margins need no unit. With `px` on the four numbers, the same picture takes 152 characters.
- `15ex` is one character shorter than `110px`, and it is written three times.

## If you try it at home

In my Chrome (version 159 when this was written), the squares are a little too close to the center. The default font is Times at 16px, and 15ex is 107.7px, but the target puts the squares 110px away. The outer edges of the big squares and two edges of each small one are 2.3px off, and 1,890 pixels differ from the target by more than 8 in one channel.

The unit is the only cause: with `110px` instead of `15ex` (147 characters), my render matches the target pixel for pixel. An ex also depends on the font: in the same Chrome, 15ex is 107.3px in Times New Roman and 124.5px in Arial. The CSS Battle judge gives the official code a 100% match.
