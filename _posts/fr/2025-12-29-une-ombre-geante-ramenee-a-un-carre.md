---
title: "Une ombre géante ramenée à un carré : deux carrés entaillés en 145 caractères"
ref: 2025-12-29
permalink: /fr/2025/12/29/une-ombre-geante-ramenee-a-un-carre/
description: "Comment html et body partagent trois ombres, et comment un clip-path fait de la dernière l'entaille de la cible CSS Battle du 29 décembre 2025."
target: /assets/targets/2025-12-29.png
target_url: https://cssbattle.dev/play/C7Go9O2b3RaihcV9XSxa
colors: ["#e38f66", "#fffbda"]
player: underdude
chars: 145
score: 700.43
match: 100
code: |
  <style>*{color:fffbda;margin:30%190 60 90;box-shadow:inset 2in 0,25vw -60px,0 0 0 9in#E38F66;*{margin:0-20 60 80;clip-path:inset(-32q round 0 53q
---

La cible du 29 décembre montre deux grands carrés crème sur un fond saumon, un en bas à gauche et un en haut à droite. Tous deux sont entaillés par le milieu de l'image, avec un angle intérieur arrondi, et un petit carré crème occupe le centre. Janne Ala-Äijälä n'écrit aucune balise pour les formes : html et body partagent une même liste de trois ombres. La dernière ombre est géante. Sur html, elle fait le fond. Sur body, elle est ramenée à un carré qui entaille les deux grands.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html de celles de body : dans les vraies couleurs, la plupart de leurs bords sont invisibles.

{% include animations/2025-12-29.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html, puis body */
  color: fffbda;                 /* pour les ombres sans couleur */
  margin: 30% 190 60 90;         /* html : un carré de 120px */
  box-shadow:
    inset 2in 0,                 /* remplit la boîte */
    25vw -60px,                  /* une copie, en haut à droite */
    0 0 0 9in #E38F66;           /* couvre tout le reste */
  * {
    margin: 0 -20 60 80;         /* body : un carré de 60px */
    clip-path: inset(-32q round 0 53q
```

## Comment ça marche

### 1. Deux carrés vides

Seuls html et body sont affichés. La balise `<style>` est dans le head, qui reste caché.

La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges, et body remplit la hauteur de html. Les marges suffisent à donner les tailles.

- html : `30%` vaut 30 % de la largeur de la fenêtre, même pour une marge du haut, soit 120px. La largeur est de 400 − 190 − 90 = 120px, et la hauteur de 300 − 120 − 60 = 120px.
- body part de ce carré. La largeur est de 120 − 80 + 20 = 60px, et la hauteur de 120 − 0 − 60 = 60px.

Je mesure ces boîtes :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 210 | 120 à 240 | 120 × 120 |
| body | 170 à 230 | 120 à 180 | 60 × 60 |

body est exactement au centre du canevas.

### 2. Une ombre intérieure en guise de fond

Aucune des deux boîtes n'a de fond. C'est la première ombre, `inset 2in 0`, qui fait ce travail.

Une ombre `inset` peint l'intérieur de la boîte, sauf un trou de la même taille que la boîte. Ici, le trou se décale de 2in vers la droite, soit 192px. La plus large des boîtes ne fait que 120px : le trou en sort complètement, et toute la boîte est peinte.

Cette ombre n'indique pas de couleur, elle prend donc celle du texte, `fffbda`. Le `*` donne la même couleur à body : ses ombres sont donc crème aussi.

### 3. Une copie

La deuxième ombre, `25vw -60px`, est une copie de la boîte, 100px plus à droite et 60px plus haut. Elle n'indique pas de couleur non plus, elle est donc crème aussi. Pour html, la copie va de x = 190 à 310 et de y = 60 à 180 : c'est le second grand carré.

### 4. L'ombre géante

La troisième ombre ne bouge pas, mais grandit de `9in` de chaque côté, soit 864px. Sur html, elle couvre tout le canevas de saumon.

La première ombre d'une liste est peinte au-dessus, et la dernière tout en dessous. La copie reste donc visible sur le saumon.

### 5. La même liste sur body

body est peint par-dessus html, avec les trois mêmes ombres. La première donne le petit carré du centre. La deuxième fait une petite copie, de x = 270 à 330 et de y = 60 à 120. La troisième couvre tout le reste de saumon, et cache les deux grands carrés.

### 6. La découpe

`clip-path` coupe body en même temps que ses ombres. Un écart négatif laisse de la place autour de la boîte : `-32q` donne 30,24px de chaque côté. Il ne reste qu'un carré de 120,48px, de x = 139,76 à 260,24 et de y = 89,76 à 210,24.

- La petite copie est en dehors, et disparaît.
- Le petit carré reste, entouré d'une bande saumon.
- Cette bande couvre une partie de chaque grand carré : c'est l'entaille.

Les deux autres parties de la bande sont sur le fond saumon, où elles ne se voient pas.

### 7. Deux coins arrondis

`round 0 53q` donne deux rayons. Le premier, 0, est pour les coins en haut à gauche et en bas à droite. Le second, 53q, soit 50,08px, est pour les coins en haut à droite et en bas à gauche. Ce sont les deux coins qui entrent dans les grands carrés.

Sur la cible, les bords de l'entaille sont à 140, 260, 90 et 210, et le rayon qui colle le mieux est de 50px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les ombres sont écrites une seule fois, pour deux boîtes. body n'a besoin que de ses marges et de sa découpe.
- L'ombre intérieure coûte moins cher qu'un fond. Avec `background:#fffbda` et la couleur réécrite dans la copie, `25vw -60px#fffbda`, la même image prend 146 caractères.
- Le crème est écrit une seule fois, dans `color`. Avec `#fffbda` dans chacune des deux ombres à la place, la même image prend 146 caractères.
- `fffbda` n'a pas de `#` : le mode quirks l'accepte dans `color`. Avec le `#`, la même image prend 146 caractères.
- Avec `1in` au lieu de `2in` (145 caractères aussi), le trou ne se décale que de 96px. Il laisse une bande blanche dans html, et 720 pixels changent.
- `30%` économise l'espace qui suit. Avec `120 190`, la même image prend 146 caractères.
- `25vw` prend un caractère de moins que `100px` : avec `100px`, la même image prend 146 caractères.
- `-32q` prend un caractère de moins que `-30px`. Avec `-30px` (146 caractères), 493 pixels changent, de 55 niveaux sur 255 au plus : les bords de la découpe bougent de 0,24px.
- `53q` prend un caractère de moins que `50px`. Avec `50px` (146 caractères), 89 pixels changent, de 10 niveaux au plus.
- Deux valeurs suffisent pour les quatre coins. Sans `round 0 53q` (133 caractères), les entailles ont des angles vifs, et 1 348 pixels changent.
- Le signe moins remplace un espace dans `0-20`. Avec l'espace, la même image prend 146 caractères.
- Les règles sont imbriquées. Avec `}*>*{` pour body, la même image prend 147 caractères. Avec `}body{`, elle en prend 148.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 156 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, et ses couleurs sont légèrement décalées : son saumon est `rgb(226 143 101)` au lieu de `rgb(227 143 102)`. Dans mon Chrome (version 159 au moment d'écrire), tous les pixels diffèrent donc de la cible, la plupart d'un seul niveau. 267 pixels diffèrent de plus de 20 niveaux, 74 au plus. Avec `-30px` et `50px` dans la découpe, il y en a 112.

La page ne doit pas avoir de doctype. Avec un doctype, la couleur crème et les marges sont ignorées, et tout le canevas est saumon. Le juge de CSS Battle donne 100 % au code officiel.
