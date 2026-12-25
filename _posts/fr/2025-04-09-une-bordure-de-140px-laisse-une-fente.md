---
title: "Une bordure de 140px laisse une fente : deux E face à face en 120 caractères"
ref: 2025-04-09
permalink: /fr/2025/04/09/une-bordure-de-140px-laisse-une-fente/
description: "Comment deux bordures et un masque à trou rond dessinent les deux E face à face de la cible CSS Battle du 9 avril 2025."
target: /assets/targets/2025-04-09.png
target_url: https://cssbattle.dev/play/B9oigbDhlqcRMq3rKk3Q
colors: ["#f58220", "#ffffff"]
player: beo
chars: 120
score: 727.45
match: 100
code: |
  <style>&{border:solid+149q#F58220;margin:0-70;*{border:solid+22q#FFF;margin:-60-20;mask:radial-gradient(1q,#0000,5lh,red
---

La cible du 9 avril montre un E blanc sur un fond orange, et son reflet à droite. Les deux partagent leur longue barre centrale. Leurs bras du haut et du bas sont coupés en arc, comme si un disque orange était posé au centre. Beo donne à html une bordure orange si épaisse qu'il ne reste qu'une fente au milieu : c'est la barre. body ajoute un cadre blanc, et un masque à trou rond le coupe en deux.

Les **Couleurs pédagogiques** permettent de distinguer html, body et le masque, et la **Vue large** montre jusqu'où html dépasse du canevas.

{% include animations/2025-04-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                              /* html */
  border: solid+149q#F58220;     /* 140px, orange */
  margin: 0-70;                  /* 540 × 300px, une fente de 260 × 20px */
  * {                            /* body */
    border: solid+22q#FFF;       /* 20px, blanc */
    margin: -60-20;              /* 300 × 140px, plus grand que la fente */
    mask: radial-gradient(1q,    /* un cercle */
      #0000,                     /* transparent au centre... */
      5lh,                       /* ...jusqu'à 90px dans mon Chrome */
      red                        /* opaque ensuite */
```

## Comment ça marche

### 1. Deux boîtes

Le code n'a qu'une balise `<style>`. Le navigateur la met dans head, et ajoute html et body.

- En dehors de toute autre règle, `&` vise html.
- Le `*` imbriqué vise tout ce qui est dans html : head, style et body. head et style ne sont pas affichés, seul body compte.

| | x | y | taille | dans la bordure |
| --- | --- | --- | --- | --- |
| html | -70 à 470 | 0 à 300 | 540 × 300px | 260 × 20px |
| body | 50 à 350 | 80 à 220 | 300 × 140px | 260 × 100px |

### 2. html est presque tout en bordure

`149q` fait 149 × 0,945 = 140,79px. Chrome arrondit une bordure au pixel entier inférieur : elle fait 140px d'épaisseur.

Pour la largeur, `margin:0-70` contient deux valeurs, 0 et -70. Les -70px de chaque côté rendent html plus large que le canevas : 400 + 2 × 70 = 540px. Entre les bordures de gauche et de droite, il reste 540 − 2 × 140 = 260px.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks, et html remplit la fenêtre : 300px. Entre les bordures du haut et du bas, il reste 300 − 2 × 140 = 20px.

### 3. La barre centrale n'est pas peinte

L'intérieur de html va de (70 ; 140) à (330 ; 160). Ni html ni body n'ont de fond, on y voit donc le canevas, qui est blanc. Cette fente est la barre centrale.

J'ai vérifié avec un fond rouge sur html. Il s'étend à tout le canevas, mais les bordures couvrent le reste : seuls les 5 200 pixels de la barre deviennent rouges, et 260 × 20 = 5 200.

### 4. body est un cadre autour de la fente

body devrait tenir dans les 260 × 20px de la fente. Ses marges négatives l'agrandissent de tous les côtés : 260 + 2 × 20 = 300px de large, et 20 + 2 × 60 = 140px de haut. En mode quirks, body remplit html en hauteur, et les marges négatives s'y ajoutent.

`22q` fait 20,79px, donc une bordure de 20px. Elle est peinte par-dessus celle de html. Les côtés gauche et droit sont les dos des deux E. Ils touchent les deux bouts de la fente, à x = 70 et x = 330 : la barre rejoint le cadre.

L'intérieur de body est transparent. Entre le cadre et la barre, l'orange est la bordure de html.

### 5. Un masque à trou rond

Un masque ne regarde que l'opacité : body est visible là où le masque est opaque, et disparaît là où il est transparent. `red` pourrait être n'importe quelle couleur opaque, on ne la voit jamais.

- `1q` fait du dégradé un cercle, de moins de 1px de rayon. Son centre est celui de body, (200 ; 150).
- `#0000` est la première couleur, à 0. `red` est la dernière, elle devrait donc être au bout du rayon, à 1q.
- `5lh` est une longueur sans couleur. Ce n'est pas un arrêt mais un repère : il dit où placer le milieu du fondu. Un `lh` est la hauteur d'une ligne de texte, 18px ici dans mon Chrome, `5lh` fait donc 90px.

Dans un dégradé, une position ne peut pas passer avant celle qui est écrite devant elle. `red` est repoussé de 1q à 90px. Le milieu du fondu et sa fin sont alors au même endroit. Tout le fondu garde sa première couleur, transparente, et passe d'un coup au rouge à 90px : le bord est net. Dans mon rendu, chaque pixel est soit tout orange, soit tout blanc.

### 6. Ce que le disque coupe

Le disque a un rayon de 90px, et le cadre ne fait que 140px de haut. Le trou enlève le milieu des bordures du haut et du bas, 5 336 pixels en tout. Les côtés commencent à 130px du centre : ils restent entiers.

À travers le trou, on voit la bordure de html, orange comme le fond. Le disque n'est pas dessiné, c'est seulement un morceau de body qui manque.

La barre centrale traverse le trou sans être coupée. Elle appartient au canevas, et le masque n'agit que sur body.

### 7. Sur la cible

| | x | y |
| --- | --- | --- |
| dos des E | 50 à 70, 330 à 350 | 80 à 220 |
| bras du haut | du dos à l'arc | 80 à 100 |
| barre centrale | 70 à 330 | 140 à 160 |
| bras du bas | du dos à l'arc | 200 à 220 |

Tous ces bords droits tombent exactement en place. Les arcs de la cible suivent un cercle de 90px de rayon autour de (200 ; 150). À gauche, il coupe le bras du haut à x = 143,4 sur son bord supérieur, et à x = 125,2 sur son bord inférieur.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le canevas est blanc par défaut : la barre centrale ne coûte ni couleur ni élément.
- La bordure de html fait aussi le fond. L'orange n'est écrit qu'une fois.
- Sans `margin:0-70` (108 caractères), la fente ne fait que 120px de long, body 160px de large, et 12 488 pixels changent.
- Sans la marge de body (106 caractères), body reprend sa marge par défaut de 8px, et ses bordures écartent la fente. 20 024 pixels changent.
- Sans le masque (82 caractères), le cadre est entier, et 5 336 pixels changent.
- Sans le `5lh` (116 caractères), `red` reste à 1q. Le trou est trop petit pour atteindre le cadre, et les mêmes 5 336 pixels changent.
- Sans le `1q` (117 caractères), le dégradé devient une ellipse qui va jusqu'aux coins de body. Le bord net devient un lent fondu, et 15 828 pixels changent de plus de 8 sur 255.
- `1q` a deux rôles : il demande un cercle, et il place `red` avant le `5lh`. Avec `circle,#0000 5lh,red 0`, la même image prend 126 caractères.
- Avec un espace à la place de la virgule, `#0000 5lh,red`, `5lh` devient un arrêt ordinaire. L'image est la même, et la longueur aussi.
- `149q` prend un caractère de moins que `140px`, `22q` un de moins que `20px`, et `5lh` un de moins que `90px`. Chacune de ces trois valeurs donne la même image en 121 caractères.
- `149q` tombe juste. Avec `148q` ou `150q` (120 caractères aussi), la bordure fait 139px ou 141px d'épaisseur, et 1 564 ou 1 540 pixels changent.
- `0-70` et `-60-20` se passent d'espace : un signe moins commence un nouveau nombre. Avec un espace, chacun donne la même image en 121 caractères.
- Le `+` de `solid+149q` est le signe du nombre. Il sépare les deux mots comme le ferait un espace, pour la même longueur.
- `red` prend un caractère de moins que `#000`, et `#0000` six de moins que `transparent`.
- La règle de body est imbriquée. Côte à côte, avec `* *{`, la même image prend 122 caractères. Avec `body` à la place du `*` imbriqué, elle en prend 123.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 127 caractères, car `-60px -20px` a besoin de son espace.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 131 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 68 pixels diffèrent de la cible. Ils sont tous le long des quatre arcs, à moins de 1px de la courbe. La cible y a des bords adoucis, et le masque coupe au pixel entier.

html dépasse à droite de la fenêtre, la page peut donc défiler sur le côté. Mon rendu cache les barres de défilement. Avec une barre de 15px en bas, html ne fait que 285px de haut, la fente 5px, et 14 424 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 17 784 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 40px de haut, et 22 264 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
