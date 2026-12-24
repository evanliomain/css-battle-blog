---
title: "50 % de rien : une bande penchée sur un carré noir en 105 caractères"
ref: 2025-10-06
permalink: /fr/2025/10/06/50-pour-cent-de-rien/
description: "Comment html et body, deux boîtes de 0 × 0px, dessinent un carré noir et une bande blanche penchée avec un seul contour, pour la cible CSS Battle du 6 octobre 2025."
target: /assets/targets/2025-10-06.png
target_url: https://cssbattle.dev/play/abNemelD1dcMFPGh7PeU
colors: ["#588a95", "#222", "#fff"]
player: selenit
chars: 105
score: 747.04
match: 100
code: |
  <style>*{background:#588A95;color:#222;outline:solid 75q;margin:37.5%50%;*{color:fff;transform:skew(45deg
---

La cible du 6 octobre montre une large bande blanche qui penche en travers d'un carré noir, sur un fond bleu-vert. Le noir n'est visible que dans deux coins, en haut à droite et en bas à gauche. Ilya Streltsyn réduit html et body à deux boîtes vides, au même point. Chacune reçoit le même contour épais, qui fait un carré. Celui de body est blanc, et un skew le transforme en bande.

Les **Couleurs pédagogiques** permettent de distinguer les deux contours : à un moment, ils sont exactement l'un sur l'autre.

{% include animations/2025-10-06.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                       /* html et body */
  background: #588A95;    /* le canevas */
  color: #222;            /* la couleur du contour de html */
  outline: solid 75q;     /* 70px de chaque côté d'un point */
  margin: 37.5%50%;       /* html : 150px et 200px, body : 0px */
  * {                     /* body seulement */
    color: fff;           /* la couleur du contour de body */
    transform: skew(45deg /* le penche, et le met au-dessus */
```

## Comment ça marche

### 1. Des marges qui ne laissent rien

Le code n'écrit aucun élément à dessiner. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

`margin:37.5%50%` donne 37,5 % en haut et en bas, et 50 % sur les côtés. Une marge en pourcentage se compte toujours sur la largeur du parent, même en haut et en bas. Pour html, ce sont les 400px du canevas :

- sur les côtés, 50 % font 200px, et il reste 400 − 2 × 200 = 0px ;
- en haut et en bas, 37,5 % font 150px, et il reste 300 − 2 × 150 = 0px.

html est une boîte de 0 × 0px, au point (200 ; 150) : le centre du canevas.

### 2. 50 % de rien

body reçoit les mêmes marges, mais son parent est html, qui fait 0px de large. 50 % de 0 font 0, et 37,5 % de 0 aussi. Dans mon Chrome, les marges de body mesurent 0px. body est donc aussi une boîte de 0 × 0px, au même point que html.

### 3. Un contour autour d'un point

Un contour (`outline`) est peint autour d'une boîte, et ne prend pas de place. Autour d'une boîte de 0 × 0px, il n'y a pas de trou au milieu : les quatre côtés se touchent, et font un carré plein.

`75q` font 70,87px. Mon Chrome laisse tomber les décimales et peint 70px. Chaque carré fait donc 2 × 70 = 140px de côté.

Le contour est écrit sans couleur. Il prend alors la valeur de `color` : `#222` sur html, `fff` sur body.

### 4. Le transform fait deux choses

Le deuxième `*` est à l'intérieur du premier. Il vise les éléments qui ont un parent, donc body, mais pas html.

Les deux carrés sont au même endroit. Sans le transform, le contour de html est peint par-dessus celui de body, et je ne vois qu'un carré noir. Avec `skew(0)`, je n'en vois qu'un blanc : le transform fait passer body après le contour de html. C'est donc aussi lui qui met la bande au-dessus.

Ensuite, `skew(45deg)` la penche. Chaque ligne glisse sur le côté, de sa distance au centre multipliée par la tangente de 45°, qui vaut 1. La boîte est un point, le centre de la transformation est donc ce même point. Le bord du haut est 70px au-dessus et va 70px à gauche. Le bord du bas est 70px en dessous et va 70px à droite. La hauteur ne change pas.

### 5. Il reste deux coins

Le carré noir ne bouge pas. La bande laisse deux de ses coins à découvert, deux triangles aux côtés de 70px. Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| carré noir | 130 à 270 | 80 à 220 |
| bord haut de la bande | 60 à 200 | 80 |
| bord bas de la bande | 200 à 340 | 220 |

Le fond des deux boîtes n'a rien à remplir. Mais celui de html va à tout le canevas, et c'est lui qui fait le bleu-vert.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le contour est écrit une seule fois, et seul `color` change. Avec les couleurs dans le contour, `outline:solid 75q#222` puis `outline-color:#fff`, la même image prend 107 caractères.
- `fff` n'a pas de `#`. La page n'a pas de doctype, elle est donc en mode quirks, et `color` y accepte une couleur hexadécimale sans lui. Avec `#fff`, la même image prend 106 caractères.
- `#222` garde son `#`. Avec `color:222` (104 caractères), Chrome lit un nombre et ajoute des zéros devant : la couleur devient `#000222`, un bleu très sombre, et 4 970 pixels changent. `222222` marche, mais la même image prend alors 107 caractères.
- `background` garde aussi son `#`. Cette propriété n'accepte pas la forme sans `#` : avec `background:588A95` (104 caractères), le canevas devient blanc, et 95 570 pixels changent. `background-color:588A95` marche, en 110 caractères.
- Les pourcentages sont là pour body. `margin:150 200` prend un caractère de moins (104 caractères), mais body reçoit les mêmes 150px et 200px, et sa boîte part dans le coin en bas à droite du canevas. 38 270 pixels changent. Avec un `margin:0` en plus pour body, la même image prend 113 caractères.
- Il faut les deux valeurs. Avec `margin:37.5%` (102 caractères), html fait 100px de large, et 29 996 pixels changent.
- Un contour ne prend pas de place. Avec `border` (104 caractères), html grandit à 140 × 280px, tout se décale vers la droite et vers le bas, et 41 215 pixels changent.
- `75q` prend un caractère de moins que `70px`. Avec `70px`, la même image prend 106 caractères.
- `skew` avec une seule valeur fait seulement glisser les lignes sur le côté, comme `skewX`. Avec `skewX`, la même image prend 106 caractères.
- La deuxième règle est imbriquée dans la première. Avec les deux règles côte à côte, `*{` et `* *{`, la même image prend 107 caractères.
- Pas d'espace après le premier `%`. Avec un espace, la même image prend 106 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 116 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 560 pixels diffèrent de la cible. Ils sont tous le long des deux bords penchés de la bande. À cet endroit, la bande de la cible est un peu plus large, de moins de 1px de chaque côté. Les bords horizontaux et verticaux sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, `color:fff` est ignoré, la bande prend le noir de html, et 19 740 pixels changent. Avec `#fff`, le doctype ne change rien. Le juge de CSS Battle donne 100 % au code officiel.
