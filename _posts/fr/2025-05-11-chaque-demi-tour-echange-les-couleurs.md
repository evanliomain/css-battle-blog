---
title: "Chaque demi-tour échange les couleurs : deux rectangles emboîtés en 91 caractères"
ref: 2025-05-11
permalink: /fr/2025/05/11/chaque-demi-tour-echange-les-couleurs/
description: "Comment un seul dégradé conique, sur trois boîtes emboîtées qui font chacune un demi-tour de plus, dessine la cible CSS Battle du 11 mai 2025."
target: /assets/targets/2025-05-11.png
target_url: https://cssbattle.dev/play/6or03xG5CFQ8e2DbGqe7
colors: ["#4c6b4f", "#f7ec7d"]
player: jrojko
chars: 91
score: 768.03
match: 100
code: |
  <p><style>*{*{margin:30;scale:-1}padding:30;background:conic-gradient(#F7EC7D 50%,#4C6B4F 0
---

La cible du 11 mai est coupée en deux moitiés, vert foncé à gauche et jaune pâle à droite. Deux rectangles emboîtés sont au centre. Chacun échange les deux couleurs de ce qui l'entoure. Juraj Rojko peint le même dégradé sur trois boîtes : html, body et p. body fait un demi-tour, p tourne avec lui puis une fois de plus tout seul, et les couleurs changent de côté à chaque fois.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2025-05-11.html lang=page.lang %}

## Le code, aéré

```css
<p>                       /* body > p, vide : le petit rectangle */
<style>
* {                       /* html, body et p */
  * {                     /* body et p, pas html */
    margin: 30;
    scale: -1             /* un demi-tour */
  }
  padding: 30;
  background: conic-gradient(
    #F7EC7D 50%,          /* le jaune, à droite */
    #4C6B4F 0             /* le vert, à gauche */
```

## Comment ça marche

### 1. Deux règles, trois boîtes

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

`*` les vise toutes. Le `*` imbriqué ne vise que ce qui est dans un autre élément : body et p, mais pas html. Les trois boîtes ont donc le padding et le dégradé, et seuls body et p ont la marge et le `scale`.

### 2. Un dégradé coupé net

Un dégradé conique tourne autour du centre de sa boîte. Il part du haut et va dans le sens des aiguilles d'une montre. `#F7EC7D 50%` garde le jaune pendant le premier demi-tour : la moitié droite de la boîte est jaune.

Le `0` du vert demande une position avant 50 %. Un arrêt de couleur ne peut pas revenir en arrière, le navigateur le place donc à 50 %. Le jaune et le vert changent au même endroit, sans fondu. Dans mon rendu, les colonnes 199 et 200 ne contiennent que les deux couleurs pures.

### 3. 60px plus loin, deux fois

Entre le bord de html et celui de body, il y a 30px de padding (celui de html) et 30px de marge (celle de body). Entre body et p, la même chose recommence.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 60 à 340 | 60 à 240 | 280 × 180px |
| p | 120 à 280 | 120 à 180 | 160 × 60px |

p est vide. Sa hauteur vient seulement de son propre padding : 2 × 30 = 60px. À partir de là, le total fait juste la hauteur du canevas : 60 + 2 × 60 + 2 × 60 = 300px.

Ce sont aussi les bords que je mesure sur la cible.

### 4. Les demi-tours s'ajoutent

Sans `scale`, les trois dégradés tombent juste l'un sur l'autre, car les trois boîtes ont le même centre. L'image se réduit à deux moitiés.

`scale:-1` retourne une boîte à l'horizontale et à la verticale. Cela revient à un demi-tour. Il s'applique aussi à tout ce que la boîte contient :

| | son demi-tour | demi-tours au total | côté du jaune |
| --- | --- | --- | --- |
| html | aucun | 0 | droite |
| body | 1 | 1 | gauche |
| p | 1 | 2 | droite |

Pour le vérifier, j'annule le demi-tour de p seul, avec `p{scale:1`. p ne tourne alors plus qu'avec body : il a les mêmes couleurs des mêmes côtés, et il disparaît. 9 600 pixels changent, c'est tout p (160 × 60).

Les boîtes restent en place quand elles tournent, car chacune est centrée dans son parent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé fait tout. Le code n'a que deux couleurs, écrites une fois chacune.
- Le dégradé conique n'a pas besoin de direction. Avec `linear-gradient(90deg,#4C6B4F 50%,#F7EC7D 0`, la même image prend 98 caractères.
- `0` pour la deuxième couleur prend deux caractères de moins que `50%` : avec `50%`, la même image prend 93 caractères. Sans aucune position (89 caractères), le vert arrive peu à peu sur la moitié gauche de chaque boîte, et 59 904 pixels changent.
- `scale:-1` est un demi-tour court. Avec `rotate:180deg`, la même image prend 96 caractères.
- Les règles sont imbriquées. Écrites côte à côte, `* *{margin:30;scale:-1}*{padding:30;…`, la même image prend 93 caractères.
- La règle imbriquée vient en premier, et le dégradé en dernier. Sa parenthèse fermante peut ainsi être omise. Avec la règle imbriquée à la fin, la même image prend 92 caractères.
- html doit rester en dehors de la règle imbriquée. Avec tout dans un seul `*{…}` (89 caractères), html prend aussi la marge et le demi-tour, et 58 800 pixels changent.
- Les 60px sont partagés entre padding et marge, car le padding fixe aussi la hauteur de p. Avec `padding:60` et sans marge (81 caractères), p fait 120px de haut au lieu de 60px, et 30 432 pixels changent.
- `<p>` prend trois caractères. Sans lui (88 caractères), le petit rectangle manque, et 9 600 pixels changent.
- La marge et le padding n'ont pas d'unité : sans doctype, la page est en mode quirks, qui les lit en pixels. Avec `px`, la même image prend 95 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 101 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son jaune est surtout `#f8ec7e` au lieu de `#f7ec7d`, et son vert `#4d6b51` au lieu de `#4c6b4f`. Dans mon Chrome (version 159 au moment d'écrire), les 120 000 pixels diffèrent donc tous, de 33 niveaux sur 255 au maximum. Quand je donne à chaque pixel de la cible la plus proche des deux couleurs, aucun pixel ne diffère : tous les bords sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et le padding sans unité sont ignorés, il ne reste que les deux moitiés du canevas, et 40 800 pixels changent. Avec un doctype et `px`, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
