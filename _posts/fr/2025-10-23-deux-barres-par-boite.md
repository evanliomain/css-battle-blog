---
title: "Deux barres par boîte : un dièse et un carré en 113 caractères"
ref: 2025-10-23
permalink: /fr/2025/10/23/deux-barres-par-boite/
description: "Comment une seule bordure sur trois boîtes imbriquées, et un quart de tour à chaque niveau, dessinent le dièse de la cible CSS Battle du 23 octobre 2025."
target: /assets/targets/2025-10-23.png
target_url: https://cssbattle.dev/play/Yv1JZLM6PDU5KklqdmEz
colors: ["#fade8b", "#414b81"]
player: levito
chars: 113
score: 736.25
match: 100
code: |
  <p><style>*{margin:70 100;border-block:5ch solid#414B81;rotate:90deg;*{margin:-20 0;background:#FADE8B;*{scale:.5
---

La cible du 23 octobre montre un dièse bleu-violet sur un fond jaune pâle. Deux barres verticales croisent deux barres horizontales, et un petit carré remplit une partie du trou au milieu. Veit Lehmann met trois boîtes l'une dans l'autre et leur donne à toutes la même bordure, seulement en haut et en bas. Cela fait deux barres par boîte. Chaque boîte tourne aussi de 90 degrés de plus que celle qui l'entoure, et les barres se croisent.

Les **Couleurs pédagogiques** permettent de voir quelle boîte dessine quelles barres.

{% include animations/2025-10-23.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* la troisième boîte, vide */
<style>
* {                                 /* html, body et p */
  margin: 70 100;                   /* html : 200 × 160px */
  border-block: 5ch solid#414B81;   /* deux barres, de 40px dans mon Chrome */
  rotate: 90deg;                    /* s'ajoute au tour du parent */
  * {                               /* body et p */
    margin: -20 0;                  /* 20px sur les barres du parent */
    background: #FADE8B;            /* le canevas */
    * {                             /* p seulement */
      scale: .5                     /* moitié moins grand */
```

## Comment ça marche

### 1. Trois niveaux, trois boîtes

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Les trois `*` imbriqués suivent les mêmes niveaux :

- le premier `*` vise les trois boîtes ;
- le deuxième a besoin d'un parent, il vise donc body et p ;
- le troisième a besoin de deux niveaux au-dessus de lui. Parmi les boîtes affichées, il ne vise que p.

### 2. Deux barres par boîte

`border-block` dessine la bordure du haut et celle du bas, et rien sur les côtés. `5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px.

Voici les tailles avant tout quart de tour, bordures comprises :

| | taille | pourquoi |
| --- | --- | --- |
| html | 200 × 160px | 400 − 2 × 100, et 300 − 2 × 70 |
| body | 200 × 120px | les 80px entre les barres de html, plus 2 × 20 |
| p | 200 × 80px | rien à l'intérieur, seulement ses deux bordures |

La page n'a pas de doctype, elle est donc en mode quirks : `70 100` est lu en pixels, et html remplit la hauteur de la fenêtre, moins ses marges.

Les deux barres de p se touchent. Elles forment un seul bloc plein.

### 3. Une marge négative pour deux boîtes

`-20 0` fait passer body de 20px sur chaque barre de html. p reçoit la même marge. Il y a 40px entre les barres de body, et p fait 80px de haut : il passe lui aussi de 20px sur chaque barre. Les trois boîtes ont donc le même centre, (200 ; 150), qui est le centre du canevas.

### 4. Les tours s'ajoutent

`rotate` tourne une boîte avec tout ce qu'elle contient. Chaque boîte tourne de 90°, plus tout ce que ses parents ont tourné. Elles tournent toutes autour du même point, rien ne se décale donc.

| | tour total | barres |
| --- | --- | --- |
| html | 90° | verticales |
| body | 180° | horizontales |
| p | 270° | verticales |

`scale:.5` fait aussi passer p de 200 × 80px à 100 × 40px. Une fois tourné, il fait 40px de large et 100px de haut. Ses deux bouts sont sur les barres de body, de la même couleur. Seul un carré de 40 × 40px se voit, au milieu.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barres verticales (html) | 120 à 160, 240 à 280 | 50 à 250 | 40 × 200px chacune |
| barres horizontales (body) | 100 à 300 | 90 à 130, 170 à 210 | 200 × 40px chacune |
| carré (p) | 180 à 220 | 130 à 170 | 40 × 40px |
| trous jaunes | 160 à 180, 220 à 240 | 130 à 170 | 20 × 40px chacun |

### 5. Le fond quitte body

Le fond est au deuxième niveau, html n'en a donc pas. Dans ce cas, le navigateur prend le fond de body et le peint sur tout le canevas. body, lui, reste transparent.

C'est important entre les deux barres horizontales. Les barres verticales de html passent par là, et body vient après elles. Avec le fond au premier niveau, html donne le sien au canevas et body garde le sien. body cache alors deux morceaux des barres verticales, de 40 × 40px chacun : 3 200 pixels changent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `rotate` pour trois boîtes. Sans lui (100 caractères), toutes les barres sont horizontales, et 12 000 pixels changent.
- `border-block` laisse les côtés vides. Avec `border` (107 caractères), body et p deviennent aussi plus étroits, il ne reste qu'un petit trou dans un grand rectangle, et 12 000 pixels changent.
- `<p>` ne sert qu'au carré. Sans lui (110 caractères), les 1 600 pixels du carré deviennent jaunes, et rien d'autre ne change.
- `scale` a son propre niveau. Sans ce niveau (102 caractères), p garde 80px de large et 200px de haut une fois tourné, et 8 000 pixels changent. Avec `scale:.5` au deuxième niveau (111 caractères), body rétrécit aussi, et 9 200 pixels changent.
- Le 0 de `margin:-20 0` est nécessaire. Avec `margin:-20` (111 caractères), body fait 240px de large et p s'allonge aussi : 4 000 pixels changent.
- `5ch` prend un caractère de moins que `40px` ou `10vw`. Avec l'une ou l'autre de ces valeurs, la même image prend 114 caractères.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` pour la deuxième et `p{` pour la troisième, la même image prend 115 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 119 caractères.
- Pas d'espace avant le `#` de la bordure, et pas de 0 avant `.5`. Chacun des deux ferait passer la même image à 114 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 124 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 56 320 pixels changent. Avec `px` ajouté aux marges, l'image redevient la même, même avec un doctype. Le juge de CSS Battle donne 100 % au code officiel.
