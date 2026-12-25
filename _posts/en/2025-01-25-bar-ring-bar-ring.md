---
title: "Bar, ring, bar, ring: two crossed arches in 145 characters"
ref: 2025-01-25
permalink: /2025/01/25/bar-ring-bar-ring/
description: "How two dt and two p, painted in the order of the code, draw the two blue arches and the white bar of the January 25, 2025 CSS Battle target."
target: /assets/targets/2025-01-25.png
target_url: https://cssbattle.dev/play/GEx20ItAroXeJJdfQ6NT
colors: ["#ea9a52", "#ffffff", "#435998"]
player: jrojko
chars: 145
score: 700.43
match: 100
code: |
  <dt><p><dt><p><style>&{background:#EA9A52}dt{margin:-50%46%132;background:#fff}p{margin:-140;height:304;border:solid 32q#435998;border-radius:9in
---

The January 25 target shows two thick blue arches on a light orange background. One is open at the top, the other at the bottom, and they cross in the middle. A white vertical bar goes over the first one, but under the second one. Juraj Rojko writes the same pair twice: a white bar, then a tall blue ring. The second pair is 304px lower and covers the bottom of the first one. No `z-index`: the order of the tags does the crossing.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see the two whole rings.

{% include animations/2025-01-25.html lang=page.lang %}

## The code, spaced out

```css
<dt><p><dt><p>                /* two dt in body, a p in each */
<style>
& {                           /* html */
  background: #EA9A52;        /* the canvas */
}
dt {                          /* the two white bars */
  margin: -50% 46% 132;       /* top, sides, bottom */
  background: #fff;
}
p {                           /* the two blue rings */
  margin: -140;               /* 140px wider than dt on each side */
  height: 304;
  border: solid 32q#435998;   /* 30.24px, drawn 30px thick */
  border-radius: 9in          /* 864px, reduced to 155px */
```

## How it works

### 1. Two pairs, without a closing tag

A `<p>` can go inside a dt. Then comes the second `<dt>`. When the HTML parser meets this tag, it looks for a dt that is still open. It passes over the open p, finds the first dt, and closes both. So the second dt goes into body, below the first one, and not inside it.

I looked at the page that Chrome builds: body has two dt, each with one p. The `<style>` tag is in the last p, and it is not displayed.

A div does not have this rule. In `<div><p><div><p>`, the second div closes the p, but it stays inside the first div. And with p only, there is no pair at all: each p closes the previous one.

### 2. dt is the bar

body keeps its default margin of 8px, so it is 400 − 2 × 8 = 384px wide. `46%` counts on this width: 176.6px on each side. dt gets the 30.75px that are left, from x = 184.6 to x = 215.4. On screen, the edges fall on 185 and 215.

dt has no height of its own. It takes the one of its p.

### 3. p is the ring

`margin:-140` makes p stick out of dt by 140px on each side: 30.75 + 280 = 310.75px. It goes from x = 44.6 to x = 355.4, drawn from 45 to 355.

`32q` is 30.24px, and Chrome rounds a border down to a whole pixel: 30px. The height of 304px does not count the borders, so p is 304 + 2 × 30 = 364px high.

`9in` is 864px, far too much. The browser shrinks the radius to half the width, 155.4px. The top and the bottom are half circles, and 53.25px of straight sides are left between them. p has no background: dt shows through the ring.

### 4. The margins merge

dt has no border and no padding, so the top margin of p goes through it and merges with its own. The same happens at the bottom. When margins merge, the browser adds the largest positive one and the most negative one. The others don't count.

- **At the top**: 8px for body, -192px for dt (`-50%` of 384px, the width again), -140px for p. That gives 8 − 192 = -184.
- **Between the two pairs**: 132px and -140px at the bottom of the first pair, -192px and -140px at the top of the second. That gives 132 − 192 = -60px.

The first pair goes from y = -184 to y = 180. The second one starts 60px above its end, at y = 120.

| | x | y |
| --- | --- | --- |
| first dt | 184.6 to 215.4 | -184 to 180 |
| first p | 44.6 to 355.4 | -184 to 180 |
| second dt | 184.6 to 215.4 | 120 to 484 |
| second p | 44.6 to 355.4 | 120 to 484 |

The -140px of p never wins. Vertically, it changes nothing. It only works on the sides, where margins don't merge.

### 5. Who covers whom

Nothing is positioned here, so the boxes are painted in the order of the code. In the middle of the canvas, from top to bottom:

| y | boxes there | on top |
| --- | --- | --- |
| 0 to 120 | first dt | white |
| 120 to 150 | both dt, second p | blue: the top of the second ring |
| 150 to 180 | both dt, first p | white: the second dt covers the bottom of the first ring |
| 180 to 300 | second dt | white |

In each pair, the ring is over its own bar. The first bar should go under the first ring too. But the second bar comes later, and hides this place. The two bars overlap over 60px, so there is no gap: they look like one.

I checked by making them see-through one at a time. Without the first one, 3,600 pixels change: the bar from y = 0 to y = 120. Without the second one, 4,500 pixels change: everything from y = 150 to y = 300.

### 6. Against the target

On the target, I measure:

| | edges |
| --- | --- |
| bar | x = 185 to 215, y = 0 to 120 and 150 to 300 |
| upper arch | x = 45 to 355, lowest point at y = 180 |
| lower arch | x = 45 to 355, highest point at y = 120 |
| straight sides | 30px thick, 45 to 75 and 325 to 355 |

The code gives the same values. The two closed ends of the rings, at the very top and the very bottom, are outside the canvas.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `<dt><p><dt><p>` needs no closing tag. With a `</dt>`, the same picture takes 150 characters. With div, a `</div>` is needed, and the same picture takes 154 characters.
- With div and no closing tag (148 characters), the second pair is inside the first one, and 21,588 pixels change.
- dd works like dt, for the same picture in 145 characters.
- With a single pair, `<dt><p>` (138 characters), the lower arch and its bar are gone, and 17,405 pixels change.
- The `%` sign ends a number, so `-50%46%132` needs no space. With the two spaces, the same picture takes 147 characters.
- `-50%` saves a space. `-192` has the same length, but it needs a space after it: the same picture takes 146 characters. The same goes for `177` in place of `46%`.
- The third margin is needed. Without `132` (142 characters), the bottom margin is -50% too. The second pair starts at y = -12, and 27,023 pixels change.
- `margin:-140` sets the four sides at once, though only two are useful. With `0-140` (146 characters), the four boxes stay at the same place, and 843 pixels change a little, 805 of them on the edges of the curves.
- Without `height:304;` (134 characters), p is only 60px high. Both pairs end up above the canvas, and 34,859 pixels change.
- `32q` is one character shorter than `30px`, which gives the same picture in 146 characters.
- `9in` is two characters shorter than `155px`, which gives the same picture in 147 characters. With `50%` (145 characters), the rings are ellipses, and 7,713 pixels change.
- p has no background, so the bar shows through the ring. With `*` in place of `&` (145 characters), p gets the orange too. It hides the bars, and 9,832 pixels change.
- `&` matches html here. With `html` or `body`, the same picture takes 148 characters.
- No space before the `#` of the border. With it, the same picture takes 146 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 151 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 154 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,775 pixels differ from the target. 157 of them are inside the blue, and only one level out of 255 away. All the others touch the edge of a curve. The straight edges are identical.

The code has no text, and the font changes nothing: with a 60px monospace font everywhere, I get the same picture.

The page is 484px high, so it scrolls. If the scroll bar takes some room, 15px in my test, body is narrower, and the percentages follow. The rings go from x = 37.7 to x = 347.3, and the second pair starts at y = 135 instead of 120.

The page must have no doctype. With one, the margins and the height without a unit are ignored, and 54,845 pixels change. With a doctype and `px`, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
