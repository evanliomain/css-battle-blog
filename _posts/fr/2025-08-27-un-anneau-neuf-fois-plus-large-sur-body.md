---
title: "Un anneau neuf fois plus large sur body : un anneau rouge à un coin carré en 133 caractères"
ref: 2025-08-27
permalink: /fr/2025/08/27/un-anneau-neuf-fois-plus-large-sur-body/
description: "Comment un dégradé, une bordure et une police qui grandit de html à body dessinent l'anneau rouge coupé de la cible CSS Battle du 27 août 2025."
target: /assets/targets/2025-08-27.png
target_url: https://cssbattle.dev/play/Ybm5yqlaYrriKz9LOImm
colors: ["#3f4869", "#e25c57"]
player: jrojko
chars: 133
score: 712.6
match: 100
code: |
  <style>*{margin:30 55 60 95;background:radial-gradient(1q,#3F4869 40px,0,#E25C57.97ch,#3F4869)fixed;border:solid 11q#3F4869;font:9em'
---

La cible du 27 août montre un anneau rouge sur un fond bleu ardoise. Son quart en haut à droite est remplacé par un bloc au coin carré. Une fente verticale et une fente horizontale séparent ce bloc de l'anneau. Juraj Rojko écrit une seule règle pour html et body. Le rayon de l'anneau dépend de la taille de police, et la police de body est neuf fois plus grande. html montre donc un anneau, et body, une petite boîte, se remplit de rouge.

Les **Couleurs pédagogiques** permettent de distinguer html, body et leurs bordures.

{% include animations/2025-08-27.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                        /* html et body */
  margin: 30 55 60 95;     /* haut, droite, bas, gauche, en px */
  background: radial-gradient(
    1q,                    /* un cercle de moins de 1px de rayon */
    #3F4869 40px,          /* le trou bleu */
    0,                     /* un repère de couleur : pas de fondu */
    #E25C57.97ch,          /* 69,84px sur html, 628,56px sur body */
    #3F4869                /* du bleu à nouveau, d'un coup */
  ) fixed;                 /* centré sur la fenêtre */
  border: solid 11q#3F4869; /* 10px, les fentes */
  font: 9em'               /* 144px, puis 1296px */
```

## Comment ça marche

### 1. Deux boîtes, une règle

Il n'y a pas de HTML en dehors de la balise `<style>`. Le navigateur ajoute html, head et body. `*` les vise tous, mais head et style ne sont pas affichés. Il reste deux boîtes :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 95 à 345 | 30 à 240 | 250 × 210px |
| body | 200 à 280 | 70 à 170 | 80 × 100px |
| body, à l'intérieur de sa bordure | 210 à 270 | 80 à 160 | 60 × 80px |

La page n'a pas de doctype, elle est donc en mode quirks : les marges sans unité comptent en pixels, et les deux boîtes remplissent la hauteur disponible, moins leurs marges. html fait 400 − 55 − 95 = 250px de large et 300 − 30 − 60 = 210px de haut. Sa bordure de 10px laisse 230 × 190px à l'intérieur. Les mêmes marges, appliquées encore une fois, donnent à body 230 − 55 − 95 = 80px sur 190 − 30 − 60 = 100px.

### 2. Un dégradé qui dessine un anneau net

`1q` fait un quart de millimètre, soit 0,945px. Une seule longueur veut dire un cercle. Cette taille minuscule ne change rien pour le bleu et le rouge, qui ont leur propre position en `px` et en `ch`. Elle ne compte que pour la dernière couleur, qui n'a pas de position. Elle devrait tomber à 0,945px, mais une couleur ne peut pas venir avant la précédente. Elle se cale donc à la fin du rouge, et le rouge s'arrête net.

### 3. Le 0 tout seul

Entre deux couleurs, une longueur seule est un *repère de couleur* (*color hint*) : elle dit où se trouve le milieu du passage. Sans elle, ce milieu est à mi-chemin, et le bleu devient rouge peu à peu. Ici, le repère est à 0. Il ne peut pas venir avant les 40px du bleu, il se cale donc aussi à 40px. Tout le passage se fait là : du bleu jusqu'à 40px, du rouge juste après.

### 4. Le même centre pour les deux

Avec `fixed`, le dégradé est centré sur la fenêtre, en (200 ; 150), et pas sur la boîte. Le milieu de html est en (220 ; 135), celui de body en (240 ; 120), mais cela ne change rien : les deux dégradés ont le même centre.

Le fond de html va à tout le canevas. Celui de body reste dans sa boîte.

### 5. La police fait le bloc

`ch` est la largeur d'un 0. Dans mon Chrome, cela fait ici la moitié de la taille de police. `9em` veut dire neuf fois la taille de police du parent, et cela s'applique aux deux niveaux :

| | taille de police | 1ch | .97ch |
| --- | --- | --- | --- |
| html | 9 × 16 = 144px | 72px | 69,84px |
| body | 9 × 144 = 1296px | 648px | 628,56px |

Sur html, le rouge va de 40px à 69,84px : un anneau. Sur body, il va de 40px à 628,56px, bien au-delà de sa boîte. body est donc rouge partout, sauf dans le trou de 40px, qui ne dépend pas de la police. C'est pour cela que le coin intérieur du bloc suit le trou de l'anneau.

body est peint par-dessus html, et son fond est opaque. Il cache la partie de l'anneau qui se trouve derrière.

### 6. Les bordures font les fentes

`11q` fait 10,39px, et Chrome arrondit la bordure à 10px. Elle a la couleur du canevas. Sur body, la bordure gauche cache l'anneau de x = 200 à 210, et celle du bas de y = 160 à 170. Ce sont les deux fentes. Les bordures du haut et de droite de body tombent sur du bleu, comme toute la bordure de html. Celle-ci sert seulement à pousser body de 10px.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| anneau, extérieur | à partir de 130 | 80 à 220 |
| trou de l'anneau | 160 à 240 | 110 à 190 |
| bloc | 210 à 270 | 80 à 160 |
| fente verticale | 200 à 210 | à partir de 80 |
| fente horizontale | jusqu'à 270 | 160 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle dessine les deux formes. Avec `9pc` à la place de `9em` (133 caractères aussi), la police fait 144px sur les deux boîtes. body ne montre alors que son quart d'anneau, et 1 067 pixels changent : la partie du bloc qui dépasse de l'anneau.
- Une variable permet aussi d'avoir deux rayons : `var(--a,70px)` dans le dégradé, plus de `font`, et `}&>*{--a:3in` à la fin. Cela prend 144 caractères, et 34 pixels changent, car 70px ne fait pas tout à fait 69,84px.
- Le repère coûte deux caractères, `0,`. Sans lui (131 caractères), les deux fondus reviennent et 10 738 pixels changent. Avec deux positions pour le rouge, `#E25C57 0 .97ch`, la même image prend 134 caractères.
- `1q` a deux rôles : il donne un cercle, et il arrête le rouge. Avec `circle`, la dernière couleur a besoin d'un `0` pour arrêter le rouge, et la même image prend 139 caractères.
- `fixed` prend cinq caractères. Sans lui (128 caractères), chaque dégradé se centre dans sa propre boîte, l'anneau de html se répète sur le canevas, et 22 332 pixels changent.
- `.97ch` commence par un point, il n'y a donc pas besoin d'espace après `#E25C57`. `1ch` en demande un, et ne gagne qu'un caractère (132). L'anneau a alors un rayon de 72px, et 677 pixels changent.
- `font` a besoin d'un nom de police. L'apostrophe ouvre un nom vide qui n'est jamais fermé : un seul caractère suffit. Sans elle (132 caractères), la déclaration n'est pas valide, la police reste à 16px, `.97ch` est bien en dessous de 40px, et tout le rouge disparaît. Avec `font-size:9em`, la même image prend 137 caractères.
- `11q` prend un caractère de moins que `10px`, qui donne la même image en 134 caractères. Il n'y a pas non plus d'espace avant le `#` : avec un espace, 134 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 141 caractères.
- Rien n'est fermé à la fin. Avec `'}</style>` en plus, la même image prend 143 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 290 pixels diffèrent de la cible. Ils sont tous sur les bords des deux cercles, à moins de 1px de la courbe. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées : le bloc et les fentes disparaissent, il reste un anneau entier, et 1 681 pixels changent. Ajouter `px` ne suffit pas : body ne fait que 20px de haut, juste ses deux bordures, et 2 328 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
