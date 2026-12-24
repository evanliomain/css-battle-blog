---
title: "html à gauche, body à droite : un bloc entre huit bandes en 133 caractères"
ref: 2025-11-23
permalink: /fr/2025/11/23/html-a-gauche-body-a-droite/
description: "Comment cinq ombres sur une boîte sans largeur, tournée une fois pour html et deux fois pour body, dessinent le bloc rayé de la cible CSS Battle du 23 novembre 2025."
target: /assets/targets/2025-11-23.png
target_url: https://cssbattle.dev/play/KKdp5P9272zuL65tBbCD
colors: ["#51a499", "#eeee88", "#000000"]
player: h_blierzt
chars: 133
score: 712.6
match: 100
code: |
  <stylE>*{background:#51A499;margin:30%50%;box-shadow:0 0 0 63q#EE8,37q 0 0 48q,69q 0 0 37q#EE8,95px 0 0 26q,132q 0 0 5vh#EE8;scale:-1
---

La cible du 23 novembre montre un grand bloc jaune pâle sur un fond bleu-vert. Quatre bandes dépassent de chaque côté, tour à tour noires et jaunes. Elles sont de moins en moins hautes vers l'extérieur. H_Bliertz donne la même boîte, sans largeur, et les cinq mêmes ombres à html et à body. Un demi-tour envoie les bandes de html à gauche. body fait un demi-tour de plus, et ses bandes sont à droite.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html de celles de body.

{% include animations/2025-11-23.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                         /* html et body */
  background: #51A499;      /* le canevas */
  margin: 30% 50%;          /* html : 0 × 60px, au milieu */
  box-shadow:               /* la première est au-dessus */
    0 0 0 63q #EE8,         /* bloc central */
    37q 0 0 48q,            /* pas de couleur : noir */
    69q 0 0 37q #EE8,
    95px 0 0 26q,           /* encore noir */
    132q 0 0 5vh #EE8;      /* la bande extérieure */
  scale: -1                 /* un demi-tour */
```

## Comment ça marche

### 1. Une boîte sans largeur

Il n'y a pas d'autre balise que `<stylE>` : un nom de balise peut mélanger majuscules et minuscules. Le navigateur ajoute html, head et body. La balise style se retrouve dans head, et aucun des deux n'est affiché. Il reste deux boîtes, html et body.

Les marges en % se calculent toujours sur la largeur, même en haut et en bas. Pour html, 30 % de 400px font 120px, et 50 % font 200px. Sur les côtés, 400 − 2 × 200 = 0 : html n'a aucune largeur. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre moins ses marges : 300 − 2 × 120 = 60px.

body reçoit les mêmes marges, mais calculées sur la largeur de html. 30 % et 50 % de 0 font 0. En mode quirks, body remplit aussi la hauteur de html. Les deux boîtes sont donc au même endroit : 0 × 60px, à x = 200, de y = 120 à y = 180.

### 2. Cinq ombres élargies

Les quatre valeurs de chaque ombre sont le décalage horizontal, le décalage vertical, le flou et l'étalement. L'étalement ajoute la même longueur sur les quatre côtés. À partir d'une boîte de 0 × 60px, un étalement de `63q` donne 2 × 59,53 = 119,06px de large et 60 + 119,06 = 179,06px de haut. Un `q` est un quart de millimètre, soit 0,945px.

| ombre | décalage | étalement | taille |
| --- | --- | --- | --- |
| `0 0 0 63q` | 0 | 59,53px | 119,06 × 179,06px |
| `37q 0 0 48q` | 34,96px | 45,35px | 90,71 × 150,71px |
| `69q 0 0 37q` | 65,20px | 34,96px | 69,92 × 129,92px |
| `95px 0 0 26q` | 95px | 24,57px | 49,13 × 109,13px |
| `132q 0 0 5vh` | 124,72px | 15px | 30 × 90px |

`5vh` fait 5 % des 300px de hauteur. Aucune ombre ne monte ni ne descend, elles sont donc toutes centrées sur y = 150.

### 3. Chacune couvre presque toute la suivante

La première ombre de la liste est peinte au-dessus, et la dernière tout en dessous. Chaque ombre va plus loin à droite que la précédente, mais elle commence sous elle. Seul son bout de droite dépasse : 20,79px, puis 19,84px, 19,41px et 20,16px. Ce sont les quatre bandes.

Deux ombres n'ont pas de couleur dans le code. Elles prennent celle du texte, noire par défaut.

### 4. Un demi-tour, puis deux

Les décalages sont tous positifs, les bandes sont donc toutes à droite du bloc. `scale:-1` retourne une boîte de gauche à droite et de haut en bas. Cela revient à un demi-tour autour de son centre, ici (200 ; 150). Les bandes de html passent à gauche.

body est dans html, il tourne donc avec lui. Mais il a aussi son propre `scale:-1`. Les deux demi-tours font un tour complet, et les bandes de body reviennent à droite. J'ai vérifié avec un texte rouge : avec du rouge sur body seulement, les deux bandes sombres de droite deviennent rouges, et celles de gauche restent noires.

body est peint après html. Son bloc central couvre celui de html. Ses autres ombres commencent à x = 189,61, sous ce bloc, elles ne cachent donc rien à gauche.

Le fond de html va à tout le canevas. Celui de body a une boîte sans largeur : quand je le mets en rouge, aucun pixel ne change.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bloc central | 140 à 260 | 60 à 240 | 120 × 180px |
| bandes noires intérieures | 120 à 140, 260 à 280 | 75 à 225 | 20 × 150px chacune |
| bandes jaunes intérieures | 100 à 120, 280 à 300 | 85 à 215 | 20 × 130px chacune |
| bandes noires extérieures | 80 à 100, 300 à 320 | 95 à 205 | 20 × 110px chacune |
| bandes jaunes extérieures | 60 à 80, 320 à 340 | 105 à 195 | 20 × 90px chacune |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Cinq ombres sont écrites, pour neuf formes. Avec les neuf ombres écrites, dont quatre avec un décalage négatif, et sans `scale`, le code prend 186 caractères. 986 pixels changent, tous sur les bords des formes.
- `scale:-1` est dans la même règle que le reste, il s'applique donc deux fois à body, et c'est ce qui sépare les deux côtés. Sans lui (124 caractères), toutes les bandes sont à droite, et 10 398 pixels changent. Avec `*{scale:-1` à la place, pour body seulement, le code prend 135 caractères, et 320 pixels changent, tous sur les bords.
- `rotate:180deg` donne la même image en 138 caractères.
- Les marges en % valent 0 sur body, une seule règle suffit donc pour les deux boîtes. Avec `margin:120 200` (134 caractères), body reçoit aussi les 200px et quitte le centre : 34 450 pixels changent. Avec `*{margin:0` en plus à la fin, la même image prend 145 caractères.
- Il faut les `50%` pour avoir une boîte sans largeur. Avec `margin:30%` (130 caractères), html fait 160px de large, et 30 505 pixels changent.
- Le noir n'est pas écrit. Avec `#000` dans deux ombres, la même image prend 141 caractères.
- L'ordre de la liste compte. Avec la liste à l'envers (133 caractères aussi), les petites ombres passent sur les grandes, et 17 256 pixels changent.
- `q` économise un caractère sur sept valeurs. Avec `60px`, `35px`, `45px`, `65px`, `35px`, `25px` et `125px`, et `15px` à la place de `5vh`, le code prend 141 caractères. 1 788 pixels changent, tous sur les bords.
- `5vh` prend un caractère de moins que `15px`. Avec `15px`, la même image prend 134 caractères.
- La troisième valeur de chaque ombre, le flou, est nécessaire. Sans elle (123 caractères), l'étalement devient un flou, et 40 964 pixels changent.
- Pas besoin d'espace après un `%` ni avant un `#`. Avec un espace dans la marge, la même image prend 134 caractères. Avec un espace avant le `#` des trois couleurs d'ombre, elle en prend 136.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 142 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 31 076 pixels diffèrent de la cible. 29 288 d'entre eux sont à l'intérieur des formes jaunes, d'un seul niveau sur 255 : `#EE8` donne `#eeee88`, et la cible a `#eded87`. Les 1 788 autres sont sur les bords des formes. En `q`, ces bords tombent entre deux pixels, à moins d'un demi-pixel de ceux de la cible. Avec les longueurs en pixels entiers, ces 1 788 pixels sont bons, à ce seul niveau près.

La page ne doit pas avoir de doctype. Avec un doctype, html et body n'ont pas de hauteur, les formes perdent 60px de hauteur, et 17 128 pixels changent. Avec `height:60px` en plus, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
