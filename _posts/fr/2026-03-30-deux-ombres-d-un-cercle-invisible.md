---
title: "Deux ombres d'un cercle invisible : un disque et un anneau en 108 caractères"
ref: 2026-03-30
permalink: /fr/2026/03/30/deux-ombres-d-un-cercle-invisible/
description: "Comment un body rond et vide et deux ombres box-shadow dessinent la cible CSS Battle du 30 mars 2026, un disque et un anneau jaunes, avec une seule balise."
target: /assets/targets/2026-03-30.png
target_url: https://cssbattle.dev/play/vqqk75ZbiQahqD74v7Cb
colors: ["#71366c", "#eddf5a"]
player: emohdaziz
chars: 108
score: 742.9
match: 100
code: |
  <body bgcolor=71366c text=EDDF5A style=border-radius:2in;margin:105+70+105+240;box-shadow:-45mm+0,0+0+0+5ch>
---

La cible du 30 mars est un disque jaune et un anneau jaune plus grand, côte à côte sur un fond violet. Mohamed Ali dessine les deux avec une seule balise `<body>`. body est un cercle vide, et il reste invisible. Sa première ombre est le disque, la deuxième est l'anneau. Le trou de l'anneau, c'est body lui-même.

Les **Couleurs pédagogiques** séparent les deux ombres.

{% include animations/2026-03-30.html lang=page.lang %}

## Le code, aéré

```css
<body
  bgcolor=71366c               /* fond #71366c : il peint tout le canevas */
  text=EDDF5A                  /* couleur du texte #eddf5a : les deux ombres la prennent */
  style=
    border-radius: 2in;        /* 192px, dessinés à 45px : un cercle */
    margin: 105 +70 +105 +240; /* body fait 90 × 90, en (240 ; 105) */
    box-shadow:
      -45mm +0,                /* 170,08px vers la gauche : le disque */
      0 +0 +0 +5ch             /* 40px de plus de chaque côté : l'anneau */
>
```

## Comment ça marche

### 1. Une balise, trois attributs

`bgcolor` et `text` sont de vieux attributs HTML. Le premier donne le fond de body, le second la couleur de son texte. Ils ont leur propre façon de lire une couleur : six chiffres hexadécimaux suffisent, sans `#`, en majuscules ou en minuscules.

html n'a pas de fond ici, celui de body est donc peint sur tout le canevas : c'est le violet.

Le troisième attribut, `style`, contient le CSS. Sa valeur n'a pas de guillemets, elle s'arrête donc à la première espace ou au `>`. Le CSS ne peut contenir aucune espace.

### 2. Les signes +

Un nombre CSS peut commencer par un signe : `+70`, c'est juste 70. Le signe termine aussi le nombre d'avant. `105+70+105+240` est lu comme quatre nombres, et `-45mm+0` comme deux valeurs. Chaque `+` fait le travail d'une espace.

### 3. Une boîte de 90 × 90

Les quatre marges tournent dans le sens des aiguilles d'une montre : 105 en haut, 70 à droite, 105 en bas, 240 à gauche. Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px dans `margin`.

body fait 400 − 240 − 70 = 90px de large. Il est vide, mais en mode quirks il remplit la hauteur de la page, moins ses marges : 300 − 105 − 105 = 90px. C'est un carré, en (240 ; 105).

J'ai vérifié avec `<!doctype html>` devant. Les marges sont ignorées, et body fait 384px de large et 0px de haut.

### 4. Du carré au cercle

`2in` vaut 192px. Deux coins de 192px demandent 384px, et le côté ne fait que 90px. Chrome les réduit tous à la même échelle, jusqu'à 45px : la moitié du côté. body est maintenant un cercle.

Il reste invisible : il est vide, et son fond est parti sur le canevas.

### 5. Première ombre : le disque

Une `box-shadow` est une copie de la boîte, avec les mêmes coins ronds. `-45mm+0` la déplace vers la gauche, et pas vers le bas. 45mm valent 45 × 96 / 25,4 = 170,08px : la copie va de x = 69,92 à 159,92.

L'ombre ne donne pas de couleur, elle prend donc celle du texte : le jaune de `text`.

### 6. Deuxième ombre : l'anneau

`0+0+0+5ch`, ce sont quatre valeurs : aucun déplacement sur le côté, aucun vers le bas, pas de flou, et un étalement de `5ch`. `ch` est la largeur d'un « 0 ». Dans la police par défaut de 16px, elle est de 8px dans mon Chrome : l'étalement fait 40px.

La copie grandit de 40px de chaque côté : 90 + 2 × 40 = 170px, de (200 ; 65) à (370 ; 235). Ses coins grandissent aussi, de 45 à 85px, elle reste donc un cercle.

### 7. Le trou

Une ombre n'est jamais peinte sous sa propre boîte. La boîte de body est un cercle de 90px, juste au milieu de la grande copie : il reste un anneau de 40px d'épaisseur.

À travers le trou, on voit le canevas. J'ai vérifié avec un fond bleu sur html et un body transparent : le trou est bleu, comme le reste du canevas.

Le disque, lui, n'a pas de trou. Il est déplacé de 170,08px, et body ne fait que 90px de large : ils ne se touchent pas.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une balise suffit. Avec le même CSS dans un `<style>`, sur `*+*` et avec les deux couleurs dedans, la même image prend 111 caractères.
- Les `+` économisent les guillemets. Avec des espaces et une paire de guillemets, la même image prend 110 caractères.
- `bgcolor=71366c` fait gagner 4 caractères sur `background:#71366c` dans le style, qui donne la même image en 112.
- `text=EDDF5A` colore les deux ombres. Avec `color:EDDF5A` dans le style, la même image prend 109 caractères. Avec `#EDDF5A` dans chaque ombre et sans `text`, elle en prend 110.
- Les attributs se passent de `#` : chacun ajouterait un caractère, pour la même image.
- Le dernier chiffre du jaune compte. Avec `EDDF5` (107 caractères), l'analyseur ajoute un 0 à la fin : le jaune devient #eddf50, et 22 294 pixels changent.
- Le trou ne coûte rien : pas de bordure, pas de disque en plus.
- `2in` est un rayon assez grand, sans plus. `45px` donne la même image en 109 caractères. Un simple `45` (107 caractères) est invalide, même en mode quirks : les deux formes sont carrées, et 10 383 pixels changent.
- `-45mm` fait un caractère de moins que `-170px`. Avec `-170px` (109 caractères), le disque bouge de 0,08px, et 102 pixels changent sur son bord.
- `5ch` fait un caractère de moins que `40px`, qui donne la même image en 109.
- Les ombres ont besoin de leurs unités. Avec `-170` (107 caractères), toute la `box-shadow` est invalide : les deux formes disparaissent, et 23 177 pixels changent.
- Les trois zéros de l'anneau sont nécessaires. Avec `0+0+5ch` (106 caractères), `5ch` est le flou : l'anneau devient un halo, et 16 672 pixels changent.
- Les marges se passent d'unité. Avec des px partout, la même image prend 116 caractères.
- Les quatre marges sont nécessaires. Sans `+240` (104 caractères), la marge de gauche copie celle de droite, 70px. body fait 260px de large, et 31 531 pixels changent.
- Le dernier `>` est nécessaire. Sans lui (107 caractères), la balise ne finit jamais, et le canevas reste blanc.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible, aux mêmes endroits. Seul le lissage des courbes est différent : 1 013 pixels diffèrent de la cible de plus de 8 dans un canal, tous à moins de 1px des cercles. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
