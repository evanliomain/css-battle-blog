---
title: "Une longueur sans couleur : quatre demi-disques en 100 caractères"
ref: 2025-10-21
permalink: /fr/2025/10/21/une-longueur-sans-couleur/
description: "Comment un même dégradé en tuiles, partagé par html et par un body retourné, dessine les quatre demi-disques de la cible CSS Battle du 21 octobre 2025."
target: /assets/targets/2025-10-21.png
target_url: https://cssbattle.dev/play/JbFsn74UUaRTxB4KiRIN
colors: ["#4763b1", "#7dddeb"]
player: ludvig
chars: 100
score: 754.22
match: 100
code: |
  <STYLE>*{*{margin:0-50%0 200;scale:-1}background:10px/25%radial-gradient(1q at 0,#4763B1,5lh,#7DDDEB
---

La cible du 21 octobre montre quatre demi-disques indigo en rangée sur un fond bleu clair. Les deux de gauche sont bombés vers la droite, les deux de droite vers la gauche, et les deux du milieu se touchent. Ludvig donne le même dégradé en tuiles à html et à body, puis retourne body. Dans ce dégradé, une longueur est seule entre les deux couleurs : c'est elle qui fixe la taille des disques.

La **Vue large** montre la moitié de body qui dépasse du canevas, et les **Couleurs pédagogiques** distinguent les demi-disques de html de ceux de body.

{% include animations/2025-10-21.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {                           /* html, et tout ce qu'il contient */
  * {                         /* body, pas html */
    margin: 0-50%0 200;       /* de x = 200 à x = 600 */
    scale: -1                 /* retourné autour de son centre */
  }
  background:
    10px/25%                  /* tuiles de 100 × 300px, dès x = 10 */
    radial-gradient(
      1q at 0,                /* cercle minuscule, centré sur le bord gauche */
      #4763B1,
      5lh,                    /* 90px dans mon Chrome, sans couleur */
      #7DDDEB
```

## Comment ça marche

### 1. Deux boîtes, un seul fond

Il n'y a aucune balise de contenu, il reste donc deux boîtes : html et body. `*` vise les deux. Le `*` imbriqué dedans ne vise que les éléments qui ont un parent, donc pas html. Les deux boîtes reçoivent le fond. Seul body reçoit la marge et le `scale`.

La page n'a pas de doctype, elle est donc en mode quirks : html remplit les 400 × 300px du canevas, et body remplit la hauteur de html.

### 2. `10px/25%` : une position et une taille

Avant la barre oblique vient la position, après elle la taille. Chacune n'a qu'une valeur, pour l'axe horizontal :

- la position est à 10px de la gauche, et la position verticale est par défaut au centre ;
- la largeur fait 25 % de la boîte, donc 0,25 × 400 = 100px. La hauteur est automatique, et un dégradé prend alors toute la hauteur de la boîte : 300px.

Le fond se répète, il y a donc une nouvelle tuile tous les 100px : à x = 10, 110, 210 et 310. Une tuile est aussi haute que la boîte, il n'y a donc qu'une rangée.

### 3. `1q at 0` : un centre sur le bord

Le dégradé est un cercle de 1q de rayon, un quart de millimètre, donc 0,945px. `at 0` met son centre sur le bord gauche de la tuile. La position verticale manque encore, c'est donc le milieu : y = 150.

La tuile coupe le cercle le long de son bord gauche. Seule la moitié droite peut se voir.

### 4. `5lh` : une longueur sans couleur

`5lh` fait cinq fois la hauteur d'une ligne. Dans mon Chrome, une ligne fait ici 18px de haut, 5lh fait donc 90px.

Une longueur seule entre deux couleurs est une indication de couleur (*color hint*). Elle dit où le mélange arrive à mi-chemin. Avec un rayon de 200px à la place de `1q`, c'est bien ce que je vois : un dégradé doux, avec la moyenne des deux couleurs à 90px du centre.

Ici, le cercle s'arrête à 0,945px, bien avant cette indication. Un dégradé ne revient jamais en arrière, le bleu clair est donc repoussé à 90px lui aussi. Le mi-chemin se retrouve tout au bout du mélange. L'indigo reste uni sur 90px, puis le bleu clair commence d'un coup. Le résultat est un demi-disque de 90px de large et 180px de haut.

Sans cette longueur, il n'y a plus de disque : seuls 8 pixels ne sont pas bleu clair.

### 5. body se décale et se retourne

La marge gauche fait 200px. La marge droite fait -50 % de la largeur de html, donc -200px. La largeur de body est de 400 − 200 + 200 = 400px, comme html. Ses tuiles font donc aussi 100px de large.

body va de x = 200 à x = 600, et son centre est à x = 400. `scale:-1` le retourne dans les deux sens autour de ce centre. La boîte retombe sur elle-même, mais ses demi-disques sont maintenant bombés vers la gauche. Le retournement de haut en bas ne se voit pas, car l'image de body est la même dans les deux sens.

### 6. Deux demi-disques sur quatre

Chaque boîte a quatre demi-disques :

| | x des demi-disques | visibles |
| --- | --- | --- |
| html | 10 à 100, 110 à 200 | oui |
| html | 210 à 300, 310 à 400 | non, body les couvre |
| body | 200 à 290, 300 à 390 | oui |
| body | 400 à 490, 500 à 590 | non, hors du canevas |

Le bleu clair de body est opaque, rien de html ne se voit donc dessous. Le deuxième demi-disque de html finit à x = 200, et le premier de body y commence : ils se touchent.

Sur la cible, les quatre vont de y = 60 à y = 240, et je mesure les mêmes positions en x que dans le tableau.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `1q` est là parce que le cercle doit être plus petit que `5lh`. Avec `circle` (104 caractères), le mélange est doux et 119 992 pixels changent. Pour retrouver les disques avec `circle`, il me faut `#4763B1 5lh,#7DDDEB 0`, et la même image prend 106 caractères.
- Avec `5lh` comme taille du cercle, `5lh at 0,#4763B1 100%,#7DDDEB`, la même image prend 102 caractères.
- `5lh` prend un caractère de moins que `90px`, avec lequel la même image prend 101 caractères.
- `at 0` n'a qu'une valeur. Avec `at 0 0` (102 caractères), le centre va dans le coin de la tuile, et 68 248 pixels changent. Sans `at 0` (95 caractères), les disques sont entiers et se chevauchent, et 20 176 pixels changent.
- Sans les 10px, avec `0/25%` (97 caractères), tous les demi-disques bougent de 10px, ceux de html vers la gauche et ceux de body vers la droite. 14 384 pixels changent.
- `scale:-1` retourne les deux axes, mais un seul suffit ici. `scale:-1 1` donne la même image en 102 caractères, et `rotate:180deg` en 105.
- Sans `scale:-1` (91 caractères), les quatre demi-disques sont tous bombés vers la droite, et 9 200 pixels changent.
- `-50%` garde body à 400px de large. Avec `margin:0 0 0 200` (99 caractères), body fait 200px de large, ses tuiles font 50px et les disques se chevauchent : 8 600 pixels changent. Avec une largeur de tuile fixe, `75pt`, cette marge convient, mais la même image prend 101 caractères.
- `%` permet de coller la valeur suivante sans espace, dans `0-50%0` et dans `25%radial-gradient`. Un signe moins n'a pas besoin d'espace avant lui non plus. Avec les espaces, la même image prend 103 caractères.
- Le fond vient en dernier, après la règle imbriquée, sa parenthèse et son accolade restent donc ouvertes. Avec le fond en premier, il faut `);` et la même image prend 101 caractères.
- L'imbrication est courte aussi. Avec `* *{…}` et `*{…}` côte à côte, la même image prend 102 caractères.
- La marge gauche n'a pas d'unité : le mode quirks la lit en pixels. Avec `200px`, la même image prend 102 caractères.
- Rien n'est fermé à la fin. Avec `)}</STYLE>` en plus, la même image prend 110 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 602 pixels diffèrent de la cible. Ils sont tous sur les bords arrondis, à moins de 1px de la courbe. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, 59 328 pixels changent. Ajouter `px` à la marge ne suffit pas : html n'a alors plus de hauteur, et toute la page est blanche. Le juge de CSS Battle donne 100 % au code officiel.
