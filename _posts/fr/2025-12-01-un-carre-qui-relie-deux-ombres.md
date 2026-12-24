---
title: "Un carré qui relie deux ombres : un anneau entre deux disques en 162 caractères"
ref: 2025-12-01
permalink: /fr/2025/12/01/un-carre-qui-relie-deux-ombres/
description: "Comment html fait le fond, deux disques et un anneau à partir d'un seul rond de 60px, et comment body les relie, dans la cible CSS Battle du 1er décembre 2025."
target: /assets/targets/2025-12-01.png
target_url: https://cssbattle.dev/play/5COJ97sQEpnrBi7n6iaQ
colors: ["#f8b140", "#2f434e", "#cf6939"]
player: nicktheromaniancoder
chars: 162
score: 685.41
match: 100
code: |
  <style>*{background:#F8B140;margin:-20}&{outline:11q solid;color:CF6939;border-radius:7in;margin:30%170;box-shadow:0-80q 0 37q#F8B140,0 80q 0 37q,0 0 0 7in#2F434E
---

La cible du 1er décembre montre deux grands disques sur un fond bleu ardoise, un jaune en haut et un orange en bas. Un carré jaune les relie, avec un anneau orange en son centre. Nick n'utilise aucune balise pour les formes. html est un rond de 60px : ses trois ombres font le fond et les deux disques, et son contour fait l'anneau. body est le carré.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres, body et le contour.

{% include animations/2025-12-01.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  background: #F8B140;
  margin: -20                /* pour body : 20px de plus de chaque côté */
}
& {                          /* html */
  outline: 11q solid;        /* l'anneau, de la couleur du texte */
  color: CF6939;             /* orange */
  border-radius: 7in;        /* un rond */
  margin: 30% 170;           /* 60 × 60px */
  box-shadow:
    0 -80q 0 37q #F8B140,    /* le disque jaune */
    0 80q 0 37q,             /* le disque orange */
    0 0 0 7in #2F434E        /* le fond */
```

## Comment ça marche

### 1. Deux boîtes

La balise `<style>` est dans head, qui n'est pas affiché. Il ne reste que html et body.

`*` vise les deux. En dehors de toute autre règle, `&` vise html. Les deux sélecteurs ont une spécificité de 0, c'est donc la dernière règle qui gagne : html prend les marges de `&`, et body garde celles de `*`.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre moins ses marges, et body remplit html. `30%` fait 30 % de la largeur, même en haut et en bas : 120px.

- html : 400 − 2 × 170 = 60px de large, 300 − 2 × 120 = 60px de haut.
- body : ses marges sont négatives, elles s'ajoutent donc. 60 + 2 × 20 = 100px, dans les deux sens.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 170 à 230 | 120 à 180 | 60 × 60px |
| body | 150 à 250 | 100 à 200 | 100 × 100px |

### 2. Un rond

`7in` fait 672px. Deux rayons pareils ne tiennent pas sur un côté de 60px, le navigateur les réduit donc à 30px. html est un rond. body n'hérite pas de ce rayon, et reste carré.

### 3. La première ombre de la liste est au-dessus

Les trois ombres n'ont pas de flou. Chacune est une copie de html, déplacée et agrandie. Quand une ombre grandit, son rayon grandit d'autant, les trois sont donc des disques.

| | centre | rayon |
| --- | --- | --- |
| `0-80q 0 37q#F8B140` | (200 ; 74,41) | 64,96px |
| `0 80q 0 37q` | (200 ; 225,59) | 64,96px |
| `0 0 0 7in#2F434E` | (200 ; 150) | 702px |

`80q` fait 75,59px et `37q` fait 34,96px. La deuxième ombre n'a pas de couleur écrite, elle prend donc celle du texte, l'orange.

La dernière est peinte en premier, sous les deux autres. Les coins du canevas sont à 250px de son centre, elle couvre donc tout, sauf l'intérieur de html : une ombre n'est jamais peinte sous sa propre boîte.

### 4. body relie les deux disques

Le disque jaune s'arrête à y = 139,37, et le disque orange commence à y = 160,63. Le carré de body va de y = 100 à y = 200. Il est peint par-dessus les ombres de html, il cache donc le bas du premier disque et le haut du second.

En haut, les deux jaunes sont identiques, le raccord ne se voit donc pas. En bas, le bord de body coupe le disque orange tout droit, à y = 200.

Avec un body transparent, 3 519 pixels changent : le haut du disque orange revient, et le bleu ardoise aussi, de chaque côté de html.

### 5. Le fond de html va au canevas

html a aussi un fond, jaune lui aussi. Le navigateur le donne à tout le canevas, et la grande ombre le couvre. Il compte quand même. Quand html n'a pas de fond, le navigateur prend celui de body pour le canevas, et body ne peint plus son carré.

### 6. Le contour est peint tard

Le contour est autour de html, à l'extérieur du rond, et il en suit la forme. body couvre cette zone. Mais le navigateur peint les contours après les fonds des boîtes qui sont à l'intérieur, l'anneau passe donc par-dessus body.

`11q` fait 10,39px. Mon Chrome ne garde ici que des pixels entiers, et dessine 10px. Le rayon extérieur de l'anneau fait 30 + 10 = 40px. `outline` n'a pas non plus de couleur écrite, l'anneau est donc orange lui aussi.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disque jaune | 135 à 265 | à partir de 10 |
| disque orange | 135 à 265 | jusqu'à 290 |
| carré | 150 à 250 | jusqu'à 200 |
| anneau, extérieur | 160 à 240 | 110 à 190 |
| anneau, intérieur | 170 à 230 | 120 à 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `*` donne le jaune à html et à body en une fois. Avec `body{` à la place (165 caractères), html n'a pas de fond, le carré disparaît, et 3 519 pixels changent. Il se passe la même chose avec `*{…}` imbriqué à la fin de la règle de html (162 caractères aussi).
- L'ordre des deux règles compte. Avec `&` d'abord et `*` ensuite (162 caractères aussi), html prend la marge de -20px et devient plus grand que le canevas. 102 598 pixels changent.
- La grande ombre est plus courte qu'un fond sur html. Avec `background:#2F434E` dans la règle de `&` à la place, la même image prend 164 caractères.
- Cette ombre doit être la dernière. Placée en premier (162 caractères aussi), elle cache les deux disques, et 20 374 pixels changent.
- L'orange est écrit une seule fois, dans `color`. Avec `#CF6939` dans le contour et dans l'ombre à la place, la même image prend 163 caractères.
- `CF6939` n'a pas de `#` : le mode quirks l'accepte dans `color`. Avec le `#`, la même image prend 163 caractères.
- Avec `border` à la place de `outline` (161 caractères), l'anneau est à l'intérieur de html, sous body, qui le cache. body rétrécit aussi à 80px, et 4 832 pixels changent.
- `11q` prend un caractère de moins que `10px` : avec `10px`, la même image prend 163 caractères. Avec `10q`, mon Chrome dessine 9px, et 547 pixels changent.
- `7in` prend un caractère de moins que `30px` : avec `30px` pour le rayon, la même image prend 163 caractères. Sans rayon (144 caractères), les disques et l'anneau sont carrés, et 8 752 pixels changent.
- `80q` et `37q` prennent un caractère de moins que `75px` et `35px`. Avec ces valeurs en pixels, le code prend 166 caractères, et 858 pixels changent, tous sur les bords des disques.
- `30%` est aussi long que `120`, mais n'a pas besoin d'espace après lui. Avec `120 170`, la même image prend 163 caractères.
- Le signe moins remplace un espace dans `0-80q`. Avec l'espace, la même image prend 163 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px` sur les deux, la même image prend 166 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 171 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 239 pixels diffèrent de la cible, dont 630 de plus de 20 niveaux sur 255. Ils sont tous sur les bords des disques et de l'anneau, à 1,1px au plus de la courbe. Les bords droits du carré sont identiques. Avec `75px` et `35px` dans les ombres, 1 173 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, l'orange et les marges sans unité sont ignorés, et 59 126 pixels changent. Ajouter `px` et le `#` ne suffit pas : html et body ne remplissent plus la hauteur, les deux font 0px de haut, et 20 862 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
