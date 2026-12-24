---
title: "13em pour la page, 13em pour les paupières : un visage en 175 caractères"
ref: 2025-11-08
permalink: /fr/2025/11/08/13em-pour-la-page-13em-pour-les-paupieres/
description: "Comment une seule liste de trois ombres, deux tailles de police et un miroir dessinent la cible CSS Battle du 8 novembre 2025."
target: /assets/targets/2025-11-08.png
target_url: https://cssbattle.dev/play/2qWE0ANpQnAkjdd2lht5
colors: ["#ffe5ac", "#313131"]
player: gunnar
chars: 175
score: 675.45
match: 100
code: |
   <style>*{color:FFE5AC;border-radius:9in;margin:85 35%165;box-shadow:0 5pc#313131,-11q 9q,0 0 0 13em;*{background:#222e;margin:20 8%0 80;-webkit-box-reflect:left 40px;font:5%'
---

La cible du 8 novembre montre un visage gris foncé sur un fond jaune pâle : deux yeux ronds sous des paupières en arc, un nez au milieu, et une grande bouche en pilule. Gunnar Bittersmann peint le canevas en sombre, puis le couvre d'une ombre jaune. La même liste de trois ombres sert deux fois. `13em` fait 208px sur html, assez pour toute la page, et 10,4px sur body, juste assez pour les paupières.

Le code commence par un caractère qu'on ne voit pas : un espace insécable (U+00A0). Il compte dans les 175 caractères, et l'étape 7 montre à quoi il sert. Activez **Couleurs pédagogiques** pour distinguer les trois ombres, et **Canevas seul** pour voir le visage en plus grand.

{% include animations/2025-11-08.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<style>                      /* un vrai espace insécable : 1 caractère */
* {                                /* html, et body aussi */
  color: FFE5AC;                   /* le jaune des ombres */
  border-radius: 9in;              /* des bouts bien ronds */
  margin: 85 35% 165;              /* html : 120 × 50px */
  box-shadow:
    0 5pc #313131,                 /* la bouche */
    -11q 9q,                       /* la retouche près du nez */
    0 0 0 13em;                    /* la page, puis la paupière */
  * {                              /* body */
    background: #222e;             /* le canevas sombre */
    margin: 20 8% 0 80;            /* l'œil droit : 30,4 × 30px */
    -webkit-box-reflect: left 40px;  /* l'œil gauche */
    font: 5% ''                    /* un em minuscule : 0,8px */
```

La dernière apostrophe n'est jamais refermée. La fin du code la ferme, la police a donc un nom vide.

## Comment ça marche

### 1. Un canevas sombre

Il n'y a pas de doctype, la page est donc en mode quirks : une marge sans unité est lue en px, et html remplit la hauteur de la fenêtre, moins ses marges. `35%` fait 140px sur 400. html fait donc 400 − 2 × 140 = 120px de large et 300 − 85 − 165 = 50px de haut. `9in` fait 864px, bien plus que nécessaire : les bouts sont des demi-cercles de 25px de rayon.

html n'a pas de fond. Dans ce cas, le fond de body va sur tout le canevas. body ne le peint pas une seconde fois.

`#222e` est la forme courte de `#222222ee` : un gris opaque à 93,3 %. Sur le blanc de la page, il donne 0,933 × 34 + 0,067 × 255 = 48,7, soit 49 sur chaque canal. C'est `#313131`, le gris foncé de la cible.

### 2. Une ombre grande comme la page

`0 0 0 13em` n'a ni décalage ni flou, seulement un étalement. La taille de police de html est 16px, l'ombre grandit donc de 13 × 16 = 208px de chaque côté. Elle va de x = -68 à 468 et de y = -123 à 343. Ses coins sont ronds, mais ils restent hors du canevas.

L'ombre n'a pas de couleur à elle, elle prend donc celle du texte, `FFE5AC`. En mode quirks, `color` accepte une couleur hexadécimale sans son `#`.

Une ombre n'est jamais peinte sous sa propre boîte. La pilule de 120 × 50px reste donc ouverte, et le canevas sombre se voit à travers. C'est le haut du visage.

### 3. La bouche

`0 5pc#313131` est une copie de la pilule, 5 × 16 = 80px plus bas. Elle est la première de la liste, elle est donc peinte par-dessus le jaune. La bouche va de y = 165 à 215.

`-11q 9q` est une autre copie, 10,39px plus à gauche et 8,50px plus bas (`q` est un quart de millimètre, 0,945px). Sur html, elle est jaune sur jaune, je ne la vois donc pas.

### 4. Un œil et sa paupière

Le second `*` est dans le premier : il vise body. body garde la couleur, l'arrondi et les trois ombres.

Ses marges se prennent à l'intérieur de html. `8%` se calcule sur 120px et fait 9,6px. body fait 120 − 80 − 9,6 = 30,4px de large et 50 − 20 = 30px de haut, à x = 220 et y = 105. Avec ses bouts ronds, c'est presque un cercle.

`font:5%'` met la taille de police à 5 % de 16px. Dans mon Chrome, `1em` vaut maintenant 0,8px pour les ombres de body. `13em` ne fait plus 208px mais 13 × 0,8 = 10,4px : un anneau jaune autour de l'œil.

L'anneau couvre une partie de la pilule sombre. Ce qui reste au-dessus forme le sourcil en arc. L'œil est le trou de l'anneau, et là encore, je vois le canevas sombre.

### 5. Une retouche près du nez

L'anneau est rond, il laisserait donc un coin sombre sous lui, du côté du nez. La deuxième ombre de body couvre ce coin : c'est une copie de l'œil, 10,39px plus à gauche et 8,50px plus bas. Son bord gauche est à 220 − 10,39 = 209,61, et la cible a le bord du nez à 210.

La première ombre de body est un disque sombre, 80px sous l'œil. Il tombe dans la bouche, qui a la même couleur.

### 6. Le miroir

`-webkit-box-reflect:left 40px` dessine à gauche de body une copie retournée, avec ses trois ombres. Les 40px se comptent depuis la boîte de body, pas depuis ses ombres. La copie s'arrête à 220 − 40 = 180, et son autre bord est à 149,6. L'axe est à x = 200, le centre du canevas.

Sur la cible, je mesure :

| | x | y | dessiné par |
| --- | --- | --- | --- |
| haut du visage | 140 à 260 | 85 à 135 | le trou dans l'ombre de html |
| œil droit | 220 à 250 | 105 à 135 | le trou dans l'ombre de body |
| œil gauche | 150 à 180 | 105 à 135 | le reflet |
| nez | 190 à 210 | jusqu'à 135 | ce que laissent les anneaux et les retouches |
| bouche | 140 à 260 | 165 à 215 | la première ombre de html |

### 7. Le caractère invisible

Pour l'analyseur HTML, un espace insécable n'est pas un blanc. Il ouvre body, et la balise style se retrouve elle aussi dans body. L'espace crée une ligne de texte, de 8px de haut dans mon Chrome, où il n'y a rien à voir.

Sans lui, la balise style va dans head et body est vide. body garde sa place et sa taille, mais html passe à 70px de haut dans mon Chrome. C'est 20px de trop, la marge du haut de body. Avec une marge du haut de 10, je mesure 10px de trop.

Le trou descend alors jusqu'à y = 155, et il y a du sombre sous les yeux. La bouche va de y = 165 à 235.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change par rapport à mon rendu du code officiel.

- L'espace insécable coûte un caractère. Sans lui (174 caractères), 4 506 pixels changent. Un espace simple (175 caractères) est ignoré par l'analyseur, et les mêmes 4 506 pixels changent.
- `font:5%'` permet à body de réutiliser les ombres de html. Sans cette déclaration (166 caractères), la troisième ombre de body et son reflet sont grands comme la page : ils couvrent le visage, il ne reste qu'un disque sombre, et 9 081 pixels changent. Avec une seconde liste pour body, `box-shadow:-11q 9q,0 0 0 11q`, et sans `-11q 9q` sur html, le code prend 187 caractères, et 219 pixels changent.
- L'apostrophe est nécessaire : `font` veut un nom de police. Avec `font:5%` seul (174 caractères), la déclaration est invalide, et l'image est celle sans `font`. Avec `font-size:5%`, la même image prend 179 caractères.
- `13em` doit convenir aux deux boîtes. Avec `9em` (174 caractères), le jaune de html est trop petit pour le canevas et l'anneau ne fait que 7,2px : 12 506 pixels changent.
- `#222e` a deux caractères de moins que `#313131`, qui donne la même image en 177 caractères. `#222` (174 caractères) est trop sombre : 3 803 pixels changent.
- Le fond est dans la règle intérieure. Dans l'autre (175 caractères aussi), html donne son fond au canevas, mais body peint aussi le sien : les yeux deviennent `#232323`, et 1 500 pixels changent.
- Le miroir économise un second œil. Sans lui (145 caractères), l'œil gauche manque, et 1 334 pixels changent.
- La retouche coûte 8 caractères. Sans `,-11q 9q` (167 caractères), le nez s'élargit en bas, et 254 pixels changent.
- Les deux ombres jaunes partagent la couleur du texte. Avec `#FFE5AC` écrit dans chacune, et sans `color`, la même image prend 176 caractères.
- `FFE5AC` économise le `#`. Avec lui, la même image prend 176 caractères.
- `35%165` et `8%0` n'ont pas besoin d'espace après le `%`. Avec `140 165` ou `10 0`, la même image prend 176 caractères à chaque fois.
- `5pc` a un caractère de moins que `80px`, et `9in` un de moins que `25px` : 176 caractères à chaque fois pour la même image.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 177 caractères.
- Rien n'est refermé à la fin. Avec `'}}</style>` en plus, la même image prend 186 caractères.

## Si vous l'essayez chez vous

Copiez aussi le premier caractère. S'il se perd, ou si un espace simple le remplace, html fait 70px de haut.

Dans mon Chrome (version 159 au moment d'écrire), 931 pixels diffèrent de la cible. 236 d'entre eux diffèrent d'un seul niveau sur 255. 78 diffèrent de plus de 100 niveaux, jusqu'à 179, et ils sont tous sur les bords des formes.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur sont ignorées, et 118 602 pixels changent. Avec les `px` et le `#` en plus, 5 604 pixels changent encore : html et body ne remplissent plus la hauteur, et font 28px et 8px de haut. Avec aussi `height:50px` sur html et `height:30px` sur body, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
