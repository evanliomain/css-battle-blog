---
title: "Trois bordures en tirets, de l'orange dans les trous : un haltère en 110 caractères"
ref: 2026-04-01
permalink: /fr/2026/04/01/trois-bordures-en-tirets-de-l-orange-dans-les-trous/
description: "Comment une énorme bordure en tirets, partagée par html, body et h2, laisse un haltère et deux barres dans ses trous, dans la cible CSS Battle du 1er avril 2026."
target: /assets/targets/2026-04-01.png
target_url: https://cssbattle.dev/play/ajFl6HBlMqRKn9dX1JAg
colors: ["#2f5872", "#f3ac3c"]
player: selenit
chars: 110
score: 740.2
match: 100
code: |
  <h2><style>*{border:dashed 50vw#2F5872;margin:-180;+*{zoom:.5;background:#F3AC3C}*{margin:-80-15em;*{height:40
---

La cible du 1er avril est un haltère orange entre deux fines barres orange, sur un fond bleu ardoise. Ilya Streltsyn ne dessine aucune des formes orange. Le canevas est orange, et html, body et un h2 le couvrent avec la même énorme bordure en tirets. Les formes orange sont ce que les trois bordures laissent à découvert.

La **Vue large** montre les trois boîtes, toutes plus larges que le canevas. Les **Couleurs pédagogiques** montrent quelle bordure couvre quoi.

{% include animations/2026-04-01.html lang=page.lang %}

## Le code, aéré

```css
<h2>                               /* une boîte dans body, police de 24px */
<style>
* {                                /* html, body, h2 */
  border: dashed 50vw #2F5872;     /* 200px */
  margin: -180;                    /* seul html la garde */
  + * {                            /* body, qui suit head */
    zoom: .5;                      /* body et h2 à moitié taille */
    background: #F3AC3C            /* s'étend à tout le canevas */
  }
  * {                              /* body et h2 */
    margin: -80 -15em;             /* un em différent pour chacun */
    * {                            /* h2 */
      height: 40
      /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. Quatre sélecteurs faits de `*`

L'imbrication construit des sélecteurs plus longs à partir de `*`. `<head>` et `<style>` correspondent aussi à certains d'entre eux, mais ils ne s'affichent pas.

- `*` vise html, body et h2. Tous les trois reçoivent la bordure.
- `+*`, à l'intérieur, veut dire `* + *` : un élément juste après un frère. body suit `<head>`, il est donc visé. h2 est le premier enfant de body, il ne l'est pas.
- `*{*{` veut dire `* *` : un élément dans un autre. Ce sont body et h2.
- `*{*{*{` veut dire `* * *` : un élément qui a deux ancêtres. C'est h2.

### 2. L'orange est le canevas

html n'a pas de fond : celui de body est donc peint sur tout le canevas, derrière tout le reste. La bordure de html est peinte par-dessus.

C'est important. Quand j'ajoute `html{background:#fff}`, le fond de body reste dans sa propre boîte, qui couvre tout le canevas. Il cache la bordure de html, et 8 800 pixels changent.

### 3. html : un cadre plein

`50vw` est la moitié de la largeur de la page : 200px.

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px dans `margin` et `height`. html remplit aussi la hauteur de la page. Avec des marges de −180px, il fait 400 + 2 × 180 = 760px de large et 300 + 2 × 180 = 660px de haut.

Dans Chrome, un tiret aussi épais est deux fois plus long que la bordure est épaisse : ici, 400px. Il n'y a pas la place pour deux sur un côté de 760px ou de 660px, et les quatre côtés sont pleins. La bordure laisse une fenêtre de 360 × 260, de x = 20 à 380 et de y = 20 à 280.

### 4. body : la moitié de tout

`zoom:.5` divise par deux toutes les longueurs de body, même celles en vw. Sa bordure fait 100px d'épaisseur.

`-80-15em`, ce sont deux valeurs : −80 et −15em. Un nouveau nombre commence au deuxième signe moins, il n'y a donc pas besoin d'espace. La police de body fait 16px : `-15em` vaut −240px. Après le zoom, les marges sont de −40px et −120px.

body part de la fenêtre de html. Il fait 360 + 2 × 120 = 600px de large et 260 + 2 × 40 = 340px de haut, de x = −100 à 500 et de y = −20 à 320.

### 5. body : quatre coins

Ses tirets font 200px de long. Sur 600px, il y a un tiret, un trou de 200px et un tiret. Les côtés, hauts de 340px, sont trop courts pour deux tirets : ils sont pleins, et hors du canevas.

On ne voit donc de body que ses quatre coins : 100px de large chacun, jusqu'à y = 80 et à partir de y = 220.

### 6. h2 : le même em, mais plus grand

h2 est dans body, il est donc réduit de moitié lui aussi. Le zoom ne s'applique qu'une fois, car `+*` ne vise pas h2.

Par défaut, la police de h2 fait 1,5 fois celle de son parent : 24px. Ici, `-15em` vaut −360px, et −180px après le zoom. Le contenu de body fait 400px de large : h2 fait donc 400 + 2 × 180 = 760px de large, de x = −180 à 580.

`height:40` devient 20px. Avec 100px de bordure au-dessus et en dessous, h2 fait 220px de haut, de y = 40 à 260.

### 7. h2 : trois tirets par ligne

Sur 760px, il y a la place pour trois tirets de 200px. Les 160px qui restent sont partagés entre deux trous de 80px, de x = 20 à 100 et de x = 300 à 380. Les côtés gauche et droit sont pleins, et hors du canevas.

### 8. Ce qui reste orange

- Les deux blocs, de 80 × 140, sont les trous de h2. Les coins de body les arrêtent à y = 80 et y = 220.
- La barre du milieu est le contenu de h2, haut de 20px. La bordure de html l'arrête à x = 20 et x = 380.
- Les deux barres fines sont dans les trous de body, de x = 100 à 300. La bordure de html s'arrête à y = 20, et h2 commence à y = 40. C'est pareil en bas, de y = 260 à 280.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- `zoom:.5` divise d'un coup la bordure, les marges et la hauteur. Sans lui (102 caractères), 65 440 pixels changent. Pour avoir la même image sans lui, il faut `border-width:25vw` dans `* *`, avec `margin:-40-7.5em` et `height:20` : 121 caractères.
- `-15em` donne deux marges en une déclaration. En pixels, il faut `margin:-80-240` pour body et un autre `margin:-80-360` pour h2 : la même image prend 124 caractères.
- `<h2>` apporte la police de 24px. Avec `<p>` (109 caractères), la police reste à 16px, la boîte ne fait que 640px de large, les trous se réduisent à 20px, et 14 400 pixels changent.
- `+*{` fait deux caractères de moins que `body{`, qui donne la même image en 112 caractères. Le `+` est nécessaire : avec les deux règles intérieures réunies en une seule, `*{zoom:.5;background:#F3AC3C;margin:-80-15em;` (107 caractères), h2 est réduit deux fois et reçoit un fond, et 40 800 pixels changent.
- Le fond doit être sur body et pas sur html. Déplacé dans la première règle (110 caractères), il va aux trois boîtes. Le canevas prend celui de html, body peint le sien par-dessus la bordure de html, et 21 600 pixels changent.
- `height:40` a besoin de son propre niveau. Un niveau plus haut, dans `*{margin:-80-15em;height:40` (108 caractères), body le reçoit aussi et ne fait que 220px de haut, et 25 600 pixels changent. Sans lui (98 caractères), h2 n'a pas de contenu : la barre du milieu disparaît, celle du bas fait 40px de haut, et 8 000 pixels changent.
- `50vw` fait un caractère de moins que `200px`, qui donne la même image en 111 caractères. Avec un simple `200` (109 caractères), la bordure est invalide, le canevas est tout orange, et 85 600 pixels changent.
- Les tirets font toute l'image. Avec `solid` (109 caractères), il ne reste qu'une barre au milieu, de x = 20 à 380, et 27 200 pixels changent.
- `margin` et `height` se passent d'unité. Avec `-180px`, `-80px -15em` et `40px`, la même image prend 117 caractères. L'espace revient dans le deuxième, car `-80px-15em` est lu comme une seule valeur : sans cette espace, la marge est invalide.
- Il n'y a pas besoin d'espace entre `50vw` et `#2F5872`, ni entre `-80` et `-15em`. Avec les deux espaces, la même image prend 112 caractères.
- La fin du code ferme tout. Avec `}}}</style>` (121 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel donne exactement la cible : aucun pixel ne diffère. Le juge de CSS Battle lui donne aussi 100 % de ressemblance.
