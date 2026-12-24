---
title: "Un dégradé trop grand pour sa boîte : une arche en 114 caractères"
ref: 2025-10-27
permalink: /fr/2025/10/27/un-degrade-trop-grand-pour-sa-boite/
description: "Comment un seul dégradé et une taille de police appliquée deux fois dessinent l'arche, le demi-disque et le rectangle de la cible CSS Battle du 27 octobre 2025."
target: /assets/targets/2025-10-27.png
target_url: https://cssbattle.dev/play/a4LxPSzgbqCAQnrm5RLP
colors: ["#fffce2", "#7c3219", "#c1a162"]
player: h_blierzt
chars: 114
score: 734.95
match: 100
code: |
  <stylE>*{margin:95 25 20;background:radial-gradient(1q at 50%92%,#C1A162,1em,#7C3219 0 50vh,#FE22)0-9pc;font:438%a
---

La cible du 27 octobre montre une grande arche brun-rouge sur un fond crème. Un demi-disque ocre remplit son ouverture, et les deux sont posés sur un rectangle ocre, aussi large que l'arche. H_Bliertz écrit un seul dégradé pour html et body. Sur html, il dessine l'arche et le demi-disque. Sur body, la police est si grande que la première couleur du dégradé remplit toute la boîte : c'est le rectangle.

La **Vue large** montre les copies du fond autour du canevas, et les **Couleurs pédagogiques** permettent de distinguer html, body et ces copies.

{% include animations/2025-10-27.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                       /* html et body */
  margin: 95 25 20;       /* html : 350 × 260px, body : 300 × 70px */
  background: radial-gradient(
    1q at 50% 92%,        /* un cercle, en bas de la boîte */
    #C1A162, 1em,         /* ocre jusqu'à 70px sur html, 307px sur body */
    #7C3219 0 50vh,       /* brun jusqu'à 150px */
    #FE22                 /* jaune, presque transparent */
  ) 0 -9pc;               /* 144px plus haut */
  font: 438% a            /* 4,38 fois la taille de police du parent */
```

## Comment ça marche

### 1. Deux boîtes, l'une dans l'autre

La balise `<stylE>` se retrouve dans head, qui n'est pas affiché. Il reste html et body, avec les mêmes marges : 95px en haut, 25px de chaque côté, 20px en bas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 25 à 375 | 95 à 355 | 350 × 260px |
| body | 50 à 350 | 190 à 260 | 300 × 70px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les deux boîtes remplissent la hauteur, moins leurs marges : 300 − 95 − 20 = 185px pour html, puis 185 − 95 − 20 = 70px pour body.

Pourtant, html fait 260px de haut. body est vide, et dans mon Chrome sa marge du haut compte deux fois dans la hauteur de html : 95 + 70 + 95 = 260px. Avec 1px de padding en haut de body, html fait 185px de haut. Cette hauteur compte : le centre du dégradé en dépend.

### 2. Une taille de police appliquée deux fois

Une taille de police en % est une part de celle du parent. Le `*` donne `438%` à html, puis à body :

- html : 16 × 4,38 = 70,08px ;
- body : 70,08 × 4,38 = 306,95px.

`1em` fait donc 70px sur html et 307px sur body. C'est la seule longueur du dégradé qui change.

### 3. Le dégradé de html

`1q` est le rayon d'un tout petit cercle : 0,945px. Les arrêts sont des longueurs, et ils vont bien au-delà. Le cercle continue simplement de grandir :

- ocre jusqu'à `1em`, 70px ;
- brun jusqu'à `50vh`, la moitié des 300px du canevas : 150px ;
- `#FE22` partout ailleurs.

`1em` est seul entre deux couleurs. C'est une indication : elle dit où se trouve le milieu du mélange. Le brun demande la position 0, qui est avant l'indication, il passe donc à 70px lui aussi. Il ne reste pas de place pour un mélange : l'ocre reste uni, puis le brun commence d'un coup.

La dernière couleur n'a pas de position. Elle serait à 0,945px, mais un arrêt ne peut pas passer avant le précédent, elle va donc à 150px.

`#FE22` est un jaune, `#FFEE22`, avec une opacité de 13 %. Sur le blanc de la page, il donne le crème.

### 4. Le centre remonte

`50%92%` met le centre au milieu de html, à 92 % de sa hauteur : 95 + 0,92 × 260 = 334,2. C'est sous le canevas.

`0-9pc` se lit comme deux valeurs, `0` et `-9pc`. `1pc` fait 16px, le fond monte donc de 144px. Le centre arrive à y = 190,2, sur le bord haut de body.

### 5. Le fond se répète

html est la racine de la page, son fond couvre donc tout le canevas. Une tuile a la taille de html, 350 × 260px, et elle se répète. La tuile principale va de y = -49 à y = 211. Les copies apportent le crème sur les côtés et en bas.

Leurs cercles restent hors de l'image :

- sur les côtés, les centres sont à 350px. Les cercles s'arrêtent juste à x = 0 et x = 400 ;
- en dessous, le centre suivant est à y = 450,2. Son cercle commence à y = 300,2, juste sous le canevas.

### 6. Sur body, une seule couleur

body reçoit le même dégradé, avec des tuiles de 300 × 70px. Ici, l'ocre va jusqu'à 307px. Aucun point d'une tuile n'est à plus de 164px de son centre, le brun et le jaune ne se voient donc jamais. body est un rectangle ocre uni.

La tuile principale de html continue 21px sous le haut de body, et ses cercles aussi. body est peint par-dessus et les coupe net.

Sur la cible, je mesure :

| | x | y | peint par |
| --- | --- | --- | --- |
| arche | 50 à 350 | 40 à 190 | html |
| demi-disque | 130 à 270 | 120 à 190 | html |
| rectangle | 50 à 350 | 190 à 260 | body |

## Notes de golf

Ci-dessous, les changements sont comptés par rapport à mon rendu du code officiel. Le crème de mon Chrome varie d'un niveau d'un pixel à l'autre, je compte donc un pixel comme changé quand un de ses canaux bouge de plus de 2 niveaux sur 255. « La même image » veut dire qu'aucun pixel ne change.

- `font:438%a` évite un deuxième fond. Avec une règle pour les deux boîtes et une pour html, `*{margin:95 25 20;background:#C1A162}&{background:…}`, et `70px` dans le dégradé, le code prend 125 caractères, et 20 pixels changent sur la courbe du demi-disque.
- Avec `70px` à la place de `1em`, et plus de `font` (104 caractères), body montre ses propres petites arches, et 12 742 pixels changent.
- `438%a` se passe d'espace après le `%`. Avec `438% a`, la même image prend 115 caractères. Le nom de police est nécessaire : sans lui (113 caractères), mon Chrome ignore tout le `font`, et 27 708 pixels changent.
- `font` est plus court que `font-size`, même avec un nom. Avec `font-size:438%`, la même image prend 118 caractères.
- `1q` donne un cercle, et un dernier arrêt qui n'est jamais trop loin. Avec `circle` à la place (118 caractères), `#FE22` se place dans le coin le plus éloigné, le brun s'efface lentement, et 63 710 pixels changent. Il faut `#FE22 0` pour retrouver la même image, en 120 caractères.
- `1q` prend un caractère de moins que `1px`, qui donne la même image en 115 caractères.
- `92%` va avec `-9pc`. `bottom` est aussi long que `50%92%`, mais il demande un plus grand décalage : avec `bottom` et `0-55vh`, le code prend 115 caractères, le centre monte de 0,2px, et 102 pixels changent.
- `0-9pc` n'a pas d'espace, car le signe moins commence un nouveau nombre. Avec `0 -9pc`, la même image prend 115 caractères. Avec `0-144px`, elle en prend 116.
- Le `0` doit rester. Avec `-9pc` seul (113 caractères), le fond part vers la gauche au lieu de monter, et 76 057 pixels changent.
- L'indication ne coûte rien : `#C1A162 1em` donne aussi la même image en 114 caractères. Sans `1em` (110 caractères), l'ocre disparaît, et 28 686 pixels changent.
- Un arrêt à `0` évite de réécrire la position. Avec `#7C3219 1em 50vh`, la même image prend 116 caractères.
- `50vh` prend un caractère de moins que `150px`, qui donne la même image en 115 caractères.
- `#FE22` prend deux caractères de moins que la couleur complète. Avec `#FFFCE2`, la même image prend 116 caractères.
- La troisième valeur de `margin:95 25 20` règle les hauteurs. Avec `95 25` (111 caractères), html ne fait que 110px de haut, body n'a plus de hauteur, et 54 518 pixels changent.
- En mode quirks, les marges n'ont pas besoin d'unité. Avec `px`, la même image prend 120 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 123 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 417 pixels diffèrent de la cible, avec la même façon de compter. Ils sont tous sur les deux courbes, à moins de 1px du bord. Sur mon rendu, la couleur y change d'un coup, alors que la cible a des couleurs mélangées. Les bords rectilignes sont identiques.

html descend jusqu'à y = 355, et sa marge du bas porte la page à 375px de haut. Mes rendus cachent la barre de défilement. Si la vôtre prend 15px à droite, html devient plus étroit, et 9 739 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 57 424 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il disparaît, et 58 254 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
