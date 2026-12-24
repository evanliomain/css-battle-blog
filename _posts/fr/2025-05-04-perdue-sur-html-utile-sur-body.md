---
title: "Perdue sur html, utile sur body : deux crochets dos à dos en 114 caractères"
ref: 2025-05-04
permalink: /fr/2025/05/04/perdue-sur-html-utile-sur-body/
description: "Comment une seule liste de trois ombres, partagée par html et body, dessine et ouvre les deux crochets de la cible CSS Battle du 4 mai 2025."
target: /assets/targets/2025-05-04.png
target_url: https://cssbattle.dev/play/e5B6sphVhoO1v8La01b6
colors: ["#fae29e", "#4a9a86", "#4c4c6b"]
player: h_blierzt
chars: 114
score: 734.95
match: 100
code: |
  <stylE>*{background:#FAE29E;margin:65%75-50;box-shadow:0-55vw#4A9A86,0-5lh#4C4C6B,0 2in#FAE29E;*{margin:-97%40 260
---

La cible du 4 mai montre deux crochets couchés dos à dos sur un fond jaune pâle. Le vert est ouvert vers le haut, le violet sombre est ouvert vers le bas. H_Bliertz donne les trois mêmes ombres à html et à body : une verte, une violette et une jaune. L'ombre verte et l'ombre violette de html dessinent deux rectangles pleins. body cache le milieu du premier, et son ombre jaune cache le milieu du second.

Les **Couleurs pédagogiques** rendent visibles les formes jaunes, et la **Vue large** montre les ombres qui ratent le canevas.

{% include animations/2025-05-04.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  background: #FAE29E;          /* le canevas, et la couleur qui cache */
  margin: 65%75-50;             /* html : 250 × 90px, en bas */
  box-shadow:
    0-55vw#4A9A86,              /* une copie verte, 220px plus haut */
    0-5lh#4C4C6B,               /* une copie violette, 90px plus haut */
    0 2in#FAE29E;               /* une copie jaune, 192px plus bas */
  * {                           /* body */
    margin: -97%40 260          /* 170 × 72,5px, par-dessus le vert */
```

## Comment ça marche

### 1. Une boîte en bas

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second, à l'intérieur du premier, vise ce qui est dans html, donc body : il ne change que les marges.

Une marge en % est une part de la largeur du parent, même en haut. Pour html, ce sont les 400px du canevas : `65%` fait 260px. Les deux marges de 75px laissent 400 − 2 × 75 = 250px de large.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Celle du bas est négative, elle s'ajoute donc : 300 − 260 + 50 = 90px. html dépasse de 50px en bas du canevas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 75 à 325 | 260 à 350 | 250 × 90px |
| body | 115 à 285 | 17,5 à 90 | 170 × 72,5px |

Le fond de html colore tout le canevas. html lui-même est jaune sur jaune : personne ne le voit.

### 2. Deux ombres dessinent deux rectangles

Les ombres n'ont pas de flou : chacune est une simple copie de la boîte, déplacée vers le haut ou vers le bas.

- `0-55vw` monte de 55 % de la largeur du canevas, soit 220px. La copie verte va de y = 40 à y = 130.
- `0-5lh` monte de cinq hauteurs de ligne. Dans mon Chrome, une ligne fait 18px de haut, cela donne donc 90px. La copie violette va de y = 170 à y = 260.

Les deux font 250 × 90px, la taille complète d'un crochet.

### 3. body ouvre le vert

Sur les côtés, 40px de marge laissent 250 − 2 × 40 = 170px. Pour la marge du haut, le parent est maintenant html : 97 % de 250px font 242,5px. body commence à 260 − 242,5 = 17,5.

En mode quirks, body remplit aussi html, moins ses propres marges. Son bord bas est donc 260px au-dessus de celui de html : 350 − 260 = 90, où que soit son bord haut.

body est peint après les ombres de html. Son fond jaune cache le milieu du rectangle vert, de y = 40 à y = 90. Il reste un crochet ouvert vers le haut.

### 4. La troisième ombre ouvre le violet

`0 2in` descend une copie jaune de 192px. Elle ne fait pas la même chose sur les deux boîtes :

- sur html, la copie commence à 260 + 192 = 452. C'est hors du canevas ;
- sur body, elle commence à 17,5 + 192 = 209,5 et finit à 90 + 192 = 282. Elle couvre le milieu du rectangle violet, jusqu'à son bord bas et au-delà.

Mon Chrome peint cette copie à partir de y = 210. C'est là que l'ouverture commence sur la cible.

Les deux autres ombres de body montent, et body est déjà en haut. La copie verte finit à 90 − 220 = -130, la violette à 90 − 90 = 0, juste au bord du canevas. On ne voit ni l'une ni l'autre.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| crochet vert | 75 à 325 | 40 à 130 | 250 × 90px |
| son ouverture | 115 à 285 | 40 à 90 | 170 × 50px |
| crochet violet | 75 à 325 | 170 à 260 | 250 × 90px |
| son ouverture | 115 à 285 | 210 à 260 | 170 × 50px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les trois ombres sont écrites une fois pour les deux boîtes. Avec la jaune déplacée sur body, `box-shadow:0 2in#FAE29E` dans la seconde règle, la même image prend 125 caractères.
- L'ombre jaune ne sert qu'à l'ouverture du violet. Sans elle (101 caractères), 8 500 pixels restent violets : 170 × 50px.
- body a besoin du fond, lui aussi. Avec `background:0` ajouté à sa règle, les 170 × 50px de l'ouverture du vert sont remplis.
- La marge du haut de body place aussi son ombre jaune. Avec `-96%` (114 caractères aussi), l'ouverture du violet commence 2px trop bas, et 340 pixels changent. Avec `-98%`, elle commence 3px trop haut, et 510 pixels changent.
- Un `%` termine la valeur : le nombre suivant peut venir sans espace. `65%75` remplace `260 75`, et `-97%40` remplace `-242 40`. Avec l'une ou l'autre de ces écritures plus longues, la même image prend 115 caractères.
- Un signe moins et un `#` n'ont pas besoin d'espace avant eux non plus. Avec `75 -50`, la même image prend 115 caractères.
- `-55vw` prend un caractère de moins que `-220px`, `-5lh` un de moins que `-90px`, et `2in` deux de moins que `192px`. Avec chacune de ces valeurs en pixels, l'image reste la même.
- Le `-50` fixe la hauteur de html. Avec `0` à la place (113 caractères), html ne fait que 40px de haut, les deux rectangles aussi, et 21 600 pixels changent.
- Le `260` arrête body à y = 90. Sans lui (110 caractères), la marge du bas prend la valeur de celle du haut, body descend bien au-delà du bas du canevas, et 16 660 pixels changent.
- Les règles sont imbriquées. Avec `*{` et `* *{` écrites côte à côte, la même image prend 116 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 123 caractères. Un des caractères ajoutés est un espace, car `75px-50px` serait lu comme une seule valeur.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 124 caractères.
- Le E majuscule de `<stylE>` ne change rien dans mon rendu : avec `<style>`, l'image et la longueur sont les mêmes.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

html dépasse en bas de la fenêtre, la page peut donc défiler. Si votre navigateur affiche une barre de défilement qui prend de la place, les largeurs changent : avec une barre de 15px, html ne fait plus que 235px de large, et 12 970 pixels changent, barre comprise.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité rendent les deux déclarations `margin` invalides, et les deux crochets disparaissent. Ajouter `px` ne suffit pas : html ne fait que 17,5px de haut, et 25 120 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
