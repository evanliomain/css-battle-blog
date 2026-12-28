---
title: "Tout dépasse de 40px : une croix à deux bras et un rectangle en 108 caractères"
ref: 2024-12-03
permalink: /fr/2024/12/03/tout-depasse-de-40px/
description: "Comment html et body, deux boîtes qu'on ne voit jamais, partagent deux ombres, l'une plus grande et l'autre plus petite que la boîte, pour dessiner la cible CSS Battle du 3 décembre 2024."
target: /assets/targets/2024-12-03.png
target_url: https://cssbattle.dev/play/33ihG7mPsk6dWaDq41mz
colors: ["#5dbcf9", "#ffffff"]
player: h_blierzt
chars: 108
score: 742.9
match: 100
code: |
  <stylE>*{margin:-3%360-12-21;bOx-shadow:-25vw 0 0 5ch#fff,53q 0 0-11q#fff;*{background:#5DBCF9;margin:92-140
---

La cible du 3 décembre montre des formes blanches sur un fond bleu ciel. À gauche, une barre verticale prend toute la hauteur, et deux barres horizontales la traversent. À droite, un petit rectangle est seul. Toutes ces formes font 40px d'épaisseur. H_Bliertz les dessine avec html et body, deux boîtes qu'on ne voit jamais. Elles ont les deux mêmes ombres. La première est plus grande que sa boîte, la seconde est plus petite. On voit seulement ce qui dépasse des boîtes, de 40px à chaque fois ou presque.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres, et la **Vue large** montre la grande partie qui est hors du canevas.

{% include animations/2024-12-03.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                              /* html, et body aussi */
  margin: -3% 360 -12 -21;       /* html : 61 × 324px */
  bOx-shadow:
    -25vw 0 0 5ch #fff,          /* 100px à gauche, 40px de plus de chaque côté */
    53q 0 0 -11q #fff;           /* 50,08px à droite, 10,39px de moins de chaque côté */
  * {                            /* body */
    background: #5DBCF9;         /* va à tout le canevas */
    margin: 92 -140              /* body : 341 × 140px */
```

## Comment ça marche

### 1. Deux boîtes qu'on ne voit pas

Le navigateur ajoute html, head et body. head et `<stylE>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, donc body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et html et body remplissent la hauteur qu'on leur donne, moins leurs marges. Une marge en % se compte sur la largeur, même en haut : `-3%` de 400 font -12px.

| | html | body |
| --- | --- | --- |
| marges | -12, 360, -12, -21 | 92 en haut et en bas, -140 sur les côtés |
| taille | 61 × 324px | 341 × 140px |
| x | -21 à 40 | -161 à 180 |
| y | -12 à 312 | 80 à 220 |

html n'a pas de fond, celui de body va donc à tout le canevas. Il n'est pas peint une seconde fois dans la boîte de body. Les deux boîtes sont transparentes, et tout ce qui est blanc est une ombre.

### 2. Une ombre plus grande, une plus petite

La quatrième longueur d'une ombre est son étalement. Il pousse chaque côté vers l'extérieur, ou vers l'intérieur s'il est négatif.

- `-25vw 0 0 5ch` : 40px de plus de chaque côté dans mon Chrome, où un 0 fait 8px de large. Puis 100px vers la gauche.
- `53q 0 0-11q` : 10,39px de moins de chaque côté, puis 50,08px vers la droite.

Avec deux boîtes, cela donne quatre copies :

| | x | y |
| --- | --- | --- |
| première ombre de html | -161 à -20 | -52 à 352 |
| seconde ombre de html | 39,47 à 79,69 | -1,61 à 301,61 |
| première ombre de body | -301 à 120 | 40 à 260 |
| seconde ombre de body | -100,53 à 219,69 | 90,39 à 209,61 |

La première ombre de html est tout entière hors du canevas. Les trois autres font l'image.

Une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. Chaque copie ne se voit donc que là où elle dépasse.

### 3. html : la barre verticale

La seconde ombre de html fait environ 40px de large, et elle arrive juste à droite de la boîte. Son bord gauche, à 39,47, est encore sous html. La boîte la coupe donc à x = 40. À droite, elle s'arrête à 79,69.

Elle est plus courte que html de 10,39px en haut et en bas. html dépasse du canevas de 12px des deux côtés, la barre prend donc quand même toute la hauteur.

### 4. body : deux barres pour une ombre

La première ombre a 40px de plus que body de chaque côté, et elle ne se déplace que sur le côté. Elle dépasse donc de 40px en haut et de 40px en bas. Le milieu, de y = 80 à y = 220, est sous la boîte de body : il manque. Une seule ombre donne les deux barres horizontales.

À droite, elle a gagné 40px et perdu 100px. Elle s'arrête 60px avant le bord de body, à x = 120.

### 5. body : le rectangle seul

La seconde ombre est plus petite que body, rien ne dépasse donc en haut ni en bas. Elle ne sort qu'à droite, de 50,08 − 10,39 = 39,69px. Le bord de body, à x = 180, coupe son côté gauche. L'étalement règle sa hauteur : 140 − 2 × 10,39 = 119,21px.

Pour vérifier qui dessine quoi, j'ai donné à body une ombre rouge et une ombre verte. Les deux barres horizontales deviennent rouges, le rectangle devient vert, et le reste de la barre verticale reste blanc.

La barre verticale traverse la boîte de body, de y = 80 à y = 220. C'est une ombre de html, et body ne peint rien par-dessus : elle se voit.

### 6. Face à la cible

| | calculé | cible |
| --- | --- | --- |
| barre verticale, x | 40 à 79,69 | 40 à 80 |
| barres horizontales, x | 0 à 120 | 0 à 120 |
| barres horizontales, y | 40 à 80, 220 à 260 | 40 à 80, 220 à 260 |
| rectangle, x | 180 à 219,69 | 180 à 220 |
| rectangle, y | 90,39 à 209,61 | 90 à 210 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste pour deux boîtes. Si html reçoit seulement l'ombre qui se voit, et body sa propre liste de deux ombres, la même image prend 135 caractères.
- Sans l'étalement de la première ombre (102 caractères), sa copie a exactement la hauteur de body. Les deux barres horizontales disparaissent, et 6 480 pixels changent.
- Sans celui de la seconde, `53q 0#fff` (102 caractères), la barre verticale et le rectangle font 50,08px de large, le rectangle est aussi haut que body, et 5 178 pixels changent.
- Le 0 placé avant l'étalement est le flou, et il doit rester. Avec `-25vw 0 5ch` (106 caractères), 5ch devient le flou, et 7 316 pixels changent. Avec `53q 0-11q` (106 caractères), le flou est négatif : le navigateur ignore toute la liste, et le canevas est tout bleu.
- `-25vw` prend un caractère de moins que `-100px`, et `5ch` un de moins que `40px`. Chacune de ces deux valeurs donne la même image en 109 caractères.
- `53q` et `-11q` sont des valeurs arrondies. Avec `50px` et `-10px`, le code prend 110 caractères, et 418 pixels changent, sur les bords de la barre verticale et du rectangle.
- `-3%` se termine par son propre séparateur. Avec `-12 360`, la même image prend 109 caractères.
- Les -12px sont là pour la barre. Avec `margin:0 360-12-21` (107 caractères), son ombre commence à y = 10,39, body commence 12px plus bas, et 2 904 pixels changent. Avec un 0 en bas, `margin:-3%360 0-21` (107 caractères), 2 904 pixels changent aussi, en bas.
- -21 est le premier nombre entier qui convient à gauche. Avec -20 (108 caractères aussi), la seconde ombre de html commence à 40,47, après le bord de la boîte. La colonne x = 40 est un mélange de blanc et de bleu sur 220 pixels.
- Sans les -140px, avec `margin:92 0` (106 caractères), body est aussi étroit que html. Les barres horizontales et le rectangle disparaissent, et 11 400 pixels changent.
- Le fond est exprès dans la règle imbriquée. Dans la première (108 caractères aussi), html colore le canevas, et body peint sa propre boîte en bleu. Il cache le milieu de la barre verticale : 5 600 pixels changent.
- `#fff` est écrit deux fois. Avec `color:fff` à la place, et aucune couleur dans les ombres, la même image prend 110 caractères.
- Un signe moins ou un `#` peut toucher la valeur d'avant. Avec un espace devant `-12`, `-21`, `-11q` et `-140`, la même image prend 112 caractères. Avec un espace devant chaque `#fff`, 110.
- Les règles sont imbriquées. Avec `}*>*{` à la place de `;*{`, la même image prend 110 caractères.
- Les majuscules de `stylE` et de `bOx-shadow` ne changent rien à l'image : les noms de balises et de propriétés ne tiennent pas compte de la casse. Avec `style` et `box-shadow`, j'obtiens la même image, en 108 caractères aussi.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 121 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 118 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG. Ses couleurs varient un peu près des bords, et son bleu est `#5ebcfa`, à un niveau du code en rouge et en bleu. Dans mon Chrome (version 159 au moment d'écrire), 418 pixels diffèrent de la cible de plus de 40 niveaux sur 255. 220 sont dans la dernière colonne de la barre verticale, et 196 sur les bords droit, haut et bas du rectangle : Chrome y mélange du blanc et du bleu. Les 2 derniers sont juste au-dessus du rectangle. Avec `50px` et `-10px`, il ne reste que ces 2 pixels. L'animation se termine avec les formes là où la cible les place.

L'image dépend de la police par défaut, à cause de `5ch`. Avec Arial en 16px, un 0 est plus large, la première ombre gagne 44,49px de chaque côté, et 1 260 pixels changent. Avec la police par défaut à 20px au lieu de 16px, elle gagne 50px, et 2 620 pixels changent. Avec `40px` à la place de `5ch`, j'obtiens la même image dans les deux cas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées. Il reste une bande blanche en haut du canevas, et 34 376 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 92px de haut, body fait 0px de haut, et 18 440 pixels changent. Avec en plus des hauteurs de 324px et de 140px, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
