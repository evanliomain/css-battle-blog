---
title: "La même bordure, dix fois plus épaisse : cinq bandes en 86 caractères"
ref: 2025-02-23
permalink: /fr/2025/02/23/la-meme-bordure-dix-fois-plus-epaisse/
description: "Comment une seule bordure double, grossie 10 fois sur html et 100 fois sur body, dessine les cinq bandes vertes de la cible CSS Battle du 23 février 2025."
target: /assets/targets/2025-02-23.png
target_url: https://cssbattle.dev/play/59AyfLzo2zs1ni3h4qLk
colors: ["#eac049", "#51a499"]
player: h_blierzt
chars: 86
score: 776.23
match: 100
code: |
  <stylE>*{border:double#EAC049 8q;margin:5 0;zoom:10;*{background:#51A499;margin:-9-7.2
---

La cible du 23 février montre cinq bandes vertes sur un fond jaune moutarde : épaisse, fine, épaisse, fine, épaisse. Elles ont la même largeur, et elles sont empilées au centre. H_Bliertz fait l'inverse : le vert est le fond, et tout le jaune est de la bordure. html et body ont la même bordure double, mais body est grossi dix fois plus. La bordure de html fait les lignes jaunes entre les bandes. Celle de body fait les deux côtés jaunes.

Les **Couleurs pédagogiques** distinguent les deux bordures, et la **Vue large** recule pour montrer body en entier, bien plus grand que le canevas.

{% include animations/2025-02-23.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  border: double#EAC049 8q;     /* html : 75px, body : 755px */
  margin: 5 0;                  /* html : 50px en haut et en bas */
  zoom: 10;                     /* html : × 10, body : × 100 */
  * {                           /* body seulement */
    background: #51A499;        /* va à tout le canevas */
    margin: -9 -7.2             /* -900px et -720px */
```

## Comment ça marche

### 1. Deux boîtes, et un zoom qui se multiplie

Il n'y a qu'une balise `<style>`. Le navigateur ajoute html, head et body, et head n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le second est à l'intérieur du premier, il ne vise donc que ce qui est dans un autre élément : body, mais pas html.

`zoom:10` multiplie par 10 toutes les longueurs d'un élément. Il s'applique aussi à ce que l'élément contient. body est dans html, et il a son propre `zoom:10` : ses longueurs sont multipliées par 10 × 10 = 100.

| | zoom | bordure | marges |
| --- | --- | --- | --- |
| html | 10 | 75px | 50px et 0 |
| body | 100 | 755px | -900px et -720px |

### 2. html fait quatre lignes

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité compte en pixels, et html remplit la hauteur de la fenêtre, moins ses marges. `margin:5 0` devient 50px en haut et en bas : html va de y = 50 à y = 250.

Un `q` est un quart de millimètre, `8q` fait donc 7,559px. Multiplié par 10, cela donne 75,59px, que mon Chrome arrondit à 75px, vers le bas. Une bordure `double` se partage en trois : une ligne, un vide, une ligne. Ici, cela fait 75 ÷ 3 = 25px chacun.

- La bordure du haut donne deux lignes, de y = 50 à 75 et de y = 100 à 125.
- La bordure du bas en donne deux autres, de y = 175 à 200 et de y = 225 à 250.
- Il reste 50px au milieu, entre les deux bordures.

Seul, html serait un cadre double, avec des côtés aussi.

### 3. body fait les deux côtés

Multiplié par 100, `8q` donne 755,9px, arrondis à 755px. La bordure de body se partage aussi en trois : une ligne de 252px, un vide de 251px, une ligne de 252px.

L'intérieur de html commence à x = 75 et y = 125, et il fait 250 × 50px. Les marges négatives agrandissent body : 250 + 2 × 720 = 1 690px de large, et 50 + 2 × 900 = 1 850px de haut, car body remplit html en mode quirks.

- À gauche, body commence à 75 − 720 = -645. Sa bordure se termine 755px plus loin, à x = 110. À droite, elle commence à x = 290.
- En haut, body commence à 125 − 900 = -775. Sa bordure se termine à y = -20. En bas, elle reprend à y = 320. Les deux sont hors du canevas.

Le canevas ne reçoit donc que la ligne intérieure de body, à gauche et à droite. body est peint après html : cette ligne cache les côtés de html et les bouts de ses vides. Il reste 180px au milieu, où l'on voit les lignes de html.

### 4. Le vert passe derrière tout

Le vert est sur body, et html n'a pas de fond. Dans ce cas, le fond de body va à tout le canevas, et body lui-même ne peint rien. Le vert est derrière la bordure de html, et pas devant.

C'est pour cela que les lignes de html restent visibles. Si je déplace `background` dans le premier `*`, html a un fond aussi. body peint alors le sien, par-dessus html. Les quatre lignes disparaissent, et il ne reste qu'une colonne verte de 180 × 300px.

Sur la cible, je mesure :

| bande verte | x | y | taille |
| --- | --- | --- | --- |
| première | 110 à 290 | 0 à 50 | 180 × 50px |
| deuxième | 110 à 290 | 75 à 100 | 180 × 25px |
| troisième | 110 à 290 | 125 à 175 | 180 × 50px |
| quatrième | 110 à 290 | 200 à 225 | 180 × 25px |
| cinquième | 110 à 290 | 250 à 300 | 180 × 50px |

## Notes de golf

Les nombres de pixels ci-dessous comparent chaque variante avec mon rendu du code officiel. « La même image » veut dire 0 pixel.

- Grâce au zoom, une seule bordure sert deux fois. Sans aucun zoom, body a besoin de son propre `border-width:800q`, et la même image prend 100 caractères.
- Le zoom est sur les deux boîtes, et c'est plus court aussi. Avec `zoom:10` sur body seulement, `80q`, `50 0` et `-90-72`, la même image prend 88 caractères.
- `double` donne deux lignes pour une bordure. Avec `solid` (85 caractères), les deux bandes fines disparaissent, et 9 000 pixels changent.
- `8q` donne la bonne taille en deux caractères. `7px` et `8px` (87 caractères) sont faux : 26 160 et 26 400 pixels changent. `7.55px` donne la même image en 90 caractères.
- `7.5px` seul (89 caractères) convient à html, mais la bordure de body ne fait que 750px : les bandes sont trop larges de 10px, et 2 000 pixels changent. Avec `-7.15` pour les côtés, la même image prend 90 caractères.
- Pour body, une unité de marge fait 100px, les côtés ont donc besoin d'une décimale. Avec `-7` (84 caractères), les bandes ne font que 140px de large, et 8 000 pixels changent.
- Le haut et le bas doivent seulement pousser la bordure hors du canevas. `-8.8` suffit tout juste : la même image, en 88 caractères. `-9` le fait en moins de caractères. Avec `-8` (86 caractères), la bordure entre dans le canevas, et 19 800 pixels changent.
- `margin:-9` seul (82 caractères) pousse aussi les côtés dehors : le cadre de html est visible, et 39 000 pixels changent. `margin:-7.2` seul (84 caractères) rend tout le canevas jaune, et 36 000 pixels changent.
- Déplacer `background` dans le premier `*` ne fait rien gagner : 86 caractères aussi, et 18 000 pixels changent.
- Le signe moins sépare les deux nombres de `-9-7.2`. Avec un espace, la même image prend 87 caractères.
- Il ne faut pas d'espace avant le `#`. Avec un espace, la même image prend 87 caractères. L'espace après la couleur est nécessaire : `#EAC0498q` (85 caractères) n'est pas une couleur, les deux bordures disparaissent, et 84 000 pixels changent.
- La seconde règle est imbriquée dans la première. Avec `}* *{` à la place, la même image prend 88 caractères.
- Les marges n'ont pas d'unité. Avec `px`, il faut remettre l'espace de `-9px -7.2px`, et la même image prend 93 caractères.
- Le E majuscule de `<stylE>` ne change rien : avec `<style>`, l'image et la longueur sont les mêmes.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 96 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible.

C'est avec un pixel d'écran par pixel CSS. Sur un écran qui en a deux, Chrome arrondit les bordures au demi-pixel : 75,5px et 755,5px. Les bords bougent de 1px au plus. Comparés à la cible agrandie deux fois, 3 024 pixels sur 480 000 diffèrent.

Cachez les barres de défilement : body dépasse de loin à droite et en bas du canevas. Avec des barres visibles de 15px, html est plus petit, et 22 950 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 50 500 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur de la fenêtre, et 45 200 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
