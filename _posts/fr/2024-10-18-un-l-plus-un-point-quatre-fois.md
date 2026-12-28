---
title: "Un L plus un point, quatre fois : une croix rouge en 114 caractères"
ref: 2024-10-18
permalink: /fr/2024/10/18/un-l-plus-un-point-quatre-fois/
description: "Comment le contour en tirets de html et la bordure en points de body partagent un même carré, et laissent la croix rouge de la cible CSS Battle du 18 octobre 2024."
target: /assets/targets/2024-10-18.png
target_url: https://cssbattle.dev/play/qeByv0DqHlPT7fUKDkOW
colors: ["#84271c", "#191210"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 114
score: 734.95
match: 100
code: |
  <style>*{background:#84271C;color:191210;outline:dashed 5ch;margin:70 120;*{border:dotted 5pc;margin:-40;font:60q'
---

La cible du 18 octobre montre une croix rouge sombre sur un fond presque noir. Ses quatre bras finissent droit, mais les quatre angles intérieurs sont creusés en quart de cercle. James Whitehead ne dessine jamais la croix. La page est rouge, et seules les parties sombres sont peintes. À côté de chaque angle intérieur, la partie sombre est un L plus un point : le L vient du contour (`outline`) en tirets de html, le point vient de la bordure en points de body.

Les **Couleurs pédagogiques** permettent de distinguer les deux contours et la bordure, et la **Vue large** montre jusqu'où va le contour de body.

{% include animations/2024-10-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html et body */
  background: #84271C;      /* le canevas : c'est la croix */
  color: 191210;            /* les contours et la bordure la prennent */
  outline: dashed 5ch;      /* 40px sur html, 141px sur body */
  margin: 70 120;           /* html : 160 × 160px */
  * {                       /* body */
    border: dotted 5pc;     /* 80px : un point dans chaque coin */
    margin: -40;            /* 240 × 240px */
    font: 60q '             /* texte plus grand, donc contour plus épais */
```

## Comment ça marche

### 1. Deux boîtes, à 40px l'une de l'autre

Le navigateur ajoute html, head et body. head n'est pas affiché, il reste donc deux boîtes. `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, sa règle va donc à body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 120 à 280 | 70 à 230 | 160 × 160px |
| body | 80 à 320 | 30 à 270 | 240 × 240px |

La page n'a pas de doctype, elle est donc en mode quirks. html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 70 = 160px. Sa largeur est de 400 − 2 × 120 = 160px. body remplit html, et sa marge de -40px le fait dépasser de 40px de chaque côté : 160 + 2 × 40 = 240px.

Le fond de html va à tout le canevas. body a le même fond rouge, par-dessus le même rouge.

### 2. Le contour de html : quatre L

`5ch` fait cinq fois la largeur d'un 0. Sur html, dans mon Chrome, cela donne 40px. Un contour va vers l'extérieur : celui-ci part du bord de html et couvre un cadre de 240 × 240px, de (80 ; 30) à (320 ; 270).

Dans mon Chrome, un tiret est deux fois plus long que le contour n'est épais : 80px. Sur chaque côté du cadre, il y a un tiret à chaque bout, et il reste 240 − 2 × 80 = 80px pour le vide du milieu. À chaque coin, le tiret d'un côté rejoint le tiret de l'autre. Ensemble, ils font un L avec deux bras de 80px, de 40px d'épaisseur.

### 3. La bordure de body : quatre points

Une bordure va vers l'intérieur. body couvre 240 × 240px, de (80 ; 30) à (320 ; 270) : le même carré que le cadre de html. Sa bordure prend sa place à partir de là, vers le centre.

`5pc` fait 80px : 1pc vaut 16px. Les points sont ronds, et aussi larges que la bordure est épaisse. Sur chaque côté, il y a un point, un vide de 80px et un point. Ceux des coins sont partagés, ce qui fait quatre points. Leurs centres sont à (120 ; 70), (280 ; 70), (120 ; 230) et (280 ; 230) : les quatre coins de html.

### 4. Un L plus un point

Prenons le coin en haut à gauche. Le L remplit un carré de 80px, sauf son quart en bas à droite, un trou de 40 × 40px. Le point est dans le même carré de 80px. Avec un rayon de 40px, il met un quart de disque dans ce trou.

Quand je donne une couleur à chaque couche, le contour de html est au-dessus. Il cache le reste du point, et seul ce quart de disque se voit. Les deux ont la même couleur, je vois donc un carré avec un angle rond, tourné vers le centre.

Les vides font le reste. Celui du contour et celui de la bordure font tous les deux 80px de long, au même endroit. Ils laissent les quatre bras de la croix, larges de 80px.

### 5. Le contour de body : tout autour

body a aussi le contour de la première règle, `dashed 5ch`. Mais `font:60q'` lui donne un texte de 56,7px (1q est un quart de millimètre, environ 0,945px). Là, `5ch` fait 141px dans mon Chrome.

Ce contour part du bord de body, donc juste à l'extérieur du carré de 240px. Il va de x = -61 à x = 461, et de y = -111 à y = 411. Il couvre tout le canevas autour du carré : 62 400 pixels.

Il est en tirets, mais aucun vide ne se voit. À cette épaisseur, un tiret ferait 2 × 141 = 282px de long. Il en faut deux, donc 564px, et un côté fait 240 + 2 × 141 = 522px. Dans mon rendu, c'est un cadre plein.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bras debout | 160 à 240 | 30 à 270 | 80 × 240px |
| bras couché | 80 à 320 | 110 à 190 | 240 × 80px |

Les quatre angles creusés suivent des cercles de 40px de rayon, centrés sur les coins de html.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `outline` sert à deux boîtes, avec deux épaisseurs, parce que `ch` suit la taille du texte. Avec `outline-width:2in` sur body à la place de la police, la même image prend 122 caractères. Avec `40px` à la place de `5ch` (115 caractères), body a aussi 40px. Son contour a alors des vides, et 35 200 pixels changent.
- `60q` laisse un peu de marge. Avec `51q` (114 caractères aussi), le contour de body fait 120px d'épaisseur et l'image est la même. Avec `50q`, il fait 118px. Un vide de 95px s'ouvre au milieu de chaque côté, et 21 120 pixels changent.
- `font` a besoin d'un nom de police. L'apostrophe en ouvre un, et la fin du code le ferme : le nom est vide, et cela suffit. Sans l'apostrophe (113 caractères), la déclaration n'est pas valide, et 35 200 pixels changent. Avec une lettre comme nom, `font:60q a`, la même image prend 115 caractères. Avec `font-size:60q`, elle en prend 118.
- Le contour et la bordure n'ont pas de couleur, ils prennent donc celle du texte. Avec `#191210` écrit dans les deux et sans `color`, la même image prend 115 caractères.
- `color:191210` n'a pas de `#` : le mode quirks l'accepte. Avec le `#`, la même image prend 115 caractères.
- Avec `solid` à la place de `dashed` (113 caractères), les vides de html se ferment. Les quatre bras sont coupés, et 12 800 pixels changent.
- Sans la bordure (96 caractères), les angles intérieurs deviennent des marches carrées, et 5 137 pixels changent.
- Avec `dashed` pour la bordure aussi (114 caractères), il n'y a pas de vide non plus : il faudrait 320px pour deux tirets, et un côté fait 240px. Il ne reste qu'un carré rouge de 80px au milieu, et 27 142 pixels changent.
- `5pc` prend un caractère de moins que `80px`, qui donne la même image en 115 caractères.
- La règle de body est imbriquée. Écrite après l'autre, sous la forme `}* *{`, elle donne la même image en 116 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 120 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 125 caractères.

## Si vous l'essayez chez vous

Le code doit s'arrêter juste après l'apostrophe. Avec un retour à la ligne derrière, la chaîne n'est pas valide, la police est ignorée, et 35 200 pixels changent. Certains éditeurs ajoutent ce retour à la ligne quand ils enregistrent le fichier.

Dans mon Chrome (version 159 au moment d'écrire), tous les bords rectilignes sont exactement ceux de la cible. La cible est un JPEG, ses couleurs varient donc un peu. Si je donne à chaque pixel la plus proche des deux couleurs, 48 pixels diffèrent de la cible. Ils sont tous sur les angles ronds, à moins de 0,5px du cercle.

La police par défaut compte, puisque `ch` en dépend. La mienne est Times. Avec Arial partout, le contour de html fait 44px d'épaisseur, et 1 280 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, la couleur sans `#` et les marges sans unité sont ignorées, et 101 240 pixels changent. Ajouter le `#` et `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 80px de haut, et 20 742 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
