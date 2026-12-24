---
title: "Un petit cadre dans un cadre géant : un disque en trois tranches en 119 caractères"
ref: 2025-10-26
permalink: /fr/2025/10/26/un-petit-cadre-dans-un-cadre-geant/
description: "Comment une seule bordure et une seule ligne d'arrondis, à deux tailles de texte, dessinent les trois tranches corail de la cible CSS Battle du 26 octobre 2025."
target: /assets/targets/2025-10-26.png
target_url: https://cssbattle.dev/play/oq2fo0yqm2f7MEQvOUoX
colors: ["#de6b67", "#3f4869"]
player: gunnar
chars: 119
score: 728.67
match: 100
code: |
  <style>*{background:#DE6B67;border:9em solid#3F4869;margin:-139-49;border-radius:16lh/18em;*{margin:70-40;font:28%/54%'
---

La cible du 26 octobre montre un disque corail coupé en trois tranches, sur un fond bleu ardoise. Les tranches sont écartées, l'une au-dessus de l'autre, et deux fentes apparaissent entre elles. Gunnar Bittersmann donne la même bordure à html et à body. Sur html, c'est un cadre géant qui cache tout ce qui entoure la forme. Sur body, le texte est beaucoup plus petit, donc la bordure aussi : elle fait les deux fentes.

Les **Couleurs pédagogiques** permettent de distinguer les deux bordures, et la **Vue large** montre jusqu'où html dépasse du canevas.

{% include animations/2025-10-26.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {
  background: #DE6B67;          /* les trois tranches */
  border: 9em solid#3F4869;     /* html : 144px, body : 40px */
  margin: -139 -49;             /* html : 498 × 578px */
  border-radius: 16lh/18em;     /* html : un cercle, body : une ellipse */
  * {                           /* body */
    margin: 70 -40;             /* 290 × 150px */
    font: 28%/54% '             /* 1em = 4,48px, 1lh = 3,24px */
```

## Comment ça marche

### 1. La cible est un seul disque

J'ai mesuré les trois bandes. Chacune fait 70px de haut, et les deux fentes font 40px. 3 × 70 = 210px, le diamètre d'un disque de 105px de rayon. La bande du milieu suit le bord de ce disque, centré en (200 ; 150), à 0,6px près. Les deux autres sont ses tranches du haut et du bas, décalées de 40px vers le haut et vers le bas.

| | y | au plus large |
| --- | --- | --- |
| tranche du haut | 5 à 75 | 101 à 299 |
| tranche du milieu | 115 à 185 | 95 à 305 |
| tranche du bas | 225 à 295 | 101 à 299 |

### 2. html est un cadre géant

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Ici les marges sont négatives, html grandit donc :

- largeur : 400 + 2 × 49 = 498px ;
- hauteur : 300 + 2 × 139 = 578px.

Le texte de html fait 16px, `9em` fait donc 144px. À l'intérieur de la bordure, il reste 498 − 2 × 144 = 210px de large et 578 − 2 × 144 = 290px de haut. Cette ouverture va de x = 95 à x = 305, et de y = 5 à y = 295.

### 3. Des rayons trop grands

Sur html, `16lh` et `18em` font tous les deux 288px dans mon Chrome : une ligne y fait 18px de haut. Deux coins côte à côte auraient besoin de 576px, et html ne fait que 498px de large. Le navigateur réduit alors tous les rayons dans la même proportion : 288 × 498 / 576 = 249px.

La bordure en prend 144px. À l'intérieur du cadre, le rayon fait 249 − 144 = 105px, la moitié de la largeur de l'ouverture. Le haut et le bas de l'ouverture sont des demi-cercles.

Le fond de html va à tout le canevas, il y a donc aussi du corail en dehors des coins arrondis. Il ne se voit jamais. Les arrondis extérieurs sont centrés en (200 ; 110) et (200 ; 190), et chaque coin du canevas est à 228px du centre le plus proche. C'est moins que 249px : la bordure couvre tout le canevas autour de l'ouverture.

### 4. body est le même cadre, en petit

Le `*` imbriqué ne vise que ce qui est dans html. Dans tout cela, seul body est affiché. `font:28%/54%'` rend son texte plus petit : 28 % de 16px font 4,48px. `9em` fait maintenant 40,32px, et Chrome dessine une bordure de 40px.

body vit dans l'ouverture de html, qui fait 210 × 290px. Ses propres marges changent cette taille :

- largeur : 210 + 2 × 40 = 290px ;
- hauteur : 290 − 2 × 70 = 150px.

Il va de y = 75 à y = 225. Sa bordure du haut couvre y = 75 à 115, celle du bas y = 185 à 225 : ce sont les deux fentes. Ses bordures gauche et droite sont posées sur la bordure de html, de la même couleur. Elles ne se voient pas.

### 5. Les mêmes arrondis, une autre forme

Sur html, `lh` et `em` donnent le même rayon. Sur body, non :

- `18em` = 18 × 4,48 = 80,64px ;
- `16lh` = 16 × 3,24 = 51,84px.

Mon Chrome annonce une taille de texte de 6px sur body, et une hauteur de ligne de 3,24px, soit 54 % de 6px. `em`, lui, compte toujours 4,48px.

Deux coins l'un au-dessus de l'autre ont besoin de 161,28px, et body fait 150px de haut. Les rayons rétrécissent encore, à 48,2 × 75px. Sans les 40px de bordure, il reste 8,2 × 35px à l'intérieur. 35px, c'est la moitié de la hauteur de la bande du milieu : chaque côté est donc une seule courbe, haute et peu profonde, de 8,2px. Elle remplace l'arc du disque, profond de 6px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une bordure et une ligne d'arrondis servent à deux boîtes. Avec `border-width:5ch;border-radius:3pc/50%` sur body à la place de la police, et `3in` comme rayon de html, il faut 138 caractères, et l'image est seulement presque la même : 333 pixels changent un peu.
- `9em` suit la taille du texte. Avec `144px` (121 caractères), body reçoit lui aussi une bordure de 144px, et 25 273 pixels changent.
- Il faut deux unités pour les rayons. Avec `18em` seul (114 caractères), les bouts de la bande du milieu sont des demi-cercles, et 1 694 pixels changent. Avec `16lh` seul (114 caractères), la bande a des côtés rectilignes et de petits coins arrondis, et 668 pixels changent.
- `/54%` fixe la hauteur de ligne, uniquement pour `lh`. Sans lui (115 caractères), les côtés de la bande du milieu se courbent sur 79px, et 4 680 pixels changent.
- `font` a besoin d'un nom de police. Le `'` tout seul ouvre un nom vide, et la fin du fichier le ferme. Sans lui (118 caractères), le navigateur ignore tout le `font`, et 28 351 pixels changent.
- `font` fixe deux valeurs d'un coup. Avec `font-size:28%;line-height:54%`, la même image prend 135 caractères.
- La seconde règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 121 caractères.
- Les signes moins séparent les marges : `-139-49` et `70-40`. Avec un espace dans chacune, la même image prend 121 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 129 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 120 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 130 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 014 pixels diffèrent de la cible. 792 d'entre eux suivent les bords des trois tranches. Sur la tranche du milieu, le plus grand écart est de 1,75px, à ses coins. Sur la première et la dernière ligne de la forme, là où la courbe est presque plate, il va jusqu'à 4,5px sur le côté. Les 222 autres suivent le bord extérieur de la bordure de body, ardoise sur ardoise : l'écart est d'un seul niveau sur 255, l'œil ne le voit pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 53 381 pixels changent. Ajouter `px` ne suffit pas : la tranche du milieu disparaît, et 25 227 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
