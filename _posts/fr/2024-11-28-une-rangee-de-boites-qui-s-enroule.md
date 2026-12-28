---
title: "Une rangée de boîtes qui s'enroule : un moulinet de quarts de disque en 152 caractères"
ref: 2024-11-28
permalink: /fr/2024/11/28/une-rangee-de-boites-qui-s-enroule/
description: "Comment quatre boîtes imbriquées, chacune placée à gauche de son parent puis tournée d'un quart de tour, s'enroulent pour former le moulinet de la cible CSS Battle du 28 novembre 2024."
target: /assets/targets/2024-11-28.png
target_url: https://cssbattle.dev/play/knbuf8e2OYEodUPdYacZ
colors: ["#2f5a75", "#f56760", "#f5bb60"]
player: jrojko
chars: 152
score: 693.95
match: 100
code: |
  <dl><dt><dl><style>&{margin:8%74 50%50%}*{background:var(--c,#2F5A75);*{dl{--c:#F56760}--c:#F5BB60;height:110;border-radius:9in 0 0;offset:-58q ray(0deg
---

La cible du 28 novembre montre un moulinet sur un fond bleu pétrole : quatre quarts de disque autour du centre du canevas, deux jaunes et deux rouge corail. Juraj Rojko les dessine avec quatre boîtes, l'une dans l'autre. Un seul `offset` met chaque boîte à gauche de son parent, puis la tourne d'un quart de tour. La rangée de boîtes s'enroule, et ses deux bouts se rejoignent.

La **Vue large** montre la rangée avant qu'elle tourne, et les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes.

{% include animations/2024-11-28.html lang=page.lang %}

## Le code, aéré

```css
<dl><dt><dl>                    /* html > body > dl > dt > dl */
<style>
& { margin: 8%74 50%50% }       /* html : 126px de large, depuis (200 ; 32) */
* {                             /* html et tout ce qu'il contient */
  background: var(--c,#2F5A75); /* la couleur --c, ou du bleu sans elle */
  * {                           /* body, dl, dt, dl */
    dl { --c: #F56760 }         /* rouge pour les deux dl */
    --c: #F5BB60;               /* jaune pour body et dt */
    height: 110;                /* 110 × 110px */
    border-radius: 9in 0 0;     /* un coin arrondi : un quart de disque */
    offset:
      -58q                      /* 54,8px à gauche du parent */
      ray(0deg                  /* et un quart de tour vers la gauche */
```

## Comment ça marche

### 1. Quatre boîtes, quatre quarts

Le navigateur ajoute html, head et body. Un dl peut contenir un dt, et un dt peut contenir un autre dl : les trois balises vont donc l'une dans l'autre. La balise `<style>` se retrouve dans le dernier dl. head et style ne sont pas affichés. Il reste cinq boîtes : html › body › dl › dt › dl.

html fait le fond. Le `*` imbriqué dans le premier `*` a besoin d'un parent, il saute donc html. Les quatre autres boîtes font les quatre quarts. Voici ce que je mesure à la fin :

| boîte | x | y | couleur | rotation totale |
| --- | --- | --- | --- | --- |
| body | 90,2 à 200,2 | 40 à 150 | jaune | -90° |
| premier dl | 90,2 à 200,2 | 149,8 à 259,8 | rouge | -180° |
| dt | 200 à 310 | 149,8 à 259,8 | jaune | -270° |
| second dl | 200 à 310 | 40 à 150 | rouge | -360° |

### 2. Un carré de 110px

Les quatre marges de html sont 8 %, 74, 50 % et 50 % : haut, droite, bas, gauche. Les pourcentages se comptent sur la largeur du canevas, même en haut. html commence donc à x = 200 et y = 32, et sa largeur est de 400 − 200 − 74 = 126px.

body garde sa marge par défaut de 8px de chaque côté : 126 − 2 × 8 = 110px. `height:110` en fait un carré. La page n'a pas de doctype, elle est donc en mode quirks, et un nombre sans unité est lu en pixels.

Le dl, le dt et le dernier dl remplissent la largeur de leur parent et ont la même hauteur. Ils font aussi 110 × 110px.

html n'a pas de hauteur à lui. Il entoure body et ses marges : 110 + 2 × 8 = 126px. C'est aussi un carré, et son milieu est à y = 32 + 63 = 95.

### 3. Un seul coin arrondi

`border-radius:9in 0 0` a trois valeurs : le coin en haut à gauche, puis les coins en haut à droite et en bas à gauche ensemble, puis le coin en bas à droite. Seul le coin en haut à gauche est arrondi.

`9in` fait 864px, bien trop pour la boîte. Le navigateur le ramène à 110px, tout le côté. Le carré devient un quart de disque, avec son angle droit en bas à droite.

### 4. Une rangée de boîtes

Dans `offset:-58q ray(0deg)`, la première partie est l'`offset-position`. C'est un point, compté depuis le coin en haut à gauche du parent. Il n'y a qu'une valeur, l'autre vaut donc 50 % : le point est à mi-hauteur.

`1q` est un quart de millimètre, 58q font donc 54,8px. Le point est à 54,8px à gauche du parent, et le centre de la boîte va dessus. La boîte fait 110px de large, la moitié fait 55px. Elle se place donc juste à gauche de son parent, et ne le couvre que de 0,2px.

Pour body, le point est en (200 − 54,8 ; 95) = (145,2 ; 95). Pour les trois autres boîtes, il se compte depuis un parent de 110 × 110px. Sans aucune rotation, je mesure une rangée qui sort du canevas :

| boîte | x | y |
| --- | --- | --- |
| body | 90,2 à 200,2 | 40 à 150 |
| premier dl | -19,6 à 90,4 | 40 à 150 |
| dt | -129,4 à -19,4 | 40 à 150 |
| second dl | -239,2 à -129,2 | 40 à 150 |

### 5. La rangée s'enroule

`ray(0deg)` est une direction, et 0° pointe droit vers le haut. Par défaut, une boîte s'aligne sur son chemin, et son avant est son côté droit, à 90°. Elle tourne donc de 0° − 90° = -90°, un quart de tour vers la gauche. Aucune distance n'est donnée : la boîte reste au départ du rayon, et tourne autour de son propre centre.

Mais elle tourne avec tout ce qu'elle contient. « À gauche du parent » n'est donc plus la même direction pour chaque boîte :

- body est à gauche de html. Il tourne.
- La gauche de body est maintenant en bas. Le premier dl va sous body, et tourne à son tour.
- La gauche du premier dl est maintenant à droite. Le dt va à sa droite, et tourne.
- La gauche du dt est maintenant en haut. Le dernier dl va au-dessus de lui, à droite de body.

### 6. Les quatre pointes se rejoignent

Déplacer la boîte puis la tourner revient à une seule rotation. Avec 55px tout juste, ce serait un quart de tour autour du coin en bas à gauche du parent. Ce coin est une des deux pointes du quart de disque. Les quatre quarts se touchent donc au même endroit, au centre du canevas.

Avec 54,8px, il manque 0,2px à chaque boîte. Chaque fois, l'écart part dans une autre direction : à droite, en haut, à gauche, puis en bas. Les quatre s'annulent. Le dernier dl retombe sur x = 200 à 310 et y = 40 à 150.

### 7. Deux couleurs et une valeur de secours

Le fond n'est écrit qu'une fois : `var(--c,#2F5A75)`. Il prend la couleur de `--c`. S'il n'y en a pas, il prend le bleu écrit après la virgule.

- html n'a pas de `--c` : il est bleu, et son fond couvre tout le canevas.
- Le `*` imbriqué donne un `--c` jaune à body, dl, dt et dl.
- `dl{--c:#F56760}` est imbriqué dans la même règle. Il nomme une balise, il est donc plus précis que `*`, et il gagne même s'il vient en premier. Avec `:where(dl)`, qui n'a aucun poids, c'est le jaune qui gagne : les quatre quarts sont jaunes.

Les boîtes se suivent dans l'ordre body, dl, dt, dl : une sur deux est un dl. C'est pour cela que les couleurs alternent.

### 8. Face à la cible

Sur la cible, le moulinet va de x = 90 à 310 et de y = 40 à 260, avec des bords rectilignes bien nets. Les quarts se rejoignent à x = 200 et y = 150.

Dans mon rendu, body et le premier dl commencent à x = 90,2, et les quarts du bas s'arrêtent à y = 259,8. Ces lignes de pixels mélangent deux couleurs.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `offset` déplace et tourne. Avec `rotate:-90deg;transform-origin:0 100%` à la place, et `margin:8%82 0 48%` sur html, le code prend 168 caractères. 1 127 pixels changent, tous sur les bords.
- `-58q` prend un caractère de moins que `-55px`. Avec `-55px` (153 caractères), les boîtes se touchent sans se couvrir, et 1 047 pixels changent, tous sur les bords.
- Sans la position (147 caractères), chaque boîte est centrée sur son parent. Les quatre quarts s'empilent, et 32 705 pixels changent.
- La deuxième valeur de la position n'est pas écrite : elle vaut 50 %, le milieu, et c'est ce qu'il faut pour cette cible.
- Le fond n'est écrit qu'une fois. Avec `background:#2F5A75`, puis `background:#F56760` et `background:#F5BB60` à la place des deux `--c`, la même image prend 157 caractères.
- Le bleu est dans la valeur de secours. Avec `--c:#2F5A75` dans la règle de html et `var(--c)`, la même image prend 156 caractères.
- `dl{…}` vient en premier dans sa règle. À la fin, il lui faut un `)` et un `;` avant, et la même image prend 153 caractères.
- Les balises comptent. Avec `<dl><p><dl>` (151 caractères), le second dl ferme le p. Les deux boîtes tombent sur le même quart, et 19 195 pixels changent. Avec trois dl (152 caractères), trois quarts sont rouges, et 9 601 pixels changent.
- `height:110` suffit, la largeur vient des marges. Avec `width:110` en plus, la même image prend 162 caractères. Sans la hauteur (141 caractères), il ne reste qu'un morceau de body, et 36 538 pixels changent.
- `8%` prend un caractère de moins que `32` et son espace, et `50%50%` un de moins que `200 200`. Chacune de ces deux valeurs donne la même image en 153 caractères.
- La marge du bas de html compte. Avec `0 50%` à la place de `50%50%` (151 caractères), html remplit la page jusqu'en bas et son milieu descend. Le moulinet est 71px plus bas, et 43 994 pixels changent.
- `9in` prend deux caractères de moins que `110px`, pour la même image.
- Les deux zéros gardent trois angles droits. Avec `9in` seul (148 caractères), les quatre quarts deviennent quatre disques, et 15 519 pixels changent.
- Le deuxième `*` est imbriqué. Avec `*{` et `* *{` l'un après l'autre, la même image prend 154 caractères.
- Les longueurs n'ont pas d'unité. Avec `px`, la même image prend 156 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 163 caractères.

## Si vous l'essayez chez vous

Le bleu de la cible est `#2f5a76` dans ma copie, à un niveau du `#2F5A75` du code. Sans compter ce niveau, 1 222 pixels diffèrent de la cible dans mon Chrome (version 159 au moment d'écrire). Ils sont tous sur les bords des quarts. Une partie vient des 0,2px : avec `-55px`, il en reste 802.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles sans unité sont ignorées, les quarts disparaissent, et 38 543 pixels changent. Avec `px` en plus, le moulinet est là, mais 4px trop bas. La marge de 16px en haut du premier dl compte maintenant : html fait 134px de haut, et non 126px, et son milieu est 4px plus bas. 4 321 pixels changent. Avec aussi `margin:0` sur les dl, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
