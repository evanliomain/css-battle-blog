---
title: "Sans ses coins ronds, ce serait un A : un R vert en 131 caractères"
ref: 2025-04-04
permalink: /fr/2025/04/04/sans-ses-coins-ronds-ce-serait-un-a/
description: "Comment html et body, deux boîtes vides avec les deux mêmes ombres, dessinent la lettre R de la cible CSS Battle du 4 avril 2025."
target: /assets/targets/2025-04-04.png
target_url: https://cssbattle.dev/play/fNdZbcgPWrMjQcGBCVpe
colors: ["#fee", "#56ae68"]
player: selenit
chars: 131
score: 714.77
match: 100
code: |
  <style>*{box-shadow:0 4in 0 216q#fee,0 0 0 32q#56AE68;border-radius:0 42q 42q 0;margin:185 110-0;*{background:#fee;margin:-61%0 145
---

La cible du 4 avril montre une lettre R verte, au trait épais, sur un fond rose très pâle. À gauche, les coins sont carrés. À droite, la panse est ronde, et la jambe commence par une courbe puis finit toute droite. Ilya Streltsyn n'utilise que html et body, deux boîtes vides avec les deux mêmes ombres. L'ombre verte fait un cadre autour de chaque boîte. L'ombre rose a la couleur du fond : elle coupe le bas de la lettre.

Les **Couleurs pédagogiques** permettent de distinguer les quatre ombres, et la **Vue large** montre où vont les roses.

{% include animations/2025-04-04.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, puis body aussi */
  box-shadow:
    0 4in 0 216q#fee,           /* rose : 384px plus bas, 204px en plus */
    0 0 0 32q#56AE68;           /* verte : un cadre de 30px */
  border-radius: 0 42q 42q 0;   /* 39,7px, à droite seulement */
  margin: 185 110-0;            /* html : 180 × 115px */
  * {                           /* body */
    background: #fee;           /* va à tout le canevas */
    margin: -61%0 145           /* 180 × 79,8px, au-dessus de html */
```

## Comment ça marche

### 1. Deux boîtes, l'une au-dessus de l'autre

Le navigateur ajoute html, head et body, et la balise `<style>` se retrouve dans head. head et style ne sont pas affichés. Il reste deux boîtes : html, et body à l'intérieur. Le premier `*` vise les deux. Le `*` imbriqué vise ce qui est dans html, donc body, et ses marges remplacent les premières.

`185 110-0`, ce sont trois valeurs : 185px en haut, 110px de chaque côté, 0 en bas. Le signe moins commence un nouveau nombre, il n'y a donc pas besoin d'espace. La largeur est de 400 − 2 × 110 = 180px. La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges, 300 − 185 = 115px.

body remplit html de la même façon. Une marge en % se calcule sur la largeur du parent, même en haut : 61 % de 180px font 109,8px. La marge est négative, body monte donc d'autant, et sort de html. Les 145px du bas le raccourcissent : 115 + 109,8 − 145 = 79,8px. html, lui, ne bouge pas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 110 à 290 | 185 à 300 | 180 × 115px |
| body | 110 à 290 | 75,2 à 155 | 180 × 79,8px |

Il y a 30px entre les deux boîtes : l'épaisseur du trait.

### 2. L'ombre verte est un cadre

`0 0 0 32q` n'a ni décalage ni flou, juste un étalement. 1q est un quart de millimètre, soit 0,945px, donc 32q font 30,24px. Une ombre n'est jamais peinte sous sa propre boîte : il reste donc un cadre de 30px d'épaisseur.

- Celui de body va de y = 45 à y = 185. C'est le haut du R.
- Celui de html commence à y = 155 et dépasse en bas du canevas. Ses deux côtés sont les jambes.

Entre y = 155 et y = 185, les deux cadres se recouvrent. C'est la barre du milieu du R.

### 3. L'ombre rose sert à couper

`0 4in 0 216q` descend de 4 × 96 = 384px et s'agrandit de 204px de chaque côté. Les deux boîtes en ont une, mais pas à la même hauteur :

- pour body, elle commence à 75,2 + 384 − 204,1 = 255,1px ;
- pour html, elle commence à 185 + 384 − 204,1 = 364,9px, sous le canevas. Elle ne coupe rien.

body est peint après html, avec ses ombres. Son ombre rose couvre donc le cadre de html, et coupe les deux jambes net à y = 255. Sans l'ombre rose, elles continuent, et 3 009 pixels changent.

### 4. Du A au R

`border-radius:0 42q 42q 0` arrondit les deux coins de droite, de 39,7px. Une ombre suit les coins de sa boîte. L'intérieur du cadre a le rayon de la boîte, et l'extérieur a 39,7 + 30,2 = 69,9px. Les coins carrés de gauche restent carrés.

Sans cette déclaration, j'obtiens une lettre A aux coins carrés. Avec elle :

- body fait 79,8px de haut, ses deux coins de droite font donc un demi-cercle : c'est la panse ;
- le coin en haut à droite de html fait la courbe de la jambe. Il est derrière le cadre de body, et ne ressort qu'à partir de y = 170, là où les deux courbes extérieures se croisent. C'est l'encoche, vers (293 ; 170) ;
- le coin en bas à droite de html ne commence à tourner qu'à y = 260, sous la coupe. La jambe finit toute droite.

L'ombre rose a aussi un coin rond à droite. Son bord du haut est plat jusqu'à x = 351, et le pied du R s'arrête à x = 320.

### 5. Un seul fond pour tout

html n'a pas de fond, celui de body va donc à tout le canevas. Avec `#ff0` à la place, le canevas, l'intérieur de la panse et l'espace entre les jambes deviennent jaunes. Seule la bande du bas reste rose : c'est l'ombre.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| lettre entière | 80 à 320 | 45 à 255 |
| intérieur de la panse | 110 à 290 | 75 à 155 |
| entre les jambes | 110 à 290 | 185 à 255 |

La panse a un rayon de 70px à l'extérieur et de 40px à l'intérieur.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre rose ne sert à rien sur html, mais partager la liste est plus court. Avec seulement l'ombre verte sur html, et les deux réécrites sur body, la même image prend 159 caractères.
- `4in` prend deux caractères de moins que `384px`. Avec `384px`, la même image prend 133 caractères.
- `216q` prend un caractère de moins que `204px`. `2in` est encore plus court (130 caractères pour le code), mais ne fait que 192px : les jambes sont trop longues, et 763 pixels changent.
- `32q` prend un caractère de moins que `30px`, et `42q` un de moins que `40px`. Avec deux fois `40px`, le code prend 133 caractères.
- Les deux zéros du rayon gardent le côté gauche carré. Avec `42q` seul (123 caractères), les quatre coins sont ronds, et 3 450 pixels changent.
- La troisième valeur de `185 110-0` est nécessaire. Avec `185 110` (129 caractères), la marge du bas fait aussi 185px, body n'a plus de hauteur, et 17 609 pixels changent.
- `-61%0` n'a pas besoin d'espace après le `%`. Avec `-110 0`, la même image prend 132 caractères.
- Sans le 145 (127 caractères), body descend plus bas que le canevas, et 2 423 pixels changent.
- Sans le fond (115 caractères), le canevas est blanc, et 79 822 pixels changent.
- Les règles sont imbriquées. Avec `* *{` écrit après la première règle, la même image prend 133 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 137 caractères.
- Il n'y a pas d'espace avant chaque `#`, avant `-0`, ni après le `%`. Avec ces quatre espaces, la même image prend 135 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 141 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 290 pixels diffèrent de la cible. 1 218 d'entre eux sont à moins de 1px d'un bord, et les 72 autres ne s'écartent que d'un seul niveau sur 255. La raison principale est `32q` : cela fait 30,24px, et le trait de la cible fait 30px d'épaisseur, les bords extérieurs vont donc 0,24px trop loin. Avec `30px` à la place, 536 pixels diffèrent, tous dans la partie droite de la lettre, à partir de x = 251.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 39 117 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body n'a plus de hauteur du tout, et 17 549 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
