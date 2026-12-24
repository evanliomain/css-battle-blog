---
title: "Les trois mêmes ombres, retournées : une ronde de barres en 156 caractères"
ref: 2025-09-13
permalink: /fr/2025/09/13/les-trois-memes-ombres-retournees/
description: "Comment deux bordures, une seule liste de trois ombres et un scale de -1 dessinent les huit barres foncées de la cible CSS Battle du 13 septembre 2025."
target: /assets/targets/2025-09-13.png
target_url: https://cssbattle.dev/play/74qJGiNEE80krdJNMMfp
colors: ["#f1e1be", "#240d29"]
player: h_blierzt
chars: 156
score: 690.43
match: 100
code: |
  <dt><stylE>&{>*{margin:-20 80}background:#F1E1BE;color:240D29;margin:35%0;border-inline:solid 35vh;*{box-shadow:0 95px,-74q 69q,74q 69q;*{scale:-1;height:50
---

La cible du 13 septembre montre des barres violet foncé sur un fond beige. Six barres verticales sont disposées en cercle. Deux longues barres horizontales partent des bords gauche et droit et pointent vers son centre. H_Bliertz dessine les longues barres avec les deux bordures latérales de html. Les six autres sont des ombres : body en a trois en bas, et un dt vide a les trois mêmes, renvoyées en haut par `scale:-1`.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quelle barre.

{% include animations/2025-09-13.html lang=page.lang %}

## Le code, aéré

```css
<dt>                            /* body > dt, vide : la deuxième boîte */
<stylE>
& {                             /* html */
  > * {                         /* body (et head, pas affiché) */
    margin: -20 80              /* 30 × 60px */
  }
  background: #F1E1BE;          /* beige, sur tout le canevas */
  color: 240D29;                /* pour les bordures et les ombres */
  margin: 35% 0;                /* 140px en haut et en bas */
  border-inline: solid 35vh;    /* 105px par côté : les longues barres */
  * {                           /* body et dt */
    box-shadow:
      0 95px,                   /* barre du bas */
      -74q 69q,                 /* barre en bas à gauche */
      74q 69q;                  /* barre en bas à droite */
    * {                         /* dt seulement */
      scale: -1;                /* ses trois barres passent en haut */
      height: 50
```

## Comment ça marche

### 1. Trois boîtes

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans dt. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et dt.

En dehors de toute autre règle, `&` vise html. À l'intérieur de `&{…}` :

- `>*` vise les enfants de html : body, et head, qui n'a pas de boîte ;
- le premier `*` vise tout ce qui est dans html, donc body et dt ;
- le second `*`, à l'intérieur du premier, vise ce qui est un niveau plus bas : dt, mais pas body.

Voici les boîtes que je lis dans Chrome :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 140 à 160 | 400 × 20px |
| body | 185 à 215 | 120 à 180 | 30 × 60px |
| dt | 185 à 215 | 120 à 170 | 30 × 50px |

Seul html a un fond, et le navigateur l'étend à tout le canevas. body et dt sont transparents, et rien n'apparaît au milieu.

### 2. html fait les deux longues barres

Une marge verticale en % se calcule sur la largeur du parent, pas sur sa hauteur. `35%` donne donc 35 % de 400px : 140px en haut et en bas. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 140 = 20px.

`border-inline` met une bordure à gauche et à droite seulement. `35vh` fait 35 % de la hauteur de la fenêtre : 105px. Chaque bordure est une barre de 105 × 20px, et il reste 190px entre les deux.

La bordure n'a pas de couleur à elle. Elle prend celle du texte, `240D29`.

### 3. body, une petite boîte au milieu

Sur les côtés, 190 − 2 × 80 = 30px. En mode quirks, body remplit la hauteur de html, moins ses propres marges. Ici elles sont négatives, elles s'ajoutent donc : 20 + 2 × 20 = 60px. body dépasse de html de 20px en haut et en bas.

### 4. Trois ombres en bas

Une ombre a la taille de sa boîte. Sans couleur, elle prend celle du texte, comme la bordure. Les trois ombres de body sont trois barres de 30 × 60px :

- `0 95px` descend tout droit, de y = 215 à y = 275 ;
- `-74q 69q` et `74q 69q` partent à gauche et à droite, et descendent moins bas.

`q` est un quart de millimètre, environ 0,945px. 74q font 69,92px, et 69q font 65,20px.

### 5. Les trois mêmes, retournées

dt reçoit les mêmes ombres, car le premier `*` le vise aussi. Il commence au même endroit que body, mais il fait 50px de haut. Sans `scale:-1`, ses ombres tomberaient sur celles de body et n'ajouteraient rien.

`scale:-1` envoie chaque point de l'autre côté du centre de la boîte, comme un demi-tour. Les ombres suivent leur boîte. Le centre de dt est à x = 200, y = 145, une hauteur y devient donc 290 − y. L'ombre du bas, de 215 à 265, arrive entre 25 et 75. Celle de gauche passe à droite, et celle de droite à gauche.

Les barres de dt font 50px de long, celles de body 60px. Le cercle n'est pas tout à fait symétrique, et la cible non plus. Voici ce que j'y mesure :

| | dessinées par | x | y | taille |
| --- | --- | --- | --- | --- |
| longues barres | html | 0 à 105, 295 à 400 | 140 à 160 | 105 × 20px chacune |
| barre du haut | dt | 185 à 215 | 25 à 75 | 30 × 50px |
| côtés, en haut | dt | 115 à 145, 255 à 285 | 55 à 105 | 30 × 50px chacune |
| côtés, en bas | body | 115 à 145, 255 à 285 | 185 à 245 | 30 × 60px chacune |
| barre du bas | body | 185 à 215 | 215 à 275 | 30 × 60px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `scale:-1` remplace trois ombres. Sans lui (147 caractères), il manque les trois barres du haut, et 4 982 pixels changent.
- `height:50` donne une taille à dt. Sans elle (146 caractères), dt fait 0px de haut et ses ombres aussi : 4 662 pixels changent. Avec `height:60` (156 caractères), les barres du haut commencent au même endroit mais font 60px de long, et 982 pixels changent.
- `rotate:180deg` donne la même image que `scale:-1`, en 161 caractères.
- La couleur est écrite une fois, pour deux bordures et six ombres. Avec la couleur sur la bordure et sur chacune des trois ombres, la même image prend 171 caractères.
- `240D29` n'a pas de `#` : le mode quirks l'accepte pour `color`. Avec le `#`, la même image prend 157 caractères. Cela ne marche pas pour `background` : sans son `#` (155 caractères), le canevas est blanc, et 106 236 pixels changent.
- `35%0` prend un caractère de moins que `140 0`, et `35vh` un de moins que `105px`. Chacune de ces deux valeurs donne la même image en 157 caractères.
- `>*` évite de donner la marge à dt. Avec la marge déplacée dans le premier `*` (153 caractères), dt fait 0px de large, et ses trois barres manquent : 4 662 pixels changent.
- Les -20px donnent à body ses 60px de haut. Avec `margin:0 80` (154 caractères), dt étire html à 50px, les longues barres s'épaississent, et 12 988 pixels changent.
- dt n'a pas de marge à lui. Avec un p (155 caractères), ses marges par défaut donnent 50px de haut à body et 26px à html, et 2 242 pixels changent.
- `q` tient en une lettre. Avec `-70px 65px,70px 65px`, le code prend 160 caractères.
- Les règles sont imbriquées. Avec les quatre règles écrites côte à côte, `&>*{`, `&{`, `& *{` et `& * *{`, la même image prend 163 caractères.
- Les marges de body et la hauteur de dt n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 162 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 167 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 680 pixels diffèrent de la cible. Ils sont tous sur les bords des quatre barres de côté. 74q et 69q ne tombent pas sur des pixels entiers : ces barres sont décalées de 0,08px en largeur et de 0,2px en hauteur. Avec `-70px 65px,70px 65px`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges, la hauteur et la couleur sans `#` sont ignorées, les six barres verticales disparaissent, et 14 444 pixels changent. Ajouter `px` et le `#` ne suffit pas : les longues barres ne font que 10px d'épaisseur, les barres de body 50px de long, et 3 082 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
