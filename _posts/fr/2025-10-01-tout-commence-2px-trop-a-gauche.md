---
title: "Tout commence 2px trop à gauche : trois épingles en 126 caractères"
ref: 2025-10-01
permalink: /fr/2025/10/01/tout-commence-2px-trop-a-gauche/
description: "Comment html, body et une même liste de trois ombres dessinent les trois épingles de la cible CSS Battle du 1er octobre 2025."
target: /assets/targets/2025-10-01.png
target_url: https://cssbattle.dev/play/knbARQUoiEOEPbK7iRKa
colors: ["#3f4869", "#e25c57"]
player: gunnar
chars: 126
score: 720.37
match: 100
code: |
  <style>*{background:#3F4869;color:E25C57;margin:-75%382 0-2;box-shadow:7em 0,288q 0,2in 75vw;*{margin:250-40;border-radius:9in
---

La cible du 1er octobre montre trois tiges verticales corail sur un fond bleu ardoise foncé, comme des épingles. Celles des côtés ont leur tête en haut, celle du milieu l'a en bas. Le bord du canevas coupe chaque tête en deux. Gunnar Bittersmann n'utilise que html et body, et on ne voit ni l'un ni l'autre. Ce qu'on voit, ce sont leurs ombres : html fait les tiges, body fait les têtes, et les deux ont la même liste de trois ombres.

La **Vue large** montre les deux boîtes et les parties des ombres qui dépassent du canevas. Les **Couleurs pédagogiques** permettent de distinguer html de body.

{% include animations/2025-10-01.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body pour le reste */
  background: #3F4869;          /* le canevas */
  color: E25C57;                /* la couleur des ombres */
  margin: -75% 382 0 -2;        /* html : 20 × 600px */
  box-shadow:
    7em 0,                      /* 112px à droite */
    288q 0,                     /* 272,1px à droite */
    2in 75vw;                   /* 192px à droite, 300px plus bas */
  * {                           /* body */
    margin: 250 -40;            /* 100 × 100px */
    border-radius: 9in          /* un disque */
```

## Comment ça marche

### 1. html est une bande étroite

Les quatre valeurs de `margin` sont le haut, la droite, le bas et la gauche. Sur les côtés, il reste 400 − 382 + 2 = 20px pour html. Il commence à x = -2.

Une marge en % se compte sur la largeur de la page, même en haut. `-75%` font donc -300px, et html commence 300px au-dessus du canevas. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 + 300 = 600px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -2 à 18 | -300 à 300 | 20 × 600px |
| body | -42 à 58 | -50 à 50 | 100 × 100px |

### 2. Trois ombres, trois tiges

Une ombre sans flou ni étalement est une copie de la boîte, placée ailleurs. La liste en contient trois :

| | décalage | tige (x) | tige (y) |
| --- | --- | --- | --- |
| `7em 0` | 112px | 110 à 130 | -300 à 300 |
| `288q 0` | 272,1px | 270,1 à 290,1 | -300 à 300 |
| `2in 75vw` | 192px, 300px plus bas | 190 à 210 | 0 à 600 |

Les trois décalages ont tous environ 2px de trop pour la cible. La marge gauche de -2px les rattrape.

### 3. body est un disque

Le `*` intérieur vise body, qui reçoit ses propres marges. Sur les côtés, -40px le rendent plus large que html : 20 + 2 × 40 = 100px. En mode quirks, body remplit la hauteur de html, moins ses marges : 600 − 2 × 250 = 100px.

`border-radius:9in` dépasse de loin ce qu'il faut pour un disque. Le navigateur le ramène à la moitié de la boîte, 50px. Le centre de body est à x = 8, comme celui de html, et à y = 0, juste sur le bord haut du canevas.

### 4. Les mêmes ombres font les têtes

Le `*` extérieur vise aussi body, qui a donc les trois mêmes ombres. Les deux boîtes ont le même axe vertical, chaque disque tombe donc au milieu d'une tige.

- Les deux premiers disques restent à la hauteur de body, autour de y = 0. Seule leur moitié basse est dans le canevas.
- Le troisième descend de 300px, autour de y = 300. Seule sa moitié haute est dans le canevas.

`75vw` sert deux fois. La tige du milieu commence ainsi au bord haut du canevas et en remplit la hauteur. Sa tête, elle, passe du bord haut au bord bas.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| tiges des côtés | 110 à 130, 270 à 290 | 50 à 300 | 20 × 250px chacune |
| tige du milieu | 190 à 210 | 0 à 250 | 20 × 250px |
| têtes des côtés | 70 à 170, 230 à 330 | 0 à 50 | 100 × 50px chacune |
| tête du milieu | 150 à 250 | 250 à 300 | 100 × 50px |

### 5. Où vont les couleurs

Une ombre sans couleur prend celle du texte. Il n'y a pas de texte ici : `color` ne sert qu'aux ombres.

Le fond de html va à tout le canevas. body a le même bleu, on ne voit donc pas son propre disque dans le coin en haut à gauche.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les -2px à gauche permettent des longueurs courtes. Avec html à x = 0, `margin:-75%380 0 0` et `110px 0,270px 0,190px 75vw`, le code prend 131 caractères. Avec cette marge et les ombres officielles (126 caractères aussi), tout se décale de 2px à droite, et 4 806 pixels changent.
- La couleur est écrite une seule fois. Avec `#E25C57` dans chacune des trois ombres et plus de `color`, la même image prend 134 caractères. Sans aucune couleur (113 caractères), les ombres sont noires, et 27 274 pixels changent.
- `E25C57` n'a pas de `#` : le mode quirks l'accepte dans `color`. Avec le `#`, la même image prend 127 caractères.
- Cela ne marche pas dans le raccourci `background`. Avec `background:3F4869` (125 caractères), le canevas est blanc, et 93 722 pixels changent. `background-color:3F4869` marche, mais la même image prend alors 131 caractères.
- Pas besoin d'espace après un `%`, ni avant un signe moins : `-75%382 0-2`, `250-40`. Avec `-300 382`, la même image prend 127 caractères. Avec les trois espaces, elle en prend 129.
- `75vw` prend un caractère de moins que `300px`, qui donne la même image en 127 caractères. L'unité doit rester. Le mode quirks n'accepte pas `300` dans une ombre (125 caractères) : toute la liste est ignorée, et la page est entièrement bleue.
- `7em` et `2in` prennent deux caractères de moins que `112px` et `192px`. Chacune de ces deux valeurs donne la même image en 128 caractères.
- Avec `2in 0` comme troisième ombre (123 caractères), l'épingle du milieu a sa tête en haut, comme les deux autres. 5 243 pixels changent.
- Avec `&` à la place du premier `*` (126 caractères aussi), body n'a pas d'ombre. Il ne reste que les tiges, et 9 216 pixels changent.
- Sans `margin:250-40` (112 caractères), body prend les marges de html. Il n'a plus de largeur, les têtes disparaissent donc, et les mêmes 9 216 pixels changent.
- Sans l'arrondi (108 caractères), les têtes sont carrées, et 3 667 pixels changent.
- Les deux règles sont imbriquées. Côte à côte, avec `}* *{`, la même image prend 128 caractères. Avec `}body{`, elle en prend 129.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 135 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 145 pixels diffèrent de la cible :

- 500 sont sur les deux côtés de la tige de droite, une colonne de pixels de chaque côté. `288q` font 272,13px, et non 272. Avec `272px`, ces 500 pixels sont identiques à la cible.
- 550 sont sur les bords des trois têtes, à moins de 1px du cercle.
- 95 sont en haut à gauche, sur le bord du disque caché de body. L'écart n'est que d'un niveau sur 255. Avec un body transparent, ils sont identiques à la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et la couleur sans `#` aussi. La page est entièrement bleue, et 27 369 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne fait que 250px de haut et body n'a pas de hauteur. Il ne reste que la tige du milieu, sans tête, et 22 369 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
