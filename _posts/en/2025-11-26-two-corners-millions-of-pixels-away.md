---
title: "Two corners millions of pixels away: an arch over a road in 186 characters"
ref: 2025-11-26
permalink: /2025/11/26/two-corners-millions-of-pixels-away/
description: "How one gradient and two giant outlines, cut by a polygon with two very distant corners, draw the arch and the road of the November 26, 2025 CSS Battle target."
target: /assets/targets/2025-11-26.png
target_url: https://cssbattle.dev/play/GSB0VAgRom9AAxiI2x5i
colors: ["#62306d", "#fff"]
player: gunnar
chars: 186
score: 667.94
match: 100
code: |
  <p><p><style>*+*{background:radial-gradient(1q at bottom,#62306D 5ch,#FFF 0 35vw,#62306D)0-7em/100%94%;scale:-1 1}p{outline:9in solid#FFF;clip-path:polygon(81%171q,1e8%0,92%193q,7e6%1e8q
---

The November 26 target shows a white arch on a dark purple background, with a small purple half disc in it. Below, a purple road gets wider toward the bottom, with a bent white line on each side. Gunnar Bittersmann draws the arch with a gradient on body. The lines are the outlines of two empty p, so big that they cover the canvas. A polygon cuts each one down to a bent line, and two of its four corners are millions of pixels away.

Use **Teaching colors** to tell the two p apart, and **Wide view** to see the next tile of the gradient, below the canvas.

{% include animations/2025-11-26.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                            /* two empty boxes, 384 × 0px */
<style>
*+* {                             /* body and the second p */
  background:
    radial-gradient(1q at bottom, /* a circle, centered at the bottom */
      #62306D 5ch,                /* purple up to 40px in my Chrome */
      #FFF 0 35vw,                /* white up to 140px */
      #62306D)                    /* purple again, hard edge */
    0 -7em /                      /* 112px up */
    100% 94%;                     /* a tile of 400 × 282px */
  scale: -1 1                     /* a mirror, left to right */
}
p {                               /* both p */
  outline: 9in solid#FFF;         /* 864px of white on every side */
  clip-path: polygon(             /* keeps one bent line */
    81% 171q,                     /* near corner */
    1e8% 0,                       /* far to the right */
    92% 193q,                     /* near corner */
    7e6% 1e8q                     /* far away, down and to the right */
```

## How it works

### 1. Two rules, three boxes

The browser adds html, head and body. The two p are in body, and the `<style>` tag ends up inside the second p. head and style are not displayed.

`*+*` matches any element that comes right after a sibling. Here, that is body, which comes after head, and the second p, which comes after the first one. The first p only gets the `p` rule.

The page has no doctype, so it is in quirks mode. There, body fills the height of the window, and the top margin of the first p is ignored. Both p are empty. They are 384px wide and 0px high, in the same place: x = 8, y = 8.

### 2. A gradient with hard edges

html has no background, so the one of body goes to the whole canvas. The size `100% 94%` is then counted on the 400 × 300px of the page: a tile of 400 × 282px.

`at bottom` puts the center of the circle in the middle of the bottom edge of the tile. The circle itself has a radius of `1q`, less than 1px, but its color stops go further:

- `#62306D 5ch`: purple up to 40px. `5ch` is five times the width of a 0, 8px in my Chrome.
- `#FFF 0 35vw`: white up to 35% of 400, so 140px. A stop cannot be before the previous one, so the 0 becomes 40px, and the edge is hard.
- `#62306D`: the last stop has no position. By default, it is the radius of the circle, `1q`. That is before 140px, so it is moved to 140px. The edge is hard here too.

### 3. The tile cuts the circle in half

The font size is 16px, so `-7em` moves the tile up by 112px. Its bottom is now at 282 − 112 = 170. The center of the circle is on that line. Only the top half of the circle is in the tile: that is the arch, with the half disc in it.

The background repeats. The next tile goes from y = 170 to y = 452, and its own arch starts at 452 − 140 = 312, below the canvas. In the canvas, this tile is all purple.

### 4. 864px of white

`9in` is 9 × 96 = 864px. The outline goes 864px past the box on every side, so a p of 0px high paints the whole canvas white. The second p also has the gradient, but there is nothing to see: its box has no height.

### 5. A polygon with two far corners

`clip-path` cuts the outline too. The percentages are counted on the box of the p: 384px for x. From the corner of the box, at (8, 8), the two near corners of the polygon are at:

- 8 + 81% × 384 = 319.04 and 8 + 171q = 169.57;
- 8 + 92% × 384 = 361.28 and 8 + 193q = 190.36.

`q` is a quarter of a millimeter, 0.945px. The two other corners are far away:

- `1e8% 0` is so far to the right that the two edges that go there look horizontal. They make the horizontal arm, 20.8px thick.
- `7e6% 1e8q` is far down and to the right. The two edges that go there look parallel. They make the slanted arm, 20px thick.

The slanted arm moves right by 0.8px for each pixel down. On paper, it should not. `7e6%` is 26,880,000px and `1e8q` is about 94,488,000px, which makes 0.28px. My Chrome behaves as if the second number stopped at 33,554,432px, which gives 0.8:

- with `33554432px` or `1e9q` in place of `1e8q`, no pixel changes;
- with `3.3e7px`, just below, 558 pixels change;
- with both numbers a thousand times smaller, `7e3%1e5q`, the slanted lines are much steeper, and 9,406 pixels change.

### 6. Flipped once, flipped twice

`scale:-1 1` is a mirror, left to right. body and the two p all have their center at x = 200.

- body is flipped, and the two p in it go along. The first p moves to the left.
- The second p also has its own `scale`. It is flipped twice, so it stays on the right.

The background of body is painted on the canvas, and it is not flipped. I checked with the center of the circle moved to 30%: the arch is in the same place with and without the `scale`.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| arch | 60 to 340 | 30 to 170 | radius of 140px |
| half disc | 160 to 240 | 130 to 170 | radius of 40px |
| horizontal arms | from each side of the canvas | 170 to 190 | 20px thick |
| slanted arms | from x = 80 and x = 320 to the sides | 170 to 270 | 20px thick |

The road is 240px wide at y = 170, and it takes the full width of the canvas from y = 270.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `*+*` is one character shorter than `body`, and it flips the second p too. With `body` (187 characters), both lines are on the left, and 3,607 pixels change.
- With `body,p+p` in place of `*+*`, the same picture takes 191 characters.
- With `*` (184 characters), html gets the gradient and the mirror too. body then paints its own gradient, the arch is 7px higher, both lines are on the left, and 8,211 pixels change.
- Without the `scale` (175 characters), both lines are on the right, and 3,607 pixels change.
- `scale:-1 1` is shorter than a half turn around the vertical axis. With `rotate:y.5turn`, the same picture takes 190 characters.
- `1q` is shorter than `circle`, and it lets the last stop go without a position. With `circle` (190 characters), the white fades slowly to purple, and 83,200 pixels change. With `circle` and a `0` on the last stop, the same picture takes 192 characters.
- `5ch` is one character shorter than `40px`, and `35vw` one shorter than `140px`. Each of these gives the same picture in 187 characters.
- `-7em` is two characters shorter than `-112px`, and `94%` two shorter than `282px`. Each of these gives the same picture in 188 characters.
- The outline is shorter than a shadow. With `box-shadow:0 0 0 9in#FFF`, the same picture takes 189 characters.
- `9in` has only three characters. With `1in`, just as long, the outline stops at y = 104, above the polygon. No line is left, and 6,614 pixels change.
- One far corner does the work of two. With `9in 171q,9in 193q` in place of `1e8%0`, the code takes 198 characters.
- `171q` and `193q` are each one character shorter than `162px` and `182px`. Those two values put the horizontal edges right at y = 170 and y = 190, in 188 characters, and 698 pixels change.
- No space after a `%`, and none before the `#` of the outline. With a single one of these spaces, the same picture takes 187 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 196 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 999 pixels differ from the target. All of them are on the edges of the shapes, less than 1px away:

- 288 on the curves of the arch and of the half disc;
- 202 on the rows y = 169 and y = 190, because the horizontal arms go from 169.57 to 190.36 instead of 170 to 190;
- 509 on the edges of the slanted arms.

The page must have no doctype. With one, body has no height and html is only 16px high. The tile is then 15px high, it repeats all over the canvas, and 52,040 pixels change. The CSS Battle judge gives the official code a 100% match.
