---
title: "Seule l'image garde ses ombres à sa hauteur : trois colonnes sur un socle en 167 caractères"
ref: 2025-11-01
permalink: /fr/2025/11/01/seule-l-image-garde-ses-ombres-a-sa-hauteur/
description: "Comment une même liste de trois ombres sur html, body et un img vide, et une police à 0, dessinent le socle et les trois colonnes de la cible CSS Battle du 1er novembre 2025."
target: /assets/targets/2025-11-01.png
target_url: https://cssbattle.dev/play/96tU27l7tvqLGeORRmq8
colors: ["#243d83", "#f0cd48"]
player: eguiluz
chars: 167
score: 681.43
match: 100
code: |
  <img><style>*{background:#243d83;margin:210 40 50;color:F0CD48;box-shadow:inset 0 2in,122Q 15ch,-122Q 15ch;*{margin:-160 140 160;*{margin:0 5-200;padding:80 15;font:0"
---

La cible du 1er novembre montre trois colonnes jaunes sur un socle large, sur un fond bleu marine. Les deux colonnes des côtés sont plus larges au pied, et celle du milieu est plus large en haut. David Eguiluz donne les trois mêmes ombres à html, à body et à une image sans source. Une ombre remplit chaque boîte, et les deux autres la copient à gauche et à droite, 120px plus bas. Sur l'image, une police à 0 ramène ces 120px à 0.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre les deux ombres qui tombent sous le canevas.

{% include animations/2025-11-01.html lang=page.lang %}

## Le code, aéré

```css
<img>                           /* sans source : juste une boîte à remplir */
<style>
* {                             /* html, body et img */
  background: #243d83;          /* le canevas */
  margin: 210 40 50;            /* html : 320 × 40px */
  color: F0CD48;                /* la couleur de toutes les ombres */
  box-shadow:
    inset 0 2in,                /* 192px : remplit la boîte */
    122Q 15ch,                  /* une copie à droite, à 115,28px */
    -122Q 15ch;                 /* une copie à gauche */
  * {                           /* body et img */
    margin: -160 140 160;       /* body : 40 × 40px, 160px plus haut */
    * {                         /* img */
      margin: 0 5-200;          /* centré, et ne prend pas de hauteur */
      padding: 80 15;           /* 30 × 160px */
      font: 0"                  /* 1ch = 0 */
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body, et met l'image dans body. head et style ne sont pas affichés. Les règles imbriquées visent chaque fois un niveau plus bas : `*` vise tout, `* *` tout sauf html, et `* * *` vise img, mais pas body. Voici ce que je mesure dans mon Chrome :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 40 à 360 | 210 à 250 | 320 × 40px |
| body | 180 à 220 | 50 à 90 | 40 × 40px |
| img | 185 à 215 | 50 à 210 | 30 × 160px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html et body remplissent la hauteur disponible, moins leurs marges. Pour html, 300 − 210 − 50 = 40px. Pour body, les deux marges verticales s'annulent : 40 + 160 − 160 = 40px, mais la boîte est 160px plus haut.

### 2. L'ombre intérieure remplit les boîtes

Une ombre `inset` sans flou, décalée vers le bas, couvre cette hauteur depuis le bord haut de la boîte. `2in` fait 192px. La boîte la plus haute est img, avec 160px : l'ombre remplit donc les trois boîtes. Le fond bleu marine de body et de img ne se voit jamais. Celui de html s'étend à tout le canevas.

Les ombres n'ont pas de couleur à elles, elles prennent donc celle du texte : `F0CD48`, écrite une seule fois.

On obtient le socle (html), la tête de la colonne du milieu (body) et la colonne du milieu elle-même (img).

### 3. Deux copies, 120px plus bas

Les deux autres ombres sont à l'extérieur de la boîte. Elles ont sa taille, et elles sont à 122Q = 115,28px de chaque côté. `15ch` fait quinze fois la largeur d'un 0. Sur html et body, un 0 fait 8px de large dans mon Chrome, les copies sont donc 120px plus bas.

- Pour body, elles vont de y = 170 à y = 210. Ce sont les deux pieds, posés sur le socle.
- Pour html, elles vont de y = 330 à y = 370. Le canevas s'arrête à 300, elles ne se voient donc jamais.

### 4. Une image qui ne prend pas de place

L'image n'a ni source ni texte alternatif. Sa boîte n'a pas de contenu, et c'est le padding qui fait sa taille : 2 × 15 = 30px sur 2 × 80 = 160px. Les 5px à gauche la centrent dans les 40px de body.

Elle est quatre fois plus haute que body. La marge du bas de -200px l'empêche de pousser : 160 − 200 passe sous 0. Sans cette marge, body et html passent tous les deux à 160px de haut.

### 5. Sans taille de police, pas de descente

img reçoit les deux mêmes copies. 120px plus bas, elles iraient de y = 170 à y = 330. Mais `font:0"` met la taille de police à 0. Un 0 n'a plus de largeur, et `15ch` vaut 0. Les copies restent à la hauteur de img, de y = 50 à y = 210. Ce sont les deux colonnes des côtés.

`2in` et `122Q` ne dépendent pas de la police. Le remplissage et l'écart sur les côtés ne changent pas.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| socle | 40 à 360 | 210 à 250 | 320 × 40px |
| tête de la colonne du milieu | 180 à 220 | 50 à 90 | 40 × 40px |
| colonne du milieu | 185 à 215 | 90 à 210 | 30 × 120px |
| colonnes des côtés | 70 à 100, 300 à 330 | 50 à 170 | 30 × 120px chacune |
| pieds | 65 à 105, 295 à 335 | 170 à 210 | 40 × 40px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres sert à trois boîtes. Sans `font:0"` (159 caractères), les copies de img sont 120px trop bas, et 10 622 pixels changent.
- C'est l'unité qui fait le travail. Avec `120px` à la place de `15ch` (169 caractères), la police ne compte plus, et les mêmes 10 622 pixels changent.
- Le remplissage a besoin de l'inverse : une unité qui ne suit pas la police. Avec `12em` à la place de `2in` (168 caractères), l'ombre fait toujours 192px sur html et body, mais 0 sur img. La colonne du milieu n'est plus remplie, et 4 800 pixels changent.
- `1in` (167 caractères aussi) ne fait que 96px. Cela remplit html et body, mais pas les 64 derniers pixels de img : 1 920 pixels changent. Sans l'ombre intérieure (155 caractères), il ne reste que les copies, et 18 000 pixels changent.
- `font:0"` ouvre une chaîne que rien ne ferme : la fin du fichier s'en charge. Avec le second guillemet, la même image prend 168 caractères. Avec `font-size:0`, elle en prend 171.
- `color:F0CD48` est écrit une fois pour trois ombres. Avec la couleur dans chaque ombre, la même image prend 175 caractères.
- En mode quirks, `color` accepte une couleur sans son `#`. Avec le `#`, la même image prend 168 caractères. `background` ne l'accepte pas : sans le `#` (166 caractères), le canevas est blanc, et 91 922 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `img{`, la même image prend 171 caractères.
- `<p>` est plus court que `<img>`, mais il ne se comporte pas de la même façon. Avec lui (165 caractères), body fait 240px de haut, et 5 700 pixels changent.
- Sans le -200 (163 caractères), body et html font 160px de haut, et 17 284 pixels changent.
- Sans la troisième valeur de `margin:-160 140 160` (163 caractères), body fait 360px de haut, et 5 704 pixels changent.
- Pas d'espace dans `5-200` : le signe moins suffit à commencer une nouvelle valeur. Avec un espace, la même image prend 168 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 188 caractères.
- Rien n'est fermé à la fin. Avec le guillemet, les trois accolades et `</style>`, la même image prend 179 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 720 pixels diffèrent de la cible. Ils sont tous sur les bords verticaux des colonnes des côtés et de leurs pieds. `122Q` fait 115,28px, et ces bords tombent entre deux pixels. Avec `115px` à la place de `122Q` (169 caractères), aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles sans unité sont ignorées, et 52 792 pixels changent. Ajouter `px` ne suffit pas : html et body ne font que 18px de haut, les ombres sont noires, et 30 008 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
