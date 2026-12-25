---
title: "La bande du haut vient en dernier : deux bandes, un cadre et un rectangle en 105 caractères"
ref: 2025-02-25
permalink: /fr/2025/02/25/la-bande-du-haut-vient-en-dernier/
description: "Comment une seule bordure sur quatre boîtes, et un second p qui remonte de 300px, dessinent la cible CSS Battle du 25 février 2025."
target: /assets/targets/2025-02-25.png
target_url: https://cssbattle.dev/play/h51vXTPX2nBSiDPkeb6p
colors: ["#3f4869", "#f1eba7"]
player: selenit
chars: 105
score: 747.04
match: 100
code: |
  <p><p><style>*{border:solid 27q#3F4869;margin:75 110;*{background:#dc26;margin:25 20;*{margin:100-160-400
---

La cible du 25 février montre deux larges bandes bleu foncé sur un fond jaune pâle, l'une le long du bord du haut, l'autre le long du bord du bas. Au centre, un cadre épais du même bleu entoure un rectangle plein. Ilya Streltsyn dessine ces quatre formes avec quatre boîtes, html, body et deux p, et leur donne à toutes la même bordure. Le second p fait la bande du haut : une marge négative le fait remonter, au-dessus de toutes les autres boîtes.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quoi, et la **Vue large** montre où le second p arriverait sans sa marge négative.

{% include animations/2025-02-25.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                           /* les deux bandes */
<style>
* {                              /* toutes les boîtes */
  border: solid 27q#3F4869;      /* 25px d'épaisseur une fois arrondi */
  margin: 75 110;                /* html : le cadre */
  * {                            /* tout sauf html */
    background: #dc26;           /* jaune, opaque à 40 % */
    margin: 25 20;               /* body : le rectangle plein */
    * {                          /* tout sauf html, head et body */
      margin: 100-160-400        /* p : 100px, -160px, -400px */
```

## Comment ça marche

### 1. Quatre boîtes, une bordure

Le navigateur ajoute html, head et body. Un p ne peut pas contenir un autre p : le second `<p>` ferme donc le premier, et les deux sont des enfants de body. La balise `<style>` se retrouve dans le second p. head et style ne sont pas affichés, il reste donc quatre boîtes.

Le premier `*` les vise toutes. Le deuxième, imbriqué, ne vise que ce qui est dans un autre élément : body et les deux p. Le troisième descend encore d'un niveau : les deux p. Toutes les boîtes gardent donc la bordure, et chaque niveau remplace les marges du précédent.

`27q` fait environ 25,5px. Chrome arrondit une bordure au pixel entier inférieur : 25px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 110 à 290 | 75 à 225 | 180 × 150px |
| body | 155 à 245 | 125 à 175 | 90 × 50px |
| premier p | 20 à 380 | 250 à 300 | 360 × 50px |
| second p | 20 à 380 | 0 à 50 | 360 × 50px |

### 2. html fait le cadre

110px de chaque côté laissent 400 − 2 × 110 = 180px. La marge de 75px place le bord du haut à y = 75. Sans la bordure, l'intérieur fait 130px de large et 100px de haut. C'est le trou du cadre.

### 3. body n'est qu'une bordure

body est dans ce trou, avec des marges de 25px et 20px. Sa largeur est de 130 − 2 × 20 = 90px, ce qui laisse 40px entre ses bordures gauche et droite. Mais son contenu fait 0px de haut. La bordure du haut et celle du bas se touchent, et la boîte est un rectangle plein, de 50px de haut.

### 4. Les p sont plus larges que body

Les deux p sont pleins aussi : deux bordures de 25px, sans rien de visible entre les deux. Leurs marges de côté font -160px, ils dépassent donc des 40px de body : 40 + 2 × 160 = 360px, de x = 20 à x = 380.

L'intérieur de body commence à y = 150. Le premier p a une marge de 100px en haut, il commence donc à y = 250 et finit en bas du canevas. Cela marche parce que body a une bordure : sans elle, la marge du p fusionne avec celle de body, et le premier p commence à y = 200.

### 5. Le second p remonte

Entre les deux p, la marge du bas du premier et la marge du haut du second fusionnent. Avec une marge négative et une positive, le navigateur les additionne : -400 + 100 = -300px. Le premier p finit à y = 300, le second commence donc à y = 0, tout en haut du canevas.

Ces mêmes -400px gardent le contenu de body à 0px. Avec les marges des deux p, la hauteur totale passe sous 0, et une hauteur ne peut pas être négative. Les bandes, à 300px l'une de l'autre, n'étirent donc ni body ni html.

### 6. Un jaune sur du blanc

`#dc26` est le raccourci de `#ddcc2266` : le jaune `#ddcc22`, opaque à 40 %. html n'a pas de fond, celui de body va donc à tout le canevas, sur du blanc. Dans mon Chrome, le résultat est `#f1eba7`.

Les deux p ont aussi ce fond, mais il ne se voit jamais : leurs bordures sont opaques et le couvrent en entier.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bande du haut | 20 à 380 | 0 à 50 |
| cadre, extérieur | 110 à 290 | 75 à 225 |
| cadre, trou | 135 à 265 | 100 à 200 |
| rectangle plein | 155 à 245 | 125 à 175 |
| bande du bas | 20 à 380 | 250 à 300 |

## Notes de golf

Les nombres de pixels ci-dessous comparent chaque variante à mon rendu du code officiel. « La même image » veut dire 0 pixel.

- Les règles sont imbriquées. Avec `*{…}&>*{…}p{…}` côte à côte, la même image prend 107 caractères.
- Le second `<p>` coûte 3 caractères. Sans lui (102 caractères), la bande du haut disparaît, et 18 000 pixels changent.
- La marge a trois valeurs : haut, côtés, bas. Le côté gauche reprend la valeur du côté droit. Avec la quatrième valeur écrite, la même image prend 109 caractères.
- `100-160-400` n'a aucun espace, car un signe moins suffit à commencer un nouveau nombre. Avec des espaces, la même image prend 107 caractères.
- Le `-400` fait beaucoup pour 4 caractères. Sans lui (101 caractères), la marge du bas fait 100px aussi. Le second p arrive à y = 400, sous le canevas, body et html s'allongent, et 24 750 pixels changent.
- Il doit être exact. Avec `-390` (105 caractères aussi), la bande du haut commence à y = 10, et 7 200 pixels changent.
- body a besoin de ses deux valeurs. Avec `margin:25` (102 caractères), body fait 80px de large et les bandes 350px, et 1 500 pixels changent.
- `27q` prend un caractère de moins que `25px`, qui donne la même image en 106 caractères. C'est l'arrondi qui le permet : `26q` est ramené à 24px, `28q` à 26px.
- `#dc26` fait 5 caractères. Avec `#F1EBA7`, opaque, la même image prend 107 caractères. Sans l'opacité, `#dc2` (104 caractères) est un jaune bien plus vif, et les 65 500 pixels du fond changent.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 106 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 121 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>`, la même image prend 116 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords sont exactement ceux de la cible. Le bleu est le même, `#3f4869`. Le fond est `#f1eba7`, et il est `#f2eaa8` sur l'image de la cible : un cran d'écart sur chaque canal, sur 255.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 68 224 pixels changent. Avec un doctype et des marges en `px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
