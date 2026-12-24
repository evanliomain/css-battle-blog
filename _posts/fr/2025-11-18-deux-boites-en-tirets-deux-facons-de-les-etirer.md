---
title: "Deux boîtes en tirets, deux façons de les étirer : un cadre entre deux moitiés en 93 caractères"
ref: 2025-11-18
permalink: /fr/2025/11/18/deux-boites-en-tirets-deux-facons-de-les-etirer/
description: "Comment une seule bordure en tirets, étirée en largeur sur html et en hauteur sur body, dessine le cadre et les quatre barres de la cible CSS Battle du 18 novembre 2025."
target: /assets/targets/2025-11-18.png
target_url: https://cssbattle.dev/play/pRuzd5EoJhxJTnqW2N8n
colors: ["#555fd9", "#f2a842"]
player: emohdaziz
chars: 93
score: 764.86
match: 100
code: |
  <stYle>*{border:32Q dashed#f2a842;scale:2 .667;*{background:#555fd9;margin:-80 102;scale:66%5
---

La cible du 18 novembre montre un cadre rectangulaire orange au centre d'un fond bleu violet. Ses deux côtés sont deux fois plus épais que le haut et le bas. À gauche et à droite, deux barres horizontales sont coupées par les bords du canevas, comme deux autres cadres qui continueraient dehors. Mohamed Ali donne la même bordure en tirets à html et à body, puis étire html en largeur et body en hauteur. Les tirets de html font les barres, le haut et le bas du cadre. Ceux de body font ses deux côtés.

Les **Couleurs pédagogiques** permettent de distinguer les tirets de html et ceux de body, et la **Vue large** montre ceux qui tombent hors du canevas.

{% include animations/2025-11-18.html lang=page.lang %}

## Le code, aéré

```css
<stYle>                         /* se retrouve dans head */
* {                             /* html et body */
  border: 32Q dashed#f2a842;    /* 30px, des tirets de 60px */
  scale: 2 .667;                /* html : 800 × 200,1px */
  * {                           /* body */
    background: #555fd9;        /* passe au canevas */
    margin: -80 102;            /* 136 × 400px avant tout scale */
    scale: 66%5                 /* 0,66 et 5, en plus du scale de html */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans head, et aucun des deux n'est affiché. body est vide. Il reste deux boîtes, l'une dans l'autre : html et body.

`*` vise les deux. Le `*` imbriqué vise ce qui est dans un autre élément, donc body mais pas html. body reçoit la bordure de la première règle, et son propre `scale` remplace celui de la première règle.

### 2. Les tirets de html

html n'a pas de marge. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit le canevas : 400 × 300px.

`32Q` fait 30,24px, et Chrome dessine une bordure de 30px. J'ai mesuré les tirets sans aucun `scale`. Chacun fait 60px de long, deux fois l'épaisseur de la bordure. Il y en a un à chaque bout d'un côté, et Chrome ajuste les vides pour que tout tienne.

Sur les 400px du haut et du bas, cela fait cinq tirets et quatre vides de 25px : 5 × 60 + 4 × 25 = 400. Le tiret du milieu est exactement au centre, de x = 170 à x = 230.

### 3. body reçoit le même motif, debout

Entre les bordures de html, il reste 340 × 240px. Pour body :

- la largeur fait 340 − 2 × 102 = 136px ;
- en mode quirks, body remplit la hauteur de html. Les marges sont négatives, elles s'ajoutent donc : 240 + 2 × 80 = 400px.

Les côtés de body font 400px de long, comme le haut de html. Ils reçoivent le même motif : cinq tirets, avec celui du milieu au centre, de y = 120 à y = 180.

### 4. Deux scale qui se multiplient

Les deux boîtes ont leur centre en (200 ; 150), le centre du canevas. Chaque `scale` agit autour de ce point.

html est étiré par 2 en largeur et par 0,667 en hauteur. body est dans html, il reçoit donc aussi ce `scale`, puis le sien. `66%5` est l'écriture courte de `66% 5`, donc 0,66 et 5 :

- en largeur, 2 × 0,66 = 1,32 ;
- en hauteur, 0,667 × 5 = 3,335.

| | avant | après | x | y |
| --- | --- | --- | --- | --- |
| html | 400 × 300px | 800 × 200,1px | -200 à 600 | 49,95 à 250,05 |
| body | 136 × 400px | 179,52 × 1334px | 110,24 à 289,76 | -517 à 817 |

Les tirets sont étirés avec les boîtes. En haut et en bas de html, un tiret passe à 120px de long et 20,01px d'épaisseur. Sur les côtés de body, un tiret passe à 39,6px de large et 200,1px de haut.

### 5. Ce qui tombe dans le canevas

En haut et en bas de html, les cinq tirets vont maintenant de x = -200 à -80, de -30 à 90, de 140 à 260, de 310 à 430 et de 480 à 600. Le premier et le dernier sont hors du canevas. Le deuxième et le quatrième sont coupés par ses bords : ce sont les barres. Celui du milieu est entier. Les côtés gauche et droit de html sont eux aussi hors du canevas.

De chaque côté de body, seul le tiret du milieu touche le canevas. Celui du dessus s'arrête à y = -33,4, et celui du dessous commence à y = 333,4. Le haut et le bas de body sont encore plus loin.

Ce tiret du milieu va de y = 49,95 à y = 250,05, exactement comme html. Les côtés du cadre commencent et s'arrêtent donc au même niveau que les barres.

### 6. Le cadre se ferme parce que body est transparent

Seul body a un fond. html n'en a pas, le navigateur donne donc celui de body à tout le canevas, et body ne le peint pas dans sa propre boîte.

Entre les deux côtés de body, les tirets du milieu de html restent visibles. Ils vont de x = 140 à x = 260, et l'intérieur du cadre va de 150 à 250. Ils passent d'environ 10px sous chaque côté de body, dans le même orange, et le cadre a l'air d'une seule pièce.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| cadre | 110 à 290 | 50 à 250 | 180 × 200px |
| intérieur du cadre | 150 à 250 | 70 à 230 | 100 × 160px |
| barres du haut | 0 à 90, 310 à 400 | 50 à 70 | 90 × 20px chacune |
| barres du bas | 0 à 90, 310 à 400 | 230 à 250 | 90 × 20px chacune |

Tous les bords sont nets : la cible n'a que deux couleurs.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure, écrite une fois, sert aux deux boîtes. Les deux `scale` lui donnent une épaisseur différente sur chacune : environ 20px sur html et 40px sur body.
- Avec les deux règles écrites côte à côte, `*{…}* *{…}`, la même image prend 95 caractères.
- Le fond doit rester dans la règle imbriquée. Déplacé dans la première (93 caractères aussi), il va aussi à html, et body peint alors le sien. Il cache les tirets du milieu de html, le cadre perd son haut et son bas, et 5 353 pixels changent.
- Les -80px donnent à body le bon nombre de tirets. Avec `-60` (93 caractères aussi), body fait 360px de haut. Ses côtés n'ont plus que quatre tirets, avec un vide au centre, et 19 515 pixels changent.
- Avec `solid` à la place de `dashed` (92 caractères), plus rien ne sépare le cadre des barres, et 13 515 pixels changent.
- `102` fixe la largeur du cadre. Avec `100` (93 caractères aussi), body fait 140px de large, 184,8px après les `scale`, et 2 957 pixels changent.
- Sans le `scale` de body (82 caractères), body prend celui de la première règle, `2 .667`, en plus de celui de html. Il passe à 544px de large, et 29 646 pixels changent.
- `66%5` : le `%` termine le premier nombre, il n'y a donc pas besoin d'espace avant le 5. Avec `.66 5`, la même image prend 94 caractères.
- `.667` n'a pas de zéro avant le point. Avec `0.667`, la même image prend 94 caractères.
- `32Q` prend un caractère de moins que `30px`, qui donne la même image en 94 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 97 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 94 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 103 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 3 542 pixels diffèrent de la cible. Ils sont tous le long des bords des formes, sur huit lignes et cinq colonnes de pixels, où mon rendu mélange l'orange et le bleu. Partout ailleurs, les deux images sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 54 943 pixels changent. Ajouter `px` ne suffit pas : html ne fait plus que 60px de haut avant les `scale`, et body aussi. Dans ce cas, 42 079 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
