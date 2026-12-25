---
title: "Deux lignes de texte, un seul contour : une vague en 114 caractères"
ref: 2025-02-17
permalink: /fr/2025/02/17/deux-lignes-de-texte-un-seul-contour/
description: "Comment le contour d'un lien coupé en deux lignes, une étroite et une large, dessine la cible CSS Battle du 17 février 2025."
target: /assets/targets/2025-02-17.png
target_url: https://cssbattle.dev/play/tshrqcG1TaKsSqC7sbtg
colors: ["#2d3464", "#d95362"]
player: beo
chars: 114
score: 734.95
match: 100
code: |
  ¸¹<a>    mmww<style>*>*{background:#2D3464;margin:45%80;*{outline:solid+32q#D95362;border-radius:32q;font:5pc/95q'
---

La cible du 17 février montre un trait rose rouge épais sur un fond bleu nuit. Il dessine une bosse ronde au milieu, avec une épaule ronde plus basse de chaque côté, et sort par le bas. Beo le dessine avec du texte. Un lien est coupé en deux lignes : une étroite, faite de trois espaces, et une large, `mmww`. Son contour entoure les deux lignes d'un seul trait, et `border-radius` arrondit tous les angles.

Les **Couleurs pédagogiques** permettent de distinguer les deux lignes, et la **Vue large** montre où le contour se ferme.

{% include animations/2025-02-17.html lang=page.lang %}

## Le code, aéré

```css
¸¹                          /* une cédille et un 1 en exposant : 10px de texte dans body */
<a>
  &nbsp;&nbsp;&nbsp;        /* ligne 1 : trois espaces insécables, 60px */
  mmww                      /* un espace normal, puis la ligne 2 : 240px */
<style>
* > * {                     /* body et a, mais pas html */
  background: #2D3464;
  margin: 45%80;            /* 180px en haut, 80px sur les côtés */
  * {                       /* a */
    outline: solid+32q#D95362;   /* 30px, autour des deux lignes */
    border-radius: 32q;     /* arrondit aussi le contour */
    /* texte de 80px, une ligne tous les 89,76px, et une chaîne jamais fermée */
    font: 5pc/95q'
```

## Comment ça marche

### 1. Deux boîtes, une même marge

Le navigateur ajoute html et body. `¸¹` va directement dans body, puis vient `<a>`. Il n'est jamais fermé, `<style>` se retrouve donc à l'intérieur.

`*>*` vise tous les éléments qui ont un parent : body et `a`, mais pas html. Le `*` écrit dans cette règle vise les éléments contenus dans ceux-là : `a`, mais pas body. (head et style sont visés aussi, mais ils ne sont pas affichés.)

Sur body, `margin:45%80` laisse 400 − 2 × 80 = 240px, de x = 80 à x = 320. Un pourcentage dans une marge se compte sur la largeur, même en haut : 45 % de 400px font 180px. Le fond de body va à tout le canevas.

`a` reçoit la même marge. C'est un élément en ligne, les 45 % ne font donc rien en haut et en bas. Mais les 80px des côtés comptent : ils décalent le début de son texte.

### 2. La ligne étroite fait la bosse

Dans `a`, le texte a une taille de `5pc` : 5 × 16 = 80px. Un espace insécable en fait le quart, 20px. Les trois ensemble font 60px. Des espaces normaux disparaîtraient en fin de ligne. Les insécables restent.

Pour être au milieu des 240px de body, ces 60px doivent commencer à x = 170, donc 90px après le bord gauche. La marge de `a` en donne 80. `¸¹` donne le reste. Ces deux caractères sont dans body, où le texte fait encore 16px. Dans mon Chrome, `¸` fait 5,33px de large et `¹` fait 4,8px, soit 10,13px en tout. La ligne étroite va de x = 170,13 à x = 230,13.

### 3. La ligne large fait les épaules

Le code n'a qu'un seul espace normal, avant `mmww`. C'est le seul endroit de `a` où la ligne peut être coupée.

Dans cette police, le m fait 62,23px de large et le w 57,78px. Deux de chaque font 240px, exactement la largeur de body. Après les trois espaces, il reste moins de 90px. `mmww` passe donc sur la deuxième ligne, de x = 80 à x = 320.

Les deux lignes sont à `95q` l'une de l'autre. 1q est un quart de millimètre, 95q font donc 89,76px.

### 4. Un contour pour deux lignes

Un outline se dessine à l'extérieur de son élément. Ici, `32q` fait 30,24px, et Chrome peint 30px. Quand un élément en ligne est coupé en plusieurs lignes, Chrome réunit leurs rectangles et dessine un seul contour autour de l'ensemble. Les deux lignes forment un T à l'envers, aux bras épais : 60px en haut, 240px en dessous.

Une bordure ne fait pas cela. Avec `border` à la place de `outline`, chaque ligne reçoit son propre morceau de bordure, et 12 451 pixels changent.

### 5. Que des quarts de cercle

`border-radius` arrondit aussi le contour, même dans les deux angles rentrants. J'ai comparé mon rendu, agrandi quatre fois, à des arcs de plusieurs rayons :

- sur un angle qui sort, le plus proche est de 30px au bord intérieur et de 60px au bord extérieur ;
- sur un angle rentrant, c'est l'inverse : 60px au bord intérieur et 30px au bord extérieur.

Le trait garde 30px d'épaisseur partout. Et les tailles ne laissent aucune place à un morceau droit :

- la bosse fait 60px de large, deux rayons de 30px. C'est un demi-cercle ;
- les deux lignes sont à environ 90px l'une de l'autre : 30px pour la fin de la bosse, puis 60px pour le creux ;
- `mmww` dépasse de 90px de chaque côté : 60px pour le creux, puis 30px pour l'épaule.

Chaque arc finit là où le suivant commence, et le trait ressemble à une vague. Sur la cible, je mesure :

| | x | haut |
| --- | --- | --- |
| bosse, bord extérieur | 140 à 260 | y = 150 |
| bosse, bord intérieur | 170 à 230 | y = 180 |
| épaules, bord extérieur | 50 à 350 | y = 240 |
| épaules, bord intérieur | 80 à 320 | y = 270 |

### 6. Où passe le texte

Le texte est noir, et il devrait se voir en entier sur le bleu nuit. On n'en voit presque rien :

- les espaces insécables n'ont pas d'encre ;
- les lettres `mmww` commencent à y = 302 dans mon Chrome, juste sous le canevas. Le bas du contour est encore plus bas ;
- `¸¹` est sous l'épaule gauche, et le contour est peint par-dessus. Dans mon Chrome, la pointe du `¹` dépasse : avec un texte transparent, 10 pixels changent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `font` a besoin d'un nom de police. Sans lui (113 caractères), la déclaration est ignorée, tout le texte reste à 16px sur une seule ligne, et 11 924 pixels changent. L'apostrophe ouvre une chaîne qui n'est jamais fermée. Mon Chrome l'accepte comme un nom vide et prend sa police par défaut. Un nom d'une lettre a besoin d'un espace devant lui : `95q a` donne la même image en 115 caractères.
- Sans `¸¹` (112 caractères), la bosse est 10px trop à gauche, et 4 361 pixels changent.
- D'autres paires ont presque la même largeur. `'a` (114 caractères aussi) fait 9,98px de large, mais ses caractères sont plus hauts : 21 pixels d'encre se voient au lieu de 10.
- Avec des espaces normaux à la place des insécables (114 caractères aussi), la première ligne n'a plus de largeur. 27 407 pixels changent.
- Avec deux espaces insécables (113 caractères), la bosse ne fait plus que 40px de large, et tous les rayons rétrécissent : 5 708 pixels changent. Avec quatre (115 caractères), le haut de la bosse devient plat, et 4 391 pixels changent.
- Sans l'espace normal (113 caractères), rien ne peut être coupé : il n'y a qu'une ligne, de 300px de large, et 22 197 pixels changent.
- `mmmm` fait 248,9px de large et `wwww` 231,1px. L'épaule de droite se déplace, et 992 ou 1 145 pixels changent.
- `*>*` donne une seule marge à body et à `a`. Avec `body` seul (115 caractères), `a` perd ses 80px, la bosse part à gauche, et 15 265 pixels changent. Avec `body,a`, la même image prend 117 caractères.
- Avec `*` à la place de `*>*` (112 caractères), html reçoit aussi la marge, et body reçoit un contour. 17 920 pixels changent.
- `<a>` pourrait être `<b>` ou `<i>`, mais pas `<p>`. `p` est un bloc : le contour suit un seul rectangle, et 15 506 pixels changent.
- Sans le rayon (96 caractères), tous les angles sont droits, et 6 320 pixels changent.
- `45%` prend un caractère de moins que `180`, `5pc` un de moins que `80px`, et le `32q` du contour un de moins que `30px`. Chacune de ces valeurs donne la même image en 115 caractères.
- `95q` prend aussi un caractère de moins que `90px`, mais les deux ne sont pas égaux : avec `90px` (115 caractères), 1 446 pixels changent.
- Pas d'espace avant le `#` du contour. Avec un espace, la même image prend 115 caractères.
- La marge n'a pas d'unité après le 80 : le mode quirks la lit en pixels. Avec `px`, la même image prend 116 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` à la place de la dernière apostrophe, la même image prend 124 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 624 pixels diffèrent de la cible. La forme est la bonne, mais elle est 2px trop haut : la bosse commence à y = 148 et les épaules à y = 238.

Cela vient de la police. Par défaut, mon Chrome prend Times, où chaque ligne de `a` est un rectangle de 92px de haut. Avec `times new roman` écrit à la place de l'apostrophe, il fait 88px de haut, et les bords sont à y = 150 et y = 240, comme sur la cible. 942 pixels diffèrent encore : ils sont à moins de 1px des bords du trait, ou sur la pointe du `¹`, ou décalés d'un seul niveau de couleur. Un Chrome headless plus ancien (version 134), où la police par défaut est Times New Roman, met aussi la forme au bon endroit avec le code officiel.

La page fait 540px de haut, elle peut donc défiler. Mon rendu cache les barres de défilement. Avec elles, 14 914 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, et 34 872 pixels changent. Avec `margin:45%80px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
