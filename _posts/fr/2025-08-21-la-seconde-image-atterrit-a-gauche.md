---
title: "La seconde image atterrit à gauche : deux pilules et deux blocs en 154 caractères"
ref: 2025-08-21
permalink: /fr/2025/08/21/la-seconde-image-atterrit-a-gauche/
description: "Comment une même paire de bordures sur html, body et deux images vides dessine les deux formes en miroir de la cible CSS Battle du 21 août 2025."
target: /assets/targets/2025-08-21.png
target_url: https://cssbattle.dev/play/JVSLmW0FRnZGZgGxMo8o
colors: ["#526766", "#b9c99f"]
player: ludvig
chars: 154
score: 692.17
match: 100
code: |
  <img><img><STYLE>*{background:#526766;border-inline:133q solid#B9C99F;margin:0-75 100;*{margin:150 0 0;*{margin:-100-700 0 50;padding:25;border-radius:1in
---

La cible du 21 août montre deux formes vert clair sur un fond gris-vert foncé, l'une en miroir de l'autre. De chaque côté, il y a une pilule en haut, le bout rond vers le centre, et un bloc large en bas. Le bloc est relié à une bande claire le long du bord du canevas. À côté de la pilule, un carré sombre coupe cette bande. Ludvig donne les deux mêmes bordures de côté à html, à body et à deux images vides. html fait les bandes, body fait les blocs, et chaque image fait une pilule et un carré sombre.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** montre jusqu'où elles dépassent du canevas.

{% include animations/2025-08-21.html lang=page.lang %}

## Le code, aéré

```css
<img><img>                           /* deux images vides, dans body */
<STYLE>
* {
  background: #526766;               /* le canevas, et la couleur qui cache */
  border-inline: 133q solid#B9C99F;  /* 125px à gauche et à droite */
  margin: 0-75 100;                  /* html : 550 × 200px */
  * {
    margin: 150 0 0;                 /* body : 300 × 50px */
    * {                              /* les images */
      margin: -100-700 0 50;         /* vers le haut, et la seconde à gauche */
      padding: 25;                   /* un carré de 50px entre les bordures */
      border-radius: 1in             /* des bouts ronds */
```

## Comment ça marche

### 1. Une règle, quatre boîtes

Le navigateur ajoute html, head et body. Les deux images et la balise `<STYLE>` se retrouvent dans body. head et style ne sont pas affichés, il reste donc quatre boîtes : html, body et les deux images.

`*` les vise toutes. Le `*` imbriqué vise ce qui est dans html, et le troisième ce qui est dans body. Les trois niveaux partagent le fond et les bordures, et chaque niveau reçoit ses propres marges.

`133q` fait 133 quarts de millimètre, soit 125,67px. Mon Chrome arrondit cette bordure à 125px, vers le bas. `border-inline` ne règle que les bordures gauche et droite. Les boîtes n'ont rien en haut ni en bas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -75 à 475 | 0 à 200 | 550 × 200px |
| body | 50 à 350 | 150 à 200 | 300 × 50px |
| première image | 225 à 525 | 50 à 100 | 300 × 50px |
| seconde image | -125 à 175 | 50 à 100 | 300 × 50px |

### 2. html fait les bandes

`margin:0-75 100` se lit comme trois valeurs : 0 en haut, -75px sur les côtés, 100px en bas. Le signe moins suffit à séparer les deux premières.

Avec -75px de chaque côté, html fait 400 + 2 × 75 = 550px de large. Chaque bordure fait 125px, dont 75px hors du canevas. Il en reste 50px visibles de chaque côté.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 100 = 200px. Les bandes s'arrêtent à y = 200.

### 3. body fait les blocs

Entre les bordures de html, il reste 550 − 2 × 125 = 300px. body les prend tous. En mode quirks, il remplit aussi la hauteur de html, moins sa propre marge : 200 − 150 = 50px.

Ses deux bordures prennent 125px chacune. Ce sont les deux blocs, et ils touchent les bandes de html. Les 50px qui restent au milieu font l'écart entre les blocs.

### 4. Une image vide devient une pilule

Une image sans source n'a pas de contenu : dans mon Chrome, sa boîte de contenu fait 0 × 0px. `padding:25` en fait un carré de 50 × 50px. Avec les deux bordures, la boîte fait 125 + 50 + 125 = 300px de large et 50px de haut.

`1in` fait 96px, bien trop pour une hauteur de 50px. Le navigateur réduit le rayon à la moitié de la hauteur, 25px. Chaque bout de la boîte est un demi-cercle.

La marge du haut de -100px fait monter les images de y = 150 à y = 50. La marge gauche de 50px place la première à x = 175 + 50 = 225. Sa bordure gauche est la pilule de droite de la cible. Sa bordure droite est hors du canevas.

### 5. La seconde image atterrit à gauche

Les images se placent côte à côte sur une ligne. Chacune prend sa marge gauche, sa largeur et sa marge droite : 50 + 300 − 700 = -350px. La ligne recule, et la seconde image atterrit 350px à gauche de la première, à x = 225 − 350 = -125.

Elle va de x = -125 à x = 175. Cette fois, c'est la bordure gauche qui est hors du canevas, et la bordure droite est la pilule de gauche. Les deux images ont la même règle, et chacune montre un bout différent.

### 6. Le fond coupe les bandes

Le fond de html va à tout le canevas. Celui des images cache quelque chose. Le centre de la première image va de x = 350 à x = 400, et celui de la seconde de x = 0 à x = 50. C'est exactement là que se trouvent les bandes de html.

Ces deux carrés de 50 × 50px cachent les bandes de y = 50 à y = 100. Avec des images transparentes, ces 5 000 pixels deviennent vert clair.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| carrés du haut | 0 à 50, 350 à 400 | 0 à 50 |
| pilules | 50 à 175, 225 à 350 | 50 à 100 |
| bandes sous les pilules | 0 à 50, 350 à 400 | 100 à 200 |
| blocs | 50 à 175, 225 à 350 | 150 à 200 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `133q` prend un caractère de moins que `125px`, qui donne la même image en 155 caractères. `132q` et `134q` ne conviennent pas : les bordures sont trop fines ou trop épaisses de 1px, et 1 533 ou 1 633 pixels changent.
- `border-inline` règle les deux côtés d'un coup. Avec `border:solid#B9C99F;border-width:0 133q`, la même image prend 162 caractères.
- Une seule valeur de `padding` donne à l'image sa largeur et sa hauteur. Avec `height:50;width:50` à la place (162 caractères), mon Chrome dessine aussi un fin cadre gris autour des images vides, et 392 pixels changent.
- `1in` doit seulement faire 25px ou plus. Avec `25px`, la même image prend 155 caractères.
- Les deux images partagent une seule règle. Avec un seul `<img>` (149 caractères), la pilule de gauche et son carré sombre manquent, et 8 515 pixels changent.
- Sans les -700px, avec `margin:-100 0 0 50` (152 caractères), la seconde image tombe exactement sur la première, et 8 607 pixels changent.
- Pas d'espace entre les deux balises `<img>`. Un espace à cet endroit (155 caractères) met du texte sur la ligne : les images descendent à y = 114, la seconde se décale de 4px vers la droite, et 30 684 pixels changent.
- Les signes moins remplacent des espaces dans `0-75` et `-100-700`. Avec l'unité `px`, `-100px -700px` a besoin de son espace, et la même image prend 169 caractères.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `img{`, la même image prend 158 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 155 caractères.
- Rien n'est fermé à la fin. Avec `}}}</STYLE>` en plus, la même image prend 165 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 186 pixels diffèrent de la cible. Ils sont tous sur les bouts ronds des deux pilules, à moins de 1px de la courbe. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 47 043 pixels changent. Ajouter `px` ne suffit pas : body ne fait que 18px de haut, les images descendent à y = 114, et 42 025 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
