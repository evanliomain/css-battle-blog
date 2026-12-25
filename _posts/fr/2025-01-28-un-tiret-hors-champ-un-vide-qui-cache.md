---
title: "Un tiret hors champ, un vide qui cache : quatre blocs orange et deux carrés en 107 caractères"
ref: 2025-01-28
permalink: /fr/2025/01/28/un-tiret-hors-champ-un-vide-qui-cache/
description: "Comment une seule bordure en tirets, avec une variable dedans, dessine sur html et body les blocs et les carrés de la cible CSS Battle du 28 janvier 2025."
target: /assets/targets/2025-01-28.png
target_url: https://cssbattle.dev/play/8Gjx84Dtq5yoT1zgbptT
colors: ["#2d3464", "#d08825", "#fade8b"]
player: h_blierzt
chars: 107
score: 744.26
match: 100
code: |
  <stylE>*{margin:0-29;border:var(--b,90q#D08825)dashed;background:#2D3464;*{margin:0-186 0-56;--b:69q#FADE8B
---

La cible du 28 janvier montre quatre blocs orange dans les coins d'un fond bleu nuit. Dans la rangée du milieu, il y a deux carrés jaune pâle : l'un contre le bord gauche, l'autre un peu à droite du centre. H_Bliertz dessine tout avec une seule bordure en tirets, sur html et sur body. Une variable en change l'épaisseur et la couleur. body a un troisième tiret que personne ne voit, et le vide qui le précède cache un morceau d'orange.

Les **Couleurs pédagogiques** permettent de distinguer les bordures, et la **Vue large** montre le troisième tiret.

{% include animations/2025-01-28.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                                    /* html et body */
  margin: 0 -29;                       /* html : 458px de large */
  border: var(--b, 90q#D08825) dashed; /* html : 85px, orange */
  background: #2D3464;                 /* le canevas, et la boîte de body */
  * {                                  /* body */
    margin: 0 -186 0 -56;              /* 530px de large */
    --b: 69q#FADE8B                    /* body : 65px, jaune pâle */
```

## Comment ça marche

### 1. Deux boîtes plus larges que le canevas

Le code ne contient qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. Le premier `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, sa règle va donc à body.

Des marges négatives élargissent une boîte :

- html fait 400 + 2 × 29 = 458px. Il dépasse du canevas de 29px de chaque côté.
- Entre les bordures gauche et droite de html, il reste 288px. body fait 288 + 56 + 186 = 530px. Il commence pile au bord gauche du canevas, et dépasse de 130px à droite.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -29 à 429 | 0 à 300 | 458 × 300px |
| intérieur de html | 56 à 344 | 85 à 215 | 288 × 130px |
| body | 0 à 530 | 85 à 215 | 530 × 130px |

### 2. Une bordure, deux valeurs

`var(--b,90q#D08825)` lit la variable `--b`, ou ce qui suit la virgule quand elle n'existe pas. L'épaisseur et la couleur voyagent ensemble :

- html n'a pas de `--b`. Sa bordure est `90q#D08825 dashed`.
- body en a une. Sa bordure est `69q#FADE8B dashed`.

`q` est un quart de millimètre. 90q font 85,04px et 69q font 65,2px. Chrome arrondit l'épaisseur d'une bordure au pixel entier inférieur : 85px et 65px.

### 3. html : quatre blocs, et deux côtés gênants

CSS ne dit pas quelle longueur fait un tiret : c'est le navigateur qui décide. Dans mon Chrome, un tiret est deux fois plus long que la bordure n'est épaisse. Pour html, cela fait 170px.

La bordure du haut fait 458px de long. Elle reçoit un tiret à chaque bout, et un vide de 458 − 2 × 170 = 118px, de x = 141 à x = 259. Celle du bas est pareille. Ce sont les quatre blocs, coupés par les bords du canevas.

Les bordures gauche et droite font 300px de long. Il n'y a pas la place pour deux tirets de 170px, et Chrome les peint pleines. Dans la rangée du milieu, elles montrent 56px d'orange de chaque côté du canevas. La cible n'en a pas à cet endroit : body doit les cacher.

### 4. body : deux bordures qui se touchent

body n'a pas de contenu, il n'y a donc rien entre ses bordures du haut et du bas. Chacune fait 65px d'épaisseur. À elles deux, elles font une rangée de 130px, exactement ce qui reste entre les bordures de html : 85 + 65 + 65 + 85 = 300px, la hauteur du canevas.

Les tirets font 2 × 65 = 130px de long. Ils sont au même endroit dans les deux bordures, l'un juste au-dessus de l'autre. Deux tirets de 130 × 65px font un carré de 130 × 130px.

### 5. Trois tirets et deux vides

Sur les 530px de body, mon Chrome pose trois tirets, et partage le reste entre deux vides : (530 − 3 × 130) / 2 = 70px.

| | x | |
| --- | --- | --- |
| premier tiret | 0 à 130 | le carré de gauche |
| vide | 130 à 200 | bleu nuit |
| deuxième tiret | 200 à 330 | l'autre carré |
| vide | 330 à 400 | bleu nuit, par-dessus l'orange |
| troisième tiret | 400 à 530 | hors du canevas |

Les bordures gauche et droite de body font 130px de long, juste un tiret. Elles sont pleines. Celle de gauche est dans le premier carré, celle de droite est hors du canevas.

### 6. Le vide qui cache

Le fond est sur `*`, html et body l'ont donc tous les deux. Celui de html va à tout le canevas. body peint le sien dans sa boîte, bordures comprises, et on le voit donc dans les vides entre les tirets.

C'est important à droite. Le côté de html va de x = 344 à x = 429, et body le recouvre de bleu nuit. Avec un body transparent, 7 280 pixels deviennent orange : 56 × 130px. À gauche, c'est le premier carré qui s'en charge.

C'est aussi pour cela que body est si large. Avec `margin:0 14 0-56`, il fait 330px, avec deux tirets et un seul vide de 70px. Les deux carrés sont exactement les mêmes. Mais body s'arrête à x = 330, et les mêmes 7 280 pixels deviennent orange. Le troisième tiret ne se voit jamais, mais il permet au deuxième vide d'aller jusqu'au bord du canevas.

### 7. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| blocs, en x | 0 à 141, 259 à 400 | 0 à 141, 259 à 400 |
| blocs, en y | 0 à 85, 215 à 300 | 0 à 85, 215 à 300 |
| carrés, en x | 0 à 130, 200 à 330 | 0 à 130, 200 à 330 |
| carrés, en y | 85 à 215 | 85 à 215 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite une deuxième bordure. Avec `border:90q dashed#D08825` pour html et `border:69q dashed#FADE8B` pour body, la même image prend 109 caractères.
- Le repli économise une déclaration. Avec `--b:90q#D08825` sur le premier `*` et `var(--b)`, la même image prend 111 caractères.
- `dashed` reste en dehors de la variable, car les deux boîtes en ont besoin. Écrit dans les deux valeurs, il donne la même image en 115 caractères.
- `dashed` vient après la parenthèse, il n'a donc pas besoin d'espace. Avec `dashed var(--b,90q#D08825)`, la même image prend 108 caractères.
- Avec `solid` (106 caractères), les vides se remplissent. Il n'y a plus de bleu nuit, et 38 260 pixels changent.
- Le -186 est là pour le deuxième vide. Avec `margin:0-56` sur body (101 caractères), body ne fait que 400px de large. Ses trois tirets tiennent tous dans le canevas, avec des vides de 5px, et 18 200 pixels changent.
- La largeur de body est précise. Avec `0-187 0-56` (107 caractères aussi), il fait 531px de large, les vides font 70,5px, et 260 pixels changent le long des bords du deuxième carré.
- Le -29 place les blocs. Avec `margin:0` (104 caractères), html fait 400px de large, ses tirets ne font plus que 160px avec un vide de 80px, et body commence à x = 29. 17 770 pixels changent.
- Il faut le fond sur les deux boîtes. Dans la règle de body seulement (107 caractères aussi), il va au canevas, et body ne peint rien dans sa boîte. Les 7 280 pixels orange reviennent.
- `90q` et `69q` prennent chacun un caractère de moins que `85px` et `65px`. Chacune de ces deux valeurs donne la même image en 108 caractères.
- `*{` pour body prend trois caractères de moins que `body{`, qui donne la même image en 110 caractères. Avec `}* *{` après la première règle, la même image prend 109 caractères.
- Le signe moins sépare deux valeurs : `0-29`, `0-186` et `0-56`. Avec un espace dans l'une d'elles, la même image prend 108 caractères.
- Pas d'espace non plus avant un `#` : `90q#D08825` et `69q#FADE8B`. Avec un espace dans l'un des deux, la même image prend 108 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut remettre un espace avant chaque signe moins, et la même image prend 116 caractères.
- Le `E` majuscule de `<stylE>` n'économise rien. Majuscules et minuscules se valent dans un nom de balise, et `<style>` donne la même image en 107 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible. body dépasse du canevas à droite, la page peut donc défiler sur le côté, de 130px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées : html fait 400px de large, body retrouve sa marge par défaut de 8px et ne fait que 214px, et 42 460 pixels changent. Avec `px` sur les marges, l'image redevient la même, malgré le doctype. Les hauteurs n'ont pas besoin du mode quirks ici : il n'y a que des bordures, et leur total fait 300px. Le juge de CSS Battle donne 100 % au code officiel.
