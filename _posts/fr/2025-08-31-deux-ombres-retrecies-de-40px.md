---
title: "Deux ombres rétrécies de 40px : un contour noir aux coins blancs en 120 caractères"
ref: 2025-08-31
permalink: /fr/2025/08/31/deux-ombres-retrecies-de-40px/
description: "Comment une boîte invisible et ses trois ombres, une agrandie et deux rétrécies, dessinent la cible CSS Battle du 31 août 2025."
target: /assets/targets/2025-08-31.png
target_url: https://cssbattle.dev/play/ZiqvLe1OqThdaLBZJL1Z
colors: ["#e8ad6d", "#ffffff", "#000000"]
player: beo
chars: 120
score: 727.45
match: 100
code: |
  <style>&{background:#E8AD6D;border-radius:0 32q;margin:90 140;box-shadow:5pc 5pc 0-5ch#FFF,-5pc -5pc 0-5ch#FFF,0 0 0 5ch
---

La cible du 31 août montre un épais contour carré noir sur un fond sable. Deux de ses coins sont arrondis. Les deux autres, en haut à gauche et en bas à droite, sont couverts par un carré blanc. Beo dessine le tout avec html seulement. La boîte elle-même ne se voit pas : une ombre grandit autour d'elle et fait le contour, deux autres rétrécissent et font les carrés blancs.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres.

{% include animations/2025-08-31.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                           /* html */
  background: #E8AD6D;        /* va à tout le canevas */
  border-radius: 0 32q;       /* deux coins vifs, deux arrondis */
  margin: 90 140;             /* 120 × 120px, au centre */
  box-shadow:
    5pc 5pc 0-5ch#FFF,        /* carré de 40px, en bas à droite */
    -5pc -5pc 0-5ch#FFF,      /* carré de 40px, en haut à gauche */
    0 0 0 5ch                 /* le contour, de la couleur du texte */
```

## Comment ça marche

### 1. Une boîte qui ne se voit pas

En dehors de toute autre règle, `&` vise html. Les marges de côté laissent 400 − 2 × 140 = 120px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 90 = 120px. La boîte va de x = 140 à x = 260, et de y = 90 à y = 210.

Le fond de html va à tout le canevas. La boîte a la même couleur que ce qui l'entoure, elle ne se voit donc pas. Elle sert à donner sa forme à trois ombres.

### 2. Deux coins vifs, deux coins arrondis

Avec deux valeurs, `border-radius` donne la première aux coins en haut à gauche et en bas à droite, et la seconde aux coins en haut à droite et en bas à gauche. 1q est un quart de millimètre, `32q` fait donc 30,24px.

### 3. Le contour est une ombre qui grandit

Une ombre prend deux décalages, un flou, une extension et une couleur. Dans `0 0 0 5ch`, seule l'extension n'est pas nulle. L'ombre reste derrière la boîte et grandit de chaque côté de cinq fois la largeur d'un 0 : 40px dans mon Chrome. Elle fait 120 + 2 × 40 = 200px de large.

Une ombre n'est pas peinte sous sa propre boîte. Le milieu garde la couleur du canevas, et il reste un contour de 40px d'épaisseur. Cette ombre n'a pas de couleur à elle, elle prend donc celle du texte, noire par défaut.

Les coins ne grandissent pas tous de la même façon :

- un coin avec un rayon de 0 reste vif, quelle que soit l'extension ;
- un coin arrondi prend un rayon plus grand. J'ai comparé l'ombre avec des boîtes de plusieurs rayons : 69,65px est le plus proche, un peu moins que 30,24 + 40.

### 4. Deux ombres qui rétrécissent

`5pc` fait 5 × 16 = 80px. La première ombre se décale de 80px vers la droite et de 80px vers le bas. La deuxième a les décalages opposés.

Une extension négative retire 40px de chaque côté : 120 − 2 × 40 = 40px. Chaque ombre est maintenant un carré de 40px. Le rayon perd aussi 40px. Il n'en faisait que 30,24, il n'en reste donc rien, et les quatre coins sont vifs.

Depuis le centre de la boîte, en (200 ; 150), la première ombre passe en (280 ; 230). Elle remplit exactement le coin du contour.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| contour | 100 à 300 | 50 à 250 | 200 × 200px |
| intérieur du contour | 140 à 260 | 90 à 210 | 120 × 120px |
| carré blanc en haut à gauche | 100 à 140 | 50 à 90 | 40 × 40px |
| carré blanc en bas à droite | 260 à 300 | 210 à 250 | 40 × 40px |

### 5. L'ombre noire vient en dernier

Les carrés blancs et le contour se superposent. Dans une liste d'ombres, la première est au-dessus. La noire est écrite en dernier, elle passe donc sous les deux blanches. L'ordre des deux blanches ne compte pas : elles ne se touchent pas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre noire n'a pas de couleur écrite. Avec `#000`, la même image prend 124 caractères.
- Avec l'ombre noire en premier dans la liste (120 caractères aussi), les carrés blancs disparaissent, et 3 200 pixels changent. C'est la surface des deux carrés.
- Un outline serait peint par-dessus les ombres. Avec `outline:5ch solid` à la place de la dernière ombre (128 caractères), les carrés blancs disparaissent aussi, et 3 560 pixels changent. Les 360 autres sont sur les bords des coins arrondis.
- `0-5ch#FFF` n'a pas d'espace. Après un 0 sans unité, le signe moins commence une nouvelle valeur, et le `#` après `5ch` aussi. Avec tous les espaces, la même image prend 124 caractères.
- L'espace de `-5pc -5pc` doit rester. Sans lui (119 caractères), le navigateur ne lit plus deux longueurs. Tout le `box-shadow` est ignoré, et 24 079 pixels changent.
- Le 0 avant `-5ch` est le flou. Sans lui, avec `5pc -5ch` (118 caractères), -5ch devient le flou. Un flou ne peut pas être négatif, tout le `box-shadow` est donc encore ignoré.
- Sans les deux extensions négatives ni le flou, avec `5pc 5pc#FFF` (108 caractères), les ombres blanches gardent 120px de large, et 21 704 pixels changent.
- Deux valeurs suffisent pour les quatre coins. Avec `0 32q 0 32q`, la même image prend 126 caractères. Avec `32q` seul (118 caractères), le contour a quatre coins arrondis, à l'intérieur comme à l'extérieur, et les carrés blancs ne cachent qu'une partie des deux nouveaux coins extérieurs. 798 pixels changent.
- `5ch` prend un caractère de moins que `40px`, et il est là trois fois : avec `40px`, la même image prend 123 caractères. `5pc` en prend un de moins que `80px`, et il est là quatre fois : avec `80px`, 124 caractères.
- `32q` prend un caractère de moins que `30px`. Les deux valeurs ne sont pas égales : avec `30px` (121 caractères), 377 pixels changent, sur les coins arrondis.
- `&` prend trois caractères de moins que `html` : avec `html`, la même image prend 123 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 124 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 129 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 367 pixels diffèrent de la cible. Ils sont tous sur les bords des coins arrondis, à moins de 1px de la courbe. Les bords rectilignes et les carrés blancs sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 40 125 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 8px de haut, et 20 677 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
