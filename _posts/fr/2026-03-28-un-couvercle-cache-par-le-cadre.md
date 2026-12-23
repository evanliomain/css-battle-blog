---
title: "Un couvercle caché par le cadre : un U encadré en 105 caractères"
ref: 2026-03-28
permalink: /fr/2026/03/28/un-couvercle-cache-par-le-cadre/
description: "Comment un seul outline, partagé par html et body, dessine la cible CSS Battle du 28 mars 2026, un U bleu clair suspendu dans un cadre de la même couleur."
target: /assets/targets/2026-03-28.png
target_url: https://cssbattle.dev/play/EdA0j1sNi61zNATEYiZe
colors: ["#70ccdb", "#129"]
player: levito
chars: 105
score: 747.04
match: 100
code: |
  <style>*{margin:60 80;outline:32q solid#70CCDB;*{margin:0 90 40;border-radius:0 0 1in 1in;background:#129
---

La cible du 28 mars, c'est un U bleu clair suspendu dans un cadre rectangulaire de la même couleur, sur un fond bleu marine. Veit Lehmann la dessine avec un seul outline, donné à html et à body. L'outline de html est le cadre. L'outline de body est une forme fermée, à fond rond. Son côté du haut est exactement sous le cadre, on ne voit donc plus qu'un U.

Les **Couleurs pédagogiques** montrent les deux outlines, et le côté que le cadre cache.

{% include animations/2026-03-28.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  margin: 60 80;                 /* html : une boîte de 240 × 180 */
  outline: 32q solid #70CCDB;    /* 30px autour de chaque boîte */
  * {                            /* body seulement */
    margin: 0 90 40;             /* une boîte de 60 × 140, en haut de html */
    border-radius: 0 0 1in 1in;  /* un fond rond */
    background: #129;            /* va sur tout le canevas */
```

## Comment ça marche

### 1. Une règle dans une règle

Le premier `*` vise html et body. Le second est imbriqué dedans : il vise les éléments qui sont à l'intérieur d'un autre. html n'est dans rien, donc des deux boîtes, seul body reçoit la seconde règle.

Les deux règles donnent une marge à body. Elles ont la même spécificité, c'est donc la dernière qui gagne : body a `margin:0 90 40`. Mais la seconde règle ne dit rien de l'outline, body garde donc celui de la première.

### 2. Deux boîtes, taillées par leurs marges

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks. Dans ce mode, une longueur sans unité est en px, et html et body remplissent tous les deux la hauteur disponible, moins leurs marges.

- html a 60px au-dessus et en dessous, et 80px de chaque côté. Dans une page de 400 × 300, il reste une boîte de 240 × 180, en (80 ; 60).
- body a 0 au-dessus, 90px de chaque côté et 40px en dessous. Dans html, il reste une boîte de 60 × 140, en (170 ; 60).

Les deux boîtes ont donc le même bord haut, à y = 60.

### 3. Le cadre

Un outline est dessiné à l'extérieur de sa boîte, et il ne prend pas de place dans la mise en page. `q` est un quart de millimètre, 0,945px, donc 32q font 30,24px. Mon Chrome arrondit à 30px, vers le bas.

Autour de html, cela donne un cadre de 300 × 240, de (50 ; 30) à (350 ; 270). Il fait 30px d'épaisseur.

### 4. Un fond rond

`border-radius:0 0 1in 1in` arrondit les deux coins du bas de body. `1in` fait 96px, mais deux coins de 96px demandent 192px, et body ne fait que 60px de large. Le navigateur réduit les rayons jusqu'à ce qu'ils tiennent : 96 × 60 / 192 = 30px. Les deux coins se rejoignent au milieu, et le bas est un demi-cercle.

### 5. L'outline suit les coins

L'outline fait le tour de la boîte arrondie. Son bord intérieur est le bord de la boîte, avec un rayon de 30px. Son bord extérieur est 30px plus loin, avec un rayon de 60px. Les coins du haut ont un rayon de 0, et là l'outline reste carré.

L'outline de body est une forme fermée : deux bras, un fond rond, et un côté droit en haut. Il va de y = 30 à y = 230. Le cadre reprend à y = 240, ce qui laisse 10px de bleu marine sous le U.

### 6. Le couvercle caché

Le côté du haut de cet outline va de y = 30 à y = 60, entre x = 140 et x = 260. La barre du haut du cadre est aussi entre y = 30 et y = 60, car les deux boîtes ont le même bord haut et le même outline. Le couvercle est entièrement dans la barre.

J'ai colorié l'outline de html en rouge et celui de body en vert vif pour voir lequel est au-dessus. C'est celui de html : le cadre est tout rouge, et le vert n'apparaît que sous y = 60. Dans le vrai code, les deux ont la même couleur : les bras du U et le cadre ne font qu'une forme.

### 7. Le fond bleu marine

`background:#129` est seulement sur body, une petite boîte. Mais html n'a pas de fond, celui de body est donc peint sur tout le canevas. J'ai vérifié avec un fond rouge sur html : le canevas devient rouge, et il ne reste du bleu marine que dans le U, dans la boîte de body.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Un outline est écrit, deux sont dessinés. S'il passe dans la seconde règle (105 caractères aussi), seul body l'a : le cadre disparaît, et 25 200 pixels changent.
- L'imbrication est courte. `body{` après une première règle fermée donne la même image en 108 caractères, et `* *{` en 107.
- `margin:0 90 40` a trois valeurs : le haut, les côtés, le bas. Sans le `40` (102 caractères), body descend jusqu'en bas de html, le U rentre dans la barre du bas, et 4 394 pixels changent.
- Sans marge à lui (90 caractères), body prend le `60 80` de la première règle. L'outline de body devient un petit bol loin du cadre, son couvercle se voit, et 9 260 pixels changent.
- Les longueurs sans unité marchent en mode quirks. Avec `px` dans les deux marges, la même image prend 113 caractères.
- `1in` est court, et il doit seulement être assez grand. `30px` deux fois donne la même image en 107 caractères, et `9in` deux fois la donne en 105.
- Les deux zéros gardent les coins du haut carrés. Avec `border-radius:1in` (97 caractères), les quatre coins de body sont ronds, les bras se courbent là où ils touchent le cadre, et 615 pixels changent.
- Un rayon en % est une part de chaque côté. `0 0 50%50%` fait un caractère de moins (104 en tout), mais cela donne 30px en largeur et 70px en hauteur : le bas du U est une longue demi-ellipse, et 1 897 pixels changent.
- `32q` fait un caractère de moins que `30px`, qui donne la même image en 106.
- Pas besoin d'espace entre `solid` et `#`. Avec une espace, la même image prend 106 caractères.
- `#129` est l'écriture courte de `#112299`, qui donne la même image en 108 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 115 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible. 259 pixels diffèrent de la cible de plus de 8 dans un canal, tous sur les bords courbes du U. Le bleu marine de l'image cible est aussi à un niveau de `#129` dans chaque canal, ce qui ne se voit pas à l'œil. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
