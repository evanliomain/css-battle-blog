---
title: "One point, written twice: a bow tie in 155 characters"
ref: 2025-09-28
permalink: /2025/09/28/one-point-written-twice/
description: "How a stretched border, two p and a polygon that goes through the same point twice draw the white bow tie of the September 28, 2025 CSS Battle target."
target: /assets/targets/2025-09-28.png
target_url: https://cssbattle.dev/play/qVS4RQQTFZPZVXvx5e8S
colors: ["#ea9a52", "#6255aa", "#ffffff"]
player: gunnar
chars: 155
score: 691.3
match: 100
code: |
  <p><p><style>&{border:35vw solid#EA9A52;scale:1 6}p{+p{scale:-1}border:11q solid#6255AA;margin:-8-98-20;clip-path:polygon(30%0,70%0,50%8q,30%0,30%5vw,3%50%
---

The September 28 target shows a white bow tie on an orange background. Four purple triangles surround it: one above, one below and a larger one on each side. Gunnar Bittersmann never paints the white: it is the bare page, seen through a hole in the orange border of html. Two p draw the triangles, two each, with a single polygon that goes through the same point twice.

Use **Teaching colors** to tell the two p apart, and **Wide view** to see the border of html go past the canvas.

{% include animations/2025-09-28.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* top and left triangles */
<p>                             /* bottom and right triangles */
<style>
& {                             /* html */
  border: 35vw solid#EA9A52;    /* 140px: leaves a 120 × 20px hole */
  scale: 1 6                    /* the hole becomes 120 × 120px */
}
p {
  + p {
    scale: -1                   /* the second p, turned half a turn */
  }
  border: 11q solid#6255AA;     /* 10px at the top and at the bottom */
  margin: -8-98-20;             /* 300px wide, one p on the other */
  clip-path: polygon(
    30%0, 70%0, 50%8q,          /* top triangle */
    30%0, 30%5vw, 3%50%         /* back to the first point, left triangle */
```

## How it works

### 1. A border with a hole

`&` matches html here. The page has no doctype, so it is in quirks mode, and html fills the window: 400 × 300px, border included.

`35vw` is 35% of 400px: 140px. The border takes 140px on each side. Inside, 400 − 2 × 140 = 120px of width and 300 − 2 × 140 = 20px of height are left.

`scale:1 6` keeps the width and multiplies the height by 6, from the center of html. The hole becomes 120 × 120px. It goes from x = 140 to x = 260 and from y = 90 to y = 210. html itself goes from y = -750 to y = 1050, so its border covers all the rest of the canvas.

### 2. The white is the bare page

No box has a background. In the hole, the page itself shows, and it is white. I checked it in two ways: with `background:red` on html, the bow tie turns red. And when I put the page in a frame on a green background, the bow tie turns green.

### 3. Two p in the same place

The first p is closed by the second one. The `<style>` tag ends up inside the second p. It is not displayed, so it takes no room, and both p are empty.

An empty p has no height, but its borders do. `11q` is 10.39px, and Chrome makes it a border of 10px. The top and bottom borders touch: together they make a solid block, 20px high. The scale of html stretches it to 120px, like the hole.

The three values of `margin:-8-98-20` each have a job:

- body has a margin of 8px. The `-8` cancels it at the top, and p starts at the top of the hole;
- body is 120 − 2 × 8 = 104px wide. The `-98` on the sides give 104 + 2 × 98 = 300px;
- the `-20` at the bottom is the height of p. The second p moves up by that much, and lands on the first one.

On the canvas, both p go from x = 50 to x = 350 and from y = 90 to y = 210.

### 4. One polygon, two triangles

The polygon has six points. In p, the percentages count on 300px of width and 20px of height. All the heights are then multiplied by 6.

| | point | on the canvas |
| --- | --- | --- |
| 1 | `30%0` | (140, 90) |
| 2 | `70%0` | (260, 90) |
| 3 | `50%8q` | (200, 135.35) |
| 4 | `30%0` | (140, 90) |
| 5 | `30%5vw` | (140, 210) |
| 6 | `3%50%` | (59, 150) |

Points 1, 2 and 3 make the top triangle. Point 4 is point 1 again: the first triangle is closed. From there, points 5 and 6 make the left triangle, and the polygon closes by itself. The two triangles only touch at (140, 90), and nothing is painted between them.

### 5. Half a turn for the other two

`+p`, inside the rule of p, matches a p that comes right after another p: the second one. `scale:-1` flips it left to right and top to bottom, which is half a turn. It turns around its own center, (200, 150), which is also the center of the canvas.

So it stays in place. Its top triangle goes to the bottom, with its tip at y = 164.65, and its left triangle goes to the right, with its tip at x = 341.

On the target, I measure:

| | base | tip |
| --- | --- | --- |
| top triangle | y = 90, from x = 140 to 260 | (200, 135) |
| bottom triangle | y = 210, from x = 140 to 260 | (200, 165) |
| left triangle | x = 140, from y = 90 to 210 | (60, 150) |
| right triangle | x = 260, from y = 90 to 210 | (340, 150) |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Without the second `30%0` (150 characters), the outline goes straight from point 3 to point 5. The purple spills into the bow tie, only a thin white strip is left, and 7,382 pixels change.
- `scale:1 6` lets one border width do for both directions, and keeps the other values short. Without it, `border-width:90 140` on html, a border of `64q` on p, a margin of `-120` and `48q` and `30vw` in the polygon take 163 characters, and 82 pixels still change on the edges of the triangles.
- If I only remove `;scale:1 6` (145 characters), the hole and the triangles are 20px high, and 21,480 pixels change.
- The second p saves points. I also wrote the four triangles as a single polygon of 12 points, on a single p. It takes 177 characters, and 219 pixels still change on the edges.
- Without `+p{scale:-1}` (143 characters), the second p draws the same two triangles again, in the same place. 8,121 pixels change.
- `scale:-1` is five characters shorter than `rotate:180deg`, which gives the same picture in 160 characters.
- `+p` is nested in the rule of p. With `p+p{scale:-1` in a rule of its own at the end, the same picture takes 157 characters.
- Without the `-20` (152 characters), the second p ends up 72px lower than the first one, html gets taller, and 24,216 pixels change.
- With a top margin of `0` instead of `-8` (154 characters), both p move down by 48px, which is 6 × 8. 23,572 pixels change.
- `5vw` is 20px, the full height of p. It is one character shorter than `100%` or `20px`. `35vw` is also one shorter than `140px`, and `11q` one shorter than `10px`. Each of these gives the same picture in 156 characters.
- The minus signs separate the margins: `-8-98-20` needs no space and no unit. In quirks mode, the numbers are read as pixels. With `px`, the spaces have to come back, and the same picture takes 163 characters.
- No space after the `%` in the polygon. With them, the same picture takes 161 characters.
- No space before the `#` of the two borders. With them, the same picture takes 157 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 165 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 803 pixels differ from the target. All of them are less than 1px away from the slanted edges of the triangles. The horizontal and vertical edges are identical. The tips of the side triangles are at x = 59 and x = 341 in my render, and at x = 60 and x = 340 on the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 36,851 pixels change. Adding `px` is not enough: html is 288px high instead of 300px, the two p no longer line up with the hole, and 22,268 pixels change. The CSS Battle judge gives the official code a 100% match.
