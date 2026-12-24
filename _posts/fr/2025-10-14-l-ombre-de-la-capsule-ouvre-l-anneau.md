---
title: "L'ombre de la capsule ouvre l'anneau : un micro en 145 caractères"
ref: 2025-10-14
permalink: /fr/2025/10/14/l-ombre-de-la-capsule-ouvre-l-anneau/
description: "Comment html et body partagent les trois mêmes ombres et dessinent le micro de la cible CSS Battle du 14 octobre 2025."
target: /assets/targets/2025-10-14.png
target_url: https://cssbattle.dev/play/pk2LcVhnft5kikcKxebc
colors: ["#e8ad6d", "#3b240c"]
player: selenit
chars: 145
score: 700.43
match: 100
code: |
  <style>*{margin:15 30%85;border-radius:1in;color:3B240C;box-shadow:inset 0 0 0 32q,0 90q 0-69q,0-4in 0 385q#E8AD6D;*{margin:50;background:#E8AD6D
---

La cible du 14 octobre montre un micro brun foncé sur un fond orange sable : une capsule verticale, un arc épais en U qui la tient, et un petit pied au bout arrondi. Ilya Streltsyn donne les trois mêmes ombres à html et à body. Sur html, la première dessine un anneau entier, et la deuxième le pied. Sur body, la première remplit la capsule, et la troisième, énorme et de la couleur du fond, cache le haut de l'anneau. L'anneau devient un U.

Les **Couleurs pédagogiques** permettent de distinguer les ombres, et la **Vue large** montre les plus grandes qui dépassent du canevas.

{% include animations/2025-10-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 15 30%85;             /* html : 160 × 200px */
  border-radius: 1in;           /* 96px, réduit à 80px, puis à 30px */
  color: 3B240C;                /* les deux premières ombres */
  box-shadow:
    inset 0 0 0 32q,            /* html : l'anneau. body : la capsule */
    0 90q 0-69q,                /* html : le pied. body : rien */
    0-4in 0 385q#E8AD6D;        /* body : cache le haut de l'anneau */
  * {                           /* body */
    margin: 50;                 /* 60 × 100px, dans html */
    background: #E8AD6D         /* va à tout le canevas */
```

## Comment ça marche

### 1. Deux boîtes, l'une dans l'autre

`*` vise html et body : les deux reçoivent donc le rayon, la couleur et les ombres. Le `*` imbriqué vise ce qui est dans html : body y reçoit sa propre marge.

Les marges gauche et droite de html font 30 % de 400, donc 120px chacune. Il reste 400 − 2 × 120 = 160px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 15 − 85 = 200px. body remplit html de la même façon, moins 50px de chaque côté.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 120 à 280 | 15 à 215 | 160 × 200px |
| body | 170 à 230 | 65 à 165 | 60 × 100px |

### 2. Un rayon, deux tailles

`1in` fait 96px. Deux coins du même côté demanderaient 192px. C'est trop pour les deux boîtes : le navigateur réduit donc les coins jusqu'à ce que deux d'entre eux tiennent dans la largeur. Cela donne 80px sur html, et 30px sur body.

Les deux boîtes sont maintenant des pilules, avec 40px de côtés droits. Leurs demi-cercles du bas ont le même centre, (200 ; 135). C'est pour cela que l'espace entre la capsule et l'arc est régulier.

### 3. La première ombre : un anneau et une capsule

`inset 0 0 0 32q` dessine à l'intérieur de la boîte, sur 30,2px d'épaisseur, sans décalage ni flou. Elle n'a pas de couleur, elle prend donc celle du texte, `3B240C`.

- html fait 160px de large : l'ombre laisse un trou de 99,5px de large. C'est un anneau.
- body ne fait que 60px de large : 30,2px depuis chaque côté suffisent à le remplir. C'est la capsule.

### 4. La deuxième ombre : le pied

`0 90q 0-69q` descend une copie de la boîte de 85px, et lui retire 65,2px de chaque côté.

- Sur html, la copie fait 160 − 2 × 65,2 = 29,6px de large et 69,6px de haut. Elle va de y = 165,2 à y = 234,8. Une ombre n'est pas dessinée sous sa propre boîte, on ne voit donc que ce qui dépasse sous html : le pied. Le rayon diminue aussi, de 80 à 14,8px, la moitié de la largeur du pied. Le bout est un demi-cercle.
- Sur body, 60 − 2 × 65,2 est plus petit que zéro. Rien n'est dessiné.

### 5. La troisième ombre ouvre l'anneau

`0-4in 0 385q#E8AD6D` fait l'inverse. Elle ajoute 363,8px de chaque côté de la copie, et la monte de 384px. Le bas de la copie se retrouve 384 − 363,8 = 20,2px au-dessus du bas de la boîte.

- Sur body, cela donne 165 − 20,2 = 144,8. body est peint après html, son ombre couvre donc l'anneau de html au-dessus de cette ligne. C'est la coupe nette en haut du U. La capsule n'est pas couverte, puisque l'ombre n'est pas dessinée sous sa propre boîte.
- Sur html, l'ombre s'arrête à y = 194,8. Elle n'est pas dessinée sous html, elle ne touche donc pas à l'anneau. Elle a la couleur du canevas : on ne la voit pas. Dans une liste d'ombres, la première est au-dessus, et la dernière tout au fond.

### 6. Le fond

html n'a pas de fond. Dans ce cas, le navigateur prend celui de body pour tout le canevas. C'est lui qu'on voit sous les grandes ombres, et entre les branches du U. Sans lui, 44 347 pixels changent.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| capsule | 170 à 230 | 65 à 165 |
| arc | 120 à 280 | 145 à 215 |
| pied | 185 à 215 | jusqu'à 235 |

Au milieu, l'intérieur de l'arc descend jusqu'à y = 185 : l'arc fait donc 30px d'épaisseur.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change de plus d'un niveau sur 255, par rapport à mon rendu du code officiel. Les nombres de pixels laissent aussi de côté ces écarts d'un niveau.

- Les deux boîtes partagent une seule règle, même si chacune reçoit une ombre qui ne lui sert pas. Avec les mêmes valeurs dans deux règles, `&{` et `*{`, et seulement les ombres utiles dans chacune, la même image prend 190 caractères.
- La couleur foncée est écrite une seule fois, comme couleur du texte. Avec le sable comme couleur du texte, `#3B240C` dans les deux premières ombres et `#E8AD6D` dans le fond, la même image prend 152 caractères.
- `color` se passe du `#` : avec lui, 146 caractères pour la même image. `background` en a besoin : sans le `#` (144 caractères), le fond est ignoré, et 44 347 pixels changent.
- `1in` prend un caractère de moins que `80px`, pour la même image. `50%` a la même longueur que `1in`, mais les coins deviennent des ellipses, et 2 667 pixels changent.
- Sans le rayon (127 caractères), toutes les formes ont des angles droits, et 5 152 pixels changent.
- `30%` se passe de l'espace qu'il faut entre `120` et `85`. Avec `120 85`, la même image prend 146 caractères.
- `32q` doit remplir body. Avec `31q`, soit 29,3px, une fente reste ouverte dans la capsule, l'anneau est plus fin, et 354 pixels changent.
- `90q` prend un caractère de moins que `85px`, et `4in` deux de moins que `384px`. Chacune de ces valeurs donne la même image.
- La taille de la troisième ombre compte. `0-1in 0 80q` (144 caractères) s'arrête presque à la même hauteur, y = 144,6. Mais ses coins arrondis sont trop proches, des morceaux de l'anneau reviennent au-dessus du U, et 1 098 pixels changent.
- Sans la troisième ombre (125 caractères), l'anneau reste fermé, et 9 466 pixels changent. Sans la deuxième (133 caractères), le pied manque, et 546 pixels changent.
- La règle de body est imbriquée dans `*{`. Avec `* *{` après une règle fermée, la même image prend 147 caractères.
- Pas d'espace dans `30%85`, `0-69q`, `0-4in` et `385q#E8AD6D`. Avec les quatre espaces, la même image prend 149 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 151 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 155 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 727 pixels diffèrent de la cible de plus d'un niveau. Ils sont tous à moins de 1px du bord d'une forme. Le haut du U est à y = 144,8, et à y = 145 sur la cible. Je vois aussi une fine ligne plus claire là où le pied rejoint l'arc, 22 pixels sur une seule rangée. La cible ne l'a pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 14 838 pixels changent. Ajouter `px` et le `#` ne suffit pas : html et body ne remplissent plus la hauteur, et 14 767 pixels changent. Avec en plus une hauteur de 200px sur html et de 100px sur body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
