---
title: "Les coupures sont des outlines : une croix de quatre crochets en 126 caractères"
ref: 2025-11-19
permalink: /fr/2025/11/19/les-coupures-sont-des-outlines/
description: "Comment deux cadres blancs, coupés par les outlines orange de body et d'un h2 vide, dessinent les quatre crochets de la cible CSS Battle du 19 novembre 2025."
target: /assets/targets/2025-11-19.png
target_url: https://cssbattle.dev/play/srERoVfei1SLjR6Fo6qg
colors: ["#d86f45", "#ffffff"]
player: ludvig
chars: 126
score: 720.37
match: 100
code: |
  <h2><STYLE>&,&>*{border:5vw solid#FFF;background:#D86F45;margin:105 55;*{margin:-80 80;outline:solid#D86F45.63em;*{margin:85-5
---

La cible du 19 novembre montre une croix blanche sur un fond orange. Elle est faite de quatre crochets : un en haut, un en bas et un de chaque côté, tous ouverts vers le centre. Ludvig dessine deux cadres blancs, un large avec html et un haut avec body. Les outlines de body et d'un h2 vide, de la couleur du fond, coupent ensuite ces cadres en quatre crochets.

Les **Couleurs pédagogiques** montrent les outlines : dans les vraies couleurs, on ne voit que les coupures.

{% include animations/2025-11-19.html lang=page.lang %}

## Le code, aéré

```css
<h2>                              /* body > h2, sans contenu visible */
<STYLE>
&, & > * {                        /* html et body (head n'est pas affiché) */
  border: 5vw solid#FFF;          /* 20px */
  background: #D86F45;
  margin: 105 55;                 /* html : 290 × 90px */
  * {                             /* body et h2 */
    margin: -80 80;               /* body : 90 × 210px */
    outline: solid#D86F45.63em;   /* 10px sur body, 15px sur h2 */
    * {                           /* h2 */
      margin: 85-5                /* un trait de 60 × 0px, au milieu */
```

## Comment ça marche

### 1. Qui reçoit quoi

Le navigateur ajoute html, head et body. La balise `<STYLE>` se retrouve dans h2. head et la balise de style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et h2.

En dehors de toute autre règle, `&` vise html. Donc :

- `&,&>*` vise html et ses enfants : html et body ;
- le premier `*` imbriqué vise ce qu'il y a dedans : body et h2 ;
- le deuxième `*` imbriqué va un niveau plus loin : h2, mais pas body.

Ces sélecteurs ont tous la même spécificité, zéro. Quand deux règles donnent la même marge, c'est la dernière qui gagne : `-80 80` pour body, `85-5` pour h2.

| | bordure et fond | outline | marge |
| --- | --- | --- | --- |
| html | oui | non | `105 55` |
| body | oui | 10px | `-80 80` |
| h2 | non | 15px | `85-5` |

### 2. html est un cadre large

`5vw` fait 5 % des 400px du canevas : une bordure de 20px.

Les marges laissent 400 − 2 × 55 = 290px en largeur. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 105 = 90px. Son fond orange va à tout le canevas.

### 3. body est un cadre haut

Entre les bordures de html, il reste 250 × 50px. Les marges de 80px sur les côtés resserrent body : 250 − 2 × 80 = 90px. En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges. Elles sont négatives, elles s'ajoutent donc : 50 + 2 × 80 = 210px. body va de (155 ; 45) à (245 ; 255).

body est peint par-dessus html. Son fond orange cache le milieu des deux barres horizontales de html, sur 50 × 20px chacune.

### 4. L'outline de body coupe html

Un outline se dessine autour de la boîte, ne prend pas de place, et ici il est peint par-dessus la bordure de html. Dans `.63em`, un em est la taille de police de l'élément. Sur body, elle fait 16px : 0,63 × 16 = 10,08px, et Chrome arrondit à 10px, vers le bas.

Cet outline orange couvre html tout autour de body. Il coupe chaque barre de html des deux côtés de body : quatre coupures de 10px de large.

### 5. h2 n'est là que pour son outline

h2 n'a ni bordure, ni fond, ni hauteur. Entre les bordures de body, la place fait 50px de large et commence à y = 65. La marge du haut, 85px, met h2 à y = 150, en plein milieu. Les marges de -5px sur les côtés l'élargissent de 5px de chaque côté : 60px.

C'est une boîte de 60 × 0px, mais son outline se voit. Dans Chrome, le texte d'un h2 est 1,5 fois plus grand : 24px ici. Donc 0,63 × 24 = 15,12px, arrondis à 15px. L'outline couvre 60 + 2 × 15 = 90px en largeur, exactement la largeur de body, et 2 × 15 = 30px en hauteur. Il coupe les côtés gauche et droit de body, et le cadre haut devient deux crochets.

### 6. Quatre fois le même crochet

Sur la cible, je mesure :

| | x | y | ouvert |
| --- | --- | --- | --- |
| crochet du haut | 155 à 245 | 45 à 135 | en bas |
| crochet du bas | 155 à 245 | 165 à 255 | en haut |
| crochet de gauche | 55 à 145 | 105 à 195 | à droite |
| crochet de droite | 255 à 345 | 105 à 195 | à gauche |

Chacun fait 90 × 90px, avec un trait de 20px d'épaisseur. Il y a 30px entre le crochet du haut et celui du bas : c'est la hauteur de l'outline de h2. Les crochets des côtés sont à 10px des deux autres : c'est l'outline de body.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule déclaration d'outline donne deux épaisseurs. Avec ` 10px` dedans et `outline-width:15px` en plus pour h2, la même image prend 145 caractères.
- Les deux décimales sont nécessaires. Avec `.6em` (125 caractères), les outlines font 9px et 14px, et 216 pixels changent. Avec `.7em` (125 caractères aussi), ils font 11px et 16px, et 160 pixels changent.
- La balise h2 compte pour sa taille de police. Avec `<p>` (125 caractères), le deuxième outline ne fait que 10px, comme le premier, et 600 pixels changent. Avec `<h1>` (126 caractères), il fait 20px, et 400 pixels changent.
- Sans balise avant le style (122 caractères), il n'y a pas de deuxième outline : les côtés de body restent entiers, et 1 200 pixels changent.
- Les -5px de h2 comptent. Avec `85 0` (126 caractères aussi), l'outline de h2 ne fait que 80px de large. Il laisse 5px de blanc de chaque côté, et 300 pixels changent.
- html ne doit pas avoir l'outline. Avec `*{outline:solid#D86F45.63em;margin:85-5}` d'abord, puis `&,&>*{` pour html et body, et `&>*{margin:-80 80` pour body (128 caractères), l'outline de html coupe lui aussi les côtés de body, et 800 pixels changent.
- body a besoin de son fond. Donné à html seulement, avec `&{background:#D86F45}` (128 caractères), le fond laisse voir les barres de html à travers body, et 2 000 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, `&,&>*{`, `& *{` et `h2{`, la même image prend 129 caractères.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image en 127 caractères.
- `#D86F45.63em` et `85-5` se passent d'espace : un point ne peut pas faire partie d'une couleur, et le signe moins commence un nouveau nombre. Avec ces deux espaces, et ceux avant chaque `#` de la bordure et de l'outline, la même image prend 130 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, `85px -5px` a de nouveau besoin de son espace, et la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 137 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 38 440 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 40px de haut et body 125px, et 12 250 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
