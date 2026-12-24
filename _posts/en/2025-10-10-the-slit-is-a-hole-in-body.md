---
title: "The slit is a hole in body: a dome on its base in 149 characters"
ref: 2025-10-10
permalink: /2025/10/10/the-slit-is-a-hole-in-body/
description: "How the borders of html, body and an empty h6 draw the dome, the slit, the base and the dot of the October 10, 2025 CSS Battle target."
target: /assets/targets/2025-10-10.png
target_url: https://cssbattle.dev/play/PzmEXsY1eugUMixsItto
colors: ["#d27644", "#000000", "#fef6e2"]
player: emohdaziz
chars: 149
score: 696.67
match: 100
code: |
  <h6><stYle>*{border:2ch solid;margin:270 110;*{border-radius:2in}+*{background:#d27644;margin:-196-1;border-width:150 15;*{color:fef6e2;margin:-90 50
---

The October 10 target shows a black shape on a burnt orange background: a dome with a small cream disc in it, an orange slit below, and a wider base at the bottom of the canvas. Mohamed Ali draws everything with borders. Three empty boxes, html, body and h6, start from the same border. body is see-through between its borders, and this opening makes the slit.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see how far body goes below the canvas.

{% include animations/2025-10-10.html lang=page.lang %}

## The code, spaced out

```css
<h6>                            /* body > h6, empty */
<stYle>
* {                             /* html, body, h6 */
  border: 2ch solid;            /* 16px, but 10px on h6 */
  margin: 270 110;              /* html: 180 × 32px, the base */
  * {                           /* body and h6, not html */
    border-radius: 2in          /* 192px, reduced to fit */
  }
  + * {                         /* body, the sibling after head */
    background: #d27644;        /* goes to the canvas */
    margin: -196-1;             /* 150 × 392px, sticks out of html */
    border-width: 150 15;       /* dome 150px high, posts 15px wide */
    * {                         /* h6 */
      color: fef6e2;            /* the color of its border */
      margin: -90 50            /* 20px wide, moved up into the dome */
```

## How it works

### 1. Three boxes, picked by nesting

The browser adds html, head and body. The `<stYle>` tag ends up inside h6. head and style are not displayed, so three boxes are left, one inside the other: html, body and h6.

- The first `*` matches everything.
- `*` inside it means "an element inside another one". html is left out, so it keeps its square corners.
- `+*` means "an element right after another one". body comes after head, and it is the only displayed box in this case.
- The last `*` is inside body: this is h6.

| | x | y | size |
| --- | --- | --- | --- |
| html | 110 to 290 | 270 to 302 | 180 × 32px |
| body | 125 to 275 | 90 to 482 | 150 × 392px |
| h6 | 190 to 210 | 150 to 170 | 20 × 20px |

### 2. html is the base

110px on each side leave 400 − 2 × 110 = 180px. For the height, the two margins of 270px are more than the 300px of the canvas. Nothing is left for the content, and html is only made of its borders: 16px at the top and 16px at the bottom. They touch, and they make a black slab, 32px high. The canvas shows its first 30px.

The border has no color of its own. It takes the color of the text, black by default.

### 3. body is the dome

The inside of html is 180 − 2 × 16 = 148px wide and 0px high. The negative margins make body bigger than that: 148 + 2 × 1 = 150px wide, and 2 × 196 = 392px high. body starts at 270 + 16 − 196 = 90px.

`border-width:150 15` gives 150px to the top and bottom borders, and 15px to the sides. The top border goes from y = 90 to y = 240. The bottom border starts at y = 332, out of the canvas.

`2in` is 192px. Two corners of 192px do not fit in a width of 150px, so Chrome reduces them to 150 ÷ 2 = 75px. The top of body is a half circle.

### 4. The slit is an opening

Between the borders of body, there is an opening of 120 × 92px, from y = 240 to y = 332. body has a background, but html has none. In this case, the background of body goes to the whole canvas, and body does not paint it in its own box. The opening is see-through:

- from y = 240 to y = 270, the canvas shows: this is the slit;
- from y = 270 on, the borders of html show: this is the middle of the base.

On each side of the slit, the 15px borders of body join the dome and the base.

### 5. h6 is the dot

h6 is empty, so only its border is left. Its font is smaller: 10.72px instead of 16px. In my Chrome, two zeros of this font are 10.72px wide, and the border is painted 10px thick. On html, `2ch` is 16px.

The opening of body is 120px wide. With 50px on each side, 20px are left: just the two borders. h6 is a square of 20px, and `border-radius` makes it a disc. Its margin of -90px moves it from y = 240 to y = 150, over the top border of body.

`color` gives its color to the border. There is no `#`: the page has no doctype, so it is in quirks mode, where `color` accepts `fef6e2`.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| dome | 125 to 275 | 90 to 240 |
| dot | 190 to 210 | 150 to 170 |
| slit | 140 to 260 | 240 to 270 |
| base | 110 to 290 | 270 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `2ch` gives two thicknesses, thanks to the font of h6. With `16px`, the dot is 32px wide, and 643 pixels change. With a `<p>`, whose font is not smaller, the same 643 pixels change.
- With a `<p>` and a border of its own for the dot, `border:11q solid#fef6e2`, the same picture takes 159 characters.
- `color` is enough to paint the dot, because the border takes the color of the text. With `border-color:fef6e2`, the same picture takes 156 characters. With `color:#fef6e2`, it takes 150.
- The `#` of the background has to stay. Without it (148 characters), the background is lost, the canvas is white, and 93,772 pixels change.
- The background has to be on body and not on html. Moved to the first rule (149 characters too), it also fills the opening of body, and it hides the middle of the base: 3,600 pixels change.
- The rule of `border-radius` leaves html out. With the radius in the first rule (147 characters), the two top corners of the base are round, and 236 pixels change.
- `2in` is one character shorter than `75px`, for the same picture. With `50%`, the corners also follow the 392px of the height: the dome becomes an ellipse, and 5,487 pixels change.
- `+*` is two characters shorter than `body`, for the same picture.
- `-196-1` needs no space: the minus sign starts a new number. With a space, the same picture takes 150 characters.
- That `-1` makes body 150px wide. With `-196 0` (149 characters too), body is 148px wide, and 721 pixels change.
- The rules are nested. With four rules side by side, `*{`, `* *{`, `*+*{` and `h6{`, the same picture takes 153 characters.
- The margins and the border widths have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 166 characters.
- Nothing is closed at the end. With `}}}}</style>` added, the same picture takes 161 characters.

## If you try it at home

In my Chrome (version 159 at the time of writing), 342 pixels differ from the target. They are all on the curves, 271 on the dome and 71 on the dot, less than 1px from the edge. The straight edges of the slit and of the base are identical.

The page must not have a doctype. With one, the margins and the border widths without a unit are ignored, and 53,750 pixels change. Adding `px` and the `#` of the cream is not enough: body is only 300px high, its opening closes, and the slit disappears (3,807 pixels change). With `height:92px` on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.
