---
title: "Plus large que le canevas, mais moins haut : cinq rectangles bruns en 88 caractères"
ref: 2024-11-22
permalink: /fr/2024/11/22/plus-large-que-le-canevas-mais-moins-haut/
description: "Comment html et body, avec la même bordure de 75px et un body étiré 2,57 fois en largeur, laissent voir les cinq rectangles bruns de la cible CSS Battle du 22 novembre 2024."
target: /assets/targets/2024-11-22.png
target_url: https://cssbattle.dev/play/MtoB9OoctEEuqYNekfKG
colors: ["#ecd5e4", "#984842"]
player: levito
chars: 88
score: 772.9
match: 100
code: |
  <style>*{margin:0 60;border:80q solid#ECD5E4;background:#984842;*{margin:-45;scale:257%1
---

La cible du 22 novembre montre un rectangle brun-rouge au centre d'un fond rose pâle, et quatre petits dans les angles. Veit Lehmann ne dessine pas le brun, mais le rose : c'est la bordure de deux boîtes, l'une sur l'autre. html est debout, aussi haut que le canevas mais moins large. body est étiré jusqu'à être plus large que le canevas, mais moins haut. Il ne reste du brun que là où il n'y a ni l'un ni l'autre, dans les angles, et dans le trou de body, au centre.

Les **Couleurs pédagogiques** permettent de distinguer les deux bordures, et la **Vue large** montre jusqu'où body dépasse du canevas.

{% include animations/2024-11-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  margin: 0 60;                  /* html : 280 × 300px */
  border: 80q solid#ECD5E4;      /* 75px, le rose */
  background: #984842;           /* le brun */
  * {                            /* body */
    margin: -45;                 /* 220 × 240px */
    scale: 257% 1                /* plus large, même hauteur */
```

## Comment ça marche

### 1. Ce que demande la cible

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| centre | 110 à 290 | 105 à 195 |
| angles de gauche | 0 à 60 | 0 à 30, 270 à 300 |
| angles de droite | 340 à 400 | 0 à 30, 270 à 300 |

Le grand rectangle fait 180 × 90px, et les petits font 60 × 30px.

### 2. html est debout

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. Le premier `*` vise les deux.

La page n'a pas de doctype, elle est donc en mode quirks, où une marge sans unité est lue en pixels, et où html remplit la hauteur de la fenêtre. Avec 60px de chaque côté, html va de x = 60 à x = 340, et de y = 0 à y = 300.

`80q` font 75,6px, et Chrome dessine une bordure de 75px. À l'intérieur de la bordure, il reste un trou de 280 − 150 = 130px sur 300 − 150 = 150px.

Le fond de html ne reste pas dans sa boîte : il va sur tout le canevas. Il y a donc du brun dans le trou, mais aussi à gauche et à droite de html, dans deux bandes de 60px de large.

### 3. body, avec la même bordure

En mode quirks, body remplit lui aussi la hauteur de son parent. Avec `margin:-45`, il dépasse de 45px de chaque côté du trou de html : 130 + 90 = 220px de large, et 150 + 90 = 240px de haut.

Il a la même bordure de 75px que html, son propre trou fait donc 70 × 90px. body couvre le trou de html, et montre son propre fond dans son propre trou.

De haut en bas, tout est bon : body va de y = 30 à y = 270, et son trou de y = 105 à y = 195. De gauche à droite, le trou fait 70px de large au lieu de 180px, et les deux bandes brunes descendent jusqu'en bas.

### 4. Étiré en largeur seulement

`scale:257%1` est l'écriture courte de `257% 1` : 2,57 fois la largeur, et la même hauteur. body est étiré autour de son centre, x = 200, et ses bordures avec lui :

| | avant | après | cible |
| --- | --- | --- | --- |
| bord gauche de body | 90 | -82,7 | 0 ou moins |
| bord gauche du trou | 165 | 110,05 | 110 |
| bord droit du trou | 235 | 289,95 | 290 |
| bord droit de body | 310 | 482,7 | 400 ou plus |

Les bordures des côtés font maintenant 75 × 2,57 = 192,75px de large. Elles dépassent du canevas, et couvrent les deux bandes brunes de y = 30 à y = 270. Celles du haut et du bas font toujours 75px de haut.

### 5. Les cinq rectangles

- **Celui du centre** est le fond de body, dans le trou de sa bordure.
- **Les quatre des angles** sont le fond de html, sur le canevas. html les arrête à x = 60 et x = 340. body les arrête à y = 30 et y = 270.

Entre les angles, en haut et en bas, le rose est la bordure de html. Partout ailleurs, c'est la bordure de body.

### 6. Pourquoi 257 %

Une seule valeur, `-45`, règle trois tailles : les 30px des angles, la hauteur du trou et sa largeur. Les deux hauteurs sont bonnes, et la largeur est ce qui en sort : 70px. Pour la cible, il en faut 180 / 70 = 2,5714 fois plus.

Avec `256%`, le trou fait 179,2px de large, et avec `258%`, il fait 180,6px. Dans les deux cas, 180 pixels diffèrent de la cible, comme avec `257%`, mais jusqu'à 64 et 49 niveaux sur 255. Avec `257%`, c'est 7 niveaux au plus.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure et le fond sont écrits une fois pour deux boîtes. Écrits une seconde fois pour body, ils donnent la même image en 131 caractères.
- Sans le scale (76 caractères), 38 700 pixels changent. Avec `scale:257%` (87 caractères), body est étiré en hauteur aussi, il cache les angles, et 32 760 pixels changent.
- Un scale plus rond demande une seconde marge. Avec `margin:-45-40;scale:3 1` ou `margin:-45-55;scale:2 1`, le trou fait exactement 180px de large, et dans mon Chrome aucun pixel ne diffère de la cible. Les deux prennent 89 caractères.
- `257%1` se passe d'espace grâce au `%`. `2.57 1` donne la même image en 89 caractères.
- Le scale doit être sur body. Dans la première règle (88 caractères aussi), il étire également html : html remplit la largeur, les angles disparaissent, et 27 180 pixels changent.
- Le -45 est exact. Avec `-44` (88 caractères aussi), 1 128 pixels changent. Avec `0` (86 caractères), body n'a plus de trou, et 29 700 pixels changent.
- Le fond de body est nécessaire. Avec `background:0` pour body (101 caractères), son trou est transparent : la bordure de html se voit des deux côtés, et 4 500 pixels changent.
- `80q` prend un caractère de moins que `75px`, qui donne la même image en 89 caractères. Avec `79q`, la bordure fait 74px et 2 268 pixels changent. Avec `81q`, elle fait 76px et 1 992 pixels changent.
- La bordure a besoin de son unité : avec `80` (87 caractères), toute la déclaration est ignorée, et le canevas est entièrement brun.
- Les deux couleurs ont besoin de leur `#`, même en mode quirks. Sans celui du brun (87 caractères), le fond est ignoré, et les cinq rectangles sont blancs. Avec un espace à la place de celui du rose (88 caractères aussi), la bordure est ignorée, et le canevas est entièrement brun.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 92 caractères.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 90 caractères, et 91 avec `}body{`.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 98 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 180 pixels diffèrent de la cible, de 7 niveaux sur 255 au plus. Ce sont la première et la dernière colonne du grand rectangle : ses bords sont à x = 110,05 et x = 289,95, il y a donc un peu de rose dans ces pixels. Avec `scale:calc(18/7)1`, aucun pixel ne diffère de la cible.

body dépasse du bord droit du canevas, la page fait donc 483px de large, et elle peut défiler de 83px. Avec une police monospace de 60px sur tous les éléments, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 27 400 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, et 52 200 pixels changent. Avec en plus `box-sizing:border-box;height:100%` pour les deux et `height:240px` pour body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
