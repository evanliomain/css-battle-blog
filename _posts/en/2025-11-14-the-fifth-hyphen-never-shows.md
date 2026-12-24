---
title: "The fifth hyphen never shows: two posts and four rungs in 98 characters"
ref: 2025-11-14
permalink: /2025/11/14/the-fifth-hyphen-never-shows/
description: "How five giant hyphens and the shadow of body draw the ladder of the November 14, 2025 CSS Battle target."
target: /assets/targets/2025-11-14.png
target_url: https://cssbattle.dev/play/YakXbvaG93yjoBB6KxN4
colors: ["#4f77ff", "#f0cd48"]
player: emohdaziz
chars: 98
score: 757.19
match: 100
code: |
  -----<stYle>&{background:#25fc;color:f0cd48;margin:7 102;*{box-shadow:0 111Q 0 63Q}font:571Q/60px"
---

The November 14 target looks like a ladder: two yellow posts and four yellow rungs on a bright blue background. The rungs don't touch the posts, and everything runs down to the bottom of the canvas. Mohamed Ali types five hyphens and makes them huge. Four of them are the rungs. The fifth is below the canvas, but it makes body taller. The shadow of body, with a hole the size of body in it, makes the two posts.

Use **Teaching colors** to tell the hyphens from the shadow, and **Wide view** to see the fifth hyphen and the rest of the shadow.

{% include animations/2025-11-14.html lang=page.lang %}

## The code, spaced out

```css
-----                             /* five hyphens, the text of body */
<stYle>
& {                               /* html */
  background: #25fc;              /* the canvas: a translucent blue */
  color: f0cd48;                  /* the hyphens and the shadow */
  margin: 7 102;                  /* html: 196px wide, body: 180px */
  * {                             /* body */
    box-shadow: 0 111Q 0 63Q      /* 104.9px down, 59.5px bigger on each side */
  }
  font: 571Q/60px"                /* 539.5px, lines of 60px */
```

## How it works

### 1. Two boxes

The code has no other tag than style. The browser adds html and body, and the hyphens are the text of body. Here, `&` matches html.

The page has no doctype, so it is in quirks mode: numbers without a unit are read as pixels in the margins. `margin:7 102` puts 7px above and below html, and 102px on each side. body keeps the default margin of the browser, 8px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 102 to 298 | 7 to 323 | 196 × 316px |
| body | 110 to 290 | 15 to 315 | 180 × 300px |

The 180px between x = 110 and x = 290 are exactly the space between the two posts.

### 2. One hyphen per line

1Q is a quarter of a millimeter, about 0.945px. `571Q` is 539.5px. At that size, my Chrome uses Times, and each hyphen takes 179.7px of the line.

The browser can break a line after a hyphen. Two hyphens would need 359.3px, and body has 180. So there is one hyphen per line. `60px` is the height of a line: the hyphens are 60px apart, like the rungs of the target.

### 3. The ink lands one line lower

The font is about nine times as tall as the line. The ink of a hyphen doesn't stay in its line. In my Chrome, the first line goes from y = 15 to y = 75, and the ink of its hyphen goes from y = 81.7 to y = 115.4, in the second line.

It is the same for the four others. The ink of the fifth hyphen starts at y = 321.7. The canvas stops at 300, so it never shows.

### 4. A shadow makes the posts

Inside `&{…}`, `*` matches everything in html. Only body has a box there: head and style are not displayed. So body alone gets the shadow.

- `63Q`, the spread, is 59.5px. The shadow goes from x = 110 − 59.5 = 50.5 to x = 290 + 59.5 = 349.5.
- `111Q`, the vertical offset, is 104.9px. The top of the shadow is at y = 15 − 59.5 + 104.9 = 60.4.

There is no blur: the edges are sharp. A shadow is never painted under its own box, even when the box is transparent. body cuts a 180px hole in it, and one bar is left on each side.

So the outer edges and the tops of the posts come from the shadow. Their inner edges are the edges of body. The hyphens only make the rungs.

### 5. What the fifth hyphen is for

In quirks mode, body fills the height of the window, minus the margins: 300 − 2 × 7 − 2 × 8 = 270px. It would stop at y = 285. Four lines of 60px fit in there and change nothing.

The shadow goes much lower than the canvas. Under y = 285, it would no longer be hidden by body, and it would fill the last 15px between the posts.

Five lines make 300px. body grows, and its bottom goes down to y = 315. The hole now goes past the bottom of the canvas.

### 6. One yellow, one see-through blue

The shadow has no color of its own, so it takes the color of the text. `f0cd48` has no `#`: quirks mode accepts that for `color`.

`#25fc` is short for `#2255ffcc`, a blue with an opacity of 80%. Behind it, the page is white. In my Chrome, the result is `#4e77ff`.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| left post | 50 to 110 | 60 to 300 | 60 × 240px |
| right post | 290 to 350 | 60 to 300 | 60 × 240px |
| rungs | 130 to 270 | 80, 140, 200 and 260 | 140 × 40px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- With four hyphens (97 characters), body stops at y = 285. A yellow strip appears at the bottom, between the posts, and 1,390 pixels change.
- The hyphens don't need a tag. They are typed right before `<stYle>`, and the browser puts them in body.
- `font` comes last, after the nested rule. Its `"` opens the name of a font and never closes it: the end of the code does it. With `font` before the nested rule, the name has to be closed, and the same picture takes 99 characters.
- That `"` is the shortest font name. Without it (97 characters), the whole declaration is ignored, and 18,597 pixels change.
- The `px` of the line height has to stay. With `60` alone (96 characters), a line is 60 times the size of the font. The rungs are gone, and 18,979 pixels change.
- The rule of body is nested. With `}&>*{` after the rule of html, the same picture takes 101 characters. With `body` in place of `*`, it takes 101 characters too.
- The shadow has to be on body. Directly on html, with no nested rule (96 characters), the posts are 8px too far out and 8px too high, and 9,222 pixels change.
- `63Q` is one character shorter than `60px`, and `111Q` one shorter than `105px`. With both in px, the code takes 100 characters, and 598 pixels change, all on the outer edges and the tops of the posts.
- `571Q` is one character shorter than `540px`. With `540px`, the code takes 99 characters, and 1,328 pixels change slightly, on the edges of the rungs.
- The translucent blue is shorter. With `#4f77ff`, the color of the target, the code takes 100 characters.
- `color` does without the `#`. With it, the same picture takes 99 characters. `background` needs it: with `25fc` (97 characters), the canvas is white.
- The margins have no unit. With `px`, the same picture takes 102 characters.
- Nothing is closed at the end. With `"}</style>` added, the same picture takes 108 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 74,506 pixels differ from the target. For 68,800 of them, it is only the blue, by one level: `#4e77ff` in my render, `#4f77ff` in the target. This is too little to see. For the 5,706 others:

- 598 are on the outer edges and the tops of the posts, which fall between two pixels. With `105px` and `60px` in the shadow, the posts match the target.
- 5,108 are around the rungs. In my render, the ink of a hyphen is 132.5 × 33.7px, and the first one starts at (131.1, 81.7). In the target, it is 140 × 40px, and it starts at (130, 80). The font decides that. With ` Arial` added after the `"`, the hyphens are bigger, and 10,740 pixels change.

The animation ends with the rungs where the target has them.

The page must have no doctype. With one, my Chrome ignores the margins without a unit and the color without a `#`, and 77,608 pixels change. With `px` and `#` added, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
