---
title: "Des boîtes de 62px, des carrés de 56px : une croix entre quatre carrés en 132 caractères"
ref: 2024-11-29
permalink: /fr/2024/11/29/des-boites-de-62px-des-carres-de-56px/
description: "Comment quatre img vides et un seul contour en em, de 128px sur html et de 16px sur les img, dessinent la croix et les quatre carrés de la cible CSS Battle du 29 novembre 2024."
target: /assets/targets/2024-11-29.png
target_url: https://cssbattle.dev/play/JTg2qh86nAqBKtKhSCMp
colors: ["#f3ac3c", "#35312f"]
player: beo
chars: 132
score: 713.68
match: 100
code: |
  <img><img><img><img><style>*{background:#F3AC3C;outline:solid+8em#35312F;margin:50 100;*{*{margin:44}padding:31;margin:-81;font:2px'
---

La cible du 29 novembre montre une épaisse croix jaune-orange sur un fond gris foncé. Un carré de la même couleur est posé dans chacun de ses quatre angles, derrière un L sombre. Beo dessine les carrés avec quatre img vides, et aucune boîte n'est faite pour la croix. Les lignes sombres sont des contours (`outline`). Celui de html est peint en dernier : il cache tout ce qui entoure le dessin, et il rogne aussi les carrés.

Les **Couleurs pédagogiques** permettent de distinguer les deux sortes de contours, et la **Vue large** montre jusqu'où ils vont.

{% include animations/2024-11-29.html lang=page.lang %}

## Le code, aéré

```css
<img><img><img><img>            /* pas de src : quatre boîtes vides */
<style>
* {                             /* html, body et les img */
  background: #F3AC3C;          /* celui de html va au canevas */
  outline: solid+8em#35312F;    /* 128px sur html, 16px sur les img */
  margin: 50 100;               /* html : 200 × 200px */
  * {                           /* body et les img */
    * {                         /* les img seulement */
      margin: 44                /* 150px chacune sur la ligne */
    }
    padding: 31;                /* img : 62 × 62px */
    margin: -81;                /* body : 362 × 362px */
    font: 2px'                  /* un nom de police vide, jamais fermé */
```

## Comment ça marche

### 1. Trois niveaux, un `*` chacun

Le navigateur ajoute html, head et body. Les quatre img et la balise `<style>` vont dans body. head et style ne sont pas affichés.

- Le premier `*` vise tout, html compris.
- Le deuxième, à l'intérieur, vise ce qui est dans un autre élément : body et les img.
- Le troisième vise ce qui est un niveau plus bas : les img.

Sur la cible, les carrés sont là où une marge de 44px place les img. Je lis donc le code ainsi : -81px pour body, 44px pour les img. Mon Chrome ne le lit pas comme ça, j'y reviens à la fin. Les positions ci-dessous sont mesurées avec la règle des img écrite juste avant `font`.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 100 à 300 | 50 à 250 | 200 × 200px |
| body | 19 à 381 | -31 à 331 | 362 × 362px |
| img du haut | 94 à 156, 244 à 306 | 44 à 106 | 62 × 62px chacune |
| img du bas | 94 à 156, 244 à 306 | 194 à 256 | 62 × 62px chacune |

### 2. body fait de la place aux img

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et html et body remplissent la hauteur de la fenêtre, moins leurs marges. html fait 400 − 2 × 100 = 200px de large et 300 − 2 × 50 = 200px de haut.

La marge de body est négative, body dépasse donc de html de 81px de chaque côté : 200 + 2 × 81 = 362px. Son padding prend 31px de chaque côté. La place à l'intérieur fait 362 − 2 × 31 = 300px, dans les deux sens.

### 3. Quatre img, deux lignes

Les img n'ont pas de `src`, elles n'ont donc aucun contenu. Le padding de 31px compte quand même : chacune est une boîte de 62 × 62px.

Elles se suivent sur la ligne comme des mots. Avec ses marges, une img prend 44 + 62 + 44 = 150px. Deux d'entre elles remplissent exactement les 300px de body, et les deux autres passent à la ligne suivante. Les lignes font aussi 150px de haut, elles remplissent donc body de haut en bas.

Entre deux img, il y a 44 + 44 = 88px.

### 4. Un contour, deux épaisseurs

Un `em` est la taille de la police de l'élément. html garde la taille par défaut, 16px. body et les img reçoivent `font:2px`. `8em` vaut donc :

- 8 × 16 = 128px sur html ;
- 8 × 2 = 16px sur body et sur les img.

`font` a besoin d'un nom après la taille. Ici, c'est une apostrophe que rien ne ferme, le nom est donc vide. Cela suffit.

Le contour d'une img prend 16px à l'espace qui la sépare de sa voisine. Sur les 88px, il reste 88 − 2 × 16 = 56px : l'épaisseur de la croix.

### 5. Le contour de html rogne tout

Le fond de html va à tout le canevas. Sans son contour, il y aurait du jaune tout autour du dessin : 58 624 pixels changent. Le contour va de x = -28 à x = 428, et de y = -78 à y = 378. Il couvre tout le canevas, sauf les 200 × 200px de html.

Il est peint après body et les img, alors qu'ils sont dans html. Je l'ai vérifié avec un contour rouge sur html : les 80 000 pixels autour du carré deviennent rouges, et rien ne passe par-dessus.

Les img de gauche commencent à x = 94, 6px avant html. Ces 6px sont cachés, en haut aussi, et c'est pareil dans chaque angle. Les boîtes font 62px, les carrés 56px. Les côtés extérieurs des contours des img sont cachés eux aussi. De chacun, il ne reste qu'un L.

Avec `position:relative` sur les img, elles passent par-dessus le contour de html. Les quatre carrés montrent alors leurs 62px en entier, et 2 832 pixels changent.

Le contour de body est partout sous celui de html. En rouge, il ne se voit nulle part.

### 6. La croix, c'est ce qui reste

Aucune boîte n'a la forme de la croix. Avec un fond bleu sur body, 19 264 pixels deviennent bleus : exactement la croix. C'est le fond de body, entre les quatre L.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| carrés | 100 à 156, 244 à 300 | 50 à 106, 194 à 250 | 56 × 56px chacun |
| branche verticale | 172 à 228 | 50 à 250 | 56 × 200px |
| branche horizontale | 100 à 300 | 122 à 178 | 200 × 56px |

Les lignes sombres qui les séparent font 16px d'épaisseur.

## Notes de golf

Dans cette partie, toutes les variantes ont la règle des img, `*{margin:44}`, juste avant `font`. Le code fait toujours 132 caractères, et dans mon Chrome il donne exactement la cible. « La même image » veut dire qu'aucun pixel ne diffère de la cible.

- Un seul contour fait deux choses, grâce au `em`. Avec `128px` à la place de `8em`, `outline-width:16px` sur les img et plus de `font`, la même image prend 143 caractères.
- Avec `128px` partout et sans `font` (124 caractères), les contours des img couvrent la croix, et 26 624 pixels changent. Avec `16px` partout (123 caractères), le canevas est jaune autour du dessin, et 52 208 pixels changent.
- L'apostrophe est le nom de police le plus court. Avec une lettre, `font:2px a`, la même image prend 133 caractères. Avec `font-size:2px`, elle en prend 136. Sans l'apostrophe (131 caractères), la déclaration n'est pas valide, les contours des img font 128px d'épaisseur, et 26 624 pixels changent.
- `padding` est plus court qu'une largeur et une hauteur. Avec `width:62;height:62` sur les img et `margin:-50` sur body, le code prend 140 caractères. Mon Chrome dessine alors une fine ligne grise autour de chaque img vide, et 444 pixels changent.
- Le padding est partagé par body et les img. Il pourrait être plus petit : avec `padding:28;margin:-72` (132 caractères aussi), les img font 56px de large, html n'a plus rien à en rogner, et l'image est la même.
- La largeur de body n'a aucune marge d'erreur. Avec `margin:-80` (132 caractères aussi), il reste 298px à l'intérieur, il n'y a plus qu'une img par ligne, et 13 328 pixels changent. Avec `-82`, les deux lignes sont toujours là, mais chaque img bouge de 1px, et 1 020 pixels changent.
- Le nombre de `em` fixe l'épaisseur des lignes sombres. Avec `7em`, elles font 14px, et 1 136 pixels changent. Avec `9em`, elles font 18px, et 1 168 pixels changent.
- Il n'y a pas d'espace entre les img. Avec un espace entre les deux premières (133 caractères), elles ne tiennent plus sur une ligne, et 9 552 pixels changent.
- Chaque img coûte 5 caractères. Avec trois img (127 caractères), le carré en bas à droite n'est plus séparé de la croix, et 2 048 pixels changent.
- Le fond est écrit une fois, pour tout le monde. Sur html seulement, avec `&{background:#F3AC3C}`, la même image prend 134 caractères.
- La règle des img est placée avant une autre déclaration. Écrite en dernier, elle n'a plus besoin de son `}`, mais il faut fermer l'apostrophe de la police et ajouter un `;` : la même image prend 133 caractères.
- Les règles sont imbriquées. Côte à côte, avec `* *{` et `* * *{`, la même image prend 139 caractères. Avec `img{` à la place du troisième `*{`, et écrite en dernier, elle en prend 135.
- Le `+` de `solid+8em` prend la place d'un espace. `solid 8em` et `8em solid` ont la même longueur et donnent la même image. Il n'y a pas d'espace avant le `#` : avec un espace, la même image prend 133 caractères.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 142 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 143 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel dessine un simple carré jaune de 200 × 200px. 8 192 pixels diffèrent de la cible : les quatre L sombres manquent.

Cela vient de l'ordre des déclarations. `margin:-81` est écrit après la règle imbriquée `*{margin:44}`. Un `*` n'a aucun poids, c'est donc la dernière déclaration qui gagne, et dans mon Chrome les img reçoivent -81px comme body. Elles sortent par le haut : je les trouve toutes entre y = -81 et y = -19, au-dessus du canevas. Avec `margin:44!important`, aucun pixel ne diffère de la cible. Avec la règle déplacée juste avant `font`, aucun pixel ne diffère non plus.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 61 104 pixels diffèrent de la cible. Ajouter `px` et déplacer la règle ne suffit pas : la deuxième ligne est 1px plus bas, html fait 202px de haut, et 592 pixels diffèrent. Le juge de CSS Battle donne 100 % au code officiel.
