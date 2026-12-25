---
title: "A half turn, minus one percent: two green hooks in 178 characters"
ref: 2025-02-05
permalink: /2025/02/05/a-half-turn-minus-one-percent/
description: "How two empty paragraphs with a round border, a four-point clip-path and scale:-1-.99 draw the two hooks of the February 5, 2025 CSS Battle target."
target: /assets/targets/2025-02-05.png
target_url: https://cssbattle.dev/play/V8TJve015kex8RQnFslK
colors: ["#bfe33a", "#59a048"]
player: selenit
chars: 178
score: 673.33
match: 100
code: |
  <p><p><style>*{background:#BFE33A;p{border:solid 5ch#0658;border-radius:2in;padding:47%80;margin:30 95%-812-28;+*{scale:-1-.99;margin:172}clip-path:polygon(0 0,1e4%0,45%23%,0 95%
---

The February 5 target shows two green hooks on a lime background. The left one comes up from the bottom edge, turns into an arch and stops with a flat end near the middle. The right one is the same, after a half turn. Ilya Streltsyn draws a tall rounded frame with an empty paragraph, and cuts it into a hook with four points. A second paragraph does the same, then `scale:-1-.99` turns it over and makes it 1% shorter.

Use **Teaching colors** to tell the two paragraphs apart, and **Wide view** to see what goes past the canvas.

{% include animations/2025-02-05.html lang=page.lang %}

## The code, spaced out

```css
<p><p>
<style>
* {                            /* html, body, and the p too */
  background: #BFE33A;         /* lime */
  p {                          /* the two p */
    border: solid 5ch#0658;    /* 40px, see-through green */
    border-radius: 2in;        /* 192px asked, 120px given */
    padding: 47%80;            /* 180.5px, 80px */
    margin: 30 95%-812-28;     /* top, right, bottom, left */
    + * {                      /* the second p only */
      scale: -1-.99;           /* a half turn, 1% shorter */
      margin: 172
    }
    clip-path: polygon(        /* the two p again */
      0 0,                     /* (0, 0) */
      1e4%0,                   /* (24,000, 0) */
      45%23%,                  /* (108, 101.4) */
      0 95%                    /* (0, 418.9) */
```

## How it works

### 1. Two paragraphs, side by side in the code

A `<p>` can't hold another one, so the second `<p>` closes the first. body gets two empty p. The `<style>` ends up inside the second one, and it is not displayed.

- `*` matches everything: html, body, the two p.
- `p{` is nested in it, so it matches the two p.
- `+*` is nested again. It means "the element right after a p". Here, that is the second p only.

The two rules for the p have the same specificity. `margin:172` comes later, so it wins on the second p. The `clip-path` is written after the nested rule, but it still belongs to `p{`: I read the same polygon on both.

### 2. A box with no content

The page has no doctype, so it is in quirks mode, and the lengths of `padding` and `margin` need no unit. body keeps its default margin of 8px: it is 400 − 16 = 384px wide. This is the width that percentages count on, even for the top and the bottom.

- `5ch` is five times the width of a `0`. In my Chrome, with 16px Times, that is 5 × 8 = 40px.
- `47%80` gives 47% of 384 = 180.5px at the top and at the bottom, and 80px on the sides.
- `95%` on the right is 364.8px of margin. On the left, `-28` gives 28px back. That leaves 384 + 28 − 364.8 = 47.2px, less than the 240px of padding and border. So the content is 0px wide.

The box is 2 × 80 + 2 × 40 = 240px wide and 2 × 180.5 + 2 × 40 = 441px high. This is where the two p land, before the half turn:

| | x | y |
| --- | --- | --- |
| first p | -20 to 220 | 30 to 470.9 |
| second p | 180 to 420 | -169.1 to 271.9 |

For the first one, 8 − 28 = -20. Its top margin merges with the one of body, and the larger one wins: 30px.

For the second one, 8 + 172 = 180. The bottom margin of the first p and the top margin of the second one merge too. One is negative, so they add up: 172 − 812 = -640px. And 470.9 − 640 = -169.1.

### 3. An arch at each end

`2in` is 192px. Two radii of 192px don't fit in 240px, so the browser shrinks them all to 120px, half the width. The top of the box is a half circle, 120px outside and 80px inside. The bottom is the same. In between, there are two straight legs of 40px.

### 4. A green made of two

`#0658` has four digits. The last one is the opacity: `88` in hex out of `ff`, or 53%. The background of a p goes under its border by default, and it is lime like the rest. Dark green over lime gives `#59a048`. The target has `#5a9f48`, one level away on red and on green.

The insides of the p are lime too, but they hide nothing: once cut, the two p don't overlap.

### 5. Four points, one of them very far

The percentages of the `polygon` count on the box, 240 × 441px. For the first p, on the canvas:

| point | in the box | on the canvas |
| --- | --- | --- |
| `0 0` | (0, 0) | (-20, 30) |
| `1e4%0` | (24,000, 0) | (23,980, 30) |
| `45%23%` | (108, 101.4) | (88, 131.4) |
| `0 95%` | (0, 418.9) | (-20, 448.9) |

- The top side is the top of the box. It cuts nothing.
- The second side comes back from very far to (88, 131.4). It is almost flat, and it cuts the right leg: this is the end of the hook. It drops by 101.4px over almost 24,000, so by 0.17px over the 40px of the band. At the band, it is at y = 131.0, and the target ends at 131.
- The third side goes down to the left. It starts in the hollow of the arch and stays away from the left leg on the canvas: at y = 300, it is still at x = 31, and the leg stops at x = 20.

The rest of the right leg is gone.

### 6. The half turn

`-1-.99` is two numbers, `-1` and `-.99`: the minus sign is enough to start the second one. The first flips the p from left to right, the second flips it from top to bottom. Together, they make a half turn around the center of the box, (300, 51.4).

The clip-path is applied before the flip, so it turns with the p. The arch goes to the bottom, the flat end to the left, and the long leg goes up on the right, past the top of the canvas.

### 7. The missing percent

With `-1` alone, the second hook is a little too low. `-.99` brings every point 1% closer to y = 51.4:

| second hook | with `-1` | with `-.99` | target |
| --- | --- | --- | --- |
| bottom | 271.9 | 269.7 | 270 |
| flat end | 170.8 | 169.7 | 170 |

The bottom is further from the center, so it moves up by 2.2px, and the flat end by 1.2px. Both come within 0.4px of the target.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One shape does the work of two. Without `scale:-1-.99;` (165 characters), the second hook is not turned over, and 18,566 pixels change.
- `-1-.99` needs no space and no `0`. With `-1 -.99` or `-1-0.99`, the same picture takes 179 characters.
- The `clip-path` is needed: without it (138 characters), the two frames are whole, and 8,774 pixels change. With three points, without `45%23%,` (171 characters), the right leg stays, and 8,764 pixels change.
- `1e4%` is the short way to write 10,000%. With `100%` (178 characters too), the end of the hook is slanted, and 5,723 pixels change. With `999%` (178 characters), 459 pixels still change.
- Four points do the work of five. With a step at the edge of the box, `polygon(0 0,99%0,99%23%,45%23%,0 95%`, the code takes 184 characters, and 104 pixels change.
- The `clip-path` comes last, so its parenthesis stays open. Before `+*{`, it needs a `)` and a `;`, and saves only one `}`: the same picture takes 179 characters.
- `95%` avoids a width. With `margin:30 0-812-28;width:0`, the same picture takes 184 characters. With `0` and no width (176 characters), the first p is 412px wide, and 18,101 pixels change.
- `-812` is on the first p, so the second one gets by with a single value. With `margin:30 95%0-28` and `margin:-640 172`, the boxes are in the same place, but the code takes 180 characters. 239 pixels change, by 15 levels out of 255 at most.
- `47%80` needs no space. With `181 80`, the code takes 179 characters, the box is 442px high, and 1,546 pixels change.
- `2in` avoids `120px`, which gives the same picture in 180 characters. With `50%` (178 characters), the arches become long ellipses, and 13,257 pixels change. With `1in` (178 characters), the corners are too small, and 7,624 pixels change.
- `5ch` is one character shorter than `40px` or `10vw`. Both give the same picture in 179 characters.
- `#0658` is two characters shorter than an opaque color such as `#5A9F48`. With `#5A9F48` (180 characters), 28,538 pixels change, but 27,675 of them by a single level.
- `5ch#0658`, `95%-812-28`, `1e4%0` and `45%23%` do without a space. Each space would add a character for the same picture.
- The margins and the padding have no unit. With `px`, the same picture takes 189 characters: `px-28px` would be read as one long unit, so a space has to go before `-28px`.
- `+p` in place of `+*` gives the same picture in 178 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 189 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 28,396 pixels differ from the target. 27,152 of them are off by a single level: it is the green. The other 1,244 are along the edges.

There is no text, but `5ch` follows the font. In my Chrome, the default font is Times, and Times New Roman gives the same picture. With Arial, the border is 44px wide, and 10,197 pixels change.

The page is 420px wide and 471px high, so it scrolls. If the scroll bar takes some room, 15px in my test, body is narrower, `47%` is worth less, and the bottom of the second hook goes up from 269.7 to 241.6.

The page must have no doctype. With one, the padding and the margins without a unit are ignored, and 40,845 pixels change. With the `px` version of the golf notes, the doctype changes nothing. The CSS Battle judge gives the official code a 100% match.
