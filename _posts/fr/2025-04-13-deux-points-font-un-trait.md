---
title: "Deux points font un trait : une rangée de morse en 101 caractères"
ref: 2025-04-13
permalink: /fr/2025/04/13/deux-points-font-un-trait/
description: "Comment quatre lettres cachées et une bordure en pointillés dessinent les pilules et les disques de la cible CSS Battle du 13 avril 2025."
target: /assets/targets/2025-04-13.png
target_url: https://cssbattle.dev/play/fadGsmBXgR2J9cc97SFe
colors: ["#e3cc9e", "#2a2753"]
player: beo
chars: 101
score: 752.75
match: 100
code: |
  W-<a>_<a>.<a>_<a>.<style>*{margin:5;background:#E3CC9E;a{border-top:dotted+53q#2A2753;font:212q/276%'
---

La cible du 13 avril montre quatre formes bleu nuit alignées sur un fond beige : une pilule, un disque, une pilule, un disque. On dirait du morse : trait, point, trait, point, la lettre C. Beo écrit la même chose dans le code, `_`, `.`, `_`, `.`, avec une lettre par lien. On ne voit jamais ces lettres. Elles donnent seulement leur largeur à quatre bordures en pointillés, et une bordure large de deux points pile devient un trait.

La **Vue large** montre les lettres, sous le canevas, et les **Couleurs pédagogiques** permettent de distinguer les boîtes.

{% include animations/2025-04-13.html lang=page.lang %}

## Le code, aéré

```css
W-                                /* 19,6px de texte : il pousse la rangée */
<a>_<a>.<a>_<a>.                  /* quatre liens : 100, 50, 100, 50px */
<style>
* {
  margin: 5;                      /* 10px entre deux liens */
  background: #E3CC9E;
  a {
    border-top: dotted+53q#2A2753;  /* des points de 50px */
    font: 212q/276%'              /* lettres de 200,3px, ligne de 552,9px */
```

## Comment ça marche

### 1. Quatre liens côte à côte

Aucun `</a>` n'est écrit. Un lien ne peut pas en contenir un autre, chaque `<a>` ferme donc celui d'avant. Cela donne quatre a à la suite, tous enfants de body. Le premier et le troisième contiennent un `_`, les deux autres un point. La balise `<style>` se retrouve dans le dernier, et n'est pas affichée.

`*` vise tous les éléments : html, body et les quatre a reçoivent la marge et le fond. La règle `a`, imbriquée, ajoute la bordure et la police aux quatre a seulement. `W-` est directement dans body et reste à 16px.

### 2. Des lettres comme règles

Un q est un quart de millimètre, `212q` fait donc 200,3px. Après la hauteur de ligne, `font` a besoin d'un nom de police. Ici, c'est une apostrophe seule : elle ouvre une chaîne que la fin du code referme, et le nom est vide. Aucune police ne porte ce nom, le navigateur prend donc celle par défaut, Times sur mon Mac.

En Times, un `_` est deux fois moins large que la taille de la police, et un point quatre fois moins :

- `_` : 100,2px ;
- `.` : 50,1px.

Ce sont les largeurs des quatre boîtes, et des quatre formes.

### 3. W- fixe le départ

Les quatre a sont en ligne, la marge ne compte donc qu'à gauche et à droite : 5 + 5 = 10px entre deux boîtes.

La rangée commence après `W-`. Dans mon Chrome, ces deux caractères prennent 19,56px. Il faut ajouter les marges de 5px de html et de body, et celle du premier a : 5 + 5 + 19,56 + 5 = 34,56px. Chrome peint les bordures sur des pixels entiers, de x = 35 à x = 135 pour la première. La dernière finit à x = 365, il reste donc 35px de chaque côté.

### 4. Une ligne très haute

`276%` de 200,3px font une ligne de 552,9px de haut. La page est plus haute que le canevas, et le texte est au milieu de sa ligne. Dans mon Chrome, le texte des a va de y = 171 à y = 401.

Une bordure en haut d'une boîte en ligne ne pousse pas la ligne. Elle se pose juste au-dessus du texte, donc de y = 121 à y = 171. Sur la cible, la rangée va de 125 à 175, j'y reviens à la fin.

La hauteur de ligne a un second rôle : elle sort les lettres du canevas, qui s'arrête à y = 300. Elles sont noires, et rien ne les cache. Dans une fenêtre plus haute, elles apparaissent :

| | x | y |
| --- | --- | --- |
| `W-` | 11 à 24 | 340 à 350 |
| les deux `_` | 35 à 135, 205 à 305 | 366 à 376 |
| les deux `.` | 166 à 188, 337 à 359 | 331 à 353 |

### 5. Des points qui font un trait

`53q` font 50,08px, et une bordure est arrondie au pixel inférieur : 50px. Le `+` n'est que le signe du nombre.

Une bordure en pointillés dessine des points ronds, aussi larges qu'elle est épaisse. Sur un `.`, large de 50px, il y a la place pour un seul : un disque.

Sur un `_`, large de 100px, il y a la place pour deux, pile. Deux disques de 50px qui se touchent laisseraient un creux en haut et en bas. Pourtant, la pilule a des bords droits. J'ai essayé d'autres largeurs, avec la même bordure de 50px :

| largeur | ce que Chrome dessine |
| --- | --- |
| 99px | un point |
| 100px | un trait aux bouts ronds |
| 101px | deux points, à 1px l'un de l'autre |

Avec une couleur semi-transparente, le trait a la même teinte partout : c'est une seule forme, pas deux points qui se chevauchent. J'obtiens la même chose avec des bordures de 20, 30 et 37px sur des boîtes deux fois plus larges. Quand deux points remplissent la boîte et qu'il ne reste aucun vide, la ligne en pointillés devient une ligne pleine aux bouts ronds. C'est une pilule : deux demi-disques de 25px de rayon, et 50px de bord droit entre les deux.

### 6. Le fond

Celui de html va à tout le canevas. Chaque a a aussi le sien, derrière sa bordure et son texte. Il est du même beige, on ne le voit donc pas, et il ne cache rien : avec le fond sur html seulement, aucun pixel ne change.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| pilules | 35 à 135, 205 à 305 | 125 à 175 | 100 × 50px |
| disques | 145 à 195, 315 à 365 | 125 à 175 | 50 × 50px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une lettre donne une largeur. Pas de `width`, pas de `display`, pas de classe pour distinguer les pilules des disques.
- `<a>` se ferme tout seul. Avec chaque `</a>` écrit, sauf le dernier, la même image prend 113 caractères. Un `<b>` ne ferme pas celui d'avant : avec quatre `<b>` et la règle sur `b` (101 caractères), les boîtes sont l'une dans l'autre, et 8 408 pixels changent.
- `W-` prend deux caractères. Sans lui (99 caractères), la rangée commence à x = 15, et 7 406 pixels changent. Avec `W` seul (100 caractères), elle commence à x = 30, mais la seconde pilule se coupe aussi en deux disques : une fois arrondie à des pixels entiers, sa boîte fait 101px de large.
- Les tailles ont peu de marge. Avec `52q` (101 caractères), la bordure fait 49px, et chaque pilule devient deux disques. Avec `54q`, elle fait 51px, et chaque pilule devient un seul disque. Avec `214q` pour la police, chaque pilule devient deux disques, et avec `211q`, la première se réduit à un seul disque.
- `212q` prend un caractère de moins que `200px`, et `53q` un de moins que `50px`. Chacune de ces deux valeurs donne la même image en 102 caractères.
- L'apostrophe est un nom de police d'un seul caractère, et elle peut rester ouverte. Sans elle (100 caractères), tout le `font` est ignoré, les lettres restent à 16px, et 13 916 pixels changent. Avec `Times`, la même image prend 105 caractères.
- Sans `/276%` (96 caractères), les lettres entrent dans le canevas et les bordures en sortent presque. 18 772 pixels changent.
- Sans `margin:5;` (92 caractères), les formes se touchent, et 6 678 pixels changent.
- Avec le fond sur html seulement, dans une règle `&`, la même image prend 103 caractères.
- `solid` à la place de `dotted` (100 caractères) donne quatre rectangles, et 2 600 pixels changent.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 102 caractères.
- La marge n'a pas d'unité : le mode quirks la lit en pixels. Avec `px`, la même image prend 103 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 112 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 sur un Mac au moment d'écrire), la rangée est 4px trop haut : de y = 121 à y = 171, au lieu de 125 à 175. Si je donne à chaque pixel la plus proche des deux couleurs, 2 308 pixels diffèrent de la cible. Si je descends mon rendu de 4px, il en reste 124. Ils sont tous sur les bouts ronds, à moins de 0,4px de la courbe. Les bords droits sont identiques.

Ces 4px viennent de la police. Avec `Times New Roman` à la place du nom vide, les lettres ont les mêmes largeurs, mais le texte fait 221px de haut au lieu de 230px. La rangée va alors de 125 à 175 dans mon Chrome aussi, avec les mêmes 124 pixels.

Avec un doctype, la marge sans unité est ignorée, et 6 678 pixels changent. Avec un doctype et `5px`, l'image est à nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
