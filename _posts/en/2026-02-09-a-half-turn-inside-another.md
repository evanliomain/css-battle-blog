---
title: "A half turn inside another: nine squares and nine discs in 162 characters"
ref: 2026-02-09
permalink: /2026/02/09/a-half-turn-inside-another/
description: "How six empty boxes, three shared shadows and two nested half turns draw the squares and discs of the February 9, 2026 CSS Battle target."
target: /assets/targets/2026-02-09.png
target_url: https://cssbattle.dev/play/8lsk1VQhp9CYWuxn1LB9
colors: ["#8bfa94", "#d76159"]
player: levito
chars: 162
score: 685.41
match: 100
code: |
  <dt><p><dd><p><dt><p><style>dt,dd{margin:75 177-45}dd,p{scale:-1}&>*{background:#8BFA94;color:#D55E;*{box-shadow:-5lh 0,32q 0,50vh 0;*{height:30;border-radius:50%
---

The February 9 target shows nine squares and nine discs, all in the same red, on a light green background. They alternate in three rows of six. Veit Lehmann draws them with six empty boxes: three square ones, and a round one inside each. All six cast the same three shadows. Half turns then move the discs between the squares, and swap the two shapes in the middle row.

With **Teaching colors**, the shadows of each kind of box get their own color.

{% include animations/2026-02-09.html lang=page.lang %}

## The code, spaced out

```css
<dt><p>
<dd><p>
<dt><p>
<style>
dt, dd {
  margin: 75 177 -45;      /* top, sides, bottom */
}
dd, p {
  scale: -1;               /* half a turn */
}
& > * {                    /* head and body */
  background: #8BFA94;     /* the canvas */
  color: #D55E;            /* the color of the shadows */
  * {                      /* dt, dd and p */
    box-shadow:
      -5lh 0,              /* 90px to the left */
      32q 0,               /* 30.24px to the right */
      50vh 0;              /* 150px to the right */
    * {                    /* only the p */
      height: 30;
      border-radius: 50%
```

## How it works

### 1. Three boxes, each with a p

Nothing is closed in `<dt><p><dd><p><dt><p>`, and nothing needs to be. A new dt or dd closes the previous one, along with the p inside it. So body has three children: a dt, a dd and a dt. Each one holds a p.

`<style>` doesn't close anything. It ends up inside the last p, and it isn't displayed.

### 2. Rules by depth

`&` is html here. So `&>*` matches its children: head, which isn't displayed, and body.

The next `*` matches everything inside body: dt, dd and p. All of them get the shadows. The last `*` matches what is one level deeper: the three p, and `<style>`. Only the p get a height and round corners.

### 3. A column of three boxes

CSS Battle pages have no doctype, so they are in quirks mode: a number without a unit is in px.

- **Width.** body has a default margin of 8px, so it is 384px wide. With 177px on each side, a dt or a dd is 384 - 2 × 177 = 30px wide, from x = 185 to x = 215. The default left margin of the dd, 40px, is replaced by the 177px.
- **Height.** A p is 30px tall, and its box takes the same height. So every box is a square of 30 × 30px, exactly behind its p.
- **Position.** The first margin puts the first box at y = 75. Between two boxes, the bottom margin of the first one (-45px) and the top margin of the next one (75px) combine: 75 - 45 = 30px. The boxes start at y = 75, 135 and 195.

The p also have a default margin of 16px on top and at the bottom. It touches the margins of its box, so the browser merges them and keeps the largest: 75px. The 16px change nothing.

### 4. The colors

html has no background. In that case, the browser takes the one from body and paints the whole canvas with it.

`color` passes from body to everything inside. A shadow with no color of its own uses it. `#D55E` is short for `#DD5555EE`: a red with an opacity of 93%. Over the green, it gives the red of the shapes, `#d76059` on my render.

### 5. Three shadows per box

The three shadows only move sideways. Here are their sizes in my Chrome:

- `-5lh`: one `lh` is the height of a line of text, 18px here. That is 90px to the left.
- `32q`: one `q` is a quarter of a millimeter, about 0.945px. That is 30.24px to the right.
- `50vh`: half the height of the canvas. That is 150px to the right.

A box at x = 185 has its shadows at x = 95, 215.24 and 335. The boxes themselves have no background. You only see the green through them, because a shadow is never painted under its own box.

The p have the same size, the same position and the same shadows. But `border-radius:50%` makes them round, and a shadow has the shape of its box. So their shadows are discs. Without the next rule, they would land right on the squares.

### 6. Half a turn for the p

`scale:-1` flips a box in both directions, around its center. It is the same as half a turn. A square or a disc looks the same after it, but its shadows go to the other side.

The shadows of a p in a dt go from -90, +30.24 and +150px to +90, -30.24 and -150px. The discs are now at x = 35, 154.76 and 275. The squares stay at 95, 215.24 and 335. In rows 1 and 3, there is a shape every 60px, give or take 0.24px, and discs and squares alternate.

### 7. Two half turns for the p in the middle

The dd gets `scale:-1` too. Its squares go to x = 35, 154.76 and 275.

The dd takes its p along. That p makes its own half turn, then the one of the dd: it is back where it started. Its discs are at x = 95, 215.24 and 335. So the middle row starts with a square, and the other two start with a disc.

No shadow lands on another one, so the see-through red is the same everywhere.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- dt and dd close each other. With `</dt>` and `</dd>` after the first two p, the same picture takes 172 characters.
- `dd,p{scale:-1}` costs 14 characters. Without it (148 characters), the discs hide on the squares, and 14,014 pixels change. With `p` only (159 characters), the three rows are the same, and 1,498 pixels change. With `dd` only (160 characters), the discs stay on the squares, and 12,835 pixels change.
- `scale:-1` is shorter than a rotation. With `rotate:180deg`, the same picture takes 167 characters.
- `&>*` is one character shorter than `body`. With `body`, the same picture takes 163 characters. With `*` (160 characters), every level moves up by one: body casts shadows, the dt and the dd become round, and 5,878 pixels change.
- The nested `*` lets the boxes and the p share one shadow list. With flat rules, `&{…}dt,dd,p{…}p{…}`, the same picture takes 166 characters.
- The margins have their own rule because the p must not get them. In the rule with the shadows, `*{margin:75 177-45;`, the p need a `margin:0`, and the same picture takes 165 characters.
- `color` gives the red to the three shadows. With `#D55E` after each of them, the same picture takes 165 characters.
- `#D55E` is see-through, but short. With the opaque red of the target, `color` works without the `#`, and `D76159` makes 163 characters for the same picture.
- `-5lh` is one character shorter than `-90px`, and `50vh` one shorter than `150px`. With either one in px, the same picture takes 163 characters.
- `32q` is one character shorter than `30px`. With `30px` (163 characters), the six shapes next to the boxes move by 0.24px, and 416 pixels change.
- `height:30` is one character shorter than `padding:15`. With the padding, the same picture takes 163 characters.
- A minus sign needs no space before it in `177-45`. The space would make 163 characters.
- In quirks mode, the sizes need no unit. With `px` on the three margins and on the height, the same picture takes 171 characters.
- Nothing is closed at the end. With `}}}</style>`, the same picture takes 173 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 887 pixels differ from the target, with the same rule as in the golf notes. 180 of them are on the sides of the three squares next to the boxes, because `32q` is 30.24px: with `30px`, these sides are exact. The other 707 are less than 1px from the edge of a disc.

The green is the same. The red is `#d76059` on my render and `#d76159` in the target, one step apart in green.

My Chrome also counts a page 329px tall, more than the canvas. If your browser shows a scroll bar that takes some width, the picture is distorted: with a 15px bar, the boxes are 15px wide instead of 30, and so are the squares and the discs. The CSS Battle judge gives the official code a 100% match.
