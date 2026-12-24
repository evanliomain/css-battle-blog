---
title: "The next ring starts from the middle: two sliders in 156 characters"
ref: 2025-10-13
permalink: /2025/10/13/the-next-ring-starts-from-the-middle/
description: "How the side borders of html make two stems, and one nested rule makes the two rings of the October 13, 2025 CSS Battle target."
target: /assets/targets/2025-10-13.png
target_url: https://cssbattle.dev/play/ubljsaQJpxYXhX0KqGrq
colors: ["#4a9a86", "#fae29e"]
player: h_blierzt
chars: 156
score: 690.43
match: 100
code: |
  <p><stylE>*{border:solid 32q#FAE29E;margin:30 100;background:#4A9A86}&{border-width:0 40;*{border-radius:2in;margin:83%80 20-80;padding:30;*{margin:-140 100
---

The October 13 target looks like two sliders. On a green background, two pale yellow stems stand side by side, and each one is crossed by a ring. The ring is low on the left stem, and high on the right one. H_Bliertz draws the two stems with the side borders of html. body and p share one rule, which makes the two rings. The padding leaves no room inside body, so p starts from its middle.

Use **Teaching colors** to tell the three boxes apart, and to see the parts of the stems that the rings hide.

{% include animations/2025-10-13.html lang=page.lang %}

## The code, spaced out

```css
<p>                            /* body > p, empty: the second ring */
<stylE>
* {                            /* html, body and p */
  border: solid 32q#FAE29E;    /* 30px */
  margin: 30 100;              /* html: 200 × 240px */
  background: #4A9A86
}
& {                            /* html */
  border-width: 0 40;          /* only the sides: the two stems */
  * {                          /* body and p */
    border-radius: 2in;        /* reduced to 60px: a circle */
    margin: 83%80 20 -80;      /* body: over the left stem */
    padding: 30;               /* no room left inside */
    * {                        /* p */
      margin: -140 100         /* over the right stem, higher */
```

## How it works

### 1. Three boxes, three levels

The browser adds html, head and body. The `<stylE>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

- `*` matches the three of them;
- `&`, outside any other rule, matches html;
- the `*` inside `&{…}` matches everything that is inside html, so body and p;
- the last `*`, one level deeper, only matches p.

| | x | y | size |
| --- | --- | --- | --- |
| html | 100 to 300 | 30 to 270 | 200 × 240px |
| body | 60 to 180 | 129.6 to 250 | 120 × 120.4px |
| p | 220 to 340 | 49.6 to 169.6 | 120 × 120px |

Neither `*` nor `&` adds any weight to a rule here. When two rules set the same thing, the last one written wins. With the `*` rule moved to the end, it wins everywhere: html gets its four borders back, the rings get the wrong margins, and 35,211 pixels change.

### 2. html makes the stems

100px on each side leave 400 − 2 × 100 = 200px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 30 = 240px.

`border-width:0 40` removes the top and bottom borders, and makes the side ones 40px wide. These are the two stems, with 200 − 2 × 40 = 120px between them.

### 3. body goes to the left stem

`32q` is 30.24px, and Chrome makes a border of 30px out of it. body keeps this border on its four sides.

Its margins are `83%80 20-80`: top, right, bottom, left.

- On the sides, 80 and -80 cancel out: body stays 120px wide, but it moves 80px to the left. It goes from x = 60 to x = 180, and the left stem is right in its middle.
- At the top, a percentage in a margin is counted on the width of the parent. Here this is the 120px between the stems: 83% makes 99.6px. body starts at 30 + 99.6 = 129.6, and Chrome paints it from y = 130.
- At the bottom, 20px. In quirks mode, body fills html too, minus its margins: 240 − 99.6 − 20 = 120.4px. So it is almost a square.

`2in` is 192px. Two corners would need twice that on a side of 120px, so the browser reduces the radius to 60px, half the width. The square becomes a ring, with a hole of 60px.

### 4. No room left inside

`padding:30` does not change the size of body, which is set by its margins. But it fills the hole: 120 − 2 × 30 − 2 × 30 = 0px. The content of body is only a point, at (120, 189.6), in the middle of the ring.

p starts from that point, and gets the same rule as body. It has no room for content either, so its size only comes from its borders and its padding: 2 × 30 + 2 × 30 = 120px. This is a second ring, the same size as the first.

### 5. 100px right, 140px up

p has its own margin, `-140 100`. It goes 100px to the right, from x = 120 to x = 220. The right stem is in its middle too. It also goes 140px up, from y = 189.6 to y = 49.6, painted at 50. The second ring is 80px higher than the first one.

The two other sides follow for free. `margin:-140 0 0 100` gives the same picture.

### 6. The holes hide the stems

The three boxes have the same background. The one of html goes to the whole canvas. body and p are painted after the stems, and their backgrounds hide them in the two holes. With a see-through body and a see-through p, the stems go through the rings, and 4,488 pixels change, half of them in each ring.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left stem | 100 to 140 | 30 to 270 |
| right stem | 260 to 300 | 30 to 270 |
| left ring | 60 to 180 | 130 to 250 |
| hole of the left ring | 90 to 150 | 160 to 220 |
| right ring | 220 to 340 | 50 to 170 |
| hole of the right ring | 250 to 310 | 80 to 140 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule makes the two rings. The second one only costs `<p>` and `;*{margin:-140 100`: without them, the code takes 135 characters, and 8,412 pixels change.
- The border is written once for the three boxes, with the thickness of the rings in it. With `border:solid#FAE29E` on `*` and `border-width:30` in the rule of the rings, the same picture takes 168 characters.
- Without `border-width:0 40` (138 characters), html keeps 30px on its four sides. The stems get thinner, the top border shows, and 32,227 pixels change.
- `padding:30` does two jobs: it sizes p, and it brings its starting point to the middle of body. Without it (145 characters), p is a disc of 60px that starts at (190, 19.6), and 11,126 pixels change. With `width:60;height:60` in its place (164 characters), p is a ring of the right size, but 30px too far to the left and 30px too high. 11,329 pixels change.
- `83%80` is one character shorter than `100 80`, because no space is needed after a `%`. The same picture takes 157 characters with `100 80`.
- The 20 at the bottom makes body as high as it is wide. With 0 (155 characters), it is 140.4px high, and 3,034 pixels change.
- Without the last -80 (153 characters), the left margin is 80px, like the right one. body goes to the right stem, p follows and leaves the canvas on the right, and 24,580 pixels change.
- `margin:-140 100` is enough for p. With `-140` alone (152 characters), the side margins are negative too: p is 280px wide, and 20,380 pixels change.
- `2in` is one character shorter than `60px`, and the browser brings it back to 60px. The same picture takes 157 characters with `60px`.
- The rules are nested. With the last two written after the others, as `}* *{` and `}p{`, the same picture takes 158 characters.
- The margins, the padding and the thickness of the stems have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 175 characters.
- No space before the `#` of the border, and none before the minus sign in `20-80`. Each of these spaces would take the code to 157 characters, for the same picture.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 167 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 970 pixels differ from the target, 485 in each ring. All of them are on the round edges of the rings, less than 1px away from the curve. The stems are identical.

The page must have no doctype. With one, the values without a unit are ignored, and 65,362 pixels change. With a doctype and `px` everywhere, the picture is the same as mine. The CSS Battle judge gives the official code a 100% match.
