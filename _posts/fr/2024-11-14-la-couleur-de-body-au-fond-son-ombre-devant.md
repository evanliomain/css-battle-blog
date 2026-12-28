---
title: "La couleur de body au fond, son ombre devant : une pilule aplatie en 122 caractères"
ref: 2024-11-14
permalink: /fr/2024/11/14/la-couleur-de-body-au-fond-son-ombre-devant/
description: "Comment html et body, avec les deux mêmes ombres, dessinent la pilule bleu marine et verte de la cible CSS Battle du 14 novembre 2024."
target: /assets/targets/2024-11-14.png
target_url: https://cssbattle.dev/play/o5ZxpoDWLzhId4ZOViCM
colors: ["#fade8b", "#61a74e", "#243d83"]
player: selenit
chars: 122
score: 725.05
match: 100
code: |
  <style>*{box-shadow:0 0 0 2in#FADE8B,inset -5ch 0#61A74E;border-radius:2in;margin:60 90;*{background:#243D83;margin:30-500
---

La cible du 14 novembre montre une pilule sur un fond jaune pâle. Ses côtés gauche et droit sont ronds, mais elle est coupée à plat en haut et en bas. Elle est bleu marine, avec une bande verte à droite. Ilya Streltsyn la dessine avec html et body seulement, et leur donne les deux mêmes ombres. Le bleu de body va à la page, derrière html. L'ombre de body reste devant, et coupe la pilule à plat.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html et de body, et la **Vue large** montre à quel point body dépasse du canevas.

{% include animations/2024-11-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html et body */
  box-shadow:
    0 0 0 2in#FADE8B,       /* 192px de jaune autour de la boîte */
    inset -5ch 0#61A74E;    /* 40px de vert à l'intérieur, à droite */
  border-radius: 2in;       /* bien assez pour des bouts ronds */
  margin: 60 90;            /* html : 220 × 180px */
  * {                       /* body seulement */
    background: #243D83;    /* va à toute la page */
    margin: 30-500          /* 1220 × 120px */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le `*` imbriqué vise ce qui est dans un autre élément, donc body mais pas html. Sa marge vient plus tard, c'est donc elle qui gagne sur body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels. html remplit la hauteur de la fenêtre moins ses marges, et body remplit html moins ses propres marges.

- html : 400 − 2 × 90 = 220px de large, 300 − 2 × 60 = 180px de haut ;
- body : 220 + 2 × 500 = 1220px de large, 180 − 2 × 30 = 120px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 310 | 60 à 240 | 220 × 180px |
| body | -410 à 810 | 90 à 210 | 1220 × 120px |

### 2. Un rayon trop grand

`2in` fait 2 × 96 = 192px. Deux coins de 192px ne tiennent pas dans une hauteur de 180px. Le navigateur réduit donc le rayon à la moitié de la hauteur : 90px pour html, 60px pour body. Les deux boîtes sont des pilules.

### 3. Le bleu passe au fond

html n'a pas de fond. Dans ce cas, le fond de body est peint sur toute la page, derrière tout le reste, et plus dans la boîte de body. body devient transparent, et on voit html à travers.

C'est ce qui rend l'image possible. Avec un fond blanc sur html, le bleu reste dans la boîte de body, par-dessus html. Il remplit toute la largeur entre y = 90 et y = 210, et 28 290 pixels changent.

### 4. html dessine la pilule

La première ombre n'a ni décalage ni flou, seulement une étendue de 192px. Elle couvre tout le canevas de jaune. Mais une ombre extérieure n'est jamais peinte sous sa propre boîte. Elle laisse un trou de la forme de html, et on y voit le bleu de la page.

La deuxième ombre est `inset` : elle est peinte à l'intérieur de la boîte. Sans décalage, elle ne se verrait pas. `-5ch` la déplace vers la gauche, et elle laisse voir une bande verte à droite. `5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 5 × 8 = 40px.

Le bleu qui reste fait 220 − 40 = 180px de large, et html fait 180px de haut. C'est exactement un disque. Son centre est en (180 ; 150), et le côté droit de la pilule est le même arc, 40px plus loin.

### 5. body la coupe à plat

body a la même ombre jaune, et elle est peinte après html. Elle couvre tout au-dessus de y = 90 et au-dessous de y = 210. Le haut et le bas de la pilule disparaissent dessous : sans les ombres de body, 8 128 pixels changent.

Entre y = 90 et y = 210, c'est l'inverse. C'est la boîte de body, son ombre a donc un trou à cet endroit. Le jaune des deux côtés de la pilule vient de html. Quand je peins en rouge l'ombre jaune de html, seule cette bande devient rouge, sur 23 497 pixels.

### 6. Les bouts de body restent cachés

body a aussi des bouts ronds et une bande verte. Avec -500px de chaque côté, ils sont loin du canevas : le bout gauche commence à x = -410, et la bande verte finit à x = 810. Sur le canevas, il n'y a que le milieu de body, qui est transparent.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| pilule entière | 90 à 310 | 90 à 210 |
| bleu, sur la ligne du milieu | 90 à 270 | |
| vert, sur la ligne du milieu | 270 à 310 | |

Les trois arcs ont un rayon de 90px. Ceux du bleu sont centrés en (180 ; 150), et celui du vert en (220 ; 150).

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres sert pour deux boîtes. Avec la liste sur html, et seulement l'ombre jaune réécrite sur body, la même image prend 150 caractères.
- Le premier sélecteur doit être `*`. Avec `&{` à la place de `*{` (122 caractères aussi), seul html reçoit les ombres. La pilule n'est pas coupée, et 8 128 pixels changent.
- Le fond doit être sur body seulement. Déplacé dans la première règle (122 caractères aussi), il va aussi à html. C'est alors html qui colore la page, body peint sa propre boîte, et 28 290 pixels changent.
- `5ch` prend un caractère de moins que `40px` ou `10vw`. Chacune de ces deux valeurs donne la même image en 123 caractères. `9vw` est aussi court, mais fait 36px, et 602 pixels changent.
- `2in` est une grande longueur en trois caractères. Avec `192px` pour l'étendue, ou pour le rayon, la même image prend 124 caractères. `90px` suffit pour le rayon, mais donne la même image en 123 caractères.
- L'étendue ne peut pas être `1in`, qui est aussi court. Près de y = 90 et de y = 210, le jaune de html s'arrête juste avant les bords gauche et droit du canevas, et 133 pixels y deviennent bleus.
- `border-radius:50%` est aussi long, mais les côtés deviennent des moitiés d'ellipse, et 1 915 pixels changent. Sans aucun rayon (104 caractères), ils sont droits, et 2 845 pixels changent.
- Les -500px ont besoin de leurs trois chiffres. Avec `30-99` (121 caractères), la bande verte de body entre dans le canevas, et 4 685 pixels changent.
- Les 30px fixent la hauteur de la coupe. Avec `0-500` (121 caractères), body est aussi haut que html, et 8 128 pixels changent.
- La règle de body est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 124 caractères.
- Les marges n'ont pas d'unité. Avec `px`, il faut remettre un espace avant le signe moins, et la même image prend 131 caractères.
- Pas d'espace avant un `#`, ni avant le signe moins de `30-500`. Chacun de ces trois espaces donne la même image en 123 caractères.
- L'espace après `inset` doit rester. Avec `inset-5ch` (121 caractères), tout le `box-shadow` est ignoré, et 100 290 pixels changent.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 132 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 432 pixels diffèrent de la cible. Ils sont tous sur les trois arcs, à moins de 1px de la courbe. Les bords rectilignes et les couleurs sont identiques.

`5ch` dépend de la police. Dans mon Chrome, la police par défaut est Times, en 16px. Avec Arial sur la page, la bande verte s'élargit, et 654 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 61 557 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 30px de haut, body n'a plus de hauteur, et 32 000 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
