---
title: "Deux tables, dont une à l'envers : une créature crème en 112 caractères"
ref: 2026-03-01
permalink: /fr/2026/03/01/deux-tables-dont-une-a-l-envers/
description: "Comment une ombre intérieure dessine une table sur html et sur body, et comment scale:-1 met la seconde à l'envers : la cible CSS Battle du 1er mars 2026."
target: /assets/targets/2026-03-01.png
target_url: https://cssbattle.dev/play/3yjzftqyau0TTVANhkv6
colors: ["#ffedb7", "#ac342e"]
player: underdude
chars: 112
score: 737.55
match: 100
code: |
  <style>*{box-shadow:inset 0 5pc 0 53q#FFEDB7;margin:70 90 5%40;*{background:#AC342E;margin:-50-50 50 50;scale:-1
---

La cible du 1er mars montre une forme crème sur un canevas rouge brique. On dirait une petite créature en pixels : un corps large, deux pattes carrées en haut et deux en bas. Celles du bas sont 50px plus à gauche que celles du haut. Janne Ala-Äijälä la dessine avec deux tables, dont une à l'envers. html et body partagent une ombre intérieure, qui dessine une table, et body fait un demi-tour.

Les **Couleurs pédagogiques** distinguent les deux tables. Dans l'image finale, elles ont le même crème.

{% include animations/2026-03-01.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                      /* html et body */
  box-shadow: inset 0 5pc 0 53q #FFEDB7; /* 80px plus bas, 50px d'étalement, crème */
  margin: 70 90 5% 40;                   /* html : 270 × 210px */
  * {                                    /* body, dans html */
    background: #AC342E;                 /* rouge brique, part sur le canevas */
    margin: -50 -50 50 50;               /* même taille, 50px à droite et 50px en haut */
    scale: -1;                           /* un demi-tour */
```

## Comment ça marche

### 1. html fait 270 × 210px

Il n'y a pas de doctype, donc la page est en mode quirks. Là, une marge sans unité est en px, et html remplit la hauteur de la fenêtre, moins ses marges.

`margin:70 90 5%40`, ce sont quatre valeurs : 70px en haut, 90px à droite, `5%` en bas et 40px à gauche. Un pourcentage dans une marge est une part de la largeur, même en bas : 5 % de 400, c'est 20px.

html fait 400 - 90 - 40 = 270px de large et 300 - 70 - 20 = 210px de haut. Il va de x = 40 à 310, et de y = 70 à 280.

### 2. Une ombre avec un trou

Une ombre `inset` se peint à l'intérieur de la boîte, autour d'un trou. `53q`, c'est l'étalement : 53 quarts de millimètre, soit 50,08px. Le trou est plus petit que la boîte d'autant de chaque côté. Il reste 170 × 110px, au pixel près.

`5pc`, c'est le décalage vertical : 5 picas de 16px, soit 80px. Le trou descend de 80px, et va de y = 200 à 310. La boîte s'arrête à y = 280, donc le trou la dépasse de 30px. Il ne reste pas de crème en bas.

Ce qui reste est une table : un plateau de 130px, et deux pieds de 50px de large et 80px de haut. Les pieds vont de x = 40 à 90 et de 260 à 310.

### 3. body, même taille, 50px plus loin

Le `*` imbriqué ne vise que ce qui est à l'intérieur d'un autre élément. À l'écran, c'est body. Il reçoit sa propre marge.

`-50-50 50 50`, ce sont aussi quatre valeurs, car un signe moins commence un nouveau nombre : -50 en haut, -50 à droite, 50 en bas, 50 à gauche. Dans chaque sens, la somme des deux marges vaut 0. body a donc la taille de html, 270 × 210px, mais il est 50px plus à droite et 50px plus haut. Il va de x = 90 à 360, et de y = 20 à 230.

### 4. Un demi-tour

Le premier `*` vise aussi body, qui reçoit donc la même ombre : la même table, les pieds en bas.

`scale:-1` retourne body à l'horizontale et à la verticale. Cela revient à un demi-tour autour de son centre, (225 ; 125). body retombe sur le même rectangle, mais ses pieds pointent maintenant vers le haut. Ils vont de x = 90 à 140 et de 310 à 360. Son plateau est maintenant en bas, de y = 100 à 230.

Sans `scale:-1`, les deux tables sont dans le même sens, et il n'y a pas de pattes en haut.

### 5. Un fond qui quitte sa boîte

html n'a pas de fond. Dans ce cas, le navigateur prend celui de body pour tout le canevas, et ne le peint pas dans la boîte de body.

C'est important ici. body est peint après html, donc il est devant. Son trou va de x = 140 à 310, et descend jusqu'à y = 100. html commence à y = 70, donc une bande de son crème, haute de 30px, se voit par le trou. Une boîte rouge cacherait cette bande.

### 6. Deux tables font une créature

| Partie de l'image | Dessinée par |
| --- | --- |
| pattes du haut, x = 90 à 140 et 310 à 360 | les pieds de body |
| pattes du bas, x = 40 à 90 et 260 à 310 | les pieds de html |
| côté gauche, x = 40 à 90 | html |
| côté droit, x = 310 à 360 | body |
| bande entre les pattes du haut, y = 70 à 100 | html, par le trou de body |
| milieu, y = 100 à 200 | les deux |
| bande entre les pattes du bas, y = 200 à 230 | body, sur le trou de html |

L'image est son propre demi-tour, autour du centre du canevas. C'est pour cela qu'une seule table, dessinée deux fois, suffit.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- `*{…;*{` partage une ombre entre deux boîtes. Avec `&{…;*{` à la place, body ne reçoit pas l'ombre de html. Il faut l'écrire deux fois, et la même image prend 148 caractères.
- Le `*` imbriqué prend 3 caractères de moins que `body`, qui en demande 115 pour la même image.
- `scale:-1` prend 8 caractères. Avec `rotate:180deg`, la même image prend 117 caractères. À la place du demi-tour, body peut avoir sa propre ombre avec un décalage de `-5pc` : la même image en prend 139.
- Le fond doit être dans la règle imbriquée. Dans la première, la longueur est la même (112), mais html le reçoit aussi. Le canevas prend alors le fond de html, et body peint son propre rouge dans sa boîte. La bande de html est cachée, et 5 100 pixels changent.
- Le `%` termine le nombre, donc `5%40` n'a pas besoin d'espace et prend 4 caractères. `20 40` en prend 5, et la même image en prend 113.
- Le décalage n'a pas besoin d'être exact. Les deux tables se recouvrent, et chacune cache l'endroit où le plateau de l'autre s'arrête. Avec `4pc` (64px) ou `6pc` (96px), aucun pixel ne change. Avec `3pc` (48px), le trou n'atteint plus le bas de la boîte. Avec `7pc` (112px), chaque plateau fait 162px d'épaisseur, et dépasse de 2px de l'autre table. Dans les deux cas, 680 pixels changent.
- `5pc` prend un caractère de moins que `80px`, qui en demande 113.
- `53q` fait 0,08px de plus que les 50px de la cible. `50px` demande 113 caractères. Les valeurs voisines déplacent les bords des pieds : avec `52q`, 462 pixels changent, et avec `54q`, 200.
- Dans une ombre, l'unité est obligatoire, même en mode quirks. Avec `80` à la place de `5pc`, l'ombre n'est pas valide, et il ne reste que le canevas rouge : 61 400 pixels changent.
- `-50-50` n'a pas besoin d'espace avant le signe moins, ni `53q#FFEDB7` avant le `#`. Avec un espace à l'un de ces endroits, la même image prend 113 caractères.
- `margin:-50-50 50 50` déplace body et remplace la marge partagée avec html. Avec `margin:0;translate:50px -50px`, la même image prend 122 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 122 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine la même forme que la cible, avec les mêmes bords. L'image cible est un JPEG, et ses couleurs varient un peu autour de la forme. 456 pixels en diffèrent de plus de 8 sur un canal, jusqu'à 43, et tous sont à 6px au plus d'un bord. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
