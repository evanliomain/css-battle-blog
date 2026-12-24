---
title: "Un demi-point de moins par côté : trois demi-disques en 87 caractères"
ref: 2025-06-12
permalink: /fr/2025/06/12/un-demi-point-de-moins/
description: "Comment une seule règle pour html et body, avec une bordure en pointillés et un clip-path, dessine les trois demi-disques empilés de la cible CSS Battle du 12 juin 2025."
target: /assets/targets/2025-06-12.png
target_url: https://cssbattle.dev/play/E9dPyo7ZbeuFZFaO1mIn
colors: ["#2d3464", "#59a3b7"]
player: selenit
chars: 87
score: 774.56
match: 100
code: |
  <style>*{background:#2D3464;border:dotted 40vw#7EE9;margin:-80-65%0;clip-path:inset(5pc
---

La cible du 12 juin montre trois demi-disques turquoise sur un fond bleu nuit, l'un sous l'autre. Les deux premiers ont leur côté plat en haut, le dernier l'a en bas. Ilya Streltsyn les dessine avec une seule règle, partagée par html et body : une bordure en pointillés avec des points de 160px, et un clip-path qui coupe les points en deux. La même marge donne deux largeurs différentes à html et à body, et les deux placent un point au milieu.

La **Vue large** montre les deux boîtes, bien plus larges que le canevas, et les **Couleurs pédagogiques** permettent de distinguer leurs points.

{% include animations/2025-06-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html et body sont les seuls visibles */
  background: #2D3464;         /* html : le canevas */
  border: dotted 40vw#7EE9;    /* des points de 160px, opaques à 60 % */
  margin: -80 -65% 0;          /* 80px plus haut, et bien plus large */
  clip-path: inset(5pc         /* 80px de moins par côté : un demi-point */
```

## Comment ça marche

### 1. Une règle, deux boîtes

`*` vise tous les éléments. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. Les deux ont le même fond, la même bordure, la même marge et le même clip-path.

La page n'a pas de doctype, elle est donc en mode quirks, et `-80` est lu comme -80px. Les trois valeurs de `margin:-80-65%0` sont le haut, les côtés et le bas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -260 à 660 | -80 à 480 | 920 × 560px |
| body | -490 à 890 | 0 à 320 | 1380 × 320px |

### 2. Le même pourcentage, deux largeurs

Une marge négative sur les côtés élargit une boîte. Le pourcentage se compte sur la largeur du parent.

- html : 65 % des 400px du canevas font 260px. html fait 400 + 2 × 260 = 920px de large. Ses deux bordures de 160px laissent 600px à l'intérieur.
- body : 65 % de ces 600px font 390px. body fait 600 + 2 × 390 = 1380px de large.

Les deux boîtes restent centrées sur x = 200, le milieu du canevas.

### 3. Les hauteurs viennent des bordures

body est vide. Sa hauteur est celle de ses deux bordures : 2 × 160 = 320px.

html commence à y = -80, son intérieur commence donc à y = 80. De là, body monte aussi de 80px, et commence à y = 0. Il prend alors 320 − 80 = 240px de place dans html. Avec ses deux bordures, html fait 560px de haut.

### 4. Des points aussi gros que la bordure

`40vw` fait 40 % des 400px du canevas : 160px. Une bordure en pointillés est une rangée de points ronds, chacun aussi large que la bordure : ici, des disques de 160px.

Il y a un point dans chaque coin, et mon Chrome répartit les autres à égale distance entre eux. Je mesure les centres :

| | centres, x | centres, y |
| --- | --- | --- |
| html | -180, 200, 580 | 0, 400 |
| body | -410, -105, 200, 505, 810 | 80, 240 |

Les rangées de html ont un point tous les 380px, celles de body un point tous les 305px. Dans les deux cas, le nombre de points est impair, il y en a donc un à x = 200. Les suivants sont hors du canevas : les plus proches, sur body, s'arrêtent à x = -25 et reprennent à x = 425.

Sur les côtés gauche et droit de body, les points se chevauchent et forment deux grandes pilules, elles aussi hors du canevas.

### 5. Le clip-path coupe les points en deux

`5pc` fait 5 × 16 = 80px, la moitié d'un point. `inset(5pc)` retire 80px de chaque côté de la boîte.

- Sur body, il reste y = 80 à 240. Le point du haut garde sa moitié basse, de 80 à 160. Celui du bas garde sa moitié haute, de 160 à 240.
- Sur html, il reste y = 0 à 400. Le point du haut est centré sur y = 0, le bord haut du canevas. Sa moitié basse va de 0 à 80.

html donne donc le demi-disque du haut, et body les deux autres.

### 6. Le clip-path coupe aussi le fond de body

body est peint par-dessus html, et sa boîte commence à y = 0. Sans clip-path, son fond cache le point de html, et ses propres points sont entiers. Avec le clip-path, le fond de body commence à y = 80, juste là où le demi-disque de html s'arrête.

### 7. Une seule couleur, même avec des boîtes superposées

`#7EE9` est #77EEEE à 60 %, car 99 en hexadécimal fait 0,6 fois FF. Sur le fond #2D3464, mon Chrome affiche #59a3b7.

Deux de ces points l'un sur l'autre donneraient une couleur plus claire : #6bd0d8, quand je retire le clip-path et le fond de body. Dans le code officiel, les trois demi-disques ne se chevauchent pas, ils ont donc tous la même couleur.

### 8. Le canevas reste bleu

Le fond de html va à tout le canevas, mais le clip-path de html le coupe aussi. Avec un retrait plus grand sur html, j'obtiens du blanc autour de la zone gardée. Ici, html garde x = -180 à 580 et y = 0 à 400 : le canevas entier est dedans.

Sur la cible, je mesure :

| | x | y | côté plat |
| --- | --- | --- | --- |
| premier demi-disque | 120 à 280 | 0 à 80 | en haut |
| deuxième demi-disque | 120 à 280 | 80 à 160 | en haut |
| troisième demi-disque | 120 à 280 | 160 à 240 | en bas |

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change du tout.

- Une règle pour deux boîtes : aucun autre sélecteur que `*`. Avec le clip-path écrit pour body seulement, `;*{clip-path:inset(5pc`, la même image prend 89 caractères.
- Le pourcentage donne à chaque boîte sa propre largeur. Avec `margin:-80-260 0` (88 caractères), html ne bouge pas, mais body fait 1120px de large et a quatre points par rangée, dont aucun au milieu. 52 848 pixels changent.
- 65 % donne un nombre impair de points à chaque rangée. Avec `-60%`, les rangées de body ont quatre points, et 47 306 pixels changent. Avec `-66%`, le point du milieu de html disparaît, et 25 879 pixels changent. Les deux prennent 87 caractères.
- Le `0` de la fin est la marge du bas. Sans lui (86 caractères), elle vaut aussi -80px : html fait 480px de haut, son point du bas monte à y = 320, et un quatrième demi-disque apparaît en bas. 6 957 pixels changent.
- Sans le clip-path (67 caractères), les points de body sont entiers et cachent celui de html. 13 225 pixels changent.
- `40vw` prend un caractère de moins que `160px`, et `5pc` un de moins que `80px`. Chacune de ces deux valeurs donne la même image en 88 caractères.
- En mode quirks, la marge se passe d'unité, mais pas le clip-path. Avec `inset(80` (86 caractères), mon Chrome ignore le clip-path, et les mêmes 13 225 pixels changent.
- `#7EE9` prend 5 caractères. Avec `#59A3B7`, la couleur obtenue sur le fond, le code prend 89 caractères, et aucun canal ne bouge de plus de 2.
- `-80-65%0` se passe d'espaces : le signe moins et le `%` séparent les valeurs. Avec `-80 -65% 0`, la même image prend 89 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 88 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 97 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 257 pixels s'écartent de la cible de plus de 8 sur un canal, et 516 de plus de 20. L'écart le plus grand est de 81. Ces 2 257 pixels sont tous à moins de 10px du bord d'un des trois cercles. Le fichier de la cible que j'ai est un JPEG. Ses couleurs unies sont à un niveau des miennes : (45, 51, 99) et (89, 164, 183), contre (45, 52, 100) et (89, 163, 183).

La page ne doit pas avoir de doctype. Avec un doctype, la marge est ignorée, et 98 448 pixels changent. Avec un doctype et `margin:-80px -65%0`, j'obtiens la même image qu'avec le code officiel. Le juge de CSS Battle donne 100 % au code officiel.
