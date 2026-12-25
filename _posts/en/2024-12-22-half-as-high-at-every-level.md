---
title: "Half as high at every level: seven bars in 140 characters"
ref: 2024-12-22
permalink: /2024/12/22/half-as-high-at-every-level/
description: "How one border on four nested boxes, each half as high as its parent, and a mirror draw the seven bars of the December 22, 2024 CSS Battle target."
target: /assets/targets/2024-12-22.png
target_url: https://cssbattle.dev/play/5b1YhrmtrZdm7DAznU7O
colors: ["#fade8b", "#594c94"]
player: jrojko
chars: 140
score: 705.33
match: 100
code: |
  <dt><p><style>&{scale:-1;background:#FADE8B}*{margin:30 190 30-25;border-inline:solid 5vw#594C94;*{margin:0 74%0-72;height:50%;*{margin:0-70
---

The December 22 target shows seven purple bars on a pale yellow background. They stand on the same line. The tallest is in the middle, and on each side the next one is half as high. Juraj Rojko puts four boxes one inside the other. They share one border, on the left and on the right, so each box makes two bars. Each box is half as high as the one around it. Everything is built upside down, then turned over.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see them before they are turned over: most of the bars start outside the canvas.

{% include animations/2024-12-22.html lang=page.lang %}

## The code, spaced out

```css
<dt><p>                               /* body > dt > p, empty */
<style>
& {                                   /* html */
  scale: -1;                          /* turns everything over */
  background: #FADE8B                 /* the canvas */
}
* {                                   /* html, body, dt and p */
  margin: 30 190 30-25;               /* html: 235 × 240px */
  border-inline: solid 5vw#594C94;    /* two bars per box, 20px wide */
  * {                                 /* body, dt and p */
    margin: 0 74%0-72;                /* body: sides of 144.3 and -72px */
    height: 50%;                      /* half of the parent */
    * {                               /* dt and p */
      margin: 0-70                    /* 70px out on each side */
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html, head and body. `<dt>` opens body, `<p>` goes inside dt, and the `<style>` tag ends up inside p. head and style are not displayed. Four boxes are left: html, body, dt and p.

The three `*` are nested, and each one goes a level deeper:

- the first one matches the four boxes, and gives them the border;
- the second one matches body, dt and p, and gives them the height;
- the third one matches dt and p.

There is one margin per rule, and the deepest rule wins. These margins also replace the default ones of body and p.

`&`, outside any other rule, matches html only. Its background goes to the whole canvas.

### 2. Two bars per box

`border-inline` draws the left border and the right border, and nothing at the top or at the bottom. `5vw` is 5% of the 400px of the canvas: 20px.

Four boxes with two borders each make eight bars. The target has seven. The extra one belongs to html: it is off the canvas.

Here are the boxes as I measure them in Chrome, without `scale:-1`, then with it:

| | size | x before | x after | y before | y after |
| --- | --- | --- | --- | --- | --- |
| html | 235 × 240px | -25 to 210 | -25 to 210 | 30 to 270 | 30 to 270 |
| body | 122.7 × 120px | -77 to 45.7 | 139.3 to 262 | 30 to 150 | 150 to 270 |
| dt | 222.7 × 60px | -127 to 95.7 | 89.3 to 312 | 30 to 90 | 210 to 270 |
| p | 322.7 × 30px | -177 to 145.7 | 39.3 to 362 | 30 to 60 | 240 to 270 |

### 3. Half, half and half again

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 30 − 30 = 240px.

A height in percent counts from the height of the parent. `height:50%` is written once, and it is applied three times, each time to a smaller parent:

- body: 240 ÷ 2 = 120px
- dt: 120 ÷ 2 = 60px
- p: 60 ÷ 2 = 30px

The margins of body, dt and p are 0 at the top. So the three boxes start at the top of their parent, all at y = 30. At this point, the bars hang from a line instead of standing on it.

### 4. The widths

- html: 190px on the right and -25px on the left leave 400 − 190 + 25 = 235px. Inside its borders, 195px are left.
- body: 74% of these 195px is 144.3px, on the right. With -72px on the left, body is 195 − 144.3 + 72 = 122.7px wide.
- dt and p: -70px on each side. The box starts inside the borders of its parent, 20px further in. So it sticks out by 70 − 20 = 50px on each side.

These 50px are the step between two bars, from body to dt, then from dt to p.

### 5. The mirror

`scale:-1` flips html from top to bottom and from left to right, with everything inside it. It is the same as a half turn: with `rotate:180deg`, no pixel changes.

The flip is done around the center of html, at (92.5, 150). html covers the same place before and after, but its two borders have changed sides. The tall bar in the middle of the picture is its left border. The right one is now from x = -25 to x = -5, outside the canvas.

The other boxes are not centered in html, so they move. The top goes to the bottom: they all end at y = 270. The left goes to the right: the edge of body at x = -77 lands at 185 + 77 = 262, where 185 is twice 92.5.

### 6. The bars, one by one

On the target, I measure:

| made by | x | y | height |
| --- | --- | --- | --- |
| html | 190 to 210 | 30 to 270 | 240px |
| body | 139 to 159, 242 to 262 | 150 to 270 | 120px |
| dt | 89 to 109, 292 to 312 | 210 to 270 | 60px |
| p | 39 to 59, 342 to 362 | 240 to 270 | 30px |

The step is 50px everywhere, except around the tall bar: 51px on its left and 52px on its right. These two come from the margins of body, 74% and -72px. That is why body needs a margin of its own.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `height:50%` is written once for three heights. With `height:120`, `height:60` and `height:30`, one per level, the same picture takes 162 characters.
- Without the height (129 characters), body is as high as html and nothing is left for dt and p. Two pairs are gone, and 8,400 pixels change.
- `scale:-1` puts the bars on their feet. Without it (131 characters), they hang from y = 30, the left bar of each pair is off the canvas, and 12,600 pixels change.
- `scale:-1` is shorter than `rotate:180deg`, which takes 145 characters. A flip from top to bottom only, `scale:1-1`, takes 141, and the pairs stay on the left: 10,920 pixels change.
- The background is on html only. With `background` in the first `*` (140 characters too), each box hides the bars behind it, and 6,000 pixels change.
- `border-inline` leaves the top and the bottom empty. With `border` (133 characters), 28,715 pixels change.
- The -25px do two things: they put one bar of html off the canvas, and they give body the 195px that its 74% count from. With `margin:30 190` (134 characters), html is only 40px wide, its two bars touch, and 19,200 pixels change.
- `74%0` needs no space, thanks to the `%`. With `144 0`, the same picture takes 141 characters. With `73%` or `75%`, the bars on the left move by 2px, and 840 pixels change.
- dt and p need their own margin. Without the third rule (126 characters), they take the one of body, the pairs are no longer centered, and 3,780 pixels change.
- The `0` of `0-70` matters. With `margin:-70` (139 characters), the top margins of dt and p merge with the one of body and pull it along: the three boxes shift by 70px, and 8,400 pixels change.
- `<p>` brings the two smallest bars for 3 characters. Without it (137 characters), they are missing, and 1,200 pixels change.
- The rules are nested. With `}* *{` in place of the first `;*{`, and `}dt,p{` in place of the second one, the same picture takes 145 characters.
- `5vw` is one character shorter than `20px`, which gives the same picture in 141 characters.
- `30-25`, `0-72` and `0-70` need no space: the minus sign starts a new number. With the three spaces, the same picture takes 143 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 155 characters.
- No space before the `#` of the border. With it, the same picture takes 141 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 151 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: 0 pixels differ.

That is with one screen pixel per CSS pixel. The 74% put the left edge of body at x = 139.3, and Chrome draws it from 139. With two screen pixels per CSS pixel, it draws it from 139.5. Compared with the target enlarged twice, 840 pixels differ, out of 480,000, on the three bars on the left. With `144 0`, none does.

The page does not scroll, and the default font changes nothing: with a 40px monospace font on html, I get the same picture.

The page must have no doctype. With one, the margins without a unit are ignored, and 13,840 pixels change. Adding `px` is not enough: html no longer fills the height, it is 0px high, half of 0 is still 0, and all the bars are gone. With `height:240px` on html as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.
