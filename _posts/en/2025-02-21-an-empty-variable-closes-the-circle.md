---
title: "An empty variable closes the circle: a notched arch in 150 characters"
ref: 2025-02-21
permalink: /2025/02/21/an-empty-variable-closes-the-circle/
description: "How two boxes share one border-radius, and an empty CSS variable turns the second one into a disc, in the February 21, 2025 CSS Battle target."
target: /assets/targets/2025-02-21.png
target_url: https://cssbattle.dev/play/NmM5ZSMfY4Hmx5G9ClQ3
colors: ["#183539", "#ebe77e"]
player: levito
chars: 150
score: 695.76
match: 100
code: |
   <style>&{margin:15 150;border:solid#EBE77E;border-width:90 50 165 0}*{*{--r:;margin:90 25-125-25}background:#183539;border-radius:9in 9in var(--r,0 0
---

The February 21 target shows a tall pale yellow shape on a very dark teal background. Its top is round. A thin horizontal slot and, lower down, a half disc are cut into its left edge. Veit Lehmann draws the yellow shape and the slot with the borders of html, and the half disc with body. Both boxes get the same `border-radius`, but an empty variable makes html an arch and body a full disc.

Use **Teaching colors** to tell the two boxes apart, and **Wide view** to see what happens without the invisible character at the start of the code.

{% include animations/2025-02-21.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                          /* text, so body is not empty */
<style>
& {                             /* html */
  margin: 15 150;               /* 100 × 270px */
  border: solid#EBE77E;
  border-width: 90 50 165 0     /* no border on the left */
}
* {                             /* html and body */
  * {                           /* body */
    --r:;                       /* the variable exists, and it is empty */
    margin: 90 25-125-25        /* 50 × 50px, lower and to the left */
  }
  background: #183539;
  border-radius: 9in 9in var(--r,0 0
```

## How it works

### 1. The slot is the inside of html

The no-break space at the start is text, so the browser opens body right away. The `<style>` tag ends up in body, after the space. head and style are not displayed. Two boxes are left: html, and body inside it.

`&`, outside any other rule, matches html. Its margins leave 400 − 2 × 150 = 100px of width. The page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins: 300 − 2 × 15 = 270px.

`border-width:90 50 165 0` goes top, right, bottom, left. The yellow is all border. What it leaves in the middle is 100 − 50 = 50px wide and 270 − 90 − 165 = 15px high. This is the slot. There is no border on the left, so the slot is open on that side.

The background of html goes to the whole canvas. The slot has the same color, so it looks like a cut.

### 2. One radius, two shapes

`*` matches html and body, so both get this declaration:

```css
border-radius: 9in 9in var(--r,0 0
```

`var(--r,0 0)` means: the value of `--r`, or `0 0` if there is no `--r`.

- **On html**, nothing defines `--r`. The browser uses `0 0`, and reads `9in 9in 0 0`. With four values, the order is top left, top right, bottom right, bottom left: the top is round and the bottom is square.
- **On body**, `--r:;` defines the variable with nothing in it. For CSS, an empty variable is still a variable, so the `0 0` is not used. The browser reads `9in 9in`. With two values, each one is for two opposite corners: all four are round.

`9in` is 864px, much more than the boxes can take. The browser then reduces all the radii of a box together until they fit. On html, two radii share 100px, so each one is 50px. On body, they share 50px, so each one is 25px, and a square of 50px with a radius of 25px is a disc.

The inside of html keeps its square corners. The radius is 50px, and the top border is thicker than that: 90px.

### 3. body goes down and to the left

`* *` matches an element inside another one. html is inside nothing, so this rule gives its margins to body only (and to style, which is not displayed). They are counted from the slot, which is 50 × 15px and starts at (150, 105):

| | margin | body |
| --- | --- | --- |
| top | 90px | y = 105 + 90 = 195 |
| right | 25px | x = 200 − 25 = 175 |
| bottom | -125px | y = 120 + 125 = 245 |
| left | -25px | x = 150 − 25 = 125 |

In quirks mode, body fills the height of html too, minus its own margins: 15 − 90 + 125 = 50px. So body is a square of 50px, centered on x = 150, the left edge of html.

### 4. Half of the disc does not show

body is painted after html, so over its border. It has the color of the canvas. Its right half hides the yellow, from x = 150 to x = 175. Its left half is already on the dark background, and nothing shows there.

### 5. What the no-break space is for

Without it, `<style>` goes into head, and body is empty. body itself does not move: I still measure it from y = 195 to y = 245. But html changes. Its inside is 105px high instead of 15px, and html is 360px high instead of 270px. It gains exactly the 90px of the top margin of body. With a top margin of 60px, it gains 60px.

An empty box is a special case for margins: with nothing between them, its top and bottom margins touch and merge. I checked that this is what matters here. Without the no-break space, giving body a `height:50`, or a `padding-top` of 1px, brings back the same picture.

So the space draws nothing, and it does not change the size of body. It only keeps html at the right height.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| yellow shape, x | 150 to 250 | 150 to 250 |
| yellow shape, y | 15 to 285 | 15 to 285 |
| slot, x | 150 to 200 | 150 to 200 |
| slot, y | 105 to 120 | 105 to 120 |
| half disc, right edge | 175 | 175 |
| half disc, y | 195 to 245 | 195 to 245 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. When I count pixels, I leave out differences of a single level out of 255, which cannot be seen.

- The variable saves a second radius. With `9in 9in 0 0` for both and `9in` for body, the same picture takes 155 characters.
- Without `--r:;` (145 characters), body gets the radius of html. The bottom of the disc is square, and 161 pixels change.
- `--r:;` has to be on body. On html, body inherits it, both boxes get four round corners, and 1,150 pixels change, for 150 characters too.
- The nested rule comes first. With the background and the radius before it, `var(` has to be closed and a `;` is needed, for only one `}` less: 151 characters for the same picture.
- The no-break space is one character. Without it (149 characters), or with a plain space (150 characters), 5,773 pixels change. Written `&nbsp;`, it gives the same picture in 155 characters, and a `<br>` in its place takes 153.
- `9in` is one character shorter than `50px`, twice. With `50px 50px`, the same picture takes 152 characters. Quirks mode does not help here: with `99 99`, without a unit, the radius is ignored, and 1,489 pixels change.
- `border` comes before `border-width`, because it also resets the width. The other way around (150 characters too), the border goes back to 3px, and 23,203 pixels change.
- The background is on both boxes. On html only (150 characters too), body is see-through, the half disc is gone, and 1,014 pixels change.
- `25-125-25` needs no space: a minus sign starts a new number. With spaces, the same picture takes 152 characters.
- The margins and the border widths have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 170 characters.
- No space before the `#` of the border. With it, the same picture takes 151 characters.
- `&` is three characters shorter than `html`. With `html{`, the same picture takes 153 characters.
- Nothing is closed at the end, not even `var(`. With `)}</style>` added, the same picture takes 160 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 329 pixels differ from the target. All of them are on the edges of the round top and of the disc, less than 1px away from the curve. The straight edges are identical.

Your editor may turn the no-break space into a plain one when you paste the code: check it first if html looks too tall. The page must also have no doctype. With one, the margins and the widths without a unit are ignored, and 26,442 pixels change. Adding `px` is not enough: body is only as high as its line of text, 18px in my Chrome, and 3,080 pixels change. With `height:15px` on html and `height:50px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.
