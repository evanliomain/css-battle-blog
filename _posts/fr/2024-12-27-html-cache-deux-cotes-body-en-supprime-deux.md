---
title: "html cache deux côtés, body en supprime deux : un dièse en 96 caractères"
ref: 2024-12-27
permalink: /fr/2024/12/27/html-cache-deux-cotes-body-en-supprime-deux/
description: "Comment une seule bordure sur html et body dessine le dièse de la cible CSS Battle du 27 décembre 2024, une fois que chaque boîte a perdu les deux côtés en trop."
target: /assets/targets/2024-12-27.png
target_url: https://cssbattle.dev/play/iWzEiLip5ozZrISDufHI
colors: ["#61a74e", "#eff8fe"]
player: ludvig
chars: 96
score: 760.21
match: 100
code: |
  <STYLE>*{border:5ch solid#EFF8FE;margin:70-40;*{margin:-80 120;background:#61A74E;border-block:0
---

La cible du 27 décembre montre un dièse blanc bleuté sur un fond vert. Deux barres horizontales traversent tout le canevas, et deux barres verticales plus courtes les croisent. Ludvig donne la même bordure à html et à body. Une bordure a quatre côtés, et chaque boîte n'a besoin que de deux d'entre eux. html pousse ses côtés gauche et droit hors du canevas. body supprime ses côtés haut et bas. Ce qui reste est le dièse.

Les **Couleurs pédagogiques** permettent de distinguer les deux boîtes, et la **Vue large** montre les deux côtés que html cache.

{% include animations/2024-12-27.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {                            /* html, et body aussi */
  border: 5ch solid#EFF8FE;    /* 40px dans mon Chrome, sur quatre côtés */
  margin: 70-40;               /* html : 480 × 160px */
  * {                          /* body */
    margin: -80 120;           /* 160 × 240px, dépasse de html */
    background: #61A74E;       /* va à tout le canevas */
    border-block: 0            /* ni haut, ni bas */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Le premier `*` vise tous les éléments : html, head, body et la balise `<STYLE>`. Le `*` imbriqué ne vise que ce qui est dans un autre élément, donc pas html. head et `<STYLE>` ne sont pas affichés. Il reste deux boîtes, html et body.

body reçoit les deux règles. Quand elles se contredisent, la règle imbriquée vient en dernier et gagne.

| | html | body |
| --- | --- | --- |
| marge, haut et bas | 70px | -80px |
| marge, gauche et droite | -40px | 120px |
| bordure, haut et bas | 40px | aucune |
| bordure, gauche et droite | 40px | 40px |
| fond | aucun | `#61A74E` |

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 5 × 8 = 40px.

### 2. html cache deux côtés

La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges. Cela fait 300 − 2 × 70 = 160px, de y = 70 à y = 230. Ses côtés haut et bas sont les deux barres horizontales.

À gauche et à droite, la marge est de -40px. Une marge négative élargit la boîte : 400 + 2 × 40 = 480px, de x = -40 à x = 440. 40px, c'est aussi l'épaisseur de la bordure. Les côtés gauche et droit se retrouvent donc juste en dehors du canevas, et on n'en voit rien.

### 3. body supprime deux côtés

`border-block:0` retire les côtés haut et bas de body. Les côtés gauche et droit restent : ce sont les deux barres verticales.

L'intérieur de html fait 480 − 2 × 40 = 400px de large, exactement le canevas. Les marges de 120px de body se comptent donc depuis les bords du canevas : body va de x = 120 à x = 280.

En mode quirks, body remplit la hauteur de html, moins ses propres marges. L'intérieur de html fait 160 − 2 × 40 = 80px de haut, de y = 110 à y = 190. Les marges de -80px s'ajoutent : 80 + 2 × 80 = 240px. body va de y = 30 à y = 270, et dépasse html de 40px en haut et en bas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -40 à 440 | 70 à 230 | 480 × 160px |
| body | 120 à 280 | 30 à 270 | 160 × 240px |

### 4. Un fond qui ne cache rien

body est peint par-dessus html, et il a un fond vert. Pourtant, les barres horizontales de html se voient entre les deux barres verticales.

C'est parce que html n'a pas de fond. Le navigateur prend alors celui de body pour tout le canevas, et ne le peint pas une deuxième fois dans la boîte de body. Le vert passe derrière tout le reste.

Avec le fond sur html aussi, body garde le sien. Il cache alors les deux barres horizontales de x = 160 à x = 240, et 6 400 pixels changent : 2 × 80 × 40.

### 5. Sur la cible

| | x | y | taille |
| --- | --- | --- | --- |
| barres horizontales | 0 à 400 | 70 à 110, 190 à 230 | 400 × 40px chacune |
| barres verticales | 120 à 160, 240 à 280 | 30 à 270 | 40 × 240px chacune |

Les barres se croisent dans quatre carrés de 40 × 40px. À ces endroits, la bordure de body est peinte par-dessus celle de html, dans la même couleur.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure n'est écrite qu'une fois. Avec `border-block` sur html et `border-inline` sur body, la couleur est là deux fois, et la même image prend 117 caractères.
- Cacher les côtés de html coûte un caractère : `margin:70-40` au lieu de `margin:70 0`. Avec `70 0` (95 caractères), les deux côtés reviennent sur le canevas. body ne fait alors que 80px de large, ses deux côtés se touchent, et 32 000 pixels changent.
- Les supprimer coûte plus cher. Avec `border-inline:0` et `margin:70 0` dans une règle pour html seul, la même image prend 113 caractères.
- body ne peut pas cacher ses côtés haut et bas hors du canevas, car ses barres s'arrêtent à y = 30 et y = 270. Sans `border-block:0` (81 caractères), ces deux côtés ferment l'espace entre les barres verticales, et 6 400 pixels changent.
- `border-block:0` est plus court que `border-width:0 5ch` : avec cette déclaration, la même image prend 100 caractères.
- Le fond doit être dans la règle de body. Dans la première règle (96 caractères aussi), body cache une partie des barres. Ajouter `background:0` sur body les fait revenir, mais la même image prend alors 109 caractères.
- Les -80px font les bouts du dièse. Avec `margin:0 120` (94 caractères), body s'arrête aux bords intérieurs des barres horizontales, les quatre bouts des barres verticales manquent, et 6 400 pixels changent.
- `5ch` prend un caractère de moins que `40px` ou `10vw`. Chacune de ces deux valeurs donne la même image en 97 caractères.
- `solid#EFF8FE` et `70-40` se passent d'espace. Avec un espace, la même image prend 97 caractères à chaque fois.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 105 caractères. Ce sont quatre unités, plus un espace : `70px-40px` n'est pas valide.
- La règle de body est imbriquée. Avec `}*>*{` à la place de `;*{`, la même image prend 98 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 106 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible.

`5ch` dépend de la police par défaut. Dans mon Chrome, c'est du Times en 16px. Avec Arial sur html, la bordure fait 44px d'épaisseur, et 7 232 pixels changent. Avec une taille de police de 20px, elle fait 50px, et 16 400 pixels changent.

html s'arrête à x = 440, la page peut donc défiler de 40px vers la droite. Mes rendus cachent les barres de défilement. Si votre navigateur en affiche une qui prend de la hauteur, l'image change : avec une barre de 15px, la deuxième barre horizontale remonte de 15px, et les barres verticales s'arrêtent à y = 255.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 57 920 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, les barres verticales disparaissent, et 38 400 pixels changent. Avec en plus une hauteur de 80px sur html et de 240px sur body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
