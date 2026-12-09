---
title: "Une border-image, deux boîtes : un signe égal en 113 caractères"
lang: fr
ref: 2026-12-08
permalink: /fr/2026/12/08/une-border-image-deux-boites/
description: "Comment une border-image unie sur html et le body, plus deux ombres, dessine la cible CSS Battle du 8 décembre 2026 : deux blocs violets autour d'un signe égal vert d'eau."
target: /assets/targets/2026-12-08.png
target_url: https://cssbattle.dev/play/lNl7QoH5MMY4Q3hWlOAV
colors: ["#6dbab7", "#6159c6"]
player: emohdaziz
chars: 113
score: 736.25
match: 100
code: |
  <style>*{border-image:image(#6DBAB7)1/34%5ch/5q 0;*{color:6159C6;margin:125 160;box-shadow:116q 0,-116q 0;font:0'
---

La cible du 8 décembre est vert d'eau, avec une bande blanche au milieu. Dans la bande, deux blocs violets entourent un signe égal vert d'eau. Mohamed Ali la dessine avec une seule `border-image` qui tombe sur deux boîtes : sur `html`, elle peint le cadre vert d'eau autour de la bande ; sur le `body`, elle peint les deux barres du signe égal. Deux ombres du `body` donnent les blocs violets.

Utilisez **Teaching colors** pour voir ce que peignent `html`, le `body` et les ombres.

{% include animations/2026-12-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                  /* html, head, style et body */
  border-image: image(#6DBAB7) 1     /* une couleur, tranche 1, sans fill */
                / 34% 5ch            /* largeurs : 34 % haut et bas, 5ch côtés */
                / 5q 0;              /* outset : 4,72px en haut et en bas */
  * {                                /* tout élément dans un autre : le body */
    color: 6159C6;                   /* violet, repris par les ombres */
    margin: 125 160;                 /* body : 80 × 50 au milieu */
    box-shadow: 116q 0, -116q 0;     /* deux copies, à 109,6px à gauche et à droite */
    font: 0'                         /* ch = 0 sur le body */
```

## Comment ça marche

### 1. Deux boîtes

La page n'a pas de doctype, elle est donc en mode quirks : une longueur peut être un nombre seul, et une couleur peut se passer de `#`. Le premier `*` touche tous les éléments. Le `*` imbriqué veut dire `* *` : un élément dans un autre. Ce sont le `head`, le `style` et le `body`, mais pas `html`. Le `head` n'est pas affiché : la règle imbriquée ne se voit que sur le `body`.

En mode quirks, `html` remplit le cadre de 400 × 300, et le `body` remplit `html` moins ses marges. Je l'ai mesuré dans mon Chrome : le `body` fait 80 × 50, de x = 160 à 240 et de y = 125 à 175.

### 2. Un cadre sans bordure

`image(#6DBAB7)` est une image d'une seule couleur. La tranche `1` n'a pas le mot `fill` : seuls les bords de l'image sont peints, et le centre reste vide. Il n'y a pas de `border` dans le code, et mon Chrome peint quand même la `border-image` : ses largeurs viennent après le premier `/`.

Sur `html`, `34%` de la hauteur donne la largeur du haut et du bas, et `5ch` celle des côtés. Avec la police par défaut (Times 16px), `1ch` fait 8px : les côtés font 40. Sans l'outset, le cadre laisserait une fenêtre blanche de x = 40 à 360 et de y = 102 à 198.

### 3. Les mêmes largeurs sur le body

Le `body` a la même `border-image`. Ses `34%` se calculent sur sa propre hauteur : 17 sur 50, donc deux barres en haut et en bas du `body`. Ce sont les deux barres du signe égal. Mais `5ch` donnerait aussi des côtés de 40 au `body`, et avec 80 de large, il deviendrait un bloc vert d'eau plein.

C'est le rôle de `font:0'`. Il est dans la règle imbriquée, il ne touche donc que le `body`. Là, `1ch` vaut 0, et les côtés disparaissent. `html` garde ses 40.

### 4. Un outset pour deux positions

`/5q 0` est l'outset : la zone de la `border-image` grandit de 5q = 4,72px en haut et en bas. Les `34%` se calculent sur cette zone plus grande. Une bande du haut finit à 0,34 × (H + 2 × 4,72) − 4,72, soit 0,34 × H − 1,51, pour les deux boîtes :

- `html` : de 102 à 100,49 (et de 198 à 199,51 en bas) ;
- `body` : barres de 125..142 à 120,28..140,49, et de 158..175 à 159,51..179,72.

Mon Chrome pose ces bords de `border-image` sur des pixels entiers : la bande blanche va de 100 à 200, et les barres de 120 à 140 et de 160 à 180, comme sur la cible.

### 5. Les blocs violets sont des ombres

`color:6159C6` donne la couleur du texte du `body`. Une ombre sans couleur la reprend. `116q` fait 109,6px : les deux ombres sont des copies du `body` de 80 × 50, de x = 50,4 à 130,4 et de 269,6 à 349,6. Une ombre n'est jamais peinte sous sa propre boîte : les barres restent telles quelles. Les bords verticaux des blocs sont à 0,4px de la grille, et le site annonce 100 % de ressemblance.

## Notes de golf

- `image(#6DBAB7)` est le moyen le plus court d'avoir une image unie pour `border-image`.
- Une seule `border-image` sur `*` peint deux boîtes. Les largeurs en `%` suivent chaque boîte, et `ch` s'éteint sur une seule boîte avec `font:0`.
- `font:0` seul n'est pas un raccourci valide : le `'` ouvre une chaîne de famille de police que la fin du code referme.
- `box-shadow` demande une unité, même en mode quirks : `116q` (109,6px) fait un caractère de moins que `110px`.
- `color:6159C6` sans `#` marche en mode quirks, et les ombres le reprennent.
- Les règles ne sont pas fermées.
