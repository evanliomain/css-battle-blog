---
title: "Two paragraphs on one point: four tilted squares in 130 characters"
ref: 2025-12-26
permalink: /2025/12/26/two-paragraphs-on-one-point/
description: "How two empty paragraphs on the same point, two shadows each and a mirror become the four tilted squares of the December 26, 2025 CSS Battle target."
target: /assets/targets/2025-12-26.png
target_url: https://cssbattle.dev/play/xUfql84OBialk8b35bUv
colors: ["#a82973", "#eec8ea"]
player: selenit
chars: 130
score: 715.87
match: 100
code: |
  <p><dl><p><style>p{margin:192;box-shadow:5q -42q 0 32q,-93q 25px 0 32q;rotate:80deg;color:EEC8EA}*+*{background:#A82973;scale:-1 1
---

The December 26 target shows four pale pink squares on a fuchsia background, in two rows of two. Each one is tilted by 10 degrees, and the right side is the mirror image of the left side. Ilya Streltsyn puts two empty paragraphs on the same point. Each one draws two squares with its shadows, and a mirror separates the two pairs.

Use **Teaching colors** to see which paragraph draws which squares.

{% include animations/2025-12-26.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* first p, in body */
<dl>                            /* closes the first p */
<p>                             /* second p, in dl */
<style>
p {
  margin: 192;                  /* both p on the point (200, 192) */
  box-shadow:
    5q -42q 0 32q,              /* one square */
    -93q 25px 0 32q;            /* the other square */
  rotate: 80deg;                /* the p and its shadows */
  color: EEC8EA;                /* the color of the shadows */
}
* + * {                         /* body and dl */
  background: #A82973;
  scale: -1 1;                  /* a horizontal mirror */
```

## How it works

### 1. One p in body, one p in dl

A `<dl>` cannot be inside a paragraph, so it closes the first p. The second p is then opened inside dl, and the `<style>` ends up inside it. The page is:

- body
  - first p
  - dl
    - second p

### 2. Two boxes on the same point

Both p are empty: they measure 0 × 0px.

On the left, the 8px margin that body has by default and the 192px of the p add up: 8 + 192 = 200, the middle of the canvas.

At the top, the margins do not add up. They merge, and only the largest one counts: 192px. dl has no height, and the margins of the first p merge with those of the second one too. So I measure both p at the same place: x = 200, y = 192.

### 3. A shadow without a box

The shadow of a 0 × 0px box has no size either. The fourth value, the spread, makes it grow by 32q on every side. `1q` is a quarter of a millimeter, 0.945px, so `32q` is 30.24px and each shadow is a square of 60.47px. The blur is 0, so the edges are sharp.

The first two values move the center of each square away from the point:

| shadow | right | down |
| --- | --- | --- |
| `5q -42q` | 4.72px | -39.69px |
| `-93q 25px` | -87.87px | 25px |

No color is written in the shadows. They take the color of the text, `EEC8EA`.

### 4. The rotation

`rotate:80deg` turns each p around its center, which is the point (200, 192). The shadows turn with it. This gives a center at (239.90, 189.76) for the first square, and at (160.12, 109.80) for the second one.

The squares turn by 80° too. A square looks the same after a quarter turn, so 80° looks like 80 − 90 = −10°: a tilt of 10° to the left.

### 5. The mirrors

`*+*` matches any element that comes right after another one, in the same parent. Here, that is body, which comes after head, and dl, which comes after the first p. Both get `scale:-1 1`, a horizontal mirror.

body and dl go from x = 8 to x = 392. Their middle is x = 200, on the same vertical line as the point. So a mirror leaves the point in place, and only flips the squares around it.

- The first p is only inside body. It is flipped once, and its squares lean to the right.
- The second p is inside dl, and dl is inside body. It is flipped twice, so it is back the right way round, and its squares lean to the left.

| | center of the squares | tilt |
| --- | --- | --- |
| second p | (160.12, 109.80) and (239.90, 189.76) | −10° |
| first p | (239.88, 109.80) and (160.10, 189.76) | 10° |

On the target, I measure four squares of 60px, tilted by 10°, with centers at x = 159.7 and 239.7, and at y = 109.7 and 189.7.

### 6. The background

html has no background, so the one of body covers the whole canvas. dl gets the same background, but its height is 0: it paints nothing.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule draws the four squares. Without the mirrors (119 characters), the two p draw the same two squares, and 8,094 pixels change.
- `*+*` puts the background and the mirror in the same rule. With `body,dl`, the same picture takes 134 characters. With the mirror on dl only, `*+*{background:#A82973}dl{scale:-1 1`, the code takes 133 characters: the two p swap places, and 504 pixels change, by 11 levels out of 255 at most.
- `<dl>` is a short tag with no margin or padding on the left. `<div>` gives the same picture in 131 characters. `<ul>` is as short as `<dl>`, but it has a padding of 40px on the left: the second p moves 40px to the right, and 9,462 pixels change.
- Without `<dl>` (126 characters), the second p is itself the element after the first one. It is flipped before its own rotation, not after. Its squares land elsewhere, and 11,319 pixels change.
- `margin:192` gives both the horizontal and the vertical position, with a single number.
- `80deg` is one character shorter than `-10deg`. With `-10deg`, the offsets become `42q 5q` and `-25px -93q`, and the same picture takes 131 characters.
- The color is written once, in `color`. With `#EEC8EA` at the end of each shadow instead, the same picture takes 131 characters.
- `EEC8EA` has no `#`: quirks mode accepts it in `color`. With the `#`, the same picture takes 131 characters.
- With both colors in the tag, `<body bgcolor=A82973 text=EEC8EA>`, the same picture takes 131 characters.
- `q` is one character shorter than `px`. With `5px -40px 0 30px,-88px 25px 0 30px`, the code takes 135 characters, and 1,295 pixels change along the edges of the squares.
- `margin:192` has no unit: quirks mode reads it as pixels. With `px`, the same picture takes 132 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 139 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,086 pixels differ from the target. All of them are less than 1px away from the edge of a square.

The page is 484px high, so it can be scrolled. My render hides the scrollbar. With a scrollbar of 15px, the window is only 385px wide, and its middle moves. The squares of the first p land 15px further left, and 9,024 pixels change.

The page must have no doctype. With one, the margin and the color are ignored: the p are 384px wide, their shadows are black, and 39,122 pixels change. With `192px` and `#EEC8EA` as well, 420 pixels still change, by 24 levels at most. The CSS Battle judge gives the official code a 100% match.
