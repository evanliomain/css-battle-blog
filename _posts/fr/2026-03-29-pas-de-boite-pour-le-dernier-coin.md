---
title: "Pas de boîte pour le dernier coin : trois carrés et une croix en 109 caractères"
ref: 2026-03-29
permalink: /fr/2026/03/29/pas-de-boite-pour-le-dernier-coin/
description: "Comment trois boîtes vides, deux ombres partagées et trois quarts de tour dessinent la cible CSS Battle du 29 mars 2026, trois carrés blancs sur une croix saumon."
target: /assets/targets/2026-03-29.png
target_url: https://cssbattle.dev/play/B1XIP7oUnuY68v1FX438
colors: ["#6319ff", "#fff", "#fb8c79"]
player: kieron
chars: 109
score: 741.54
match: 100
code: |
  <p><style>*{background:#6319ff;margin:37.5%50%;box-shadow:74q 74q 0 53q#fff,32q 32q 0 53q#FB8C79;rotate:90deg
---

La cible du 29 mars, ce sont trois carrés blancs sur une croix saumon, avec un fond violet électrique. Le coin en bas à droite est vide. Kieron la dessine avec une seule règle pour trois boîtes vides : html, body et p. Chaque boîte a les deux mêmes ombres, un carré blanc et un carré saumon, et chaque boîte est tournée d'un quart de tour de plus que son parent. Trois boîtes remplissent trois coins.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quel carré.

{% include animations/2026-03-29.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* la troisième boîte, dans body */
<style>
* {                             /* html, body et p */
  background: #6319ff;          /* celui de html va sur tout le canevas */
  margin: 37.5% 50%;            /* html : 150px et 200px ; body et p : 0 */
  box-shadow:
    74q 74q 0 53q #fff,         /* un carré blanc, au-dessus */
    32q 32q 0 53q #FB8C79;      /* un carré saumon, dessous */
  rotate: 90deg;                /* html 90, body 180, p 270 degrés */
```

## Comment ça marche

### 1. Trois boîtes, une règle

`*` vise tous les éléments. Trois d'entre eux sont affichés : html, body et p. Ils sont imbriqués : p est dans body, et body est dans html.

`background:#6319ff` va aux trois. Le fond de html est peint sur tout le canevas : c'est le violet. Les deux autres fonds n'ont rien à peindre, car leurs boîtes font 0 × 0. J'ai vérifié avec un fond vert vif sur body et p : aucun pixel vert n'apparaît.

### 2. Trois boîtes sur un point

Une marge en % est une part de la largeur du parent, même en haut et en bas.

- Pour html, la largeur du parent, ce sont les 400px de la page. 37,5 % font 150px, et 50 % font 200px. Il reste 400 − 200 − 200 = 0px de large. Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où html remplit la hauteur de la page moins ses marges : 300 − 150 − 150 = 0px. html est une boîte de 0 × 0 en (200 ; 150), le centre du canevas.
- Pour body, le parent est html, qui fait 0px de large. 37,5 % et 50 % de 0 font 0 : aucune marge.
- Pour p, le parent est body, qui fait 0px de large aussi : pas de marge non plus.

Les trois boîtes font donc 0 × 0, sur le même point.

### 3. Un carré blanc à partir de rien

`74q 74q 0 53q#fff`, c'est un déplacement vers la droite, un vers le bas, pas de flou, un étalement et une couleur. `q` est un quart de millimètre : 96 / 101,6 = 0,945px.

74q font 69,92px et 53q font 50,08px. L'étalement agrandit la boîte de 0 × 0 de 50,08px de chaque côté : un carré de 100,16px. Avant toute rotation, son centre est 69,92px à droite du centre du canevas, et 69,92px plus bas.

Une ombre n'est jamais peinte sous sa propre boîte. Ici la boîte fait 0 × 0, il ne manque donc rien.

### 4. Un carré saumon dessous

`32q 32q 0 53q#FB8C79` est un carré de la même taille, déplacé de 30,24px seulement. Il est plus près du centre.

Dans une liste d'ombres, la première est au-dessus. Le carré blanc cache un coin de 60 × 60px du carré saumon. Ce qui reste du saumon est un L de 40px d'épaisseur.

### 5. Des rotations qui s'additionnent

`rotate:90deg` tourne une boîte, ses ombres et tout ce qu'elle contient. Les trois boîtes tournent autour du même point, le centre du canevas.

- html tourne de 90 degrés. Ses deux ombres passent d'en bas à droite à en bas à gauche.
- body est dans html, il est donc déjà tourné de 90 degrés. Avec sa propre rotation, cela fait 180 : ses ombres vont en haut à gauche.
- p est dans body : 180 + 90 = 270 degrés. Ses ombres vont en haut à droite.

J'ai vérifié en cachant les ombres de deux boîtes et en gardant celles de la troisième.

### 6. Trois L font une croix

p est peint par-dessus body, et body par-dessus html. Mais aucun carré saumon n'arrive sur le carré blanc d'une autre boîte : chacun s'arrête au bord. Chaque carré blanc cache seulement le saumon de sa propre boîte.

Les trois carrés saumon, eux, se chevauchent au centre. Ils ont la même couleur, les trois L ressemblent donc à une seule croix.

### 7. Le carré qui manque

Le coin en bas à droite, c'est la place des ombres avant toute rotation : 0 degré, ou 360. Aucune boîte n'a cet angle, car html, la première, est déjà tournée.

Une quatrième boîte imbriquée arriverait là. J'ai vérifié avec un `<b>` dans p, en `display:block` : sa rotation est de 360 degrés, et un quatrième carré blanc remplit le coin.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Deux ombres sont écrites, six sont peintes. `*` donne la liste aux trois boîtes, et `rotate` envoie chaque copie dans son coin.
- `;rotate:90deg` prend 13 caractères. Sans lui (96 caractères), les trois boîtes dessinent dans le même coin, en bas à droite, et 45 512 pixels changent.
- `<p>` est une troisième boîte pour 3 caractères. Sans lui (106 caractères), le carré en haut à droite disparaît, avec sa part de la croix : 12 678 pixels changent.
- Les % des marges font deux travaux : ils centrent html, et ils valent 0 pour body et p. `margin:150 200` fait un caractère de moins (108 en tout), mais body et p ont alors des marges aussi. Les boîtes quittent le centre, et 56 631 pixels changent.
- Il faut deux valeurs. Avec `margin:50%` (104 caractères), la marge du haut fait 200px : tout le dessin descend de 50px, et 32 796 pixels changent.
- Pas besoin d'espace après un %. `37.5% 50%` donne la même image en 110 caractères.
- Pas besoin d'espace avant un `#`. Avec une espace dans chaque ombre, la même image prend 111 caractères.
- `q` fait un caractère de moins que `px`. Les six longueurs écrites `70px`, `30px` et `50px` prennent 115 caractères.
- Le `0` du flou est nécessaire. Sans lui dans les deux ombres (105 caractères), `53q` est le flou et l'étalement vaut 0. L'ombre d'une boîte de 0 × 0 fait alors 0 × 0 aussi : les carrés et la croix disparaissent, et 41 594 pixels changent.
- L'ordre des ombres compte. Avec le saumon en premier (109 caractères aussi), il couvre un coin de chaque carré blanc, et 11 403 pixels changent.
- `90deg` fait 2 caractères de moins que `.25turn`, qui donne la même image en 111.
- La règle et la balise `<style>` ne sont jamais fermées. Avec `}</style>` à la fin, la même image prend 118 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible. 754 pixels diffèrent de la cible de plus de 8 dans un canal, tous sur les bords des carrés et de la croix. Cela vient de `q` : certains bords sont jusqu'à 0,31px à côté d'un pixel entier. Avec `70px`, `30px` et `50px` à la place, mon rendu est identique à la cible, au pixel près. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
