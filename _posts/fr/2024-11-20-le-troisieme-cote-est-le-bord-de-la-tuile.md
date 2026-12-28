---
title: "Le troisième côté est le bord de la tuile : un carré au coin replié en 111 caractères"
ref: 2024-11-20
permalink: /fr/2024/11/20/le-troisieme-cote-est-le-bord-de-la-tuile/
description: "Comment un seul dégradé conique dans body, descendu de la moitié de sa hauteur, dessine la feuille verte et le coin replié de la cible CSS Battle du 20 novembre 2024."
target: /assets/targets/2024-11-20.png
target_url: https://cssbattle.dev/play/stIYm7ptRtZ4ND5kWPpl
colors: ["#fade8b", "#3f7331", "#61a74e"]
player: selenit
chars: 111
score: 738.87
match: 100
code: |
  <style>*{background:#FADE8B;margin:25 50;*{background:conic-gradient(#3F7331 12.5%,#0000 0 25%,#61A74E 0)0 25vw
---

La cible du 20 novembre montre un carré vert sur un fond jaune pâle. Son coin inférieur droit est replié : un triangle vert foncé, puis plus rien. Ilya Streltsyn dessine toute la feuille avec un seul dégradé conique dans body. Le dégradé ne fait que deux côtés du triangle. Il est ensuite descendu de la moitié de sa hauteur, et le bord de sa tuile fait le troisième côté.

Les **Couleurs pédagogiques** permettent de distinguer les deux copies du dégradé, et la **Vue large** montre les parties qui dépassent de body.

{% include animations/2024-11-20.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html et body */
  background: #FADE8B;      /* le canevas */
  margin: 25 50;            /* deux fois : body fait 200 × 200px */
  * {                       /* body */
    background:
      conic-gradient(
        #3F7331 12.5%,      /* vert foncé pendant 45° */
        #0000 0 25%,        /* transparent jusqu'à 90° */
        #61A74E 0)          /* vert clair pour le reste */
      0 25vw                /* 100px plus bas */
```

## Comment ça marche

### 1. Deux fois les mêmes marges

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. Le premier `*` vise les deux. Chacune reçoit des marges de 25px en haut et en bas, et de 50px sur les côtés.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre et body remplit html, moins leurs marges.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 50 à 350 | 25 à 275 | 300 × 250px |
| body | 100 à 300 | 50 à 250 | 200 × 200px |

body a la place et la taille de la feuille. Sur la cible, le vert clair va de x = 100 à x = 300, et de y = 50 à y = 250.

Le `*` imbriqué vise ce qui est dans html, donc body. Il ne remplace que le fond : body garde ses marges. Le jaune de html va à tout le canevas.

### 2. Un tour de couleurs

Un dégradé conique tourne autour du centre de son image, dans le sens des aiguilles d'une montre, en partant du haut. Les pourcentages sont des parts de tour :

| couleur | de | à |
| --- | --- | --- |
| vert foncé | 0 | 45° |
| transparent | 45° | 90° |
| vert clair | 90° | 360° |

L'image est aussi grande que body, 200 × 200px. Sans le `0 25vw`, son centre est en (200 ; 150), et les deux premières couleurs se partagent le quart en haut à droite. À 45°, la ligne qui les sépare va droit au coin du carré. La partie foncée est un triangle dont les coins sont en (200 ; 150), (200 ; 50) et (300 ; 50).

Ce triangle a déjà la forme et la taille de celui de la cible. Mais il est 100px trop haut.

### 3. Pourquoi tourner ne suffit pas

`from 90deg` ferait tourner le dégradé, et mettrait les deux premières couleurs dans le quart en bas à droite. J'ai essayé, sans la position : 5 000 pixels changent. La ligne entre les deux couleurs part toujours du centre, elle va donc de (200 ; 150) à (300 ; 250). Sur la cible, la diagonale va dans l'autre sens, de (300 ; 150) à (200 ; 250). Elle coupe le coin et ne touche jamais le centre de la feuille.

### 4. Une demi-tuile plus bas

`0 25vw` est la position du fond : 0 vers la droite, et 25 % des 400px du canevas vers le bas, donc 100px. C'est la moitié de la hauteur de l'image. Le centre du dégradé est maintenant en (200 ; 250), sur le bord du bas de body.

Le triangle descend avec lui. Ses coins sont maintenant en (200 ; 250), (200 ; 150) et (300 ; 150), comme sur la cible.

### 5. La copie du dessus remplit le haut

Un fond se répète par défaut. La tuile descendue va de y = 150 à y = 350, et body n'en montre que la moitié haute. Au-dessus, une autre copie va de y = -50 à y = 150, et body n'en montre que la moitié basse. La moitié basse du dégradé, de 90° à 270°, est toute en vert clair. Elle remplit le haut de la feuille, sur 200 × 100px.

Le bord entre les deux tuiles est à y = 150. À gauche, il ne se voit pas : du vert clair touche du vert clair. À droite, c'est le côté du haut du triangle foncé. Ses trois côtés viennent de trois endroits :

- le côté gauche est le début du dégradé, à 0 ;
- la diagonale est l'arrêt à 12,5 % ;
- le côté du haut est le bord de la tuile.

Je peux mettre le centre au même endroit sans déplacer la tuile, avec `at bottom` dans le dégradé et sans position. Rien n'arrête alors le vert foncé à y = 150. Il continue jusqu'en haut de body, et 10 000 pixels changent.

### 6. Le coin n'est pas peint

La partie transparente est l'autre moitié du quart en bas à droite. On y voit le jaune de html. Le coin a l'air coupé, mais body est toujours un carré entier.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `margin:25 50` sert aux deux boîtes. Avec les marges sur body seulement, `&{background:#FADE8B;*{margin:50 100;`, la même image prend 112 caractères.
- Les deux fonds demandent deux règles. Avec tout dans un seul `*` (97 caractères), html reçoit aussi le dégradé et le peint sur tout le canevas : 68 150 pixels changent.
- La deuxième règle est imbriquée. Écrite après la première, `}* *{`, la même image prend 113 caractères.
- `#0000` est un noir transparent. Avec le jaune écrit une deuxième fois à sa place, la même image prend 113 caractères.
- Un `0` après une couleur la place juste là où finit la précédente, car un arrêt ne peut jamais revenir en arrière. Avec `12.5%` et `25%` écrits à nouveau, la même image prend 117 caractères.
- Sans le `0` de `#0000` (109 caractères), le vert foncé s'efface peu à peu dans le coin, et 4 950 pixels changent. Sans le `0` du vert clair (109 caractères), c'est le vert clair qui arrive peu à peu, et 29 923 pixels changent.
- `25%` prend deux caractères de moins que `90deg`, qui donne la même image en 113 caractères. `12.5%` est aussi long que `45deg`.
- La décimale de `12.5%` compte. Avec `12%` (109 caractères), 357 pixels changent, et 257 avec `13%` (109 caractères).
- `25vw` prend un caractère de moins que `100px`, qui donne la même image en 112 caractères.
- La position ne peut pas être `0 50%` (110 caractères). L'image est aussi grande que body, un pourcentage ne déplace donc rien : 20 000 pixels changent.
- Pas d'espace entre la `)` et la position. Avec un espace, la même image prend 112 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 121 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 100 pixels diffèrent de la cible, un par ligne du triangle. Ils sont tous sur la diagonale, et leur centre est exactement sur la ligne. Mon Chrome les peint en vert foncé, et sur la cible ils sont jaunes. Avec `12.49%` à la place de `12.5%`, aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées et body n'a plus de hauteur : la feuille disparaît, et 35 050 pixels changent. Ajouter `px` ne suffit pas : body n'a toujours pas de hauteur, et les mêmes 35 050 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
