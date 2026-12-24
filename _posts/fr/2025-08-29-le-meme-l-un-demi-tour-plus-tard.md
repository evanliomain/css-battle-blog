---
title: "Le même L, un demi-tour plus tard : un cadre et deux barres en 109 caractères"
ref: 2025-08-29
permalink: /fr/2025/08/29/le-meme-l-un-demi-tour-plus-tard/
description: "Comment html et body, au même endroit, dessinent la cible CSS Battle du 29 août 2025 avec les deux mêmes ombres, retournées une fois par scale:-1."
target: /assets/targets/2025-08-29.png
target_url: https://cssbattle.dev/play/VZPXcTouLP7bfcYAPFGa
colors: ["#7c7565", "#f1e1be"]
player: ludvig
chars: 109
score: 741.54
match: 100
code: |
  <STYLE>*{color:F1E1BE;margin:30 70;box-shadow:138q -15em,inset 90q 79q;*{background:#7C7565;margin:0;scale:-1
---

La cible du 29 août montre un cadre crème autour d'un carré, sur un fond gris-brun. Une barre crème part du cadre en haut à droite, et une autre en bas à gauche. Après un demi-tour, l'image est la même. Ludvig place html et body au même endroit, avec les deux mêmes ombres. L'une fait une barre, l'autre fait un L. `scale:-1` retourne body, et son L ferme le cadre.

Activez **Couleurs pédagogiques** pour voir quelles ombres viennent de html et lesquelles viennent de body, et **Vue large** pour voir les barres en dehors du canevas : ce sont de grands rectangles.

{% include animations/2025-08-29.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {                      /* html, et body aussi */
  color: F1E1BE;         /* la couleur des ombres */
  margin: 30 70;         /* html : 260 × 240px */
  box-shadow:
    138q -15em,          /* dehors : une barre en haut à droite */
    inset 90q 79q;       /* dedans : un L à l'envers */
  * {                    /* body */
    background: #7C7565; /* va sur le canevas */
    margin: 0;           /* la même boîte que html */
    scale: -1            /* un demi-tour, avec ses ombres */
```

## Comment ça marche

### 1. Deux boîtes au même endroit

Il n'y a pas de doctype, la page est donc en mode quirks. Une marge sans unité est lue en px, et html remplit la hauteur de la fenêtre, moins ses marges. html fait 400 − 2 × 70 = 260px de large et 300 − 2 × 30 = 240px de haut.

Le second `*` est dans le premier : il vise ce qui est à l'intérieur de html, donc body. Il vise aussi head et style, mais ils ne sont pas affichés. Avec `margin:0`, body remplit html. Je mesure la même boîte pour les deux : de x = 70 à x = 330, et de y = 30 à y = 270.

### 2. Le fond va sur le canevas

html n'a pas de fond, celui de body va donc sur tout le canevas. body ne le peint pas une seconde fois dans sa propre boîte. C'est important ici : body est par-dessus html, et son fond cacherait l'ombre intérieure de html. J'ai vérifié en donnant un fond vert à html : le canevas devient vert, et body couvre alors cette ombre avec son gris-brun.

### 3. L'ombre à l'extérieur

Les ombres n'ont pas de couleur, elles prennent donc celle du texte, `F1E1BE`. En mode quirks, `color` accepte une couleur hexadécimale sans son `#`. Il n'y a pas de flou.

`138q` fait 130,39px (un `q` est un quart de millimètre) et `-15em` fait -240px, avec une police de 16px. La première ombre est donc une copie de html, 130,39px plus à droite et 240px plus haut.

240px, c'est aussi la hauteur de html. Le bas de l'ombre est à 270 − 240 = 30, juste là où la boîte commence. Seuls ses 30 derniers pixels sont sur le canevas, de x = 200,39 jusqu'au bord droit : c'est la barre.

### 4. L'ombre à l'intérieur

Avec `inset`, l'ombre est peinte à l'intérieur de la boîte. Elle remplit tout, sauf un trou aussi grand que la boîte. Le trou se déplace de `90q 79q` : 85,04px vers la droite et 74,65px vers le bas.

Il reste une bande de 85,04px à gauche et une de 74,65px en haut : un L à l'envers.

### 5. Un demi-tour

body a la même boîte et les mêmes ombres. Sans `scale`, il couvrirait donc html exactement. `scale:-1` le retourne de gauche à droite et de haut en bas. C'est un demi-tour autour de son centre, (200 ; 150), qui est aussi le centre du canevas.

La boîte reste au même endroit, mais les ombres changent de côté :

| ombre | html | body |
| --- | --- | --- |
| à l'extérieur | barre en haut à droite | barre en bas à gauche |
| à l'intérieur | L à gauche et en haut | L à droite et en bas |

Les deux L se recouvrent dans deux coins, en haut à droite et en bas à gauche. body est peint après html, mais la couleur est la même, et rien ne se voit. Ensemble, ils font un cadre fermé. Au centre, aucune des deux boîtes ne peint quoi que ce soit, et on voit le canevas.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| cadre | 70 à 330 | 30 à 270 | 260 × 240px |
| carré au centre | 155 à 245 | 105 à 195 | 90 × 90px |
| barre, en haut à droite | 200 à 400 | 0 à 30 | 200 × 30px |
| barre, en bas à gauche | 0 à 200 | 270 à 300 | 200 × 30px |

Dans le code, le carré fait 260 − 2 × 85,04 = 89,92px de large et 240 − 2 × 74,65 = 90,7px de haut.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change par rapport à mon rendu du code officiel.

- `scale:-1` évite une seconde liste d'ombres. Avec `box-shadow:-138q 15em,inset -90q -79q` à sa place, le code prend 138 caractères, et 195 pixels changent d'un seul niveau sur 255.
- Une seule boîte peut porter les quatre ombres. `&{background:#7C7565;color:F1E1BE;margin:30 70;box-shadow:138q -15em,-138q 15em,inset 90q 79q,inset -90q -79q` après le `<STYLE>` prend 116 caractères en tout, et les mêmes 195 pixels changent d'un seul niveau. Avec deux boîtes, c'est 7 caractères de moins.
- Sans `scale:-1` (100 caractères), body couvre html exactement, et il manque la moitié du dessin : 27 234 pixels changent.
- `scale:-1` est plus court que `rotate:180deg`, qui donne la même image en 114 caractères.
- Le fond doit être dans la règle intérieure. Dans l'autre (109 caractères aussi), html a son propre fond, et body peint le sien par-dessus le L de html : 21 041 pixels changent.
- `margin:0` est nécessaire. Sans lui (100 caractères), body reprend les marges `30 70`. Il ne fait plus que 120 × 180px à l'intérieur de html, et 28 009 pixels changent.
- Les deux ombres partagent la couleur du texte. Avec `#F1E1BE` écrit dans chacune, et sans `color`, la même image prend 110 caractères.
- `F1E1BE` économise le `#`. Avec lui, la même image prend 110 caractères. Le fond garde le sien : avec `7C7565` (108 caractères), il n'est pas valide, et le canevas est blanc.
- `-15em` prend un caractère de moins que `-240px`, qui donne la même image en 110 caractères.
- `q` prend un caractère de moins que `px`. Avec `130px`, `85px` et `75px`, le code prend 112 caractères. Les bords tombent alors sur des pixels entiers, et 494 pixels changent.
- Les marges n'ont pas d'unité. Avec `30px 70px`, la même image prend 113 caractères.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 111 caractères.
- Rien n'est refermé à la fin. Avec `}}</style>` en plus, la même image prend 119 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont un peu décalées : le crème est `#f1e1bf` au lieu de `#f1e1be`. Dans mon Chrome (version 159 au moment d'écrire), 71 696 pixels diffèrent donc, mais la plupart d'un seul niveau sur 255. 499 pixels ont plus de 10 niveaux d'écart.

Une partie vient des bords en `q`, qui ne tombent pas sur des pixels entiers. Avec les valeurs en px ci-dessus, 183 pixels ont encore plus de 10 niveaux d'écart.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur sont ignorées, html fait 0px de haut, et il n'y a plus aucune forme : 66 480 pixels changent. Ajouter les `px` et le `#` ne suffit pas, car html fait toujours 0px de haut. Avec aussi `height:240px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
