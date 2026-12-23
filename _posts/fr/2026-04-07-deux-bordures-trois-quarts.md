---
title: "Deux bordures, trois quarts : un anneau et un disque entamé en 117 caractères"
ref: 2026-04-07
permalink: /fr/2026/04/07/deux-bordures-trois-quarts/
description: "Comment une seule règle partagée fait deux boîtes rondes, et comment une bordure à droite et une en bas remplissent trois quarts d'un disque, dans la cible CSS Battle du 7 avril 2026."
target: /assets/targets/2026-04-07.png
target_url: https://cssbattle.dev/play/NPgtecLNtfxS5PK0cf27
colors: ["#6d1477", "#f5e3b5"]
player: zakachou
chars: 117
score: 731.15
match: 100
code: |
  <style>*{background:#6D1477;border-radius:50%;margin:25 75;border:43q solid#F5E3B5;*{margin:25;border-width:0 60 60 0
---

La cible du 7 avril montre un anneau crème sur un canevas violet, avec à l'intérieur un disque crème qui a perdu son quart en haut à gauche. Zakaria Chouafia dessine tout avec html et body, deux boîtes rondes qui partagent une même règle. La bordure de html est l'anneau. Celle de body n'existe qu'à droite et en bas, et elle remplit trois quarts du disque.

Avec **Couleurs pédagogiques**, chaque bordure prend sa propre couleur, et le quart manquant aussi.

{% include animations/2026-04-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html et body */
  background: #6D1477;      /* celui de html couvre tout le canevas */
  border-radius: 50%;       /* deux boîtes rondes */
  margin: 25 75;            /* html : une boîte de 250 × 250 au milieu */
  border: 43q solid #F5E3B5; /* 40px une fois peints : l'anneau */
  * {                       /* body seulement */
    margin: 25;             /* une boîte de 120 × 120, même centre */
    border-width: 0 60 60 0 /* droite et bas : trois quarts */
    /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. html est une boîte carrée

`*` vise tous les éléments. Ici, ceux qui peignent quelque chose sont html et body. Les marges n'ont pas d'unité : les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px.

- Largeur : 400 − 2 × 75 = 250px.
- Hauteur : en mode quirks, html remplit la hauteur de la fenêtre moins ses marges : 300 − 2 × 25 = 250px.

getBoundingClientRect donne 250 × 250 en (75, 25). html est la racine de la page : le navigateur peint donc son fond sur tout le canevas, pas seulement dans sa boîte. `#6D1477` colore la page.

### 2. Sa bordure est l'anneau

`50%` de rayon transforme le carré en cercle. `43q`, c'est 43 quarts de millimètre, soit 40,63px. Mon Chrome arrondit une bordure au nombre entier de pixels inférieur : la bordure calculée fait 40px.

L'anneau va de 125px à 85px du centre. Il reste une boîte de 170 × 170 à l'intérieur.

### 3. body suit la même règle

Le premier `*` vise aussi body, qui reçoit donc le même rayon et la même bordure. La seconde règle est imbriquée : `*` dans `*`, c'est tout élément contenu dans un autre. html n'est contenu dans rien, donc cette règle ne le touche pas.

Les deux règles ont le même poids, et la règle imbriquée vient après. Elle l'emporte donc sur body, pour les deux propriétés qu'elle écrit. `margin:25` laisse 170 − 2 × 25 = 120px dans chaque sens. En mode quirks, body remplit aussi la hauteur de html. getBoundingClientRect donne 120 × 120 en (140, 90) : le centre est (200, 150), le même que celui de html.

### 4. Deux bordures pour trois quarts

`border-width:0 60 60 0` donne les épaisseurs du haut, de la droite, du bas et de la gauche, dans cet ordre. Le style et la couleur viennent toujours de la première règle.

60px, c'est la moitié de 120px. La bordure droite couvre la moitié droite de la boîte, et la bordure basse couvre la moitié basse. Elles se partagent le coin en bas à droite et s'y rejoignent en diagonale. Comme elles ont la même couleur, on ne le voit pas. L'extérieur suit les coins ronds de la boîte : le résultat est un disque sans son quart en haut à gauche.

### 5. Le quart manquant est peint aussi

Ce qui reste à l'intérieur des bordures de body est un carré de 60 × 60, en haut à gauche. Son coin en haut à gauche est arrondi avec un rayon de 60px : le fond de body y peint donc un quart de disque. C'est le même violet que le canevas, on ne le voit pas. Avec un fond rouge sur body, ce quart devient rouge, et 2 871 pixels changent.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule règle sert aux deux boîtes. Quand html et body ont chacun leur rayon et leur bordure, le code passe à 155 caractères, et aucun pixel ne change.
- `43q` fait un caractère de moins que `40px`. Avec `40px` (118 caractères), l'image est la même. Les valeurs voisines ne vont pas : avec `42q`, la bordure fait 39px et 1 717 pixels changent ; avec `44q`, elle fait 41px et 1 693 pixels changent.
- `50%` convient aux deux tailles. Avec `60px` (118 caractères), le disque reste rond, mais l'anneau devient un carré arrondi : 17 167 pixels changent. Sans aucun rayon (99 caractères), tout est carré : 22 813 pixels changent.
- Le `*` imbriqué fait trois caractères de moins que `body`. Avec `body` (120 caractères), l'image est la même.
- C'est l'imbrication qui laisse html hors de la seconde règle. Avec `}*{` au lieu de `;*{`, la longueur est la même (117 caractères), mais html prend aussi la nouvelle marge et les nouvelles épaisseurs : 37 195 pixels changent.
- Il faut les quatre épaisseurs. Avec `0 60 60` (115 caractères), la bordure gauche fait aussi 60px et remplit le quart : 2 962 pixels changent. Avec `60` seul (110 caractères), le disque est plein aussi : 3 053 pixels changent.
- `margin:25` centre body. Sans elle (107 caractères), body garde `25 75` et devient une ellipse de 60px de large : 4 058 pixels changent.
- Pas d'unité sur les marges ni sur les épaisseurs intérieures. Avec `px` sur ces cinq nombres (127 caractères), l'image est la même.
- `border-width` garde le style et la couleur. Réécrire `border:solid#F5E3B5` avant (137 caractères) donne la même image.
- Un `#` commence une nouvelle valeur : pas besoin d'espace dans `solid#`. Avec l'espace (118 caractères), l'image est la même.
- La fin du code ferme les deux règles. Avec `}}` (119 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible. 1 504 pixels diffèrent de la cible de plus de 8 sur un canal. Tous sont sur les bords courbes, à moins de 0,67px des trois cercles, de rayons 125px, 85px et 60px. Les nuances intermédiaires de ces bords ne sont pas les mêmes : mon rendu a 253 couleurs en tout, la cible en a 32. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
