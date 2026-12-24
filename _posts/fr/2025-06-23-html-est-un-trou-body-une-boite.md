---
title: "html est un trou, body une boîte : une forme à quatre lobes en 134 caractères"
ref: 2025-06-23
permalink: /fr/2025/06/23/html-est-un-trou-body-une-boite/
description: "Comment une ombre géante percée d'un trou, avec body par-dessus, dessine la forme à quatre lobes et le disque rouge de la cible CSS Battle du 23 juin 2025."
target: /assets/targets/2025-06-23.png
target_url: https://cssbattle.dev/play/xOUPIcxfaYWRfFkJZbrd
colors: ["#5a9f48", "#fade8b", "#d24444"]
player: jrojko
chars: 134
score: 711.53
match: 100
code: |
  <style>*{margin:20-20;background:radial-gradient(1q,#D24444 32q,#FADE8B);border-radius:32q}&{margin:70 140;box-shadow:0 0 0 9in#5A9F48
---

La cible du 23 juin montre une forme jaune pâle sur un fond vert. Elle a quatre lobes arrondis, un de chaque côté, et un disque rouge au centre. Juraj Rojko la dessine avec html et body, rien d'autre. html donne une forme haute, body une forme large, et les deux ont le même fond et les mêmes arrondis. Le vert est une ombre géante autour de html. html lui-même est un trou dans cette ombre, et on y voit la page.

Les **Couleurs pédagogiques** permettent de distinguer la page, body et l'ombre. La **Vue large** montre l'ombre qui dépasse du canevas.

{% include animations/2025-06-23.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 20-20;                /* seul body la garde : 160 × 120px */
  background: radial-gradient(
    1q,                         /* un cercle de moins de 1px */
    #D24444 32q,                /* rouge jusqu'à 30,24px */
    #FADE8B                     /* puis jaune d'un coup */
  );
  border-radius: 32q            /* 30,24px */
}
& {                             /* html */
  margin: 70 140;               /* 120 × 160px */
  box-shadow: 0 0 0 9in#5A9F48  /* 864px de vert de chaque côté */
```

## Comment ça marche

### 1. Deux boîtes qui se croisent

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges, et body remplit html, moins ses propres marges.

`*` vise tous les éléments, et `&` vise html. Pour html, les deux règles ont le même poids, c'est donc la dernière qui gagne : `70 140`. body ne reçoit que `20-20`, soit 20px en haut et en bas et -20px sur les côtés.

- html : 400 − 2 × 140 = 120px de large, 300 − 2 × 70 = 160px de haut ;
- body : 120 + 2 × 20 = 160px de large, 160 − 2 × 20 = 120px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 140 à 260 | 70 à 230 | 120 × 160px |
| body | 120 à 280 | 90 à 210 | 160 × 120px |

Les deux ont le même centre, (200 ; 150). html dépasse de 20px en haut et en bas, body de 20px à gauche et à droite. `border-radius:32q` arrondit leurs huit coins. `1q` fait un quart de millimètre, soit 0,945px, le rayon est donc de 30,24px. Voilà les quatre lobes.

### 2. Un dégradé au bord net

Quand la taille d'un dégradé radial est une seule longueur, ce dégradé est un cercle. Ici, son rayon ne fait que `1q`.

L'arrêt du rouge est à `32q`, bien au-delà de ce cercle. Le jaune n'a pas de position. Comme c'est la dernière couleur, il va au bout du dégradé, à `1q`. Mais un arrêt ne peut pas passer avant le précédent, il est donc repoussé à `32q` aussi. Le rouge et le jaune changent au même endroit : on obtient un disque rouge au bord net, de 30,24px de rayon, et du jaune tout autour.

### 3. Le fond de html va à la page

Un fond posé sur html n'est pas peint dans sa boîte. Il va à tout le canevas. Il garde la taille et la position de html, il se répète donc : un carreau de 120 × 160px après l'autre.

Sans l'ombre, on le voit. Le canevas est jaune, avec un disque rouge tous les 120px en largeur et tous les 160px en hauteur. Les centres sont à x = 80, 200 et 320, et à y = -10, 150 et 310. Les rangées du haut et du bas sont coupées par les bords du canevas.

### 4. Une ombre percée d'un trou

`box-shadow:0 0 0 9in` n'a ni décalage ni flou. Elle n'a qu'un étalement : 9 × 96 = 864px de chaque côté de html. Cela couvre le canevas et tous les disques en trop.

Une ombre extérieure n'est jamais peinte sous sa propre boîte. Il y a donc un trou dans le vert, de 120 × 160px, avec les arrondis de html. Le jaune qu'on y voit est celui de la page.

### 5. body par-dessus

body est dans html, il est donc peint après l'ombre de html. Il couvre le vert sur 20px à gauche et à droite : ce sont les deux lobes des côtés. Sans body, ils disparaissent, et 4 163 pixels changent.

Le disque rouge est là deux fois, au même endroit : une fois sur la page, dans le trou, et une fois sur body. Celui de body couvre l'autre. Avec un fond jaune uni sur html, aucun pixel ne change. Avec un fond jaune uni sur body, il n'y a plus de disque.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| forme entière | 120 à 280 | 70 à 230 | 160 × 160px |
| disque rouge | 170 à 230 | 120 à 180 | 60 × 60px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le fond et les arrondis sont écrits une seule fois, dans `*`. Avec une règle par boîte, `&{` et un `*{` imbriqué, la même image prend 203 caractères.
- `&` doit venir après `*`. Dans l'autre ordre (134 caractères aussi), html reçoit `20-20` lui aussi. Il fait 440px de large, et 81 733 pixels changent.
- L'ombre est seulement sur html. Placée dans `*` (134 caractères aussi), body en a une également. Elle couvre les lobes du haut et du bas, et 4 243 pixels changent.
- `1q` fait du dégradé un cercle, et pousse le jaune contre le rouge. Sans lui (131 caractères), le dégradé est une ellipse et les couleurs se mélangent : 20 432 pixels changent. Avec `#FADE8B 0` à la place de `1q` (133 caractères), le bord est net, mais le disque reste une ellipse, et 724 pixels changent. `circle` et `#FADE8B 0` donnent la même image en 140 caractères.
- Le rouge a besoin de son `32q`. Sans lui (130 caractères), le dégradé s'arrête à `1q`, et les 2 876 pixels rouges deviennent tous jaunes.
- `32q` prend un caractère de moins que `30px`, et il est là deux fois. Avec `30px`, le code prend 136 caractères. Le rayon du disque et celui des coins perdent 0,24px, et 425 pixels changent, sur les bords seulement.
- `9in` est une grande longueur en trois caractères. Avec `300px`, la même image prend 136 caractères. `1in` est aussi court, mais ne fait que 96px : le vert s'arrête avant les bords du canevas, et 29 337 pixels changent.
- Une ombre a besoin d'une unité, même en mode quirks. Avec `999` (134 caractères aussi), tout le `box-shadow` est ignoré, et 97 745 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 143 caractères. Cela compte un espace : dans `20px-20px`, le signe moins ferait partie de l'unité.
- Pas d'espace dans `20-20`, ni avant le `#` de l'ombre. Chacun de ces espaces donne la même image en 135 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 143 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son fond est `#5a9e47`, et non `#5a9f48`. Pour comparer, je donne à chaque pixel la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), 127 pixels diffèrent alors de la cible. Ils sont tous sur le bord du disque ou sur les coins arrondis, à moins de 0,6px de la courbe. Les bords rectilignes sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées. html est une bande de 8px de haut, en haut du canevas, et 25 825 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 20px de haut, body n'a pas de hauteur, et 22 163 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
