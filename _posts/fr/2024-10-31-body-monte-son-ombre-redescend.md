---
title: "body monte, son ombre redescend : une tour en 112 caractères"
ref: 2024-10-31
permalink: /fr/2024/10/31/body-monte-son-ombre-redescend/
description: "Comment html et body, à 108px l'un de l'autre, partagent trois ombres pour dessiner la tour de la cible CSS Battle du 31 octobre 2024."
target: /assets/targets/2024-10-31.png
target_url: https://cssbattle.dev/play/E9uxutvhZS0vT8G35Dqj
colors: ["#f3ead2", "#d96c7b"]
player: selenit
chars: 112
score: 737.55
match: 100
code: |
  <style>*{background:#F3EAD2;margin:57%146 0;color:D96C7B;box-shadow:0 0 0 9vw,0-36vh,0 36vh;*{margin:-108 36 108
---

La cible du 31 octobre montre une tour rouge rosé sur un fond crème. Elle a un mât en haut, une arche en dessous, puis une base plus large sur trois pieds qui sortent par le bas du canevas. Ilya Streltsyn la dessine avec html et body seulement, et leur donne les trois mêmes ombres. body se place 108px au-dessus de html, et une de ses ombres redescend de 108px. Elle arrive au milieu de html, et fait le pied du milieu.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html et de body, et la **Vue large** montre celle qui tombe sous le canevas.

{% include animations/2024-10-31.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html, et body aussi */
  background: #F3EAD2;      /* le canevas, et l'ouverture de l'arche */
  margin: 57% 146 0;        /* html : 108 × 72px, en bas */
  color: D96C7B;            /* la couleur des ombres */
  box-shadow:
    0 0 0 9vw,              /* un cadre de 36px */
    0 -36vh,                /* une copie, 108px plus haut */
    0 36vh;                 /* une copie, 108px plus bas */
  * {                       /* body */
    margin: -108 36 108     /* 36 × 72px, 108px au-dessus de html */
```

## Comment ça marche

### 1. Deux boîtes de la même hauteur

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur. Le premier `*` vise les deux. Le `*` imbriqué vise ce qui est dans un autre élément, donc body mais pas html. Sa marge vient plus tard, c'est donc elle qui gagne sur body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est en pixels, html remplit la hauteur de la fenêtre moins ses marges, et body remplit html moins ses propres marges. Une marge en % se compte sur la largeur, même en haut : `57%` de 400, cela fait 228px.

- html : 400 − 2 × 146 = 108px de large, 300 − 228 = 72px de haut ;
- body : 108 − 2 × 36 = 36px de large, 72 + 108 − 108 = 72px de haut.

Les -108px du haut font monter body, qui sort de html. Les 108px du bas lui gardent ses 72px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 146 à 254 | 228 à 300 | 108 × 72px |
| body | 182 à 218 | 120 à 192 | 36 × 72px |

### 2. Trois ombres, deux longueurs

Les trois ombres n'ont ni flou ni couleur à elles. Elles prennent celle de `color`.

- `0 0 0 9vw` n'a qu'une étendue. `9vw` fait 9 % de 400, donc 36px. Cette ombre fait un cadre de 36px autour de la boîte.
- `0-36vh` est une copie de la boîte, déplacée vers le haut. `36vh` fait 36 % de 300, donc 108px.
- `0 36vh` est la même copie, déplacée vers le bas.

108, c'est 72 + 36 : la hauteur d'une boîte plus l'épaisseur du cadre. Chaque copie commence juste là où le cadre de sa boîte s'arrête. Elles se touchent, sans vide et sans se chevaucher.

### 3. html ne montre que son cadre

Une ombre n'est jamais peinte sous sa propre boîte. Le cadre de html laisse une ouverture de 108 × 72px. Son côté du bas est sous le canevas. Il reste la base : une barre de y = 192 à y = 228, et les deux pieds extérieurs.

Les deux copies de html ne se voient pas :

- celle qui monte arrive de y = 120 à y = 192. C'est exactement la hauteur de body, et body est peint après html. body et son cadre couvrent toute la copie ;
- celle qui descend commence à y = 336, 36px sous le canevas.

J'ai vérifié en retirant ces deux ombres à html seulement : aucun pixel ne change.

### 4. body montre les trois

Le cadre de body va de x = 146 à x = 254, et de y = 84 à y = 228. C'est l'arche. Son côté du bas passe par-dessus la barre de la base, de la même couleur.

La copie qui monte est le mât, de y = 12 à y = 84.

La copie qui descend commence à 120 + 108 = 228. C'est le haut de html, parce que body est monté des mêmes 108px. La copie remplit le milieu de l'ouverture de html, de haut en bas : c'est le pied du milieu.

### 5. L'arche doit être repeinte

Le fond de html va à tout le canevas. body garde le sien, dans sa boîte. Il est du même crème et semble inutile, mais la copie de html est juste derrière. Sans le fond de body, l'ouverture de l'arche devient rose : 2 592 pixels, soit 36 × 72.

Les deux ouvertures de la base n'en ont pas besoin. Derrière elles, il n'y a que le canevas.

### 6. Face à la cible

| | dessiné par | x | y |
| --- | --- | --- | --- |
| mât | body, `0-36vh` | 182 à 218 | 12 à 84 |
| arche | body, `0 0 0 9vw` | 146 à 254 | 84 à 192 |
| ouverture de l'arche | body, `background` | 182 à 218 | 120 à 192 |
| base et pieds extérieurs | html, `0 0 0 9vw` | 110 à 290 | 192 à 300 |
| pied du milieu | body, `0 36vh` | 182 à 218 | 228 à 300 |

Les ouvertures de la base vont de x = 146 à 182 et de x = 218 à 254, à partir de y = 228. Le cadre de body couvre le milieu de la barre, jusqu'à y = 228, mais les deux ont la même couleur.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres suffit pour deux boîtes, même si html ne montre que la première. Avec `box-shadow:0 0 0 9vw` dans la première règle et la liste entière sur body, la même image prend 133 caractères.
- Le fond est dans la règle des deux boîtes. Déplacé sur body seulement (112 caractères aussi), il va au canevas, body ne peint plus sa boîte, et les 2 592 pixels de l'ouverture deviennent roses.
- Le rose est écrit une seule fois, dans `color`. Avec `#D96C7B` dans chacune des trois ombres et sans `color`, la même image prend 120 caractères.
- `color:D96C7B` n'a pas de `#`, car le mode quirks l'accepte à cet endroit. Avec le `#`, la même image prend 113 caractères. Le fond, lui, a besoin du sien : sans lui (111 caractères), il est ignoré, la page est blanche, et l'ouverture de l'arche devient rose.
- `57%146` n'a pas besoin d'espace après le `%`. Avec `228 146`, la même image prend 113 caractères.
- Le 0 à la fin de `57%146 0` coûte deux caractères, avec son espace. Sans lui (110 caractères), html a aussi 228px de marge en bas. Sa hauteur tombe à 0, celle de body aussi, et 12 960 pixels changent.
- Le dernier 108 donne sa hauteur à body. Sans lui (108 caractères), body fait 288px de haut. Il descend jusqu'à y = 408, par-dessus la base, et 9 072 pixels changent.
- `9vw` prend un caractère de moins que `36px`, et `36vh` un de moins que `108px`. Chacun de ces changements donne la même image en 113 caractères.
- Une ombre a besoin d'une unité, même en mode quirks. Avec `36` à la place de `9vw` (111 caractères), tout le `box-shadow` est ignoré, et le canevas est vide.
- `0-36vh` n'a pas d'espace avant le signe moins. Avec un espace, la même image prend 113 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 120 caractères.
- La règle de body est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 114 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 122 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son crème est surtout `#f2ebd1`, et son rose `#d86c7b`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs du code. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère alors de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans son `#` sont ignorées, et 44 704 pixels changent. Ajouter les `px` et le `#` ne suffit pas : html et body n'ont plus de hauteur, et 12 960 pixels changent. Avec `height:72px` en plus dans la première règle, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
