---
title: "Un fond qui mord : trois disques et une tige en 155 caractères"
ref: 2025-12-14
permalink: /fr/2025/12/14/un-fond-qui-mord/
description: "Comment quatre ombres partagées par html et body dessinent trois disques, une tige, le fond et une morsure sur la cible CSS Battle du 14 décembre 2025."
target: /assets/targets/2025-12-14.png
target_url: https://cssbattle.dev/play/qPIDsl1GfFSfpmk01pQO
colors: ["#f3ac3c", "#492d01"]
player: underdude
chars: 155
score: 691.3
match: 100
code: |
  <style>*{color:492D01;margin:150 215 45 155;box-shadow:inset 1in 0,0 0 0 38em#F3AC3C,-96q 0,-45vw 0 0 32q;*{margin:-45-150 60 90;border-radius:1in;font:5%a
---

La cible du 14 décembre montre des formes brun foncé sur un fond orange clair : un grand disque avec une tige vers le bas, un disque plus petit croqué à droite, et un troisième disque, entier. Janne Ala-Äijälä dessine tout avec une seule liste de quatre ombres, partagée par html et body. L'une d'elles est orange. Sur html, c'est le fond. Sur body, la police est minuscule : la même ombre n'est plus qu'un anneau, et elle mord le disque voisin.

Les **Couleurs pédagogiques** permettent de distinguer les ombres, et la **Vue large** montre celles que html cache.

{% include animations/2025-12-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  color: 492D01;                 /* le brun, sans son # */
  margin: 150 215 45 155;        /* html : 30 × 105px */
  box-shadow:
    inset 1in 0,                 /* remplit la boîte */
    0 0 0 38em#F3AC3C,           /* html : le fond, body : la morsure */
    -96q 0,                      /* une copie, 90,71px à gauche */
    -45vw 0 0 32q;               /* une copie agrandie, 180px à gauche */
  * {                            /* body */
    margin: -45-150 60 90;       /* 90 × 90px */
    border-radius: 1in;          /* un disque */
    font: 5%a                    /* ici, 38em fait 30,4px */
```

## Comment ça marche

### 1. Deux boîtes

La page n'a pas de contenu. La balise style est dans head, et ni l'une ni l'autre n'est affichée. Il reste deux boîtes : html, et body à l'intérieur. Le premier `*` vise les deux. Le `*` imbriqué a besoin d'un parent : des deux, il ne vise que body, et ses marges remplacent les premières.

Il n'y a pas de doctype, la page est donc en mode quirks. Une marge sans unité y est lue en px, et html et body remplissent la hauteur disponible, moins leurs marges.

| | largeur | hauteur | x | y |
| --- | --- | --- | --- | --- |
| html | 400 − 155 − 215 = 30px | 300 − 150 − 45 = 105px | 155 à 185 | 150 à 255 |
| body | 30 − 90 + 150 = 90px | 105 + 45 − 60 = 90px | 245 à 335 | 105 à 195 |

Les -150px à droite rendent body plus large que html. Les 90px à gauche le font sortir complètement de html.

### 2. Une ombre qui remplit sa boîte

`inset 1in 0` peint à l'intérieur de la boîte, autour d'un trou de la taille de la boîte. Le trou est décalé de 96px vers la droite. html fait 30px de large et body 90px : dans les deux, le trou est sorti, et toute la boîte est remplie.

Cette ombre n'a pas de couleur, elle prend donc celle du texte : `492D01`. En mode quirks, `color` accepte une couleur hexadécimale sans son `#`. Sur html, cela donne la tige.

### 3. Le fond est une ombre

Rien ne définit de fond ici. `0 0 0 38em#F3AC3C` ne déplace pas l'ombre, mais l'étale de 38em. Sur html, la police fait 16px, donc 38em font 608px. Le canevas ne fait que 400px de large : il devient tout orange, sauf sous la boîte de html, car une ombre extérieure n'est pas peinte sous sa propre boîte. C'est l'ombre inset qui s'y trouve.

Dans une liste d'ombres, la première est au-dessus. Les deux dernières ombres de html sont donc peintes sous l'orange, et ne se voient jamais. Ce seraient deux barres verticales, à gauche de la tige.

### 4. Trois disques avec body

Le rayon de `1in` dépasse la moitié de body, le navigateur le réduit donc à 45px, et body est un disque. Ses ombres suivent cette forme :

- `inset 1in 0` remplit body : c'est le disque de droite ;
- `-96q 0` est une copie de la même taille. `q` est un quart de millimètre, donc 96q font 90,71px. La copie va de x = 154,29 à x = 244,29, juste à côté de body ;
- `-45vw 0 0 32q` est une copie décalée de 45 % de 400, soit 180px à gauche, et agrandie de 30,24px tout autour. Son rayon est de 45 + 30,24 = 75,24px.

body est peint après html : ces disques passent donc par-dessus le fond et le haut de la tige.

### 5. La même ombre mord

`font:5%a` met la police de body à 5 % de 16px, soit 0,8px. Dans mon Chrome, `getComputedStyle` donne une police de 6px, mais 38em y font 30,4px : le em se calcule bien sur 0,8px.

L'ombre orange de body n'est donc plus un fond, mais un anneau de 30,4px autour du disque. Elle vient avant les deux copies dans la liste, elle est donc peinte par-dessus. Elle a la couleur du fond : on n'en voit qu'une morsure dans le disque du milieu. Le grand disque, 180px à gauche, est trop loin pour être touché.

Sur la cible, je mesure :

| | centre | rayon | ce qu'on voit |
| --- | --- | --- | --- |
| grand disque | (110 ; 150) | 75px | x de 35 à 185 |
| disque du milieu | (200 ; 150) | 45px | y de 105 à 195, en partie sous le grand disque |
| morsure | (290 ; 150) | 75px | coupe le disque du milieu à x = 215, à mi-hauteur |
| disque de droite | (290 ; 150) | 45px | x de 245 à 335 |

La tige va de x = 155 à x = 185, et descend jusqu'à y = 255.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule ombre orange fait le fond et la morsure. Sans elle (137 caractères), le canevas est blanc, il n'y a pas de morsure, les barres de html apparaissent, et 91 459 pixels changent.
- `font:5%a` ne change la taille que d'une ombre. Sans cette déclaration (146 caractères), 38em font aussi 608px dans body : l'orange couvre tout sauf le disque de droite, et 23 374 pixels changent. Avec une variable, `var(--a,38em)` dans la liste et `--a:30.4px` dans body, la même image prend 166 caractères.
- `font` a besoin d'un nom de police : `a` suffit, même si cette police n'existe pas. Avec `font-size:5%`, la même image prend 159 caractères.
- L'ordre compte. Avec l'ombre orange à la fin de la liste (155 caractères aussi), la morsure disparaît, les barres de html apparaissent, et 8 802 pixels changent.
- L'ombre inset remplace un fond. Sans elle (143 caractères), la tige est blanche, le disque de droite est orange, et 8 263 pixels changent.
- Trois ombres partagent la couleur du texte. Elle est écrite une seule fois, et sans son `#` : avec lui, la même image prend 156 caractères.
- `-45vw` prend un caractère de moins que `-180px`, pour la même image. `-96q` et `32q` prennent un caractère de moins que `-90px` et `30px`, mais n'ont pas tout à fait la même taille : 275 et 563 pixels changent avec ces valeurs.
- Les règles sont imbriquées. Avec `}*>*{` à la place de `;*{`, la même image prend 157 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 172 caractères.
- Trois espaces sont omis : dans `-45-150`, avant `#F3AC3C` et dans `5%a`. Chacun d'eux, remis seul, donne 156 caractères pour la même image.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 165 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 503 pixels diffèrent de la cible. Ils sont tous sur les bords des disques et de la morsure, à moins de 1,3px de la courbe. Les bords rectilignes de la tige sont identiques. Avec `37.5em`, `-90px`, `-180px` et `30px` dans les ombres, 1 497 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur du texte sont ignorées, et 30 121 pixels changent. Avec `px` et le `#` en plus, 25 151 pixels changent encore : html et body ne remplissent plus la hauteur. Avec aussi `height:105px` sur html et `height:90px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
