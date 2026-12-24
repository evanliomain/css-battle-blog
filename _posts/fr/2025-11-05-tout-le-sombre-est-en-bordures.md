---
title: "Tout le sombre est en bordures : un portique en 123 caractères"
ref: 2025-11-05
permalink: /fr/2025/11/05/tout-le-sombre-est-en-bordures/
description: "Comment les bordures de html, de body et de p couvrent un canevas bleu clair et laissent voir le portique de la cible CSS Battle du 5 novembre 2025."
target: /assets/targets/2025-11-05.png
target_url: https://cssbattle.dev/play/MEhbimBcvGGOQUbgS7tB
colors: ["#0b2429", "#a7c2f8"]
player: selenit
chars: 123
score: 723.86
match: 100
code: |
  <p><style>*{border:solid 5vw;color:0B2429;+*{background:#26E6;border:dashed 40vw;margin:40-350-140;scale:81%1;padding:0 271
---

La cible du 5 novembre montre un portique bleu clair sur un fond vert très sombre : une barre en haut, deux montants, et un pied court en travers du bas de chaque montant. Ilya Streltsyn fait l'inverse. Tout le canevas est bleu clair, et trois bordures sombres le couvrent : celle de html, celle de body et celle d'un p vide. Le portique est ce qu'elles laissent à découvert.

Les **Couleurs pédagogiques** permettent de distinguer les trois bordures, et la **Vue large** montre jusqu'où body dépasse du canevas.

{% include animations/2025-11-05.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide */
<style>
* {                             /* html, body et p */
  border: solid 5vw;            /* 20px, de la couleur du texte */
  color: 0B2429;                /* la couleur sombre */
  + * {                         /* body seulement */
    background: #26E6;          /* va au canevas */
    border: dashed 40vw;        /* 160px, avec des trous */
    margin: 40 -350 -140;       /* 1060 × 360px */
    scale: 81% 1;               /* moins large, même hauteur */
    padding: 0 271              /* la largeur de p */
```

## Comment ça marche

### 1. Une règle pour tous, une pour body

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

`*` les vise toutes. Le `+*` imbriqué vise un élément qui vient juste après un autre. body vient après head. html n'a rien avant lui, et p est le premier enfant de body. Seul body reçoit donc la seconde règle.

Les bordures n'ont pas de couleur à elles. Elles prennent celle du texte, `#0b2429`.

### 2. Le bleu clair, c'est le canevas

body est le seul à avoir un fond. Comme html n'en a pas, le fond de body va à tout le canevas. `#26E6` est la forme courte de `#2266EE66`, un bleu opaque à 40 %. Sur du blanc, il donne `#a7c2f8` dans mon rendu.

body ne le peint pas une seconde fois dans sa propre boîte. Toutes les parties claires ont la même couleur.

### 3. html fait le cadre

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la fenêtre : 400 × 300px. Sa bordure de `5vw` fait 20px d'épaisseur. L'intérieur va de x = 20 à x = 380, et de y = 20 à y = 280.

### 4. La taille de body

En mode quirks, body remplit l'intérieur de html, moins ses marges :

- largeur : 360 + 2 × 350 = 1060px ;
- hauteur : 260 − 40 + 140 = 360px, de y = 60 à y = 420.

La marge du haut laisse 40px entre la bordure de html et celle de body. C'est la barre du portique, de y = 20 à y = 60.

### 5. Des tirets presque aussi larges que le canevas

La bordure de body fait 160px d'épaisseur. Dans mon Chrome, ses tirets font 320px de long, le double de l'épaisseur. La bordure du haut fait 1060px de long : elle contient trois tirets et deux trous de 50px. Celle du bas est coupée de la même façon.

Les trous sont les montants. Les bordures gauche et droite sont hors du canevas.

La hauteur qui reste à l'intérieur de body est de 360 − 2 × 160 = 40px, de y = 220 à y = 260. C'est la rangée des pieds.

### 6. p sépare les pieds

p est vide. Sa bordure du haut et sa bordure du bas, de 20px chacune, suffisent à faire un bloc sombre de 40px de haut. Il remplit la rangée des pieds.

Sa largeur vient du padding de body : 1060 − 2 × 160 − 2 × 271 = 198px. Sans le padding, p ferait 740px de large et cacherait les deux pieds.

### 7. Le scale met les bords en place

`scale:81%1` contient deux nombres : 81 % pour la largeur, 1 pour la hauteur. body rétrécit autour de son centre, à x = 200, et p rétrécit avec lui.

| | avant | après | cible |
| --- | --- | --- | --- |
| montant gauche | -10 à 40 | 29,9 à 70,4 | 30 à 70 |
| montant droit | 360 à 410 | 329,6 à 370,1 | 330 à 370 |
| p | 101 à 299 | 119,81 à 280,19 | 120 à 280 |

La bordure de html ne change pas. Elle coupe les pieds à x = 20 et x = 380, et les montants à y = 280.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Sans `#`, `color:0B2429` marche en mode quirks. Avec le `#`, la même image prend 124 caractères. Dans `border`, le `#` est obligatoire : avec `solid 5vw 0B2429` et `dashed 40vw 0B2429`, les deux bordures sont perdues, et 83 280 pixels changent.
- La couleur est écrite une fois, pour deux bordures différentes. Avec `border:solid 5vw#0B2429` et `border:dashed 40vw#0B2429`, et plus de `color`, la même image prend 124 caractères.
- `+*` prend deux caractères de moins que `body`. Avec `body{`, la même image prend 125 caractères. Avec `*{` tout seul (122 caractères), p reçoit aussi la seconde règle, et 15 120 pixels changent.
- `#26E6` prend deux caractères de moins que `#A7C2F8`. Avec ce dernier (125 caractères), les parties claires gardent la même couleur. Seuls 620 pixels sur les bords changent, d'un niveau au plus.
- Le fond doit être dans la seconde règle. Dans la première (123 caractères aussi), html et p l'ont également. body peint alors le sien par-dessus le canevas, et 26 400 pixels changent.
- `81%1` n'a pas besoin d'espace : le `%` termine le premier nombre. Avec `.81 1`, la même image prend 124 caractères. Avec `81%` tout seul (122 caractères), les hauteurs rétrécissent aussi, la barre s'épaissit, et 11 200 pixels changent.
- Sans le scale (112 caractères), on ne voit que 20px de chaque montant, et 16 360 pixels changent.
- Les signes moins séparent les marges. Avec des espaces, la même image prend 125 caractères.
- La troisième marge, -140, garde html à la hauteur du canevas. Sans elle (119 caractères), html fait 480px de haut, sa bordure du bas sort du canevas, et les montants descendent jusqu'au bord : 1 680 pixels changent.
- Sans le padding (109 caractères), les pieds disparaissent, et 8 000 pixels changent.
- `<p>` ne sert qu'au bloc entre les pieds. Sans lui (120 caractères), les pieds se rejoignent, et 6 480 pixels changent.
- `5vw` et `40vw` prennent chacun un caractère de moins que `20px` et `160px`. Chacune de ces deux valeurs donne la même image en 124 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 133 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les formes sont celles de la cible, avec deux petites différences :

- le bleu clair est `#a7c2f8` dans mon rendu et `#a7c2fa` dans l'image de la cible ;
- les bords verticaux des montants et de p tombent entre deux pixels, à moins d'un demi-pixel de la cible. Cela donne des colonnes de pixels mélangés à x = 29, 70, 119, 280, 329 et 370.

body dépasse de la fenêtre, des barres de défilement peuvent donc apparaître. Avec des barres visibles, de 15px, html ne fait plus que 385px de large, et 18 310 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, la couleur, les marges et le padding sont ignorés, et 100 560 pixels changent. Ajouter le `#` et les `px` ne suffit pas : body ne remplit plus la hauteur, il fait 392px de haut parce que p garde ses marges, et 10 624 pixels changent. Avec aussi `height:40px` sur body et `margin:0` sur p, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
