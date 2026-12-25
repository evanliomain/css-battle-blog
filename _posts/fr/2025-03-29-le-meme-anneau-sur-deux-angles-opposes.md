---
title: "Le même anneau sur deux angles opposés : un rectangle échancré en 122 caractères"
ref: 2025-03-29
permalink: /fr/2025/03/29/le-meme-anneau-sur-deux-angles-opposes/
description: "Comment un seul fond et une seule bordure sur trois boîtes dessinent le rectangle échancré et les deux quarts de disque de la cible CSS Battle du 29 mars 2025."
target: /assets/targets/2025-03-29.png
target_url: https://cssbattle.dev/play/uUJE8UIv4pcAQOiQVEJL
colors: ["#6592cf", "#ffc"]
player: selenit
chars: 122
score: 725.05
match: 100
code: |
  <p><style>*{background:#6592CF;border:solid 64q#ffc;*{border-radius:2in;margin:43%220-180-180;*{padding:60;margin:-360 340
---

La cible du 29 mars montre un grand rectangle bleu sur un fond jaune pâle. En haut à droite et en bas à gauche, ses angles sont coupés par un arc en creux. Un quart de disque bleu occupe chacun des deux angles du canevas les plus proches. Ilya Streltsyn donne le même fond et la même bordure à html, à body et à p. Sur html, ils font le cadre et le rectangle. Sur body et p, ils font deux grands anneaux autour d'un disque bleu, chacun centré sur un angle du canevas.

Les **Couleurs pédagogiques** montrent où passent les anneaux : presque tout ce qu'on en voit est jaune pâle sur jaune pâle. La **Vue large** les montre en entier.

{% include animations/2025-03-29.html lang=page.lang %}

## Le code, aéré

```css
<p>                              /* une boîte de plus, dans body */
<style>
* {                              /* html, body et p */
  background: #6592CF;           /* le canevas, et les deux disques */
  border: solid 64q#ffc;         /* 60px : le cadre, et les deux anneaux */
  * {                            /* body et p */
    border-radius: 2in;          /* plus que la moitié de la boîte : un cercle */
    margin: 43%220-180-180;      /* body : centré sur l'angle en bas à gauche */
    * {                          /* p */
      padding: 60;               /* 240 × 240px avec les bordures */
      margin: -360 340           /* centré sur l'angle en haut à droite */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux de `*`

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Chaque `*` imbriqué commence un niveau plus bas :

- le premier vise tout, les trois boîtes ont donc le fond et la bordure ;
- le deuxième ne vise que ce qui est dans html : body et p ont l'arrondi ;
- le troisième ne vise que ce qui est dans body : p a le padding, et sa propre marge remplace celle du deuxième niveau.

Voici les boîtes que je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | -120 à 120 | 180,39 à 420 | 240 × 239,61px |
| p | 280 à 520 | -119,61 à 120,39 | 240 × 240px |

### 2. html est le cadre

1q vaut un quart de millimètre, environ 0,945px. `64q` font 60,47px, et Chrome arrondit une bordure au pixel entier inférieur : 60px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre. Ses bordures sont comprises dans ces 300px, il reste donc 280 × 180px à l'intérieur. Le fond de html va à tout le canevas, et la bordure pâle en couvre le tour. Le rectangle bleu est ce qui reste au milieu.

### 3. body est centré sur l'angle en bas à gauche

Les quatre valeurs de `margin:43%220-180-180` sont le haut, la droite, le bas et la gauche :

- les deux -180px tirent body vers la gauche et vers le bas. Depuis l'intérieur du cadre, à x = 60, il va jusqu'à x = -120 ;
- pour la largeur, 280 − 220 + 180 = 240px ;
- une marge en pourcentage se calcule sur la largeur du parent, même en haut : 43 % de 280px font 120,4px. body commence à y = 180,39 ;
- pour la hauteur, le mode quirks aide encore : body remplit html, moins ses marges. 180 − 120,39 + 180 = 239,61px.

La boîte a 0,39px de moins en hauteur qu'en largeur. Cela ne se voit pas : avec une marge d'exactement 120px, aucun pixel ne change.

`2in` font 192px. Deux arrondis de cette taille ne tiennent pas sur un côté de 240px, le navigateur les réduit donc jusqu'à ce qu'ils tiennent : 120px, la moitié du côté. La bordure devient un anneau de 120px de rayon à l'extérieur et de 60px à l'intérieur. Le fond remplit le trou : un disque bleu. Son centre est l'angle du canevas, on n'en voit donc qu'un quart.

### 4. p est centré sur l'angle en haut à droite

p est vide. Ses marges de côté demandent 2 × 340px dans un parent dont le contenu ne fait que 120px de large, son propre contenu fait donc 0px de large. Sa taille vient de son padding et de ses bordures : 60 + 60 + 60 + 60 = 240px, dans les deux sens. Cela donne le même anneau que body.

p part de l'intérieur de la bordure de body, à x = -60 et y = 240,39. Avec ses marges :

- -60 + 340 = 280, il va donc de x = 280 à x = 520 ;
- 240,39 − 360 = -119,61, il va donc de y = -119,61 à y = 120,39.

### 5. Les anneaux coupent le rectangle

body et p sont peints après html, chaque anneau passe donc par-dessus un angle du rectangle. Dans mon rendu, 2 329 pixels du rectangle changent à cause des deux anneaux.

Le reste de ce que le canevas montre des anneaux tombe sur la bordure de html, qui a la même couleur. On ne peut pas les distinguer. On voit seulement les deux arcs dans le rectangle et les deux quarts de disque. Les deux anneaux ne se touchent pas : l'un finit à x = 120, l'autre commence à x = 280.

Sur la cible, je mesure :

| | position |
| --- | --- |
| rectangle | x de 60 à 340, y de 60 à 240 |
| arcs | rayon de 120px, centrés sur (400 ; 0) et (0 ; 300) |
| quarts de disque | rayon de 60px, mêmes centres |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul fond et une seule bordure servent à trois boîtes. Avec le fond sur html seulement, dans une règle `&{…}` à part (124 caractères), les deux quarts de disque disparaissent et 5 771 pixels changent.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `p{` écrites côte à côte, la même image prend 124 caractères.
- Le deuxième `*` vise aussi p, qui prend son arrondi là. Avec `body` à sa place (125 caractères), la boîte de p a des angles droits, et 3 360 pixels changent.
- `2in` est une façon courte de dire « au moins 120px ». Avec `120px`, la même image prend 124 caractères. `1in` est trop petit : 96px, et 2 709 pixels changent.
- `43%` est aussi long que `120`, mais le `%` se passe d'espace après lui. Avec `120 220`, la même image prend 123 caractères.
- `64q` prend un caractère de moins que `60px`, qui donne la même image en 123 caractères. La valeur doit être juste : `63q` fait une bordure de 59px et 1 543 pixels changent, `65q` une bordure de 61px et 1 649 pixels changent.
- `padding:60` donne à p sa largeur et sa hauteur d'un coup. Avec `width:120;height:120`, la même image prend 132 caractères. Sans le padding (111 caractères), p ne fait que 120px de large, son centre est hors du canevas, et 4 133 pixels changent.
- Deux valeurs suffisent pour la marge de p. Avec `-360 0 0 340`, la même image prend 126 caractères.
- Pas d'unité sur les marges ni sur le padding : le mode quirks les lit en pixels. Cela permet aussi d'écrire `220-180-180` sans espaces. Avec `px`, `220px-180px-180px` serait lu comme une seule valeur, il faut donc remettre les espaces, et la même image prend 136 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 123 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 66 375 pixels diffèrent de la cible. 65 955 d'entre eux sont en jaune uni, et la seule différence est le `#ffffcc` du code face au `#ffffcd` de la cible. L'œil ne peut pas la voir. Les 420 autres sont le long des arcs des anneaux, à moins de 1px d'eux. Les bords rectilignes du rectangle sont au bon endroit.

Cachez les barres de défilement : p dépasse à droite du canevas, et body en bas. Avec des barres visibles de 15px, html ne fait que 385 × 285px, et le rectangle 265 × 165px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 48 034 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 180,39px de haut, body que 120px, et 42 719 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
