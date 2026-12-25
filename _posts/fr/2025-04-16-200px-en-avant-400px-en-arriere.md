---
title: "200px en avant, 400px en arrière : un cadre traversé par deux barres en 130 caractères"
ref: 2025-04-16
permalink: /fr/2025/04/16/200px-en-avant-400px-en-arriere/
description: "Comment body et deux images vides, avec une bordure partagée et une marge de droite négative, dessinent le cadre et les deux barres de la cible CSS Battle du 16 avril 2025."
target: /assets/targets/2025-04-16.png
target_url: https://cssbattle.dev/play/5kFsFTUvk89nukHlfneb
colors: ["#4fc1ad", "#4c455b"]
player: underdude
chars: 130
score: 715.87
match: 100
code: |
  <img><img><style>* *{background:#4FC1AD;border:5ch solid#4C455B;margin:50 20;*{border-width:120 0;padding:20;margin:-160-400 0 200
---

La cible du 16 avril montre un épais cadre violet sombre sur un fond turquoise. Deux barres verticales sombres partent du haut du canevas et descendent jusqu'au bas du cadre. Là où chaque barre croise le haut du cadre, il y a un carré turquoise. Janne Ala-Äijälä dessine le cadre avec body, et chaque barre avec une image vide, carré compris. Les deux images ont les mêmes marges. Une marge de droite de -400px ramène la ligne vers la gauche, et la seconde image se pose au bon endroit.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** permet de suivre la ligne en dehors du canevas.

{% include animations/2025-04-16.html lang=page.lang %}

## Le code, aéré

```css
<img><img>                      /* deux images sans src, dans body */
<style>
* * {                           /* body, img, mais pas html */
  background: #4FC1AD;          /* le canevas et les carrés */
  border: 5ch solid#4C455B;     /* 40px dans mon Chrome */
  margin: 50 20;                /* body : 360 × 200px */
  * {                           /* img */
    border-width: 120 0;        /* rien sur les côtés */
    padding: 20;                /* un carré de 40 × 40px */
    margin: -160-400 0 200      /* haut, droite, bas, gauche */
```

## Comment ça marche

### 1. Trois boîtes, deux règles

Le navigateur ajoute html, head et body. Les deux images et la balise `<style>` se retrouvent côte à côte dans body. head et style ne sont pas affichés, trois boîtes sont donc dessinées : body et les deux images. html est là aussi, mais n'a aucun style à lui.

- `* *` vise un élément qui est dans un autre. C'est le cas de body et des images, mais pas de html.
- Le `*` imbriqué vise un élément qui est dans l'un de ceux-là. C'est le cas des images, mais pas de body.

Les images reçoivent donc les deux règles. Celle de l'intérieur vient en dernier, ce sont donc son `border-width` et sa `margin` qui gagnent. Le fond, le style et la couleur de la bordure restent.

| | fond | bordure | padding | marge |
| --- | --- | --- | --- | --- |
| body | `#4FC1AD` | `5ch` de chaque côté | | `50 20` |
| chaque img | `#4FC1AD` | `120 0` | `20` | `-160-400 0 200` |

### 2. body fait le cadre

20px de chaque côté laissent 400 − 2 × 20 = 360px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 50 = 200px. Une marge sans unité est en pixels.

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px. À l'intérieur des bordures, il reste 280 × 120px, de x = 60 à x = 340 et de y = 90 à y = 210.

html n'a pas de fond, celui de body va donc à tout le canevas.

### 3. Une image vide devient une barre

Une image sans `src` fait 0 × 0 dans mon Chrome. Seuls son padding et ses bordures lui donnent une taille :

- `padding:20` fait un carré de 40 × 40px, rempli par le fond ;
- `border-width:120 0` ajoute 120px en haut et en bas, et rien sur les côtés.

Chaque image est une barre de 40 × 280px : 120px sombres, 40px turquoise, 120px sombres. Le carré n'est pas un trou. Il est peint par-dessus la bordure de body.

### 4. Une barre qui ne compte que pour 120px

Les images sont en ligne, comme des lettres : elles sont posées sur une ligne. Cette ligne commence en haut de l'intérieur de body, à y = 90. Avec sa marge de -160px, une image ne prend que 280 − 160 = 120px de haut, la ligne fait donc 120px de haut. C'est exactement la hauteur que body a à l'intérieur, le cadre ne s'étire donc pas.

Le bas des images est sur la ligne de base, à y = 210. Elles dépassent en haut, jusqu'à y = -70 :

| | y | |
| --- | --- | --- |
| bordure du haut | -70 à 50 | le canevas coupe les 70 premiers pixels |
| carré | 50 à 90 | juste sur le côté du haut du cadre |
| bordure du bas | 90 à 210 | s'arrête où commence le côté du bas |

Le bas de la barre et le côté du bas du cadre ont la même couleur, ils se rejoignent donc.

### 5. En avant, puis en arrière

Sur la ligne, chaque image commence là où la précédente finit, marges comprises.

- La ligne commence à x = 60. La marge de gauche ajoute 200px, la première image va donc de x = 260 à x = 300.
- Sa marge de droite est de -400px. La ligne reprend à 300 − 400 = -100.
- La seconde image ajoute ses 200px à elle. Elle va de x = 100 à x = 140.

En tout, chaque image déplace la ligne de 200 + 40 − 400 = -160px. La seconde image est à gauche de la première.

Cela garde aussi les deux images sur une seule ligne. Pour les poser de gauche à droite, à 160px l'une de l'autre, `-160 80 0 40` semble convenir : chaque image prendrait 40 + 40 + 80 = 160px. Mais il faut 320px pour les deux, et body n'a que 280px à l'intérieur. La seconde image passe sur une deuxième ligne. Avec un total négatif, la ligne n'est jamais trop longue.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| cadre | 20 à 380 | 50 à 250 | 360 × 200px |
| intérieur du cadre | 60 à 340 | 90 à 210 | 280 × 120px |
| barre de gauche | 100 à 140 | 0 à 210 | 40 × 210px |
| barre de droite | 260 à 300 | 0 à 210 | 40 × 210px |
| carré dans chaque barre | le même | 50 à 90 | 40 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `* *` laisse html de côté pour deux caractères. Avec un seul `*` (128 caractères), html devient le cadre, body devient une barre, et 42 400 pixels changent.
- Un seul fond et une seule bordure suffisent pour les trois boîtes. Avec `body` à la place de `* *`, il faut les écrire une seconde fois pour les images, et la même image prend 170 caractères.
- `border-width:120 0` garde la couleur et le style de la bordure. `border-inline:0` prend trois caractères de moins, mais les bordures du haut et du bas restent à 40px : les barres sont trop courtes, et 13 600 pixels changent.
- La bordure du haut dépasse du canevas de 70px, et cela ne coûte rien. Avec `50 0 120` et une marge de -90px en haut, rien ne dépasse, et la même image prend 132 caractères.
- Avec `-160 80 0 40` (128 caractères), la seconde image passe sur une deuxième ligne, et 27 200 pixels changent. Avec `white-space:pre` sur body en plus, les deux images restent sur une ligne, et la même image prend 144 caractères.
- Sans les -160px, avec `0-400 0 200` (127 caractères), le cadre s'étire jusqu'à y = 410, et 26 400 pixels changent.
- Pas d'espace entre les deux images. Avec un espace (131 caractères), la seconde image se décale de 4px vers la droite, le cadre gagne 4px de haut, et 4 240 pixels changent.
- Les règles sont imbriquées. Côte à côte, avec `img{` pour la seconde, la même image prend 132 caractères.
- `5ch` prend un caractère de moins que `40px` ou `10vw` : avec l'un ou l'autre, la même image prend 131 caractères.
- Les marges, le padding et les largeurs de bordure n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 145 caractères.
- Pas d'espace avant le `#` de la bordure, ni avant le signe moins de `-400`. Avec l'un des deux, la même image prend 131 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 140 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les valeurs sans unité sont ignorées, et 56 944 pixels changent. Ajouter `px` ne suffit pas : la ligne fait alors 124px de haut au lieu de 120px, le cadre s'arrête à y = 254, et 2 560 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
