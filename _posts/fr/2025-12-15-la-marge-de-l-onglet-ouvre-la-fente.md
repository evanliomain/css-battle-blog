---
title: "La marge de l'onglet ouvre la fente : un dossier en 124 caractères"
ref: 2025-12-15
permalink: /fr/2025/12/15/la-marge-de-l-onglet-ouvre-la-fente/
description: "Comment deux boîtes faites de bordures, html et body, et une marge en pourcentage dessinent le dossier de la cible CSS Battle du 15 décembre 2025."
target: /assets/targets/2025-12-15.png
target_url: https://cssbattle.dev/play/31cMU96X4BSQxoJRkWak
colors: ["#0b2429", "#ce6f4a"]
player: eguiluz
chars: 124
score: 722.68
match: 100
code: |
  <style>*{background:#0b2429;border:32Q solid#ce6f4a;margin:-60 80 9%0;border-radius:5vw}&{border-width:30 0 120;margin:80 90
---

La cible du 15 décembre montre un dossier orange sur un fond bleu nuit. Un onglet dépasse en haut à gauche, et une fente horizontale coupe le dossier en deux. David Eguiluz n'utilise aucune balise pour les formes. Les bordures de html font le dos et le devant du dossier. body est vide : ses bordures font l'onglet, et sa marge du bas ouvre la fente.

Les **Couleurs pédagogiques** permettent de distinguer html et body.

{% include animations/2025-12-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  background: #0b2429;          /* le canevas, et la fente */
  border: 32Q solid#ce6f4a;     /* dessinée sur 30px */
  margin: -60 80 9%0;           /* body : plus haut, moins large, et la fente */
  border-radius: 5vw            /* 20px */
}
& {                             /* html seulement */
  border-width: 30 0 120;       /* le dos et le devant, pas de côtés */
  margin: 80 90                 /* 220px de large, commence à y = 80 */
```

## Comment ça marche

### 1. Deux boîtes, une règle

Le code n'a pas d'autre balise que `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. body est vide.

`*` leur donne à toutes les deux le même fond, la même bordure, les mêmes marges et le même rayon. `&`, en dehors de toute autre règle, vise html. Cette règle change ensuite deux choses pour html : l'épaisseur de ses bordures et ses marges. Les marges écrites dans `*` ne servent donc qu'à body.

Les deux sélecteurs ont la même spécificité : la dernière règle gagne. Avec la règle `&` placée en premier, html prend les valeurs de `*`, et 50 906 pixels changent.

### 2. html fait le dos et le devant

90px de chaque côté laissent 400 − 2 × 90 = 220px. `border-width:30 0 120` donne à html 30px en haut, rien sur les côtés, et 120px en bas :

- la bordure du haut est le dos du dossier ;
- la bordure du bas est le devant.

Les marges de 80px en haut et en bas laisseraient 140px à html. Ses deux bordures ont déjà besoin de 150px. html a donc la hauteur de ses bordures plus celle de son contenu, et seule la marge du haut compte : html commence à y = 80.

### 3. body fait l'onglet

`1Q` fait 0,945px, `32Q` font donc 30,24px. Chrome arrondit l'épaisseur d'une bordure vers le bas : 30px de chaque côté de body.

body est vide, son contenu fait donc 0px de haut. Les bordures du haut et du bas se touchent, et la boîte fait 30 + 30 = 60px de haut. Elle n'est que bordure : le fond de body ne se voit jamais.

- 80px à droite laissent 220 − 80 = 140px de large, et 0 à gauche garde body contre le côté gauche de html.
- Sous la bordure du haut de html, body commencerait à y = 110. Avec -60px, il commence à y = 50.

La moitié haute de body dépasse de html. La moitié basse couvre la bordure du haut de html. body est peint après html, et il a la même couleur : les deux se rejoignent.

### 4. La marge du bas fait la fente

body fait 60px de haut et monte de 60px. À lui seul, il ne laisserait rien dans html, et les deux bordures de html se toucheraient. Il reste la marge du bas. Une marge en pourcentage se compte sur la largeur du parent, même en bas : 9 % de 220px font 19,8px.

Le contenu de html fait donc 19,8px de haut. Aucune boîte ne le couvre, et il montre le fond. Chrome dessine une fente de 20 pixels entiers, de y = 110 à y = 130.

### 5. Les coins arrondis

`5vw` fait 5 % des 400px du canevas : 20px. Les deux boîtes ont ce rayon sur leurs quatre coins, mais on ne voit que cinq coins sur huit : deux sur l'onglet, un en haut à droite du dos, deux en bas du devant.

- L'onglet couvre le coin en haut à gauche de html. Le côté gauche du dossier paraît droit.
- Les deux coins du bas de l'onglet sont posés sur la bordure du haut de html, de la même couleur.

Les coins de la fente ne sont pas arrondis. Le coin intérieur d'une bordure n'est arrondi que si le rayon dépasse l'épaisseur des bordures. Ici, le rayon fait 20px et les bordures font 30px et 120px.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| onglet, au-dessus du dos | 90 à 230 | 50 à 80 | 140 × 30px |
| dos | 90 à 310 | 80 à 110 | 220 × 30px |
| fente | 90 à 310 | 110 à 130 | 220 × 20px |
| devant | 90 à 310 | 130 à 250 | 220 × 120px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les marges de body sont écrites dans `*`, et html les remplace par les siennes. Avec un `>*{` à part pour body, imbriqué dans la règle `&`, la même image prend 127 caractères.
- `9%0` : après un `%`, l'espace peut disparaître. Avec `20 0`, la même image prend 125 caractères.
- 9 % est la bonne valeur. Avec `8%0` (124 caractères aussi), la fente fait 18px de haut, et 950 pixels changent.
- Sans fente, avec `margin:-60 80 0 0` (124 caractères aussi), le devant remonte de 20px, et 8 870 pixels changent.
- Sans les -60px, avec `margin:0 80 9%0` (122 caractères), body reste dans html et pousse le devant 60px plus bas. 25 872 pixels changent.
- Sans les 80px, avec `margin:-60 0 9%` (122 caractères), l'onglet est aussi large que le dossier, et 2 576 pixels changent.
- `32Q` prend un caractère de moins que `30px`. Avec `30px`, la même image prend 125 caractères. Avec `31Q` ou `33Q` (124 caractères aussi), 1 025 ou 1 238 pixels changent.
- `border:30 solid` sans unité ne marche pas : toute la déclaration est ignorée. `border-width` accepte `30 0 120` sans unité, car la page n'a pas de doctype et passe en mode quirks. Avec `px` sur `border-width` et sur les marges, la même image prend 136 caractères.
- `5vw` prend un caractère de moins que `20px` : avec `20px`, la même image prend 125 caractères. Sans le rayon (106 caractères), 576 pixels changent.
- `&` prend trois caractères de moins que `html` : 127 caractères avec `html{`.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 125 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 226 pixels diffèrent de la cible :

- 180 sont sur les bords des cinq coins arrondis, à moins de 1px de la courbe ;
- 10 sont sur le bord gauche du dos, à x = 90, de y = 90 à y = 99. À cet endroit, le coin en bas à gauche de l'onglet et le coin en haut à gauche de html sont tous les deux arrondis, et le fond se voit un peu entre les deux. Sur la cible, ce bord est droit. Avec un onglet sans arrondi en bas, ces 10 pixels sont identiques à la cible ;
- 36 longent les deux coins du bas de l'onglet. Ils diffèrent d'un seul niveau sur 255, ce que l'œil ne voit pas.

La page ne doit pas avoir de doctype. Avec un doctype, les valeurs sans unité sont ignorées, et 64 128 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
