---
title: "Deux carrés de canevas sous les piliers : une arche en 109 caractères"
ref: 2024-11-13
permalink: /fr/2024/11/13/deux-carres-de-canevas-sous-les-piliers/
description: "Comment html, avec une ombre dehors et une ombre dedans, et body par-dessus, dessinent l'arche de la cible CSS Battle du 13 novembre 2024."
target: /assets/targets/2024-11-13.png
target_url: https://cssbattle.dev/play/UEq3nlqvRKlRjnF0loG8
colors: ["#d97d71", "#f3ead2", "#857495"]
player: underdude
chars: 109
score: 741.54
match: 100
code: |
  .<style>*{background:#D97D71}&{box-shadow:0 0 0 9in#F3EAD2,inset 0 140px#857495;margin:65 20;*{margin:40 30 0
---

La cible du 13 novembre montre une arche violet-gris sur un fond crème. Ses angles sont droits, elle est remplie de saumon, et elle est posée sur une barre du même saumon. Janne Ala-Äijälä peint tout le canevas en saumon, puis le recouvre avec deux ombres de html : une crème à l'extérieur, une violette à l'intérieur. body vient par-dessus. À la fin, le canevas ne se voit plus que dans deux petits carrés, sous les piliers de l'arche.

Les **Couleurs pédagogiques** permettent de distinguer body du canevas, qui ont la même couleur, et la **Vue large** montre où va le trou de l'ombre intérieure.

{% include animations/2024-11-13.html lang=page.lang %}

## Le code, aéré

```css
.                               /* un peu de texte pour body */
<style>
* { background: #D97D71 }       /* le canevas, et body */
& {                             /* html */
  box-shadow:
    0 0 0 9in#F3EAD2,           /* 864px de crème tout autour */
    inset 0 140px#857495;       /* les 140px du haut en violet */
  margin: 65 20;                /* 360 × 170px */
  * {                           /* body */
    margin: 40 30 0             /* 300 × 130px */
```

## Comment ça marche

### 1. Deux boîtes

Le point est du texte : le navigateur ouvre donc body et l'y met. La balise `<style>` y va aussi, juste après. head et style ne sont pas affichés. Il reste deux boîtes : html, et body à l'intérieur.

- `*` vise tous les éléments. Il donne le fond saumon aux deux boîtes.
- `&`, en dehors de toute autre règle, vise html.
- Le `*` imbriqué vise ce qui est dans html, donc body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est en pixels, html remplit la hauteur de la fenêtre moins ses marges, et body remplit html moins ses propres marges.

- html : 400 − 2 × 20 = 360px de large, 300 − 2 × 65 = 170px de haut ;
- body : 360 − 2 × 30 = 300px de large, 170 − 40 = 130px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 20 à 380 | 65 à 235 | 360 × 170px |
| body | 50 à 350 | 105 à 235 | 300 × 130px |

### 2. Du crème dehors

Le fond de html n'est pas peint dans sa boîte. Il va à tout le canevas, qui devient saumon.

`0 0 0 9in` est une ombre sans décalage et sans flou, avec seulement un étalement : 9 × 96 = 864px de chaque côté de html. Elle recouvre le canevas, en crème. Une ombre de ce type n'est jamais peinte sous sa propre boîte, le canevas se voit donc encore à l'intérieur de html : un rectangle saumon de 360 × 170px.

### 3. Du violet dedans

Une ombre `inset` est peinte à l'intérieur de la boîte, autour d'un trou. Sans flou ni étalement, le trou a la taille de la boîte. `0 140px` le descend de 140px.

Le violet remplit ce que le trou a quitté : les 140px du haut de html, de y = 65 à y = 205. html fait 170px de haut, les 30 derniers pixels sont donc encore dans le trou. Là, on voit le saumon du canevas.

### 4. body coupe l'arche

body est peint après les ombres de html. Sa boîte saumon couvre le milieu du violet. Elle laisse 40px en haut et 30px de chaque côté : c'est l'arche.

Elle ne laisse rien en bas. body descend jusqu'à y = 235, comme html, il couvre donc aussi le milieu de la barre du bas. Cette barre est faite de deux choses : body, sur 300px, et le canevas, sur 30px à chaque bout.

J'ai vérifié avec un fond rouge sur html. Le rouge va au canevas, et on n'en voit que deux carrés de 30 × 30px, sous les piliers : 1 800 pixels.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| haut de l'arche | 20 à 380 | 65 à 105 | 360 × 40px |
| piliers | 20 à 50, 350 à 380 | 105 à 205 | 30 × 100px chacun |
| intérieur de l'arche | 50 à 350 | 105 à 205 | 300 × 100px |
| barre du bas | 20 à 380 | 205 à 235 | 360 × 30px |

### 5. Le point vaut 40px

Sans le point, `<style>` va dans head, et body est vide. Dans mon Chrome, body reste à la même place, avec la même taille. Mais html fait 210px de haut au lieu de 170. Le violet s'arrête toujours au bout de 140px, la barre du bas fait donc 70px de haut au lieu de 30.

Ces 40px sont la marge du haut de body. Avec `50` à la place, toujours sans le point, html gagne 50px. Avec `10`, il gagne 10px.

Ce qui compte, c'est que body ne soit pas vide. Sans le point, mais avec `height:130` sur body, html revient à 170px. Un espace ordinaire ne suffit pas : l'analyseur HTML le supprime, et j'obtiens la même image que sans le point.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le fond est écrit une fois, dans une règle à lui. Écrit dans la règle de html et encore dans celle de body, la même image prend 126 caractères.
- Les deux boîtes en ont besoin. Sur html seulement (107 caractères), body est transparent et l'intérieur de l'arche devient violet : 29 999 pixels changent. Sur body seulement (107 caractères aussi), le canevas prend ce fond, body ne le peint plus, et l'image est la même qu'avec html seulement.
- Les ombres restent en dehors de la règle de `*`. Avec tout dans une seule règle (107 caractères), body reçoit les deux ombres. Son crème couvre l'arche, son violet le remplit, et 61 199 pixels changent.
- La règle courte vient en premier. Avec `*{background:#D97D71` à la fin, il faut fermer les deux accolades qui précèdent, et la même image prend 110 caractères.
- Le point coûte un caractère. Sans lui (108 caractères), 14 408 pixels changent : 14 400 pour la bande de 40px en bas, et 8 pour le point lui-même.
- Le 0 à la fin de `40 30 0` coûte deux caractères, avec son espace. Sans lui (107 caractères), body a aussi 40px de marge en bas. Il s'arrête 10px au-dessus de la barre du bas, et 3 000 pixels deviennent violets.
- `9in` est une grande longueur en trois caractères. Le crème doit aller à 65px, jusqu'en haut et en bas du canevas. Avec `65px`, la même image prend 110 caractères. Avec `64px` (110 aussi), il reste une ligne saumon en haut et une autre en bas : 800 pixels.
- Une ombre a besoin d'une unité, même en mode quirks. Avec `140` à la place de `140px` (107 caractères), tout le `box-shadow` est ignoré, et 79 200 pixels changent.
- Les deux ombres ne se rencontrent jamais. Dans l'autre ordre (109 caractères aussi), l'image est la même.
- Pas d'espace avant le `#` des ombres. Chacun de ces deux espaces donne la même image en 110 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 117 caractères.
- La règle de body est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 111 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 119 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 8 pixels diffèrent de la cible. C'est le point : il est peint en noir, autour de (52 ; 118), près de l'angle en haut à gauche de body. Avec un espace insécable à la place, aucun pixel ne diffère.

La taille de la police ne compte que si la ligne du point est plus haute que body. Avec 100px sur body, la ligne fait 115px de haut, html garde ses 170px, et seul le point change. Avec 200px, la ligne fait 230px de haut, html gagne 100px, et 23 408 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 74 800 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 58px de haut, body 18px, et 40 320 pixels changent. Avec aussi `height:170px` sur html et `height:130px` sur body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
