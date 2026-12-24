---
title: "Des coins sombres sur deux cadres clairs : huit barres en 131 caractères"
ref: 2025-05-26
permalink: /fr/2025/05/26/des-coins-sombres-sur-deux-cadres-clairs/
description: "Comment une ombre et un outline en tirets, partagés par html et body, dessinent les huit barres de la cible CSS Battle du 26 mai 2025."
target: /assets/targets/2025-05-26.png
target_url: https://cssbattle.dev/play/2ZHacHNgLjfK91OZFvXX
colors: ["#196d37", "#48bf7d", "#196e38"]
player: selenit
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:25%150;outline:dashed 27q#196D37;box-shadow:0 0 0 5vw#48BF7D;*{background:#196E38;margin:0;scale:2 2 5;rotate:45deg
---

La cible du 26 mai montre huit barres vert clair sur un fond vert foncé. Quatre petites, deux couchées et deux debout, entourent le centre vide. Quatre plus grandes, penchées à 45 degrés, sont plus loin, dans les coins. Ilya Streltsyn donne le même cadre clair à html et à body, et couvre les coins de chaque cadre avec des tirets sombres. body est ensuite agrandi deux fois et tourné d'un huitième de tour.

Les **Couleurs pédagogiques** montrent les tirets sombres, et la **Vue large** montre ceux qui dépassent du canevas.

{% include animations/2025-05-26.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html et body */
  margin: 25%150;                  /* 100px 150px : html fait 100 × 100px */
  outline: dashed 27q#196D37;      /* tirets sombres de 25px, sur les coins */
  box-shadow: 0 0 0 5vw#48BF7D;    /* un cadre clair de 20px */
  * {                              /* body seulement */
    background: #196E38;           /* va à tout le canevas */
    margin: 0;                     /* body est exactement sur html */
    scale: 2 2 5;                  /* deux fois plus large et plus haut */
    rotate: 45deg
```

## Comment ça marche

### 1. Deux boîtes au même endroit

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans un autre élément, donc body, mais pas html.

Sur html, `margin:25%150` donne 100px en haut et en bas, et 150px sur les côtés. Une marge en % est une part de la largeur, même en haut : 25 % de 400 font 100. Il reste 400 − 2 × 150 = 100px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 100 = 100px.

body a `margin:0`. En mode quirks, il remplit la hauteur de html, il fait donc aussi 100 × 100px, au même endroit. Les deux boîtes ont leur centre au milieu du canevas, en (200 ; 150).

### 2. Un cadre clair

L'ombre n'a ni décalage ni flou, seulement une extension de `5vw` : 5 % de 400px, donc 20px. Le navigateur ne peint pas une ombre sous sa propre boîte. Il reste un cadre de 20px d'épaisseur, autour d'un carré vide de 100px.

### 3. Des tirets sombres sur ses coins

`27q` vaut 27 quarts de millimètre, soit 25,51px. Chrome garde 25px. L'outline entoure la boîte comme l'ombre, mais il est peint par-dessus, et il a 5px d'épaisseur en plus.

Chaque côté de l'outline fait 100 + 2 × 25 = 150px de long. Dans mon Chrome, un tiret est deux fois plus long que l'outline n'est épais, soit 50px. Il y en a un sur chaque coin, et un trou entre les deux :

| | de | à | longueur |
| --- | --- | --- | --- |
| tiret | 125 | 175 | 50px |
| trou | 175 | 225 | 50px |
| tiret | 225 | 275 | 50px |

Ce sont les x du côté du haut. Les tirets sont sombres et couvrent les coins du cadre. Les barres claires ne sont donc pas les tirets. C'est l'ombre, vue par les trous : quatre barres de 50px de long et 20px d'épaisseur.

### 4. Le fond rejoint les tirets

html n'a pas de fond, le navigateur prend donc celui de body pour tout le canevas. Le canevas devient vert foncé, et on n'y distingue plus les tirets.

Le code écrit deux verts, `#196D37` pour les tirets et `#196E38` pour le canevas. Ils ont un niveau d'écart en vert et en bleu. Sur la cible, j'en mesure un troisième, `#186d37`, sur tout le fond. Chaque vert du code en est à un niveau au plus sur chaque canal. Le vert clair, `#48bf7d`, est le même des deux côtés.

### 5. body, deux fois plus grand

body a la même ombre et le même outline, puisque les deux sont écrits pour `*`. `scale` double tout : la boîte fait 200px de large, le cadre 40px d'épaisseur, et les barres 100 × 40px. html ne bouge pas, car seul body est agrandi.

`scale` accepte jusqu'à trois valeurs : largeur, hauteur et profondeur. body est plat, la troisième n'agrandit donc rien : je mesure un côté de 200px. Elle a quand même un petit effet dans mon Chrome, sur les bords. Avec `2 2 1`, 1 304 pixels changent, de 20 niveaux au plus, et tous sont à moins de 1px d'un bord des formes penchées. Avec `2 2 2`, aucun pixel ne change.

### 6. Un huitième de tour

`rotate:45deg` tourne body autour de son centre. Ses quatre barres étaient au-dessus, au-dessous et sur les côtés. Elles passent sur les diagonales, et les quatre coins sombres prennent leur place. Ceux-ci dépassent du canevas : ils vont de x = -12,1 à x = 412,1, et de y = -62,1 à y = 362,1.

Les coins des tirets de html atteignent les barres de body, sur 8,6px le long de la diagonale. body est peint après html, ses barres restent donc entières.

Sur la cible, les petites barres sont ici :

| | x | y | taille |
| --- | --- | --- | --- |
| haut, bas | 175 à 225 | 80 à 100, 200 à 220 | 50 × 20px |
| gauche, droite | 130 à 150, 250 à 270 | 125 à 175 | 20 × 50px |

Les grandes font 100 × 40px. Leurs longs côtés sont à 100px et à 140px du centre.

## Notes de golf

Les deux verts foncés ont un niveau d'écart. Je ne compte donc un pixel comme changé que si un canal bouge de plus de 2 niveaux. « La même image » veut dire qu'aucun pixel ne change du tout, par rapport à mon rendu du code officiel.

- Une ombre et un outline font les huit barres, parce que la règle extérieure est sur `*`. Avec `&` à la place (131 caractères aussi), seul html les a. Les quatre grandes barres disparaissent, et 16 588 pixels changent.
- La règle de body est imbriquée. Écrite après la première, avec `}&>*{`, elle donne la même image en 133 caractères.
- `25%150` se passe d'espace après le `%`. Avec `100 150`, la même image prend 132 caractères. Avec `25%` seul (128 caractères), les marges de côté font 100px, html fait 200px de large, et 26 850 pixels changent.
- `27q` prend un caractère de moins que `25px`, et `5vw` un de moins que `20px`. Chacune de ces deux valeurs donne la même image en 132 caractères.
- L'épaisseur fixe la longueur des tirets. Avec `26q` (131 caractères), Chrome garde 24px, et un côté fait 148px de long. Trois tirets de 48px y tiennent, avec deux trous de 2px. Les barres sont presque toutes couvertes, et 20 816 pixels changent. Avec `28q` (131 caractères), il garde 26px. Les trous passent à 48px, et 1 088 pixels changent.
- `solid` prend un caractère de moins que `dashed`, mais ne laisse aucun trou. Les huit barres sont cachées, et 20 588 pixels changent.
- Le fond n'est que sur body. Dans la règle extérieure (131 caractères aussi), html l'a également et le donne au canevas. body peint alors le sien, par-dessus les quatre petites barres, et 4 000 pixels changent.
- Sans `margin:0` (122 caractères), body prend les marges de la règle extérieure. Il fait 0px de large et 50px de haut, et 17 735 pixels changent.
- Pas d'espace avant le `#` de l'outline ni celui de l'ombre. Avec les deux espaces, la même image prend 133 caractères.
- Le `150` n'a pas d'unité : le mode quirks le lit en pixels. Avec `px`, la même image prend 133 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 141 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les quatre petites barres sont identiques à la cible. Autour des grandes, 1 060 pixels diffèrent de plus de 2 niveaux, et de 54 niveaux au plus. Ils sont tous à moins de 1px d'un bord d'une barre penchée. Le vert foncé a un niveau d'écart, comme dit plus haut.

La page ne doit pas avoir de doctype. Avec un doctype, le `150` sans unité est ignoré, et 28 581 pixels changent. Ajouter `px` ne suffit pas : html et body font 0px de haut, et 26 810 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
