---
title: "Une ombre décalée de 9 pouces remplit la boîte : une croix large et deux blocs en 107 caractères"
ref: 2025-07-06
permalink: /fr/2025/07/06/une-ombre-decalee-de-9-pouces/
description: "Comment html et body, avec une seule liste de trois ombres, dessinent la croix large et les deux blocs au bord de la cible CSS Battle du 6 juillet 2025."
target: /assets/targets/2025-07-06.png
target_url: https://cssbattle.dev/play/3KjaoKMq6bMg4yOmz6YJ
colors: ["#556d7f", "#fade8b"]
player: 7R9WlalkmnObnjX3U0aolPmO0vO2
chars: 107
score: 744.26
match: 100
code: |
  <style>*{background:#556D7F;margin:80 125;color:FADE8B;box-shadow:inset 0 9in,-75vw 0,75vw 0;*{margin:45-65
---

La cible du 6 juillet montre une large croix jaune pâle sur un fond bleu ardoise, avec un petit bloc du même jaune contre le bord gauche et un autre contre le bord droit. VerenaBerg la dessine avec html et body, rien d'autre. Les deux reçoivent les trois mêmes ombres. La première est à l'intérieur de la boîte, et si décalée qu'elle la remplit. Les deux autres sont des copies à gauche et à droite, et seules celles de body arrivent dans le canevas.

La **Vue large** montre les copies qui restent hors du canevas, et les **Couleurs pédagogiques** permettent de distinguer html, body et leurs ombres.

{% include animations/2025-07-06.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html et body */
  background: #556D7F;      /* le canevas */
  margin: 80 125;           /* html : 150 × 140px */
  color: FADE8B;            /* la couleur des ombres */
  box-shadow:
    inset 0 9in,            /* 864px plus bas : remplit la boîte */
    -75vw 0,                /* une copie 300px à gauche */
    75vw 0;                 /* une copie 300px à droite */
  * {                       /* body */
    margin: 45-65           /* 280 × 50px, plus large que html */
```

## Comment ça marche

### 1. Deux boîtes qui se croisent

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges, et body remplit html, moins ses propres marges.

`*` donne une marge de `80 125` à tous les éléments. Le `*` imbriqué ne vise que les éléments placés dans un autre : body reçoit `45-65` à la place, soit 45px en haut et en bas et -65px sur les côtés.

- html : 400 − 2 × 125 = 150px de large, 300 − 2 × 80 = 140px de haut ;
- body : 150 + 2 × 65 = 280px de large, 140 − 2 × 45 = 50px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 125 à 275 | 80 à 220 | 150 × 140px |
| body | 60 à 340 | 125 à 175 | 280 × 50px |

html est le bloc haut de la croix, et body est sa barre horizontale.

### 2. Une ombre qui remplit la boîte

Une ombre `inset` est peinte à l'intérieur de la boîte, autour d'un trou. Sans décalage, sans flou et sans étalement, le trou a la taille de la boîte, et on ne voit rien. Le décalage déplace le trou.

`0 9in` le descend de 9 × 96 = 864px. html, la boîte la plus haute, ne fait que 140px de haut : le trou est entièrement sorti des deux boîtes. À l'intérieur, il ne reste que de l'ombre, et html et body en sont remplis.

Les ombres n'ont pas de couleur à elles. Elles prennent celle du texte, fixée par `color:FADE8B`.

### 3. Deux copies sur les côtés

`75vw` fait 75 % des 400px du canevas : 300px. Chaque boîte a une copie 300px à gauche et une autre 300px à droite.

| copies de | à gauche, x | à droite, x | visible |
| --- | --- | --- | --- |
| body | -240 à 40 | 360 à 640 | 40px de chaque côté |
| html | -175 à -25 | 425 à 575 | rien |

body fait 280px de large, une copie décalée de 300px laisse donc un écart de 20px. Le bout qui entre dans le canevas fait 40 × 50px : c'est le bloc de chaque bord.

html est moins large. Ses copies s'arrêtent à 25px du canevas. Quand je retire ces deux ombres à html, aucun pixel ne change. Quand je les retire à body, les deux blocs disparaissent : 4 000 pixels changent.

### 4. Le bleu ardoise ne se voit que sur le canevas

`*` donne le fond bleu ardoise à html et à body, et pourtant les boîtes sont jaunes. Il y a deux raisons :

- le fond de html va à tout le canevas, pas seulement à sa boîte ;
- le fond de body reste dans sa boîte, mais une ombre intérieure est peinte au-dessus du fond. Elle remplit la boîte, elle le cache donc en entier.

J'ai vérifié avec du rouge. Un fond rouge sur body ne change aucun pixel. Sur html, il rend rouge toute la zone bleu ardoise, 88 500 pixels, et la croix reste jaune. Et sans l'ombre intérieure de body, le bleu ardoise apparaît : une barre de 280 × 50px coupe html en deux, et 14 000 pixels changent.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bloc haut | 125 à 275 | 80 à 220 | 150 × 140px |
| bras de la croix | 60 à 125, 275 à 340 | 125 à 175 | 65 × 50px chacun |
| blocs au bord | 0 à 40, 360 à 400 | 125 à 175 | 40 × 50px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres pour les deux boîtes. Les deux copies de html ne servent à rien, mais elles ne coûtent rien : elles restent hors du canevas.
- Le jaune est écrit une seule fois, dans `color`. Sans `color` et avec `#FADE8B` dans chacune des trois ombres, la même image prend 115 caractères.
- `color:FADE8B` n'a pas de `#` : le mode quirks l'accepte à cet endroit. Avec le `#`, la même image prend 108 caractères. `background`, lui, a besoin de son `#`. Sans lui (106 caractères), la déclaration est ignorée, le canevas est blanc, et 88 500 pixels changent.
- `9in` est une grande longueur en trois caractères. Avec `150px`, la même image prend 109 caractères. `1in` est aussi court que `9in`, mais ne fait que 96px : les 44px du bas de html restent vides, et 6 600 pixels changent.
- Une ombre a besoin d'une unité, même en mode quirks. Avec un simple `150` (107 caractères aussi), tout le `box-shadow` est ignoré, et les 31 500 pixels jaunes disparaissent.
- `75vw` prend un caractère de moins que `300px`, et il est là deux fois. Avec `300px`, la même image prend 109 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 116 caractères.
- Pas d'espace dans `45-65` : le signe moins suffit à séparer les deux valeurs. Avec un espace, la même image prend 108 caractères.
- La règle de body est imbriquée. Écrite après la première, sous la forme `}* *{`, la même image prend 109 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées. html est une bande noire de 8px de haut, en haut du canevas, et 34 700 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne fait que 45px de haut, body n'a pas de hauteur, et 24 750 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
