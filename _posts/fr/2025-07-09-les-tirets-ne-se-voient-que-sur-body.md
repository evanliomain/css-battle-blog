---
title: "Les tirets ne se voient que sur body : quatre blocs sombres autour d'un carré vert en 113 caractères"
ref: 2025-07-09
permalink: /fr/2025/07/09/les-tirets-ne-se-voient-que-sur-body/
description: "Comment html et body dessinent la cible CSS Battle du 9 juillet 2025 avec la même bordure en tirets et le même outline, l'une des deux boîtes étant agrandie huit fois par zoom."
target: /assets/targets/2025-07-09.png
target_url: https://cssbattle.dev/play/jj7YQvOtHuqRHcnRxYls
colors: ["#2e312b", "#dadada", "#7aa70a"]
player: pindaros
chars: 113
score: 736.25
match: 100
code: |
  <style>*{border:5vw dashed#2E312B;margin:130 180;outline:5vw solid#7AA70A;*{background:#4443;margin:-25-95;zoom:8
---

La cible du 9 juillet montre quatre grands blocs gris foncé dans les coins d'un fond gris clair. Une croix claire les sépare. Au centre, il y a un carré vert olive, avec un petit carré sombre à l'intérieur. Pindaros écrit une seule bordure en tirets et un seul outline, et html et body les reçoivent tous les deux. Sur html, ils font le centre. Sur body, agrandi huit fois, les tirets deviennent les quatre blocs, et les trous entre eux font la croix.

Les **Couleurs pédagogiques** permettent de distinguer html de body, et la **Vue large** montre jusqu'où body dépasse du canevas.

{% include animations/2025-07-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  border: 5vw dashed#2E312B;     /* 20px */
  margin: 130 180;               /* html : 40 × 40px */
  outline: 5vw solid#7AA70A;     /* 20px, autour de la bordure */
  * {                            /* body */
    background: #4443;           /* va à tout le canevas */
    margin: -25-95;              /* 190 × 50px avant le zoom */
    zoom: 8                      /* 1520 × 400px */
```

## Comment ça marche

### 1. Deux boîtes, une règle pour les deux

La page n'a aucune balise visible. Le `<style>` se retrouve dans head, et aucun des deux n'est affiché. Il reste deux boîtes : html, et body à l'intérieur.

Le `*` extérieur vise les deux, elles reçoivent donc toutes les deux la bordure, l'outline et les marges. Le `*` imbriqué demande un élément à l'intérieur d'un autre : il vise body, pas html. Il donne à body ses propres marges, un fond et un zoom.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 180 à 220 | 130 à 170 | 40 × 40px |
| body | -560 à 960 | -50 à 350 | 1520 × 400px |

### 2. html fait le petit carré sombre

`margin:130 180` laisse 400 − 2 × 180 = 40px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 130 = 40px.

`5vw` fait 5 % des 400px du canevas : 20px. Deux bordures de 20px prennent toute la boîte, il ne reste rien à l'intérieur.

La bordure est en tirets, mais cela ne se voit pas. Sur la grande bordure de body, je mesure des tirets deux fois plus longs que l'épaisseur de la bordure. Ici, cela ferait 40px, tout le côté. Chaque côté est donc rempli, et le carré est plein. Avec une bordure pleine sur html, aucun pixel ne change.

### 3. L'outline fait le carré vert

Un outline se dessine à l'extérieur de la bordure, et ne prend pas de place dans la mise en page. Avec 20px de chaque côté, il va de x = 160 à 240, et de y = 110 à 190. C'est le carré vert de 80 × 80px, autour du carré sombre.

### 4. body, huit fois plus grand

L'intérieur de html fait 0 × 0px, au point (200 ; 150), le centre du canevas. Les marges négatives font sortir body de tous les côtés. Sans le zoom, il ferait 2 × 95 = 190px de large et 2 × 25 = 50px de haut.

`zoom:8` multiplie les marges, la bordure et l'outline de body :

| | écrit | avec le zoom |
| --- | --- | --- |
| marges | -25 et -95 | -200px et -760px |
| bordure | 20px | 160px |
| outline | 20px | 160px |
| boîte | 190 × 50 | 1520 × 400px |

Le centre de body reste en (200 ; 150).

### 5. Les tirets font les blocs

La bordure du haut de body va de y = -50 à y = 110, et celle du bas de y = 190 à y = 350. Entre les deux, il reste 400 − 2 × 160 = 80px : la barre horizontale de la croix.

Le long de ces deux bordures, je mesure quatre tirets de 320px. Ils laissent 1520 − 4 × 320 = 240px, partagés entre trois trous de 80px :

| | x |
| --- | --- |
| premier tiret | -560 à -240 |
| trou | -240 à -160 |
| deuxième tiret | -160 à 160 |
| **trou du milieu** | **160 à 240** |
| troisième tiret | 240 à 560 |
| trou | 560 à 640 |
| quatrième tiret | 640 à 960 |

Le trou du milieu est la barre verticale de la croix. Le canevas ne montre que la fin du deuxième tiret et le début du troisième, en haut et en bas : quatre blocs de 160 × 110px.

Les bordures gauche et droite de body n'ont pas de trou, mais elles sont hors du canevas : la première s'arrête à x = -400, l'autre commence à x = 800.

### 6. Un outline qui ne se voit jamais

body a aussi un outline, de 160px d'épaisseur. Il entoure body, son bord intérieur est donc à 50px au-dessus du canevas, à 50px en dessous, et à 560px à gauche et à droite. Je l'ai essayé en rouge : aucun pixel ne change.

### 7. Le fond passe au canevas

html n'a pas de fond, le navigateur peint donc celui de body sur tout le canevas, et pas dans la boîte de body.

`#4443`, c'est `#444` avec un quatrième chiffre pour l'opacité : 3 sur 15, soit 20 %. Sur le blanc de la page, cela donne 0,2 × 68 + 0,8 × 255 = 217,6, donc 218. C'est le gris clair `#dadada` de la croix.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est écrite une seule fois, pour deux boîtes. body ne fait que changer sa taille.
- L'outline est aussi dans la règle partagée, parce que celui de body est hors du canevas. Avec l'outline sur html seulement, `&{outline:5vw solid#7AA70A}*{…`, la même image prend 115 caractères.
- `zoom:8` agrandit d'un coup la bordure et les marges de body. Sans zoom, `margin:-200-760;border-width:40vw` donne la même image en 126 caractères.
- Les deux marges de body règlent les deux barres de la croix. Avec `-25-96` (113 caractères aussi), body fait 1536px de large, la barre verticale de la croix fait environ 85px de large au lieu de 80, et 1 320 pixels changent. Avec `margin:-95` (110 caractères), les bordures du haut et du bas sortent du canevas, et les 70 400 pixels des quatre blocs sont perdus. Avec `margin:-25` (110 caractères), body ne fait que 400px de large, ses tirets n'ont plus de trou, et les 43 200 pixels de la croix deviennent sombres.
- `dashed` prend un caractère de plus que `solid`, mais c'est ce qui ouvre la barre verticale. Avec `solid` (112 caractères), 17 600 pixels changent.
- Le fond est dans la règle imbriquée. Dans la règle extérieure, le code est aussi long, mais html a un fond aussi. body peint alors le sien par-dessus : la croix et le petit carré reçoivent une couche de gris en plus, et 44 800 pixels changent. Avec le fond sur html seulement, `&{background:#4443}*{…`, la même image prend 115 caractères.
- `#4443` prend deux caractères de moins que `#DADADA`, qui donne la même image en 115 caractères.
- `5vw` prend un caractère de moins que `20px`. Avec `20px` pour la bordure et pour l'outline, la même image prend 115 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 122 caractères. L'espace doit revenir aussi : Chrome refuse `-25px-95px`.
- Pas d'espace dans `-25-95` : le signe moins suffit. Avec un espace, la même image prend 114 caractères.
- Pas d'espace non plus avant le `#` de la bordure. Avec un espace, la même image prend 114 caractères.
- Les règles sont imbriquées. Avec `}*>*{` pour body, la même image prend 115 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 123 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont légèrement décalées : le gris clair est `#d9d9d9` au lieu de `#dadada`, par exemple. Dans mon Chrome (version 159 au moment d'écrire), 119 600 pixels diffèrent donc, mais seulement 105 d'entre eux de plus de 10 niveaux sur 255. Quand je donne à chaque pixel de la cible la plus proche des trois couleurs, aucun pixel ne diffère : tous les bords sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 86 304 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 320px de haut, et 37 600 pixels changent. Avec `height:10px` sur body en plus, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
