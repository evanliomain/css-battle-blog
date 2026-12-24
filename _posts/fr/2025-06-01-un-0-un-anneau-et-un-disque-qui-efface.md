---
title: "Un 0, un anneau et un disque qui efface : un 9 blanc en 123 caractères"
ref: 2025-06-01
permalink: /fr/2025/06/01/un-0-un-anneau-et-un-disque-qui-efface/
description: "Comment les deux mêmes ombres sur html et body dessinent un 0, un anneau et un disque violet qui efface une barre, pour faire le 9 de la cible CSS Battle du 1er juin 2025."
target: /assets/targets/2025-06-01.png
target_url: https://cssbattle.dev/play/rAF4Ler2ROggUKcCH38k
colors: ["#9076d8", "#ffffff"]
player: h_blierzt
chars: 123
score: 723.86
match: 100
code: |
  <stylE>*{border-radius:6in;margin:80 170;box-shadow:0 0 0 32q#fff,-48q -36q 0 4pc#9076D8;*{background:#9076D8;margin:0 0 80
---

La cible du 1er juin montre un grand 9 blanc sur un fond violet, avec un trait de 30px d'épaisseur. H_Bliertz le dessine avec html et body, et une règle qui leur donne à tous les deux les deux mêmes ombres. L'ombre blanche de html dessine un 0, celle de body dessine un anneau sur sa moitié haute. L'ombre violette de body est un grand disque qui efface la barre gauche du 0, juste sous l'anneau.

Les **Couleurs pédagogiques** permettent de distinguer les quatre ombres. Dans les vraies couleurs, deux d'entre elles ne se voient pas sur le fond.

{% include animations/2025-06-01.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html, puis body */
  border-radius: 6in;           /* aussi rond que la boîte le permet */
  margin: 80 170;               /* html : 60 × 140px */
  box-shadow:
    0 0 0 32q#fff,              /* blanche, 30,24px tout autour */
    -48q -36q 0 4pc#9076D8;     /* violette, en haut à gauche, 64px de plus */
  * {                           /* body */
    background: #9076D8;        /* va au canevas */
    margin: 0 0 80              /* 60 × 60px, en haut de html */
```

## Comment ça marche

### 1. Deux boîtes pour deux règles

Le navigateur ajoute html, head et body. La balise `<style>` est dans head, et aucun des deux n'est affiché : il reste deux boîtes. Le E majuscule de `<stylE>` ne change rien : avec `<style>`, aucun pixel ne change dans mon Chrome.

`*` vise html et body. Le `*` imbriqué ne vise que les éléments placés dans un autre, donc body reçoit sa marge et html non.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 170 à 230 | 80 à 220 | 60 × 140px |
| body | 170 à 230 | 80 à 140 | 60 × 60px |

170px de chaque côté laissent 400 − 2 × 170 = 60px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 80 = 140px. body fait pareil dans html : 140 − 80 = 60px.

### 2. Une pilule et un disque

`6in` fait 576px, bien trop pour des boîtes de 60px de large. Le navigateur réduit le rayon jusqu'à ce qu'il tienne, ici à 30px, la moitié de la largeur. html a donc deux bouts ronds et des côtés droits. body est un carré, il devient un disque.

### 3. L'ombre blanche dessine un 0 et un anneau

`0 0 0 32q#fff` n'a ni décalage ni flou, seulement une extension : elle grandit de 30,24px de chaque côté. Une ombre extérieure n'est jamais peinte dans sa propre boîte, chaque boîte laisse donc un trou. Autour de html, cela donne un 0. Autour de body, un anneau.

body est peint après html. Son anneau recouvre exactement le haut du 0. Son bas traverse le trou du 0 et ferme la boucle du 9.

Il reste une chose à faire : le 0 a une barre à gauche que le 9 n'a pas.

### 4. Le disque violet efface une barre

`4pc` fait 64px. Autour de body, la deuxième ombre est un disque de 60 + 2 × 64 = 188px. `-48q -36q` le déplace de 45,35px vers la gauche et de 34,02px vers le haut.

L'ordre fait le reste :

- dans une liste `box-shadow`, la première ombre est au-dessus, le disque passe donc sous l'anneau blanc ;
- le disque appartient à body, il passe donc sur le 0 de html.

Le disque efface la barre de gauche jusqu'à la queue. Il passe aussi sur la barre de droite, mais seulement là où l'anneau le recouvre.

### 5. Une coupe presque plate

Sur la cible, la queue va de x = 140 à x = 170, et son bout est plat, à y = 170. Le disque la coupe avec une courbe. Son centre est en (154,65 ; 75,98) et son rayon fait 94px. Son point le plus bas est à x = 154,65, presque au milieu de la queue, et à y = 75,98 + 94 = 169,98. Des deux côtés de la queue, le bord du disque est moins de 1,3px plus haut.

### 6. Violet sur violet

Seul body a un fond. html n'en a pas, le fond de body va donc à tout le canevas. C'est ce canevas qu'on voit dans le trou de l'anneau et dans celui de la queue. Avec `pink` comme fond, les deux trous deviennent roses.

html a aussi l'ombre violette. Elle est sous le 0 de html, et elle a la couleur du canevas : elle ne se voit pas.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| extérieur du 9 | 140 à 260 | 50 à 250 |
| trou de l'anneau | 170 à 230 | 80 à 140 |
| barre de droite | 230 à 260 | de y = 110 jusqu'à la courbe |
| bout de la queue | 140 à 170 | 170 |
| point le plus bas de la courbe intérieure | | 220 |

## Notes de golf

Ci-dessous, je compare chaque variante à mon rendu du code officiel. Je ne compte pas les pixels qui diffèrent d'un seul niveau de couleur sur 255, ce qui ne se voit pas à l'œil nu. « La même image » veut dire qu'aucun autre pixel ne change.

- Un seul `box-shadow` pour deux boîtes. Avec l'ombre blanche dans la première règle, et les deux ombres réécrites dans la règle de body, la même image prend 148 caractères.
- Inverser les deux ombres ne coûte rien, mais un seul ordre marche. Avec la violette en premier (123 caractères aussi), elle couvre la blanche, et 11 076 pixels changent.
- Sans l'ombre violette (100 caractères), la barre de gauche revient, et 1 037 pixels changent.
- Les deux décalages sont nécessaires. Avec `0` à la place de `-48q` (120 caractères), le disque efface la barre de droite autant que celle de gauche, et 852 pixels changent. Avec `0` à la place de `-36q` (120 caractères), il descend trop bas, et 1 140 pixels changent.
- `4pc` prend un caractère de moins que `64px`, pour la même longueur.
- `32q` prend un caractère de moins que `30px`, et fait 0,24px de plus. Avec `30px` (124 caractères), 767 pixels changent, tous sur les bords.
- `-48q` et `-36q` prennent un caractère de moins que `-45px` et `-34px`. Avec `-45px`, 30 pixels changent. Avec `-34px`, l'image est la même.
- `6in` doit seulement être assez grand. `30px` donne la même image en 124 caractères. `50%` est aussi court que `6in`, mais il change la pilule de html en ellipse, et 2 581 pixels changent.
- La deuxième règle est imbriquée. Écrite après la première, avec `* *{`, la même image prend 125 caractères.
- `margin:0 0 80` donne la hauteur de body. Avec `margin:0;height:60`, la même image prend 128 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 129 caractères.
- Pas d'espace avant le `#` des deux ombres. Avec ces espaces, la même image prend 125 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 024 pixels diffèrent de la cible de plus d'un niveau de couleur. Ils sont tous à moins de 1,5px d'un bord. Deux choses se remarquent :

- le bout de la queue est légèrement creux, alors que celui de la cible est plat ;
- l'extérieur du 9 fait 0,24px de trop de chaque côté, ses bords droits sont donc un peu flous.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 30 924 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 80px de haut, body n'a pas de hauteur, et 12 262 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
