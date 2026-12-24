---
title: "html et body font un plus : une liste de trois lignes en 130 caractères"
ref: 2025-10-25
permalink: /fr/2025/10/25/html-et-body-font-un-plus/
description: "Comment trois boîtes garées en bas du canevas et une seule liste de trois ombres dessinent les barres et les plus de la cible CSS Battle du 25 octobre 2025."
target: /assets/targets/2025-10-25.png
target_url: https://cssbattle.dev/play/a6r4OOqfeWMT0GuP5Mf6
colors: ["#e8ad6d", "#3b240c"]
player: h_blierzt
chars: 130
score: 715.87
match: 100
code: |
  <h5>.<stylE>*{background:#E8AD6D;color:3B240C;margin:71%47-0%337;box-shadow:0-84q,0-53vh,0-253q;*{margin:17-17;*{margin:0 80 0-290
---

La cible du 25 octobre ressemble à une liste : trois longues barres brun foncé sur un fond orange clair, avec un plus à droite de chacune. H_Bliertz place trois boîtes en bas du canevas, toutes de la couleur du fond. html est étroit et haut, body est large et plat, h5 est une longue barre. Les trois mêmes ombres les recopient ensuite plus haut : html et body se croisent et font le plus, h5 fait la barre.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quoi, et la **Vue large** montre les boîtes sous le canevas.

{% include animations/2025-10-25.html lang=page.lang %}

## Le code, aéré

```css
<h5>.                        /* le point donne une hauteur à h5 */
<stylE>
* {                          /* html, et la base pour tous */
  background: #E8AD6D;       /* le canevas, et des boîtes cachées */
  color: 3B240C;             /* la couleur des ombres */
  margin: 71% 47 -0% 337;    /* html : 16px de large, dès y = 284 */
  box-shadow:
    0 -84q,                  /* 79,37px plus haut : ligne du bas */
    0 -53vh,                 /* 159px plus haut : ligne du milieu */
    0 -253q;                 /* 239,06px plus haut : ligne du haut */
  * {                        /* body */
    margin: 17 -17;          /* 50px de large, 17px sous le haut de html */
    * {                      /* h5 */
      margin: 0 80 0 -290    /* 260px de large, dès x = 30 */
```

## Comment ça marche

### 1. Trois boîtes, un niveau chacune

Le navigateur ajoute html et body autour de h5, et la balise `<style>` se retrouve dans h5. head et style ne s'affichent pas. Il reste donc trois boîtes, l'une dans l'autre.

Le premier `*` les vise toutes. Le `*` placé dedans vise ce qui est dans html, et le troisième ce qui est dans body. Chaque niveau ne change que la marge. Le fond, la couleur et les ombres restent les mêmes pour les trois boîtes.

### 2. Les largeurs viennent des marges

Aucune boîte n'a de largeur à elle.

- html prend les 400px du canevas moins ses marges : 400 − 337 − 47 = 16px.
- body a -17px de chaque côté, il dépasse donc de html : 16 + 2 × 17 = 50px.
- h5 commence 290px à gauche de body et s'arrête 80px avant son bord droit : 50 + 290 − 80 = 260px.

Une marge verticale en % se compte sur la largeur, pas sur la hauteur. `71%` vaut donc 71 % de 400px, et html commence à y = 284.

### 3. Un point donne les hauteurs

h5 ne contient qu'un caractère, un point. Sa ligne de texte donne la hauteur de h5, et donc celle de body. C'est l'épaisseur des barres, 16px sur la cible.

body a aussi une marge de 17px en haut et en bas, à l'intérieur de html. html fait donc 17 + 16 + 17 = 50px de haut sur la cible. Le plus est aussi large que haut, et body croise html en plein milieu.

| | x | ce qu'il dessine |
| --- | --- | --- |
| html | 337 à 353 | la barre verticale du plus |
| body | 320 à 370 | la barre horizontale du plus |
| h5 | 30 à 290 | la longue barre |

Sans le point, h5 et body n'ont plus aucune hauteur, et html ne fait que 17px de haut.

### 4. Trois ombres pour trois lignes

Une ombre sans couleur prend celle du texte, ici le brun foncé. Chaque boîte en a trois, juste au-dessus d'elle : neuf rectangles en tout.

| ombre | monte de | ligne sur la cible |
| --- | --- | --- |
| `0-84q` | 79,37px | 205 à 255 |
| `0-53vh` | 159px | 125 à 175 |
| `0-253q` | 239,06px | 45 à 95 |

Un `q` est un quart de millimètre, soit 0,945px. `53vh` vaut 53 % des 300px du canevas.

Le point a le même brun foncé, mais il est dans h5, sous le canevas.

### 5. Les boîtes ne se voient pas

body et h5 commencent à y = 301, un pixel sous le canevas. html commence à y = 284, ses 16 premiers pixels sont donc sur le canevas. Ils ont la couleur du fond : ils ne se voient pas.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| longues barres | 30 à 290 | 62 à 78, 142 à 158, 222 à 238 | 260 × 16px |
| plus | 320 à 370 | 45 à 95, 125 à 175, 205 à 255 | 50 × 50px, branches de 16px d'épaisseur |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les règles sont imbriquées. Avec `*{`, `* *{` et `h5{` écrites côte à côte, la même image prend 133 caractères.
- Les marges n'ont pas d'unité, et cela économise aussi des espaces. `17-17` est lu comme deux nombres, mais dans `17px-17px`, `px-17px` est lu comme une unité qui n'existe pas, et la marge est ignorée. Avec `px` et les espaces nécessaires, la même image prend 143 caractères.
- Pas d'espace avant un signe moins. Il y en a six, et avec six espaces, la même image prend 136 caractères. Le `-0%` est un zéro qui en profite : `47-0%337` est aussi long que `47 0 337`.
- `71%` prend un caractère de moins que `284`, car il ne faut rien entre le `%` et le 47. Avec `284 47 0 337`, la même image prend 131 caractères.
- `-53vh` prend un caractère de moins que `-159px`. La même image prend alors 131 caractères.
- `q` et `vh` ne dépendent pas de la police. `0-5em` est aussi long que `0-84q` et déplace html et body de 80px. Mais le texte de h5 est plus petit, 13,28px : la barre du bas ne monte que de 66,4px, et 7 412 pixels changent.
- Le point ne prend qu'un caractère. Sans lui (129 caractères), les trois longues barres disparaissent, les plus rétrécissent, et 15 386 pixels changent.
- Les -17px font la moitié du plus. Avec `margin:17 0` (129 caractères), body n'est pas plus large que html, les plus perdent leurs branches de côté, les longues barres raccourcissent, et 3 196 pixels changent.
- Pas de `#` devant la couleur du texte. Avec lui, la même image prend 131 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 141 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 234 pixels diffèrent de la cible, pour deux raisons :

- la ligne de texte de h5 fait 15px de haut, pas 16. Les barres sont plus fines de 1px, et les plus font 49px de haut ;
- `84q` et `253q` ne tombent pas sur un nombre entier de pixels, les lignes du haut et du bas ont donc des bords légèrement flous.

Avec `line-height:16px` en plus sur h5, 1 304 pixels diffèrent encore, tous sur les bords de ces deux lignes. La ligne du milieu est alors identique à la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 16 212 pixels changent. Avec `px` et le `#`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
