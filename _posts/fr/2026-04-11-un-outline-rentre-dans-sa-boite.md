---
title: "Un outline rentré dans sa boîte : un L bicolore en 165 caractères"
ref: 2026-04-11
permalink: /fr/2026/04/11/un-outline-rentre-dans-sa-boite/
description: "Comment une seule règle dessine html et body comme deux pilules violettes à coin droit, et comment un outline-offset négatif met un cœur turquoise dans chacune, dans la cible CSS Battle du 11 avril 2026."
target: /assets/targets/2026-04-11.png
target_url: https://cssbattle.dev/play/ft5s82FyfTiDn52Sh3aT
colors: ["#ddffe6", "#6d62ba", "#a1e6e4"]
player: beo
chars: 165
score: 683
match: 100
code: |
  <style>*{background:#0F42;border:solid+53q#6D62BA;border-radius:9in 9in 9in 0;margin:60 190 60 110;outline:solid+22q#A1E6E4;outline-offset:-53q;*{margin:30-130-50-50
---

La cible du 11 avril montre un L violet épais aux bouts ronds, avec un L turquoise plus fin à l'intérieur, sur un canevas vert menthe. Beo le construit avec deux boîtes, html et body, qui partagent une même règle. Une bordure de 50px remplit chaque boîte de violet. Un outline, rentré de 50px dans la boîte, dessine le cœur turquoise.

Avec **Couleurs pédagogiques**, les bordures et les outlines de html et de body prennent leur propre couleur : on voit lequel couvre l'autre.

{% include animations/2026-04-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body (head et style ne s'affichent pas) */
  background: #0F42;             /* vert translucide : #ddffe6 sur le canevas blanc */
  border: solid +53q #6D62BA;    /* 50px dans mon Chrome : remplit la boîte de violet */
  border-radius: 9in 9in 9in 0;  /* trois coins ronds, droit en bas à gauche */
  margin: 60 190 60 110;         /* html : 100 × 180 en (110, 60) */
  outline: solid +22q #A1E6E4;   /* 20px dans mon Chrome, turquoise */
  outline-offset: -53q;          /* rentré de 50px */
  * {                            /* * * : body */
    margin: 30-130-50-50;        /* body : 180 × 100 en (110, 140) */
    /* la fin du code ferme les règles */
```

## Comment ça marche

### 1. Une règle pour html et body

Le premier `*` vise tous les éléments : html, body, et aussi head et style, qui ne s'affichent pas. Le `*` imbriqué vaut `* *` : un élément placé dans un autre. html n'est dans rien, donc seul body prend cette seconde marge. Les deux sélecteurs ont la même spécificité, zéro. La règle imbriquée vient après : elle gagne sur body.

### 2. html : 100 × 180

Les pages de CSS Battle n'ont pas de doctype : elles sont en mode quirks, où les longueurs sans unité dans les marges comptent comme des pixels.

`margin:60 190 60 110` donne 60 en haut et en bas, 190 à droite, 110 à gauche. html fait 400 − 190 − 110 = 100px de large. En mode quirks, il s'étire sur la hauteur de la fenêtre, moins ses marges : 300 − 60 − 60 = 180. getBoundingClientRect donne 110, 60, 100 × 180.

### 3. Un vert translucide pour le canevas

`#0F42`, c'est `#00FF44` avec une opacité de 2/15. Le fond de html passe à tout le canevas. Sur le blanc de la page, le canal rouge donne 255 × 13/15 = 221, le vert reste à 255, le bleu donne 230 : `#ddffe6`.

body a le même fond, mais on ne le voit pas : une bordure de 50px couvre la boîte, et l'intérieur fait 0px de haut. Avec `background:none` sur body, aucun pixel ne change.

### 4. Une bordure qui remplit la boîte

Un `q` est un quart de millimètre, soit 0,945px. `53q` valent 50,08px, et getComputedStyle donne une bordure de 50px dans mon Chrome. Deux bordures de 50px prennent les 100px de large de html. Il reste à l'intérieur 0 × 80, une ligne verticale de (160, 110) à (160, 190). La boîte est toute violette.

### 5. Trois coins ronds, un coin droit

`border-radius:9in 9in 9in 0` se lit dans le sens des aiguilles d'une montre, depuis le haut à gauche : seul le coin en bas à gauche n'a pas de rayon. 9in valent 864px, bien plus que la boîte ne peut en contenir. Quand les rayons d'un côté ne tiennent pas, le navigateur les réduit tous du même facteur. Le côté le plus serré fait 100px et demande 864 + 864 : chaque rayon devient 864 × 100 / 1728 = 50px. Le haut de html est un demi-cercle de rayon 50, centré en (160, 110).

### 6. L'outline, rentré dans la boîte

Un outline se dessine normalement à l'extérieur de la bordure. `outline-offset:-53q` le rentre de 50px de chaque côté. La boîte de 100 × 180 se réduit à 0 × 80 : l'outline entoure cette ligne verticale. `22q` valent 20,79px, et getComputedStyle donne 20px. L'outline couvre donc 20px de chaque côté de la ligne : 40 × 120, en (140, 90), sans vide au milieu.

L'outline suit la forme de la boîte : un demi-cercle de rayon 20 en haut, un coin droit en bas à gauche.

### 7. body : la même forme, couchée

body se place dans l'intérieur de html : 0 × 80 en (160, 110). `margin:30-130-50-50` donne 30 en haut, −130 à droite, −50 en bas, −50 à gauche. Les marges négatives rendent body plus grand que son parent :

- largeur : 0 + 130 + 50 = 180, à partir de x = 160 − 50 = 110 ;
- hauteur, en mode quirks : 80 − 30 + 50 = 100, à partir de y = 110 + 30 = 140.

getBoundingClientRect donne 110, 140, 180 × 100. Le coin en bas à gauche est en (110, 240), le même que celui de html. Le bout droit est un demi-cercle de rayon 50, centré en (240, 190), et l'outline de body fait 120 × 40 en (140, 170).

### 8. Chacun cache les coins en trop de l'autre

La règle arrondit trois coins, mais le L n'a besoin que de deux coins ronds par barre. Quatre coins sont en trop, et tous sont couverts :

- le coin rond en haut à gauche de body, en (110, 140), tombe sur le violet de html ;
- le coin rond en bas à droite de html, en (210, 240), est sous le violet de body ;
- le coin en haut à gauche de l'outline de body, en (140, 170), est sous l'outline de html, peint par-dessus body ;
- le coin en bas à droite de l'outline de html, en (180, 210), tombe sur l'outline de body.

L'ordre de peinture compte. Avec `position:relative` sur body, body et son outline passent par-dessus l'outline de html : le violet de body coupe le turquoise de la barre verticale, et 1 280 pixels changent.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une règle sert à deux boîtes. Avec des règles `html{…}` et `body{…}` séparées, et sans fond sur body (268 caractères), l'image est la même.
- Le `*` imbriqué est plus court qu'un nom. Avec `body{` à la place (168 caractères), l'image est la même.
- `#0F42` fait 5 caractères, l'opaque `#DDFFE6` 7. Avec `#DDFFE6` (167 caractères), l'image est la même.
- `53q` fait 3 caractères, `50px` 4. Avec `50px` pour la bordure et `-50px` pour le décalage (167 caractères), l'image est la même. Aucun autre nombre entier de `q` ne donne 50px ici : avec une bordure de `52q` j'obtiens 49px, avec `54q` 51px, et 945 et 2 123 pixels changent.
- `22q` fait 3 caractères, `20px` 4. Avec `20px` (166 caractères), l'image est la même. `21q` donne 19px et `23q` 21px : 550 et 545 pixels changent.
- `9in` est une façon courte de dire « le plus rond possible ». Avec `50px 50px 50px 0` (168 caractères), l'image est la même.
- Le quatrième rayon compte. Avec un seul `9in` (155 caractères), le coin en bas à gauche du L s'arrondit aussi : 642 pixels changent.
- Sans `outline-offset` (145 caractères), les outlines se dessinent autour des boîtes et non dedans : 23 273 pixels changent.
- Le mode quirks lit les marges sans unité comme des px. Avec `px` sur chacune (184 caractères), l'image est la même.
- `30-130-50-50` n'a pas besoin d'espaces : chaque moins commence un nouveau nombre. Avec `30 -130 -50 -50` (168 caractères), l'image est la même.
- `53q#6D62BA` et `22q#A1E6E4` n'ont pas besoin d'espace avant le `#`. Avec les deux espaces (167 caractères), l'image est la même.
- Dans `solid+53q` et `solid+22q`, le signe plus sépare les deux valeurs. Une espace fait pareil, pour la même longueur : l'image est la même.
- Le code se termine dans les règles : la fin du code les ferme. Avec `}}` à la fin (167 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible. 374 pixels diffèrent de la cible de plus de 8 sur un canal, tous sur les bords des bouts ronds, à moins de 0,6px de leurs cercles : les mêmes pixels de bord y prennent une autre nuance. Le canevas a un niveau d'écart en vert : rgb(221, 255, 230) dans mon rendu, rgb(221, 254, 230) dans la cible. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
