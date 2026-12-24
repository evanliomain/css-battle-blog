---
title: "Des points qui mordent, d'autres qui dépassent : un disque à deux lobes en 132 caractères"
ref: 2026-01-03
permalink: /fr/2026/01/03/des-points-qui-mordent-d-autres-qui-depassent/
description: "Comment une seule bordure en pointillés, en deux couleurs, découpe et prolonge le disque gris clair de la cible CSS Battle du 3 janvier 2026."
target: /assets/targets/2026-01-03.png
target_url: https://cssbattle.dev/play/U35WGq61Y1n9CJR5WgZm
colors: ["#84b9c7", "#ecebeb", "#edebeb"]
player: h_blierzt
chars: 132
score: 713.68
match: 100
code: |
  <stylE>*{border-block:dotted 25vw;color:84B9C7;*{background:radial-gradient(1q,#7662,25vw,#84B9C7)fixed;color:ECEBEB;margin:0 50-200
---

La cible du 3 janvier montre un grand disque gris clair sur un fond gris-bleu. Il a une découpe ronde en haut et une en bas, et un lobe rond à gauche et à droite. H_Bliertz dessine le disque avec un dégradé. Les découpes et les lobes sont les points d'une même bordure `dotted`, posée sur html et sur body : de la couleur du fond, ils mordent le disque ; de la couleur claire, ils le prolongent.

Les **Couleurs pédagogiques** montrent les points cachés dans le fond, et la **Vue large** ceux qui tombent sous le canevas.

{% include animations/2026-01-03.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  border-block: dotted 25vw;    /* 100px, en haut et en bas */
  color: 84B9C7;                /* la couleur des points de html */
  * {                           /* body */
    background:
      radial-gradient(
        1q,                     /* un cercle */
        #7662,                  /* gris clair, une fois sur du blanc */
        25vw,                   /* 100px : le rayon du disque */
        #84B9C7                 /* le fond */
      ) fixed;                  /* centré dans la fenêtre */
    color: ECEBEB;              /* la couleur des points de body */
    margin: 0 50 -200           /* haut, côtés, bas */
```

## Comment ça marche

### 1. Deux boîtes, deux bordures chacune

La balise `<stylE>` va dans head, et head n'est pas affiché. Seuls html et body le sont. Le `*` extérieur les vise tous les deux : ils ont donc la même bordure. `border-block` ne règle que les bordures du haut et du bas. `25vw`, c'est un quart de la largeur de la fenêtre : 100px.

Le `*` imbriqué demande un élément placé dans un autre : il vise body, mais pas html. body reçoit sa propre couleur de texte, un fond et une marge. Je mesure :

| | x | y |
| --- | --- | --- |
| html | 0 à 400 | 0 à 300 |
| body | 50 à 350 | 100 à 400 |

body commence à y = 100, juste sous la bordure du haut de html. Avec 50 de marge de chaque côté, il fait 300px de large.

### 2. Une hauteur qui vient du mode quirks

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, et body remplit celle de html. html fait 300px de haut, et ses deux bordures en prennent 200 : il reste 100px pour body. La marge du bas de -200 y ajoute 200px. body fait donc 300px de haut.

La bordure du bas de body va ainsi de y = 300 à y = 400, hors du canevas. Seule celle du haut se voit.

### 3. Un disque net avec un dégradé

`1q` est le rayon du dégradé, 0,945px. Un rayon seul en fait un cercle. La première couleur, `#7662`, part du centre. `25vw`, seul entre deux virgules, est un repère de couleur : il dit où se trouve le milieu de la transition. La dernière couleur devrait être à la fin du dégradé, à 0,945px, mais une position ne peut pas revenir avant la précédente. Elle est donc repoussée à 100px, elle aussi.

Toute la transition se fait alors au même endroit. La première couleur va jusqu'à 100px, et la seconde commence là. Avec `9q` à la place de `1q`, aucun pixel ne change.

### 4. Le dégradé passe au canevas

html n'a pas de fond : celui de body couvre donc tout le canevas, et pas seulement sa boîte. Avec `fixed`, le dégradé se place par rapport à la fenêtre : son centre est en (200 ; 150). Le disque va de x = 100 à x = 300, et de y = 50 à y = 250.

`#7662` est le raccourci de `#77666622` : un gris-brun translucide, à 13 %. Sur le blanc de la page, il donne un gris clair. Dans mon rendu, la plupart des pixels du disque sont en `#edebeb`, et les autres sont à un niveau d'écart au plus. Les points de body sont en `#ecebeb`.

### 5. Trois points pour html, deux pour body

Une bordure `dotted` de 100px d'épaisseur donne des disques de 100px de large. Chrome en met un à chaque bout du côté, et répartit l'espace qui reste. Je mesure :

| | points, centre en x | centre en y |
| --- | --- | --- |
| html | 50, 200, 350 | 50 et 250 |
| body | 100, 300 | 150 (et 350, hors du canevas) |

Sur les 400px de html, il y a trois points, séparés de 50px. Sur les 300px de body, il y en a deux, séparés de 100px.

### 6. Une même bordure, deux couleurs

La bordure n'a pas de couleur à elle. Elle prend donc la couleur du texte de l'élément.

- Pour html, c'est `84B9C7`, la couleur du fond. Les deux points du milieu couvrent le haut et le bas du disque : ce sont les découpes. Les quatre autres sont gris-bleu sur gris-bleu, et ne se voient pas.
- Pour body, c'est `ECEBEB`, la couleur claire. Les deux points du haut dépassent du disque de 50px, à gauche et à droite : ce sont les lobes.

Les bordures sont peintes par-dessus le canevas : les points de html couvrent donc bien le disque. Les points de html et ceux de body ne se chevauchent jamais.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est écrite une seule fois, et seule la couleur du texte change. Avec les couleurs dans les bordures, `border-block:dotted 25vw#84B9C7` puis `border-color:#ECEBEB`, la même image prend 134 caractères.
- `border-block` ne touche pas aux côtés. Avec `border` (126 caractères), html a aussi une bordure à gauche : body commence 100px plus à droite, et le lobe de gauche disparaît. 19 341 pixels changent. Avec `border:dotted;border-width:25vw 0`, la même image prend 141 caractères.
- `1q` fait du dégradé un cercle. Avec `circle,#7662 25vw,#84B9C7 0`, la même image prend 138 caractères.
- `#7662` prend 2 caractères de moins que `#ECEBEB`. Avec `#ECEBEB` (134 caractères), 17 414 pixels changent, d'un seul niveau.
- `fixed` centre le disque dans la fenêtre. Sans lui (127 caractères), le dégradé se place dans les 100px entre les deux bordures de html, et se répète vers le haut et vers le bas. 20 594 pixels changent.
- La marge de -200 sert à deux choses. Sans elle (128 caractères), body fait 200px de haut et html 400px. Les points du bas de body se voient dans le canevas, et ceux de html en sortent. 19 905 pixels changent.
- Pas d'espace avant le signe moins, dans `50-200`. Avec un espace, la même image prend 133 caractères. Avec `50px -200px`, elle en prend 137.
- `25vw` prend un caractère de moins que `100px`, deux fois. Avec `100px`, la même image prend 134 caractères.
- Pas de `#` dans `color` : le mode quirks l'accepte. Avec les deux `#`, la même image prend 134 caractères. Dans le dégradé, le `#` est nécessaire : sans lui (131 caractères), le fond est perdu, et 58 697 pixels changent.
- La règle de body est imbriquée. Avec `}*>*{` à la place de `;*{`, la même image prend 134 caractères. Avec `}body{`, elle en prend 135.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 142 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), la forme est la même que dans la cible. L'image de la cible est un fichier JPEG : son gris clair est `#ebebeb`, et ses pixels varient autour des bords. 37 830 pixels diffèrent de mon rendu, mais seulement 1 754 de plus de 10 niveaux.

La page ne doit pas avoir de doctype. Avec un doctype, les deux `color` et la marge sont ignorés, et 80 094 pixels changent. Avec les `px` et les `#` en plus, 29 113 pixels changent encore, car html et body ne remplissent plus la hauteur de la fenêtre. Avec aussi `height:100px` pour les deux, l'image est de nouveau la même que la mienne. Le juge de CSS Battle donne 100 % au code officiel.
