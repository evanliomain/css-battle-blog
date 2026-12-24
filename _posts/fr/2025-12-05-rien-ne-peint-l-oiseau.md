---
title: "Rien ne peint l'oiseau : une tête blanche au bec ouvert en 148 caractères"
ref: 2025-12-05
permalink: /fr/2025/12/05/rien-ne-peint-l-oiseau/
description: "Comment trois bordures et la page blanche dessinent la tête d'oiseau, son bec ouvert et son œil dans la cible CSS Battle du 5 décembre 2025."
target: /assets/targets/2025-12-05.png
target_url: https://cssbattle.dev/play/GfFXoS7OQB41KkGTYtZE
colors: ["#32955e", "#ffffff", "#000000"]
player: underdude
chars: 148
score: 697.6
match: 100
code: |
  <img><style>*{margin:-80-140;border:solid 15em#32955e;border-radius:325q 396q;*{margin:90-90 80%150;font:8.34%a;*{margin:-50-40;border:11q solid#000
---

La cible du 5 décembre montre une tête d'oiseau blanche de profil, sur un fond vert. Elle sort par le bas du canevas. Elle a un œil rond noir, et son bec est ouvert vers la droite. Janne Ala-Äijälä ne peint jamais le blanc : c'est la page nue, vue par le trou d'une énorme bordure verte sur html. La même bordure, bien plus petite sur body, ouvre le bec. Une image vide fait l'œil.

Les **Couleurs pédagogiques** permettent de distinguer les trois bordures, et la **Vue large** montre jusqu'où elles dépassent du canevas.

{% include animations/2025-12-05.html lang=page.lang %}

## Le code, aéré

```css
<img>                           /* vide : l'œil */
<style>
* {                             /* html, body et img */
  margin: -80-140;              /* html : 680px de large */
  border: solid 15em#32955e;    /* 240px sur html, 20px sur body */
  border-radius: 325q 396q;     /* 307,1px et 374,2px */
  * {                           /* body et img */
    margin: 90-90 80%150;       /* body : 140px de large */
    font: 8.34%a;               /* 15em ne fait plus que 20px */
    * {                         /* img */
      margin: -50-40;           /* 50px vers le haut, 40px vers la gauche */
      border: 11q solid#000     /* 10px de chaque côté */
```

## Comment ça marche

### 1. Trois niveaux, trois boîtes

`<img>` ne peut pas être dans head, le navigateur ouvre donc body pour elle. La balise `<style>` vient après, elle va donc aussi dans body. head et style ne sont pas affichés. Il reste trois boîtes : html, body à l'intérieur, et img dans body.

Chaque `*` imbriqué descend d'un niveau :

- le premier `*` vise les trois ;
- le deuxième vise body et img ;
- le troisième vise seulement img.

Quand deux règles fixent la même chose, c'est ici la plus profonde qui gagne. Chaque boîte a donc ses propres marges, et seuls html et body ont la bordure verte. Rien ne remplace les rayons : les trois boîtes les reçoivent.

| | x | y | taille | bordure |
| --- | --- | --- | --- | --- |
| html | -140 à 540 | -80 à 690 | 680 × 770px | 240px |
| body | 250 à 390 | 250 à 290 | 140 × 40px | 20px |
| img | 230 à 250 | 220 à 240 | 20 × 20px | 10px |

### 2. Le trou de html

`margin:-80-140` se lit `-80 -140` : un signe moins suffit pour commencer un nouveau nombre. Avec 140px de plus de chaque côté, html fait 400 + 2 × 140 = 680px de large.

La police de html fait 16px, donc `15em` fait 240px. La bordure laisse 680 − 2 × 240 = 200px au milieu, de x = 100 à x = 300. En haut, le trou commence à -80 + 240 = 160px.

Aucune boîte n'a de fond. Par le trou, on voit la page elle-même, et elle est blanche.

### 3. Une tête aux deux arrondis différents

Un `q` est un quart de millimètre. `325q` fait 307,1px, pour les coins en haut à gauche et en bas à droite. `396q` fait 374,2px, pour les deux autres.

En haut, les deux rayons demandent 681,3px, et html fait 680px de large. Le navigateur les réduit tous un peu, à 306,5 et 373,5px. L'intérieur de la bordure perd encore 240px : il reste 66,5px à gauche et 133,5px à droite. Ensemble, cela fait 200px, toute la largeur du trou. Le haut de la tête n'a donc aucune partie plate.

Le bas du trou est à y = 450. Ses arrondis commencent sous le canevas : on ne les voit jamais.

### 4. Le bec, c'est body

`font:8.34%a` se lit `8.34% a` : une taille et un nom de police, que la syntaxe demande. 8,34 % de 16px font 1,334px, donc `15em` ne fait plus que 20,01px, dessinés comme 20px. Rien ne donne plus de hauteur à body : elle se résume à ses deux bordures, 40px.

`margin:90-90 80%150` se lit `90 -90 80% 150` : haut, droite, bas, gauche.

- 90px en haut : body commence à 160 + 90 = 250px.
- 150px à gauche : il commence à 100 + 150 = 250px.
- -90px à droite : il dépasse du trou de 90px, et sa largeur est de 200 − 150 + 90 = 140px.
- 80 % en bas : une marge verticale en % se compte sur la largeur du parent, ici les 200px du trou. Cela fait 160px.

Ces marges donnent aussi sa hauteur au trou : 90 + 40 + 160 = 290px.

body a le même vert que html. On ne voit que ses 50 premiers pixels, sur le blanc. Le reste, avec l'autre bout rond, se perd dans la bordure de html. Les rayons sont bien trop grands pour 40px, ils se réduisent donc aussi : 18px en haut à gauche, 22px en bas à gauche.

Sous body, le trou continue. Les 10 derniers pixels du canevas sont blancs : c'est le bas du bec.

### 5. L'œil est une image vide

`<img>` n'a ni source ni texte. Dans mon Chrome, son contenu fait 0 × 0px. Il ne reste que la bordure : `11q` fait 10,4px, dessinés comme 10px, l'image est donc un carré de 20px. Les rayons se réduisent à 9 et 11px, et le carré ressemble à un disque.

L'intérieur de body commence en (270 ; 270), après ses bordures. Les marges décalent l'image de 40px vers la gauche et de 50px vers le haut, en (230 ; 220). Elle sort de body et arrive dans le blanc.

Sur la cible, je mesure :

| | x | y | |
| --- | --- | --- | --- |
| tête | 100 à 300 | 160 à 300 | coupée par le bas du canevas |
| ouverture du bec | 250 à 300 | 250 à 290 | 50 × 40px |
| bas du bec | jusqu'à 300 | 290 à 300 | 10px de haut |
| œil | 230 à 250 | 220 à 240 | 20 × 20px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `15em` donne deux épaisseurs avec une seule bordure. `font:8.34%a` est plus court qu'une deuxième épaisseur : avec `border-width:20` à la place, la même image prend 152 caractères.
- Sans `font:8.34%a` (136 caractères), la bordure de body fait aussi 240px d'épaisseur. Elle cache le blanc à partir de (250 ; 250), l'œil sort du canevas, et 2 268 pixels changent.
- 20px font 8,333… % de 240px. Avec `8.3%` (147 caractères), `15em` fait 19,9px, dessinés comme 19px, et 374 pixels changent.
- Les deux rayons font le profil. Avec `325q` seul (143 caractères), le haut de la tête est symétrique, et 3 327 pixels changent. Avec `396q 325q` (148 caractères aussi), le grand arrondi passe à gauche, et 6 150 pixels changent.
- `325q 396q` prend deux caractères de moins que `307px 374px`, qui change 177 pixels.
- `80%` est aussi long que `160`, mais le `%` termine le nombre : pas besoin d'espace avant `150`. Avec `160 150`, la même image prend 149 caractères.
- Avec `0` à la place de `80%` (147 caractères), le trou ne fait que 130px de haut et s'arrête à y = 290. Le bas du bec disparaît, tous les arrondis changent, et 6 730 pixels changent.
- Avec `0` à la place de `-90` (147 caractères), body fait 50px de large et s'arrête avec le trou. On voit son bout droit, arrondi, dans l'ouverture du bec, et 218 pixels changent.
- Une image ne prend pas de largeur d'elle-même. Avec `<p>` (146 caractères), la boîte prend toute la place qu'elle trouve : l'œil devient une barre de 180 × 20px, et 3 071 pixels changent.
- Sans les marges de l'image (134 caractères), elle reçoit celles de body. L'œil sort du canevas, body passe à 230px de haut, et 1 857 pixels changent.
- `11q` prend un caractère de moins que `10px`, avec lequel la même image prend 149 caractères. Avec `10q`, l'œil ne fait que 18px de large, et 136 pixels changent.
- Les signes moins remplacent les espaces dans les trois marges. Avec les espaces, la même image prend 151 caractères.
- Les règles sont imbriquées. Écrites l'une après l'autre, `*{`, `* *{` et `img{`, la même image prend 152 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 165 caractères.
- Pas d'espace avant le `#` des deux bordures. Avec ces espaces, la même image prend 150 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 159 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 543 pixels diffèrent de la cible. Les bords rectilignes sont à la bonne place. Les différences sont sur les courbes :

- 319 sont le long du contour de la tête ;
- 81 sont sur le bout rond de l'ouverture du bec. Sur la cible, ses deux arrondis sont pareils. Dans mon rendu, celui du bas est plus rond : à y = 284, le vert commence à x = 257,7, et à x = 256,1 sur la cible ;
- 74 sont autour de l'œil ;
- 64 sont à l'autre bout de body, vert sur vert, et ne diffèrent que d'un niveau de couleur ;
- 5 sont dans le coin en haut à droite du canevas, où un peu de blanc se voit à l'extérieur de l'arrondi de html.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 36 780 pixels changent. Ajouter `px` ne suffit pas : l'image descend de 86px, hors du canevas, body gagne 8px de haut, et 1 170 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
