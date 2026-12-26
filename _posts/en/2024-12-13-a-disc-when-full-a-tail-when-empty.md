---
title: "A disc when full, a tail when empty: a letter Q in 154 characters"
ref: 2024-12-13
permalink: /2024/12/13/a-disc-when-full-a-tail-when-empty/
description: "How one rule draws the disc and the tail of the letter Q, and how two periods set the height of its hole, in the December 13, 2024 CSS Battle target."
target: /assets/targets/2024-12-13.png
target_url: https://cssbattle.dev/play/TEBkDcjuz3dKf283AtMs
colors: ["#61a74e", "#fade8b"]
player: selenit
chars: 154
score: 692.17
match: 100
code: |
  <dt>.</p>.<style>*{background:#61A74E;border-radius:7pc 7em;+*,p{background:#FADE8B;margin:30 110 90;padding:30 70;p{margin:118-70-94;rotate:30deg;font:0'
---

The December 13 target shows a pale yellow letter Q on a green background: a disc with an upright green pill in it, and a wide tail that goes down to the right. Ilya Streltsyn gives the same yellow and the same padding to body and to an empty paragraph. body has something in it, so it is 180px high: this is the disc. The paragraph has nothing in it, so it is only 60px high: this is the tail. The pill is a `<dt>`, and two typed periods set its height.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2024-12-13.html lang=page.lang %}

## The code, spaced out

```css
<dt>                            /* the hole, in body */
  .                             /* a first line of text */
  </p>                          /* an empty p: the tail */
  .                             /* a second line of text */
<style>
* {                             /* every element */
  background: #61A74E;          /* green: the canvas and dt */
  border-radius: 7pc 7em;       /* 112px everywhere, except on p */
  + *, p {                      /* body and p */
    background: #FADE8B;        /* yellow */
    margin: 30 110 90;          /* body: 180 × 180px */
    padding: 30 70;             /* p: 180 × 60px */
    p {                         /* p only */
      margin: 118-70-94;        /* 118px down, then 94px back up */
      rotate: 30deg;
      font: 0'                  /* 7em is now 0 */
```

## How it works

### 1. Three boxes to paint

`<dt>` opens body. A `</p>` with no open paragraph is not ignored: the browser makes an empty paragraph out of it, already closed. So dt holds a period, the empty p, a second period, then the `<style>` tag. head and style are not displayed.

The three rules are nested:

- `*` matches every element;
- `+*` matches an element that comes right after another one: body, after head;
- `p`, written next to it, matches the paragraph;
- the last `p` matches a paragraph inside one of these: ours, inside body.

| | html | body | dt | p |
| --- | --- | --- | --- | --- |
| background | green | yellow | green | yellow |
| margin | 0 | `30 110 90` | 0 | `118-70-94` |
| padding | 0 | `30 70` | 0 | `30 70` |
| font size | 16px | 16px | 16px | 0 |

The green of html goes to the whole canvas, so its round corners don't show.

### 2. body is the disc

The page has no doctype, so it is in quirks mode. There, a length without a unit is read in pixels, and body fills the height of the window, minus its margins. Its width is 400 − 2 × 110 = 180px, and its height is 300 − 30 − 90 = 180px, padding included.

`7pc` is 7 × 16 = 112px. With a 16px font, `7em` is 112px too. Two corners of 112px don't fit on a side of 180px, so the browser reduces them all to 90px. The square becomes a disc, centered on (200, 120).

The padding leaves 40 × 120px in the middle. This is the place of dt.

### 3. p is the tail

p is in dt, which is 40px wide. Its side margins of -70px make it 40 + 2 × 70 = 180px wide, as much as body. Its padding is the same too, but it has no content. Only 30px at the top and 30px at the bottom are left: a bar of 180 × 60px.

`font:0'` sets its font size to 0. The quote opens a font name that stays empty, because `font` needs one. So `7em` is 7 × 0 = 0, and the two values of `border-radius` are no longer the same:

| corner | value | on p |
| --- | --- | --- |
| top left, bottom right | `7pc` | 112px, reduced to 60px |
| top right, bottom left | `7em` | 0: a square corner |

60px is the height of the bar: each rounded corner takes a whole side.

### 4. Two periods for the hole

dt has no height in the code. It gets it from its content. In my Chrome, a line of text is 18px high.

- The first period makes a line, from y = 60 to y = 78.
- The 118px margin puts p at 78 + 118 = 196. It ends at y = 256.
- The bottom margin is -94px. What comes next goes up to 256 − 94 = 162.
- The second period makes a line there, from y = 162 to y = 180.

dt stops at the end of this line. It is 120px high, just the space left in body. Its corners are reduced to 20px, half its width: this is the pill. p sticks out of dt at the bottom, but it doesn't count in its height any more.

Without the first period, the margin of p goes through the top of dt and pushes it down. I measure a dt of 0px, at y = 178: no more hole. Without the second one, the negative margin goes out through the bottom of dt, which goes down to y = 256.

### 5. The tail tilts

`rotate:30deg` turns p around its center, (200, 226). The two square corners become the two tips of the tail. They land at (107, 207) and (293, 245). The rounded corner at the bottom right gives the lowest point, at y = 275.

p is painted over body, in the same yellow. No line shows between the disc and the tail.

### 6. Against the target

| | x | y |
| --- | --- | --- |
| the whole letter | 107 to 293 | 30 to 275 |
| disc | 110 to 290 | starts at 30 |
| pill | 180 to 220 | 60 to 180 |

I measure these numbers on the target, and the same ones on my render.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule dresses body and p. Without `,p` (152 characters), p has no padding and no height. The tail is gone, the pill is only 60px high, and 10,436 pixels change.
- `</p>` makes a paragraph that is already closed, in 4 characters. With `<p></p>`, the same picture takes 157 characters. With `<p>` (153 characters), the second period falls inside p, where the text has no size. The pill then goes down to the tail, and 697 pixels change.
- The two periods count. Without the first one (153 characters), 9,503 pixels change. Without the second one (153 characters too), 697.
- `7pc 7em` gives two shapes with one declaration. With `7em` in its place, and `border-radius:5pc 0` in place of the font, the same picture takes 162 characters.
- With `7em` alone (150 characters), the four corners of p are square, and 1,390 pixels change. With `7pc` alone (150 characters too), they are all round, and 1,407 pixels change.
- The order matters. With `7em 7pc` (154 characters too), the two other corners of p are rounded, and 2,347 pixels change.
- `7pc` is two characters shorter than `112px`, which gives the same picture in 156 characters.
- `font:0'` is shorter than `font-size:0`, which gives the same picture in 158 characters. The quote is needed: without it (153 characters), the declaration is ignored, and 1,407 pixels change. With a name, `font:0 a`, the same picture takes 155 characters.
- The 90 of the margin makes body square. With `30 110` (151 characters), body is 240px high, the disc is stretched, and 4,838 pixels change.
- `rotate:30deg;` costs 13 characters. Without it (141 characters), the tail stays flat, and 6,049 pixels change.
- The rules are nested. With `*{`, `*+*,p{` and `p{` one after the other, the same picture takes 155 characters. With `body` in place of `+*`, it takes 156.
- A minus sign is enough to start a new number. With spaces in `118 -70 -94`, the same picture takes 156 characters.
- The margins and the padding have no unit. With `px`, the same picture takes 172 characters: the spaces are then needed too.
- Nothing is closed at the end. With `'}}}</style>` added, the same picture takes 166 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,154 pixels differ from the target.

- The two periods show: two tiny black marks on the left, near the two ends of the pill. The target doesn't have them. When I make the text transparent, 16 pixels change.
- 1,140 pixels still differ then. All of them are less than 1px away from an edge of the disc, of the pill or of the tail, where Chrome doesn't mix yellow and green like the target does.

With two no-break spaces in place of the periods (154 characters too), the marks are gone, and nothing else changes.

The default font counts, because of the lines and of the `em`. With Arial, still at 16px, a line is 18px high too: only the two marks change, by 14 pixels. With a 20px Arial, 4,647 pixels change.

The page must have no doctype. With one, the sizes without a unit are ignored, and 29,264 pixels change. With `px` everywhere, the doctype no longer changes anything. The CSS Battle judge gives the official code a 100% match.
