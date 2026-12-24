---
title: "Une rangée sur deux vient de body : un mur de briques en 120 caractères"
ref: 2025-11-29
permalink: /fr/2025/11/29/une-rangee-sur-deux-vient-de-body/
description: "Comment une seule border-image partagée par html et body, et un demi-tour de body, dessinent les huit briques de la cible CSS Battle du 29 novembre 2025."
target: /assets/targets/2025-11-29.png
target_url: https://cssbattle.dev/play/8rJhdtt1IyLTs3p32RDZ
colors: ["#fae8df", "#be6565"]
player: ludvig
chars: 120
score: 727.45
match: 100
code: |
  <STYLE>*{margin:85 25%15;*{background:#D512;margin:-70 0 70;scale:-1}border-image:120/30%30%30%60%conic-gradient(#BE6565
---

La cible du 29 novembre montre un mur de briques sur un fond rose très pâle. Il y a quatre rangées, chacune avec une brique longue et une courte, qui changent de côté d'une rangée à l'autre. Ludvig donne à html et à body la même image de bordure, qui dessine quatre briques dans les coins de chaque boîte. body monte ensuite de 70px et fait un demi-tour : ses deux rangées se glissent entre celles de html.

Les **Couleurs pédagogiques** permettent de distinguer les briques de html de celles de body.

{% include animations/2025-11-29.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {                           /* html et body */
  margin: 85 25%15;           /* html : 200 × 200px */
  * {                         /* body */
    background: #D512;        /* le canevas : un orange translucide */
    margin: -70 0 70;         /* la taille de html, 70px plus haut */
    scale: -1                 /* demi-tour : briques longues à droite */
  }
  border-image:               /* html et body à nouveau */
    120                       /* des coins de 120px dans l'image */
    /30%30%30%60%             /* peints sur 60px de haut, 120 ou 60px de large */
    conic-gradient(#BE6565    /* une seule couleur : une image unie */
```

## Comment ça marche

### 1. Deux boîtes de la même taille

Le navigateur ajoute html, head et body. La balise style va dans head, et aucun des deux n'est affiché. Il reste deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le `*` imbriqué a besoin d'un parent, il ne vise donc pas html. Il donne à body sa propre marge.

Pour html, `margin:85 25%15` veut dire 85px en haut, 25 % sur les côtés et 15px en bas. 25 % des 400px du canevas font 100px, html fait donc 400 − 2 × 100 = 200px de large. La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges. 300 − 85 − 15 = 200px.

body remplit html, moins ses propres marges. Elles font -70px en haut et 70px en bas, elles s'annulent donc : body fait aussi 200px de haut, mais il commence 70px plus haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 100 à 300 | 85 à 285 | 200 × 200px |
| body | 100 à 300 | 15 à 215 | 200 × 200px |

### 2. Une image qui n'a que des coins

`conic-gradient(#BE6565` n'a qu'une couleur, il fait donc une image unie, de la taille de la boîte : 200 × 200px.

`border-image` découpe cette image en neuf morceaux : quatre coins, quatre bords et un milieu. Le `120` place les coupes à 120px de chaque bord. Chaque coin est un morceau de 120 × 120px. Mais 120 + 120 dépasse 200 : il ne reste rien pour les bords, et ils ne sont pas peints. Le milieu n'est pas peint non plus, parce que le mot `fill` n'y est pas.

J'ai vérifié la taille des morceaux avec une image rouge sur ses 100 premiers pixels et bleue ensuite. Dans les coins du haut de html, 50px sur 60 sont rouges : 100px sur 120, ramenés à 60.

### 3. Des coins étirés en briques

Après la barre oblique viennent les tailles de la bordure peinte : haut, droite, bas, gauche. Ce sont des pourcentages de la boîte :

- 30 % de 200 font 60px, pour le haut, la droite et le bas ;
- 60 % de 200 font 120px, pour la gauche.

Chaque coin est étiré à cette taille. À gauche, les briques font 120 × 60px. À droite, elles font 60 × 60px. Entre les deux, il reste 200 − 120 − 60 = 20px.

Aucune bordure n'est déclarée : son style est `none` et sa largeur est 0. L'image est peinte quand même, à l'intérieur de la boîte, et elle ne prend pas de place. C'est pour cela que body peut remplir tout html.

### 4. Un demi-tour pour body

La `border-image` est écrite après la règle imbriquée, mais elle appartient toujours au premier `*`. Elle s'applique donc à html et à body, et body a les quatre mêmes briques.

`scale:-1` retourne body de gauche à droite et de haut en bas. C'est la même chose qu'un demi-tour : avec `rotate:180deg`, aucun pixel ne change. body tourne autour de son propre centre, (200 ; 115), il reste donc en place. Ses briques longues passent à droite, et ses courtes à gauche.

### 5. Quatre rangées

Chaque boîte fait deux rangées, une en haut et une en bas, avec 200 − 2 × 60 = 80px entre les deux. body est 70px plus haut, une de ses rangées de 60px tient donc dans le vide de html, avec 10px de chaque côté. De la même façon, la première rangée de html tient dans le vide de body.

Sur la cible, je mesure :

| rangée | y | brique de gauche | brique de droite | boîte |
| --- | --- | --- | --- | --- |
| 1 | 15 à 75 | x = 100 à 160 | x = 180 à 300 | body |
| 2 | 85 à 145 | x = 100 à 220 | x = 240 à 300 | html |
| 3 | 155 à 215 | x = 100 à 160 | x = 180 à 300 | body |
| 4 | 225 à 285 | x = 100 à 220 | x = 240 à 300 | html |

### 6. Un orange translucide pour le fond

`#D512` est le raccourci de `#DD551122` : un orange avec une opacité de 34 sur 255, environ 13 %. Derrière, la page est blanche. Dans mon Chrome, le résultat est `#fae8df`, un rose très pâle.

html n'a pas de fond, celui de body va donc à tout le canevas. Il n'est pas peint une deuxième fois dans la boîte de body : la couleur est la même partout. Le demi-tour n'y change rien non plus. Avec un dégradé du rouge au bleu à la place, et sans les briques, le canevas est le même avec et sans `scale:-1`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule `border-image` pour deux boîtes, grâce à `*`. Avec `&` à la place du premier `*` (120 caractères aussi), seul html a des briques : les rangées 1 et 3 disparaissent, et 21 600 pixels changent.
- La `border-image` vient en dernier, sa parenthèse n'est donc jamais fermée. Placée avant la règle imbriquée, elle a besoin d'un `)`, et la même image prend 121 caractères.
- La deuxième règle est imbriquée. Avec deux règles côte à côte, la deuxième commençant par `* *{`, la même image prend 123 caractères.
- `120` doit seulement faire au moins la moitié de l'image, donc 100 ou plus. Avec `99` (119 caractères), il reste 2px entre les coins. Les bords reviennent, étirés dans les vides, et 10 400 pixels changent.
- Les quatre tailles sont en pourcentage, et n'ont pas besoin d'espace entre elles. Avec `60px 60px 60px 120px`, la même image prend 129 caractères.
- La quatrième taille fait les briques longues. Sans elle (117 caractères), la gauche prend la taille de la droite, toutes les briques font 60px de large, et 14 400 pixels changent.
- `25%` sert aussi à économiser un espace : `25%15` est lu comme deux valeurs. Avec `100 15`, la même image prend 121 caractères.
- Pas d'espace après les `%` : avec un espace après chacun des cinq, la même image prend 125 caractères.
- `conic-gradient` prend un caractère de moins que `linear-gradient`, qui donne la même image.
- `scale:-1` retourne aussi body de haut en bas, ce qui ne se voit pas : ses deux rangées sont pareilles. Un miroir de gauche à droite seulement, `scale:-1 1`, donne la même image en 122 caractères, et `rotate:180deg` en 125. Sans `scale` (111 caractères), toutes les briques longues sont à gauche, et 4 800 pixels changent.
- Les deux 70 de body vont ensemble. Avec `margin:0` (113 caractères), body est exactement sur html. Les briques longues et courtes bouchent leurs vides, il ne reste que deux barres pleines, et 24 000 pixels changent. Avec `-70 0 0` (119 caractères), body fait 270px de haut, ses briques 81px, et 7 800 pixels changent.
- Le fond doit être sur body seulement. Sur les deux boîtes, avec `background:#D512` dans la première règle (120 caractères aussi), celui de html prend le canevas et body peint le sien par-dessus, sur 200 × 200px : 18 400 pixels changent.
- `#D512` prend deux caractères de moins qu'une couleur à 6 chiffres comme `#FAE8DF`, qui donne la même image en 122 caractères.
- Pas besoin de `border`. Avec `border:solid;` en plus (133 caractères), body doit tenir dans une bordure de 3px, il ne fait plus que 194px de large et de haut, et 2 340 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 128 caractères.
- Rien n'est fermé à la fin. Avec `)}</STYLE>` en plus, la même image prend 130 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les huit briques sont identiques à la cible, au pixel près. Le fond est à un niveau d'écart : `#fae8df` dans mon rendu, `#fae7df` dans la cible. Cela fait 76 800 pixels différents, de 1 niveau de vert sur 255. Avec `#FAE7DF` à la place de `#D512`, aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 44 800 pixels changent. Ajouter `px` ne suffit pas : html et body n'ont alors plus de hauteur, il n'y a plus aucune brique, et 43 200 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
