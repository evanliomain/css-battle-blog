---
title: "Une image vide ouvre la fente : un bloc sombre sur un L bleu en 179 caractères"
ref: 2025-11-15
permalink: /fr/2025/11/15/une-image-vide-ouvre-la-fente/
description: "Comment les ombres de deux boîtes invisibles, body et une image vide, dessinent la forme sombre fendue et le L bleu de la cible CSS Battle du 15 novembre 2025."
target: /assets/targets/2025-11-15.png
target_url: https://cssbattle.dev/play/H8YQAbhHWZ59hqjyaz0e
colors: ["#89b3ec", "#fad98c", "#3c5a84", "#2a2828"]
player: ludvig
chars: 179
score: 672.63
match: 100
code: |
  <img><STYLE>&{background:#89B3EC;outline:1in solid#FAD98C;margin:55 50;*{margin:0 60 60 170;box-shadow:-5ch 30px#3C5A84;*{margin:30-60 0;padding:40;box-shadow:0-116q 0 25vw#2A2828
---

La cible du 15 novembre montre un rectangle bleu clair sur un fond jaune pâle. Une large forme sombre en couvre le haut, avec une fente au milieu. Un L bleu foncé descend de la fente. Ludvig dessine la forme sombre et le L avec deux ombres, et les boîtes qui les portent restent invisibles. La fente est la place d'une image vide : une ombre n'est pas peinte sous sa propre boîte.

Les **Couleurs pédagogiques** montrent de quelle boîte vient chaque partie, et la **Vue large** montre jusqu'où l'ombre sombre monte au-dessus du canevas.

{% include animations/2025-11-15.html lang=page.lang %}

## Le code, aéré

```css
<img>                                  /* body > img, sans fichier */
<STYLE>
& {                                    /* html */
  background: #89B3EC;                 /* va à tout le canevas */
  outline: 1in solid#FAD98C;           /* 96px, tout autour de html */
  margin: 55 50;                       /* html : 300 × 190px */
  * {                                  /* body (et img) */
    margin: 0 60 60 170;               /* body : 70 × 130px */
    box-shadow: -5ch 30px#3C5A84;      /* le L */
    * {                                /* img */
      margin: 30-60 0;                 /* 60px plus à gauche, 30px plus bas */
      padding: 40;                     /* 80 × 80px */
      box-shadow: 0-116q 0 25vw#2A2828 /* la forme sombre */
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

En dehors de toute autre règle, `&` vise html. Le premier `*` vise tout ce qui est dans html, donc body et img. Le second `*` vise ce qui est dans un élément de html : ici, img. head et style sont visés aussi, mais ils ne sont pas affichés.

img reçoit les deux règles. La seconde vient après, donc sa marge et son ombre remplacent celles de body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 50 à 350 | 55 à 245 | 300 × 190px |
| body | 220 à 290 | 55 à 185 | 70 × 130px |
| img | 160 à 240 | 85 à 165 | 80 × 80px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html et body remplissent la hauteur, moins leurs marges : 300 − 2 × 55 = 190px, puis 190 − 60 = 130px.

### 2. Le jaune est une outline

Le fond de html va à tout le canevas, les marges de html sont donc bleues aussi. L'outline les couvre. Elle se dessine à l'extérieur de la boîte, et `1in` fait 96px : plus que les 55px et 50px des marges. Seuls les 300 × 190px de html restent bleus.

L'outline est aussi peinte par-dessus les ombres de body et de img. C'est important pour la forme sombre.

### 3. L'ombre de body fait le L

body n'a pas de fond. Son ombre a la même taille, 70 × 130px. Elle part de 40px à gauche (`-5ch` dans mon Chrome) et de 30px vers le bas. Elle va donc de x = 180 à x = 250, et de y = 85 à y = 215.

Mais une ombre n'est pas peinte sous sa propre boîte, même quand cette boîte est transparente. body en retire un coin de 30px de large et 100px de haut. Il reste une colonne de 40px de large, et un pied en bas à droite.

### 4. Une image vide de 80px

L'image n'a ni fichier, ni taille à elle. Dans mon Chrome, son contenu fait 0 × 0px. Les 40px de padding de chaque côté en font un carré de 80px.

Sans marge, elle serait dans le coin en haut à gauche de body, en (220 ; 55). Les marges la déplacent de 60px à gauche et de 30px vers le bas, en (160 ; 85). Elle est transparente, comme body.

### 5. L'ombre de img fait la forme sombre

`box-shadow:0-116q 0 25vw` a quatre longueurs : 0 en horizontal, -116q en vertical, pas de flou, et un étalement de 25vw.

- `25vw` fait un quart de 400px. L'ombre grandit de 100px de chaque côté : 80 + 2 × 100 = 280px. Elle va de x = 60 à x = 340.
- `1q` fait un quart de millimètre, environ 0,945px. `-116q` fait donc monter l'ombre de 109,6px. Elle va de y = -124,6 à y = 155,4.

En haut, l'outline de html cache tout ce qui dépasse y = 55. En bas, l'ombre s'arrête avant la fin de img, qui descend jusqu'à y = 165. Le trou laissé par img n'a pas de bord en bas : c'est une fente, ouverte vers le bas. À travers, on voit le bleu de la page et la colonne du L.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| rectangle bleu | 50 à 350 | 55 à 245 | 300 × 190px |
| forme sombre | 60 à 340 | 55 à 155 | 280 × 100px |
| fente | 160 à 240 | 85 à 155 | 80 × 70px |
| colonne du L | 180 à 220 | 85 à 215 | 40 × 130px |
| pied du L | 220 à 250 | 185 à 215 | 30 × 30px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'outline coûte moins cher qu'une bordure, et elle cache plus de choses. Avec `border:solid#FAD98C;border-width:55 50` à la place de l'outline et de la marge, le code prend 180 caractères. L'ombre sombre est alors peinte par-dessus la bordure, jusqu'en haut du canevas, et 15 400 pixels changent.
- `<img>` prend deux caractères de plus que `<p>`, mais c'est un élément en ligne. Avec `<p>` (177 caractères), la marge du haut traverse le haut de body : body commence à y = 85 et ne fait que 100px de haut. p s'étire aussi à 190px. 8 600 pixels changent.
- Avec `<p>` et `margin:30 50 0-60` pour ramener p à 80px (180 caractères), body commence toujours trop bas, et 1 200 pixels changent.
- Avec `<b>` (177 caractères), la boîte est en ligne aussi, mais la marge du haut ne la fait pas descendre. Elle commence à y = 15, et 13 000 pixels changent.
- `30-60 0` donne -60px des deux côtés. Seule la valeur de gauche déplace l'image : `30 0 0-60` donne la même image en 181 caractères.
- Le dernier 0 de cette marge compte. Avec `30-60` (177 caractères), img a aussi 30px en bas. body et html gagnent 10px de haut, et 4 000 pixels changent.
- La troisième valeur de `margin:0 60 60 170` fait le pied du L. Avec 0 à cet endroit (178 caractères), body fait 190px de haut, la colonne descend jusqu'au bord du rectangle, et 2 100 pixels changent.
- `1in` prend un caractère de moins que `55px`, `5ch` un de moins que `40px`, et `25vw` un de moins que `100px`. Chacune de ces valeurs donne la même image en 180 caractères.
- Les règles sont imbriquées. Avec `img{` après un `*{…}` refermé, la même image prend 181 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 196 caractères.
- Le signe moins se passe d'espace devant lui dans `30-60` et `0-116q`. Avec les deux espaces, la même image prend 181 caractères. Les trois couleurs se passent aussi d'espace avant le `#` : avec ces espaces, elle en prend 182.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 190 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 200 pixels diffèrent de la cible. Ils sont tous sur une seule ligne, y = 155, juste sous les deux moitiés de la forme sombre. L'ombre s'arrête à y = 155,4, cette ligne reçoit donc un mélange de sombre et de bleu. Sur la cible, le bord est à y = 155. Avec `-110px` à la place de `-116q` (180 caractères), aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 79 100 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 174px de haut, body 114px, et 6 400 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
