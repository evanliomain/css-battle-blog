---
title: "body tourne deux fois, html une seule : une croix sombre sur des marches jaunes en 125 caractères"
ref: 2025-05-17
permalink: /fr/2025/05/17/body-tourne-deux-fois-html-une-seule/
description: "Comment les deux mêmes bordures en tirets, tournées une fois sur html et deux fois sur body, dessinent la croix et les marches jaunes de la cible CSS Battle du 17 mai 2025."
target: /assets/targets/2025-05-17.png
target_url: https://cssbattle.dev/play/0nqNpNdB9PWRtApFDCX3
colors: ["#eac049", "#282828", "#51a499"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>*{border-block:5ch dashed#EAC049;margin:-40 0;background:#282828;rotate:90deg}&{margin:90 100;outline:solid 3in#51A499
---

La cible du 17 mai montre une fine croix sombre sur un fond turquoise. Un bloc jaune à une marche remplit chacun de ses quatre angles. Ilya Streltsyn donne les deux mêmes bordures en tirets à html et à body, et le même quart de tour. body est dans html, il tourne donc deux fois : une boîte finit debout, l'autre couchée. La croix sombre est ce que les tirets laissent libre.

Les **Couleurs pédagogiques** permettent de distinguer les tirets de html de ceux de body.

{% include animations/2025-05-17.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                 /* html et body */
  border-block: 5ch dashed#EAC049;  /* haut et bas, 40px dans mon Chrome */
  margin: -40 0;                    /* pour body : par-dessus les bordures de html */
  background: #282828;              /* le canevas, et l'intérieur de body */
  rotate: 90deg                     /* html : 90deg, body : 90 + 90 = 180deg */
}
& {                                 /* html */
  margin: 90 100;                   /* 200 × 120px */
  outline: solid 3in#51A499         /* 288px : couvre le reste du canevas */
```

## Comment ça marche

### 1. Une boîte au centre

`*` vise html et body. `&`, en dehors de toute autre règle, vise seulement html. Sa règle vient en second, ses marges remplacent donc les -40px sur html.

100px de chaque côté laissent 400 − 2 × 100 = 200px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la fenêtre, moins ses marges : 300 − 2 × 90 = 120px.

### 2. Deux tirets par bordure

`border-block` dessine la bordure du haut et celle du bas. `5ch` fait cinq fois la largeur d'un 0 : 40px dans mon Chrome.

Là, chaque tiret est deux fois plus long que la bordure n'est épaisse : 80px. Deux tirets tiennent dans les 200px de la boîte, un à chaque bout, et le trou entre les deux prend le reste : 200 − 2 × 80 = 40px.

Une seule boîte montre donc déjà une croix sombre : 40px entre les deux bordures, et 40px entre les deux tirets.

### 3. body recouvre html

Entre ses bordures, html fait 120 − 2 × 40 = 40px de haut. body a une marge de -40px en haut et en bas, il passe donc à 40 + 2 × 40 = 120px. Il a exactement la taille et la place de html, bordures comprises.

### 4. Un tour pour html, deux pour body

`rotate:90deg` fait tourner une boîte autour de son centre, avec tout ce qu'elle contient. La règle est sur `*` : html la reçoit, et body aussi.

- html tourne de 90deg : il est debout.
- body suit html, puis ajoute son propre 90deg : 180deg au total. Il est de nouveau couché, avec le même aspect qu'avant de tourner.

| | x | y | taille à l'écran |
| --- | --- | --- | --- |
| html | 140 à 260 | 50 à 250 | 120 × 200px |
| body | 100 à 300 | 90 à 210 | 200 × 120px |

Les deux boîtes ont le même centre, (200 ; 150), et se croisent. body est peint par-dessus. Les tirets de html dépassent de 40px en haut et en bas, et font les petites marches du haut et du bas, de 40 × 40px chacune. Les tirets de body font les grandes, de 80 × 40px chacune.

### 5. Un outline pour le fond

Le fond de html va à tout le canevas. À ce stade, tout est donc sombre autour des tirets. L'outline de html le couvre. `3in` fait 288px, et html commence à 140px des bords gauche et droit du canevas : il n'y reste rien de sombre.

L'outline reste en dehors de la boîte de html, il ne touche donc pas à ses tirets. Il ne cache pas non plus body : body est peint par-dessus, et ses deux bouts restent visibles.

### 6. D'où vient la croix sombre

La croix est faite de deux parties sombres :

- les bouts du haut et du bas, de 40 × 40px chacun, sont le canevas, vu à travers html ;
- tout le reste est le fond de body.

Le fond de body compte vraiment aux bouts gauche et droit, là où l'outline est derrière lui. Avec un body transparent, ces deux bouts deviennent turquoise, et 3 200 pixels changent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle sur `*` dessine les deux boîtes. Avec la bordure, le fond et la rotation écrits une fois pour html et une fois pour body, la même image prend 188 caractères.
- Un seul `rotate:90deg` suffit pour les deux, car les rotations s'ajoutent. Avec la rotation sur html seulement (125 caractères aussi), body reste exactement sur html, et 9 600 pixels changent. Avec la rotation sur body seulement, par un `*{rotate:90deg` imbriqué, la même image prend 127 caractères.
- L'outline est dans la règle de html seulement. Placé dans celle de `*` (125 caractères aussi), body en reçoit un aussi, qui couvre les bouts de html, et 9 600 pixels changent.
- L'ordre des deux règles compte. Avec la règle de `&` en premier (125 caractères aussi), html prend les marges de `*`, et tout le canevas est sombre.
- `border-block` ne donne pas de bordure aux côtés. Avec `border` puis `border-inline:0`, la même image prend 135 caractères.
- La marge de body est nécessaire. Sans elle (112 caractères), body prend la marge par défaut de 8px et ne fait que 80px de haut, html passe à 176px, et 23 840 pixels changent.
- `5ch` prend un caractère de moins que `40px`, qui donne la même image en 126 caractères.
- L'outline doit faire au moins 140px à gauche et à droite. `3in` prend deux caractères de moins que `140px`, qui donne la même image en 127 caractères. `1in` est trop petit : deux bandes sombres restent sur les côtés, et 26 400 pixels changent.
- `&` prend trois caractères de moins que `html`, avec lequel la même image prend 128 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 131 caractères.
- Pas d'espace avant le `#` d'une couleur. Chacun coûterait un caractère : 126.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 134 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : 0 pixel de différence.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 49 936 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, ils ne font que 80px de haut, et 21 600 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
