---
title: "Deux trous dans quatre ombres : un moulinet de blocs en 99 caractères"
ref: 2026-03-27
permalink: /fr/2026/03/27/deux-trous-dans-quatre-ombres/
description: "Comment deux boîtes vides, une liste d'ombres et deux demi-tours dessinent la cible CSS Battle du 27 mars 2026, un moulinet de blocs olive et bleu ardoise avec deux carrés blancs."
target: /assets/targets/2026-03-27.png
target_url: https://cssbattle.dev/play/XoqplLN2Vz9U6Ju0uuC9
colors: ["#b5bd49", "#3f4869"]
player: jrojko
chars: 99
score: 755.69
match: 100
code: |
  <style>*{margin:120;scale:-1;box-shadow:64q -64q 0 64q#B5BD49,91q 0 0 7lh#3F4869;*{margin:0 100 0 0
---

La cible du 27 mars, c'est un moulinet de quatre grands blocs, deux olive et deux bleu ardoise, avec deux petits carrés blancs au milieu. Juraj Rojko la dessine avec deux boîtes vides, html et body, et une liste de deux ombres qu'elles partagent. `scale:-1` fait faire un demi-tour à html, et un second à body : les deux jeux d'ombres partent donc dans des directions opposées. Les carrés blancs sont les endroits où aucune ombre n'est peinte.

Les **Couleurs pédagogiques** distinguent les quatre ombres, et la **Vue large** montre jusqu'où elles vont hors du canevas.

{% include animations/2026-03-27.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 120;                  /* html : une boîte de 160 × 60 au centre */
  scale: -1;                    /* un demi-tour */
  box-shadow:
    64q -64q 0 64q #B5BD49,     /* olive, dessus : 60,47px à droite et en haut */
    91q 0 0 7lh #3F4869;        /* bleu ardoise, dessous : 85,98px à droite */
  * {                           /* body seulement */
    margin: 0 100 0 0           /* une boîte de 60 × 60 dans html */
```

## Comment ça marche

### 1. Deux boîtes vides

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks. Dans ce mode, une longueur sans unité est en px, et html et body remplissent tous les deux la hauteur disponible, moins leurs marges.

- html a une marge de 120px de chaque côté. Dans une page de 400 × 300, il reste une boîte de 160 × 60, en (120 ; 120). Son centre est celui du canevas.
- Le `*{` imbriqué ne vise que les éléments qui sont à l'intérieur d'un autre : des deux boîtes, seul body le reçoit. Sa marge est de 100px à droite, et de 0 ailleurs. Dans html, il reste une boîte de 60 × 60, du côté gauche.

Aucune des deux boîtes n'a de fond. Le canevas reste blanc.

### 2. L'ombre olive

`64q -64q 0 64q` veut dire : 64q vers la droite, 64q vers le haut, pas de flou, et 64q de plus de chaque côté. `q` est un quart de millimètre, 0,945px, donc 64q font 60,47px.

Le déplacement et l'agrandissement sont égaux, ils s'annulent donc sur deux côtés : le bord gauche et le bord bas de l'ombre restent au niveau de ceux de la boîte. Les deux autres bords vont deux fois plus loin, à 120,94px. Autour de html, avant tout retournement, l'ombre va de x = 120 à 400,94 et de y = −0,94 à 180. Elle remplit le coin en haut à droite du canevas.

### 3. L'ombre bleu ardoise

`91q 0 0 7lh` va 85,98px vers la droite, et grandit de `7lh` de chaque côté. `lh` est la hauteur de ligne de l'élément. Dans mon Chrome, elle fait 18px ici, donc 7lh font 126px.

Autour de html, avant tout retournement, cette ombre va de x = 79,98 à 491,98 et de y = −6 à 306 : plus que toute la hauteur du canevas. Dans une liste, la première ombre est au-dessus, l'olive couvre donc le bleu ardoise.

### 4. html : un demi-tour

`scale:-1` multiplie les deux axes par −1. Tout est retourné de gauche à droite et de haut en bas, ce qui fait un demi-tour autour du centre de la boîte. La boîte de html reste en place, mais ce qu'elle peint change de côté :

- l'olive va maintenant de x = −0,94 à 280 et de y = 120 à 300,94 : en bas à gauche ;
- le bleu ardoise va maintenant de x = −91,98 à 320,02.

body est dans html, il est donc emporté. Sa boîte passe à l'autre bout, de x = 220 à 280.

### 5. body : deux demi-tours

body reçoit aussi la première règle, avec les mêmes ombres et le même `scale:-1`. Il tourne autour de son propre centre, sa boîte ne bouge donc pas. Mais html l'a déjà retourné une fois, et deux demi-tours font un tour complet : −1 × −1 = 1. Les ombres de body vont dans le sens où elles sont écrites :

- l'olive va de x = 220 à 400,94 et de y = −0,94 à 180 : en haut à droite ;
- le bleu ardoise va de x = 179,98 à 491,98.

J'ai vérifié avec d'autres couleurs sur body : elles apparaissent en haut à droite, en bas à droite et dans la barre du milieu, et nulle part ailleurs.

### 6. body au-dessus de html

body est peint après les ombres de html. Son bleu ardoise commence à x = 179,98 et couvre tout ce que html a peint à sa droite, sauf dans la boîte de body. C'est ce qui coupe le bloc olive de html à x = 180.

### 7. Les deux carrés blancs

Une ombre extérieure n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. Il y a donc un trou dans les ombres de html, de 160 × 60, et un dans celles de body, de 60 × 60.

- Le trou de html va de x = 120 à 280. Le bleu ardoise de body le couvre de x = 180 à 220 : c'est la barre entre les carrés. À sa gauche, il reste un carré de 60 × 60.
- Le trou de body va de x = 220 à 280. Il est entièrement dans celui de html, rien n'y est donc peint non plus.

J'ai mis un fond rouge sur html, qui va sur tout le canevas : les deux carrés deviennent rouges, et rien d'autre. C'est le canevas nu.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Deux ombres sont écrites, quatre sont dessinées. Si la liste passe dans la seconde règle (99 caractères aussi), seul body l'a : le côté gauche du canevas est blanc jusqu'à x = 180, et 50 400 pixels changent.
- C'est `scale:-1` qui rend les deux jeux différents. Sans lui (90 caractères), les quatre ombres vont dans le même sens, et 72 780 pixels changent. `rotate:180deg` donne la même image en 104 caractères, et `rotate:.5turn` aussi.
- L'ordre des ombres compte. Inversées (99 caractères aussi), le bleu ardoise couvre l'olive partout : l'olive disparaît, et 57 600 pixels changent.
- Le dernier `64q` de l'ombre olive la rend grande. Sans lui et sans le zéro du flou (93 caractères), les ombres olive gardent la taille de leurs boîtes, et 47 039 pixels changent.
- `64q` fait un caractère de moins que `60px`. Avec `60px` trois fois, la même image prend 102 caractères.
- `91q` fait un caractère de moins que `86px`, qui donne la même image en 100, et `7lh` en fait deux de moins que `126px`, qui la donne en 101.
- Les longueurs sans unité marchent en mode quirks, mais ici seulement dans les marges. Avec `120px` et `100px`, la même image prend 103 caractères.
- `margin:0 100 0 0` a besoin de ses quatre valeurs. Avec `0 100 0` (97 caractères), body a aussi 100px à gauche, plus que html ne peut contenir. Il n'a plus de largeur, le carré de droite disparaît, et 36 780 pixels changent.
- Sans marge à lui (80 caractères), body prend les 120px de la première règle. C'est une boîte vide de 0 × 0, et 51 408 pixels changent.
- L'imbrication est courte. `body{` après une première règle fermée donne la même image en 102 caractères, et `* *{` en 101.
- Pas besoin d'espace avant `#`. Avec une espace devant chaque couleur, la même image prend 101 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 109 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes blocs que la cible, avec les mêmes bords. 340 pixels diffèrent de la cible de plus de 8 dans un canal, tous à 5px au plus d'un bord entre deux couleurs. L'image cible est un fichier JPEG, et son olive est aussi à un niveau de `#b5bd49` dans les canaux rouge et bleu, ce qui ne se voit pas à l'œil. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
