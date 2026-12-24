---
title: "La deuxième bordure perd son haut : un dôme et deux demi-arches en 132 caractères"
ref: 2025-08-15
permalink: /fr/2025/08/15/la-deuxieme-bordure-perd-son-haut/
description: "Comment une seule règle de bordure sur html et body, et une police à 50 % avec une hauteur de ligne de 0, dessinent le dôme et les deux demi-arches de la cible CSS Battle du 15 août 2025."
target: /assets/targets/2025-08-15.png
target_url: https://cssbattle.dev/play/ruupegQJjmffoyuMpSMs
colors: ["#ffeff3", "#4e78fe"]
player: selenit
chars: 132
score: 713.68
match: 100
code: |
  <style>&{background:#F141;zoom:1.25;margin:56 16}*{border:solid#36FD;border-radius:5em 5em 0 0;border-width:1.33lh 5em;*{font:50%/0'
---

La cible du 15 août montre un dôme bleu, large et bas, sur un fond rose très pâle. Il est percé d'une fenêtre rectangulaire, qui contient deux demi-arches bleues, dos à dos, avec un espace entre elles. Ilya Streltsyn donne la même bordure à html et à body. Ensuite, une seule règle de police sur body divise par deux les côtés de sa bordure, et en retire le haut et le bas.

Les **Couleurs pédagogiques** permettent de distinguer la bordure de html de celle de body.

{% include animations/2025-08-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                                /* html */
  background: #F141;               /* rose translucide : tout le canevas */
  zoom: 1.25;                      /* pour html et tout ce qu'il contient */
  margin: 56 16                    /* 70px et 20px une fois zoomés */
}
* {                                /* html et body */
  border: solid#36FD;              /* bleu translucide */
  border-radius: 5em 5em 0 0;      /* html : 100px, body : 50px */
  border-width: 1.33lh 5em;        /* html : 30px et 100px, body : 0 et 50px */
  * {                              /* body */
    font: 50%/0'                   /* deux fois plus petit, hauteur de ligne 0 */
```

## Comment ça marche

### 1. Deux boîtes, un zoom

La page a deux boîtes visibles : html, et body à l'intérieur. En dehors de toute autre règle, `&` vise html. `*` vise les deux. `*{…*{…}}` vise les éléments contenus dans un autre : ici, body.

`zoom:1.25` sur html multiplie ses longueurs par 1,25, marges et bordures comprises, et celles de body aussi. Les marges de html deviennent 56 × 1,25 = 70px et 16 × 1,25 = 20px. La largeur est de 400 − 2 × 20 = 360px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 70 = 160px. body remplit html de la même façon.

Le code ne donne pas de marge à body. Il garde celle du navigateur, 8px, et le zoom en fait 10px. C'est l'écart entre la fenêtre et les demi-arches.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 20 à 380 | 70 à 230 | 360 × 160px |
| intérieur de html | 120 à 280 | 100 à 200 | 160 × 100px |
| body | 130 à 270 | 110 à 190 | 140 × 80px |
| intérieur de body | 180 à 220 | 110 à 190 | 40 × 80px |

### 2. html fait le dôme

Sur html, le texte fait 16px. `5em` vaut 5 × 16 × 1,25 = 100px : ce sont les deux côtés. `lh` est la hauteur d'une ligne. Dans mon Chrome, une ligne de html fait 23px de haut avec le zoom, donc `1.33lh` vaut 30,59px, et Chrome dessine une bordure de 30px.

La bordure est le dôme, et l'intérieur de html est la fenêtre.

### 3. Rond dehors, à angle droit dedans

`5em 5em 0 0` arrondit les deux coins du haut, avec un rayon de 100px. Le rayon intérieur est celui de l'extérieur moins la bordure. Sur les côtés, 100 − 100 = 0. Avec un rayon de 0 dans une direction, un coin est à angle droit. La fenêtre a donc quatre angles droits.

### 4. body prend les mêmes règles, deux fois plus petites

`font:50%/0'` règle trois choses sur body : une taille de texte de 50 %, une hauteur de ligne de 0, et une police au nom vide.

- Le texte fait 8px. `5em` vaut maintenant 5 × 8 × 1,25 = 50px, pour les côtés et pour les rayons.
- La hauteur de ligne est de 0. `1.33lh` vaut 1,33 × 0 = 0 : plus de bordure en haut ni en bas.

Il reste deux côtés de 50 × 80px, avec 140 − 2 × 50 = 40px entre eux. Chacun a un seul coin arrondi, en haut, vers l'extérieur. Là aussi, le rayon intérieur est de 50 − 50 = 0.

Sans cette règle de police, body a la même bordure que html. Il fait 200px de large, dépasse de la fenêtre à droite, et couvre une partie du dôme.

### 5. Deux couleurs translucides

`#F141` est le raccourci de `#FF114411`. La dernière paire est l'opacité : 17/255, soit 1/15. Sur la page blanche, cela donne un rose très pâle, `#ffeff3` dans mon rendu. Le fond de html va à tout le canevas.

`#36FD` est le raccourci de `#3366FFDD` : 221/255, soit 13/15. Sur le rose, cela donne `#4e78fe` dans mon rendu. Les deux bordures sont à 10px l'une de l'autre. Elles ne se superposent donc jamais, et il n'y a qu'un bleu.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est écrite une fois pour deux boîtes. La seule différence tient dans `font:50%/0'`. Sans cette dernière règle (118 caractères), 14 145 pixels changent.
- `lh` permet au même `font` de retirer les bordures du haut et du bas. Avec `border-width:24 5em` et `*{border-block:0;font:50%'`, la même image prend 141 caractères.
- Sans le `/0` (130 caractères), body garde une bordure de 17px en haut et en bas, et 1 494 pixels changent.
- `font` règle la taille et la hauteur de ligne d'un coup. Avec `font-size:50%;line-height:0`, la même image prend 148 caractères.
- Le `'` est là parce que `font` a besoin d'un nom de police. Un guillemet ouvert est un nom vide. Sans lui (131 caractères), Chrome ignore la déclaration, et 14 145 pixels changent. Avec un nom, `font:50%/0 a`, la même image prend 133 caractères.
- `zoom:1.25;` coûte 10 caractères, mais il fait passer la marge de body de 8 à 10px, et `5em` vaut alors 100px. Sans lui, il faut un `margin:10` sur body, et `5em` devient `6.25em`. Avec `margin:70 20` et `1.7lh`, la même image prend 140 caractères.
- Les deux décimales de `1.33lh` comptent. Avec `1.3lh` (131 caractères), les barres de html font 29px d'épaisseur, et 702 pixels changent. Avec `1.4lh` (131 caractères), elles font 32px, et 1 222 pixels changent.
- Les deux zéros du rayon gardent les coins du bas à angle droit. Avec `border-radius:5em` (124 caractères), 6 025 pixels changent.
- Chaque couleur translucide prend 5 caractères, contre 7 pour une couleur opaque. Avec `#FFEFF2` et `#4F77FF`, les couleurs de la cible, le code prend 136 caractères. Aucun pixel ne bouge de plus de 2 niveaux.
- La règle de body est imbriquée dans celle de `*`. Avec `}body{` à la place de `;*{`, la même image prend 135 caractères. Avec `html` à la place de `&`, elle en prend 135 aussi.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 136 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 143 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les aplats sont à un niveau de la cible : `#ffeff3` au lieu de `#ffeff2`, et `#4e78fe` au lieu de `#4f77ff`. Cela ne se voit pas.

528 pixels diffèrent de plus de 2 niveaux. Ils sont tous sur les bords des coins arrondis, à moins de 1px de la courbe. Les couleurs n'y sont pour rien : avec les deux couleurs de la cible dans le code, 524 pixels diffèrent encore de plus de 2 niveaux.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 68 482 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 70px de haut, et 49 306 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
