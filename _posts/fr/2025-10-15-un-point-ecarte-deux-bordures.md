---
title: "Un point écarte deux bordures : une barre et un E retourné en 98 caractères"
ref: 2025-10-15
permalink: /fr/2025/10/15/un-point-ecarte-deux-bordures/
description: "Comment trois bordures, et un point dans une police de 10 000px, découpent la barre et le E retourné de la cible CSS Battle du 15 octobre 2025 dans un canevas violet."
target: /assets/targets/2025-10-15.png
target_url: https://cssbattle.dev/play/HSIfqqpJuqlxA03biI0m
colors: ["#eec8ea", "#8e2c88"]
player: selenit
chars: 98
score: 757.19
match: 100
code: |
  <a>.<style>*{border:solid 5vh#EEC8EA;+*{background:#8E2C88;margin:60;border-width:45 0}font:9em/0'
---

La cible du 15 octobre montre une barre verticale violette et un grand E violet retourné, sur un fond rose lavande. Ilya Streltsyn fait l'inverse : le canevas est violet, et tout ce qui est rose est une bordure. html fait le cadre, body fait les deux fentes du E, et a fait le trait vertical. Un simple point, dans une police énorme, garde le deuxième côté de a hors de l'image.

Les **Couleurs pédagogiques** permettent de distinguer les trois bordures, et la **Vue large** montre le trait vertical qui dépasse du canevas.

{% include animations/2025-10-15.html lang=page.lang %}

## Le code, aéré

```css
<a>.                            /* body > a, avec un point dedans */
<style>
* {                             /* toutes les balises */
  border: solid 5vh#EEC8EA;     /* 15px */
  + * {                         /* une balise juste après une autre : body */
    background: #8E2C88;        /* va à tout le canevas */
    margin: 60;                 /* body : 250 × 150px */
    border-width: 45 0          /* deux barres, pas de côtés */
  }
  font: 9em/0'                  /* 9 fois le parent, lignes sans hauteur */
```

## Comment ça marche

### 1. Une bordure pour toutes les balises

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans a. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et a.

`5vh` fait 5 % des 300px du canevas : 15px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre. Il n'a pas de marge, sa bordure fait donc un cadre de 15px autour du canevas.

### 2. +* trouve body

`+*` est imbriqué dans `*`, il veut donc dire `*+*` : une balise qui vient juste après une autre, dans le même parent. body vient juste après head. html, head, a et style n'ont aucune balise avant eux. La règle ne vise que body.

html n'a pas de fond, celui de body va donc à tout le canevas. Tout le violet vient de là. Si je donne un fond jaune à html, le violet reste dans la boîte de body, et le reste devient jaune.

### 3. body fait les fentes

La marge de 60px part de l'intérieur du cadre de html. En mode quirks, body remplit la hauteur de html, moins ses marges :

- largeur : 400 − 2 × 15 − 2 × 60 = 250px ;
- hauteur : 300 − 2 × 15 − 2 × 60 = 150px.

`border-width:45 0` remplace les 15px : 45px en haut et en bas, rien sur les côtés. Entre les deux barres, il reste 150 − 2 × 45 = 60px de violet.

### 4. a fait le trait vertical

a garde la bordure de la première règle, 15px de chaque côté. C'est une boîte en ligne. Sa hauteur ne vient pas de la hauteur de ligne : elle vient de la police. Une grande police donne donc une boîte très haute.

`9em` fait 9 fois la taille de police du parent, et la règle s'applique à toutes les balises :

| | taille de police |
| --- | --- |
| html | 9 × 16 = 144px |
| body | 9 × 144 = 1 296px |
| a | 9 × 1 296 = 11 664px, réduits à 10 000px par Chrome |

Dans mon Chrome, a fait 2 530px de large et 11 530px de haut. Il va de y = -5 645 à y = 5 885. Ses bordures du haut et du bas sont loin du canevas. Sa bordure gauche le traverse de haut en bas, de x = 75 à x = 90. a vient en dernier, ce trait est donc peint par-dessus les barres de body.

Le `/0` donne une hauteur de ligne de 0. La ligne ne prend pas de place, html et body gardent donc leur taille.

### 5. Le point repousse la bordure droite

a a aussi une bordure droite. Avec cette police, le point prend 2 500px de large dans mon Chrome, la bordure droite commence donc à x = 90 + 2 500 = 2 590. Le point lui-même, en noir, est dessiné de x = 1 164 à x = 2 225 et de y = 2 379 à y = 3 487. Rien de tout cela n'est sur le canevas.

Sans le point, la bordure droite se colle à la gauche : le trait fait 30px de large.

### 6. Ce qui reste

Le trait passe sur les 15 premiers pixels des deux barres. Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barre violette | 15 à 75 | 15 à 285 | 60 × 270px |
| trait rose | 75 à 90 | 15 à 285 | 15 × 270px |
| E violet | 90 à 385 | 15 à 285 | 295 × 270px |
| fentes | 90 à 325 | 75 à 120, 180 à 225 | 235 × 45px chacune |

Les trois bras du E et son dos font tous 60px d'épaisseur, comme la barre.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le point coûte un caractère. Sans lui (97 caractères), la deuxième bordure de a apparaît de x = 90 à x = 105, et 2 700 pixels changent.
- `+*` prend deux caractères de moins que `body`, qui donne la même image en 100 caractères. `>*` est aussi court que `+*`, mais il vise aussi a : a prend la marge, les bordures épaisses et le fond, et 31 800 pixels changent.
- Le fond n'est que sur body. Dans la première règle (98 caractères aussi), a le reçoit également et couvre les barres, et 34 500 pixels changent.
- La bordure doit venir avant la règle imbriquée. Placée après (98 caractères aussi), elle redonne ses 15px à body de chaque côté, et 17 700 pixels changent.
- La police vient en dernier, son guillemet est donc la fin du code et n'a pas besoin d'être fermé. `font` exige un nom de police, et une chaîne vide suffit. Sans le guillemet (97 caractères), le navigateur ignore toute la déclaration, a ne fait que 34 × 48px, et 2 768 pixels changent. Avec un nom d'une lettre, `font:9em/0 a`, la même image prend 99 caractères.
- Avec la police avant la règle imbriquée, il faut fermer la chaîne : `font:9em/0'';+*{`. La même image prend 99 caractères.
- Avec deux règles côte à côte, `*{` et `*+*{`, la même image prend 100 caractères.
- `/0` prend deux caractères. Sans lui (96 caractères), html fait 11 740px de haut, le bas du dessin sort du canevas, et 17 700 pixels changent.
- La police doit être assez grande pour faire sortir la bordure droite. Avec `4em`, a a une police de 1 024px, sa bordure droite est encore sur le canevas, et 4 050 pixels changent. `5em` donne la même image que `9em`, avec la même longueur.
- Le `0` de `border-width:45 0` prend deux caractères avec son espace. Sans eux (96 caractères), body a des côtés de 45px, le trait passe à x = 120, et 9 000 pixels changent.
- `5vh` prend un caractère de moins que `15px`, qui donne la même image en 99 caractères.
- La marge et les épaisseurs de bordure n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 102 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 99 caractères.
- Rien n'est fermé à la fin. Avec `'}</style>` en plus, la même image prend 108 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : aucun pixel ne diffère.

La boîte de a dépasse largement du canevas, des barres de défilement peuvent donc apparaître. Mes rendus les cachent. Avec des barres visibles, de 15px de large, html ne fait plus que 385 × 285px, les fentes sont plus proches et plus courtes, et 27 375 pixels changent, barres comprises.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et les épaisseurs de bordure sans unité sont ignorées, et 46 170 pixels changent. Ajouter `px` ne suffit pas : html fait alors 3 069px de haut, et 15 900 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
