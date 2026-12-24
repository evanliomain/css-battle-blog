---
title: "Le plus petit titre cache son trait : une liste en arbre en 160 caractères"
ref: 2025-08-28
permalink: /fr/2025/08/28/le-plus-petit-titre-cache-son-trait/
description: "Comment trois ombres partagées par deux h1, un h4 et deux p dessinent le carré, les traits et les barres de la cible CSS Battle du 28 août 2025."
target: /assets/targets/2025-08-28.png
target_url: https://cssbattle.dev/play/5OEh8pFFdkiA3RJvztNc
colors: ["#b6ebe7", "#724faf"]
player: eguiluz
chars: 160
score: 687.05
match: 100
code: |
  <h1><h1><h4><p><p><style>*{background:#b6ebe7;padding:25;*{*{color:724faf;margin:77 87-177;box-shadow:0 32q,-42Q 10px#b6ebe7,-3.1ch 1.25ch;*{margin:-5 105-70-95
---

La cible du 28 août ressemble à une liste en arbre sur un fond turquoise pâle. Un petit carré violet est placé en haut à gauche. Des traits fins le relient à deux des trois barres horizontales, en colonne à sa droite. David Eguiluz dessine tout avec une seule liste de trois ombres, partagée par cinq boîtes vides. L'astuce est dans les balises : deux h1 et un h4. La troisième ombre est écrite en `ch`, elle suit donc la taille du texte. Autour d'un h1, elle dépasse et fait un trait. Autour du h4, elle reste cachée, et la barre du haut n'a pas de trait.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres : la deuxième a la couleur du fond.

{% include animations/2025-08-28.html lang=page.lang %}

## Le code, aéré

```css
<h1><h1><h4>                     /* trois titres, l'un après l'autre */
<p><p>                           /* deux p dans le h4 */
<style>
* {
  background: #b6ebe7;
  padding: 25;                   /* des boîtes vides, de 50px de haut */
  * {
    * {                          /* les titres et les p */
      color: 724faf;             /* la couleur des ombres 1 et 3 */
      margin: 77 87-177;         /* chaque titre monte de 50px */
      box-shadow:
        0 32q,                   /* barres et carré : 30,24px plus bas */
        -42Q 10px#b6ebe7,        /* couleur du fond : cache la suivante */
        -3.1ch 1.25ch;           /* traits : 49,6px et 20px dans un h1 */
      * {                        /* les p seulement */
        margin: -5 105-70-95     /* 50 × 50px, à gauche */
```

## Comment ça marche

### 1. Cinq boîtes vides

Les balises ne sont jamais fermées. Un nouveau titre ferme le titre d'avant : h1, h1 et h4 sont donc frères. Un p ne ferme pas un titre, le premier p reste donc dans le h4. Le second p ferme le premier. La balise `<style>` se retrouve dans le second p et n'est pas affichée.

Les étoiles sont imbriquées. La troisième `*` demande deux ancêtres : elle vise les titres et les p, mais pas body. La quatrième `*` en demande trois : elle ne vise que les p, et la balise `<style>`.

Toutes les boîtes sont vides. Leur hauteur vient seulement de leur padding : 25 + 25 = 50px.

html et body ont le même padding de 25px, et body garde sa marge par défaut de 8px. Avec les 87px des titres, cela fait 25 + 8 + 25 + 87 = 145px de chaque côté. Les titres font 400 − 2 × 145 = 110px de large.

| | x | y |
| --- | --- | --- |
| premier h1 | 145 à 255 | 135 à 185 |
| second h1 | 145 à 255 | 85 à 135 |
| h4 | 145 à 255 | 35 à 85 |
| premier p | 75 à 125 | 55 à 105 |
| second p | 75 à 125 | 35 à 85 |

### 2. Les titres remontent

La marge du bas d'un titre et la marge du haut du suivant fusionnent : 77 − 177 = -100px. Le titre suivant commence 100px au-dessus du bas du précédent. Il fait 50px de haut, il se place donc juste au-dessus. Les trois titres s'empilent du bas vers le haut.

### 3. Première ombre : les barres

`0 32q` descend l'ombre de 30,24px (1Q fait 0,945px). Une ombre a la taille de sa boîte, mais elle n'est pas peinte dessous. Il en reste une bande en bas, de 110px de large et 30,24px de haut.

La barre d'un titre tombe sur le titre du dessous. Celui-ci vient plus tôt dans le code, il est donc peint avant, et la barre passe par-dessus. Cela donne trois barres, une tous les 50px.

### 4. Troisième ombre : la taille du texte

1ch est la largeur d'un 0. Dans mon Chrome, il fait 16px dans un h1 (texte gras de 32px) et 8px dans le h4 (texte gras de 16px). La même ombre a donc deux positions :

| | vers la gauche | vers le bas |
| --- | --- | --- |
| h1 | 3,1 × 16 = 49,6px | 1,25 × 16 = 20px |
| h4, p | 3,1 × 8 = 24,8px | 1,25 × 8 = 10px |

### 5. Deuxième ombre : le cache

`-42Q 10px#b6ebe7` a la couleur du fond. La première ombre d'une liste est peinte au-dessus, la dernière en dessous. La deuxième ombre cache donc la troisième. Elle est écrite en pixels et en Q, elle va donc au même endroit autour de chaque boîte : 39,69px à gauche, 10px plus bas.

Autour d'un h1, la troisième ombre va plus loin de 49,6 − 39,69 = 9,91px à gauche et de 20 − 10 = 10px en bas. Il reste un L : un trait vertical et un trait horizontal. Les deux L sont l'un au-dessus de l'autre et forment un long trait vertical avec deux branches.

Autour du h4, la troisième ombre ne va qu'à 24,8px à gauche, et descend des mêmes 10px. La deuxième ombre, la première et la boîte la cachent en entier. La barre du haut n'a pas de trait, comme sur la cible.

### 6. Deux p font le carré

Le contenu du h4 fait 60px de large. Les marges des côtés donnent au p une largeur de 60 − 105 + 95 = 50px, et le décalent de 95px vers la gauche.

Le premier p commence à y = 55. Entre les deux p, les marges de -70px et de -5px fusionnent, et la plus négative gagne : le second p commence à 105 − 70 = 35. Ces marges empêchent aussi le h4 de grandir : il garde 50px de haut.

Chaque p a les trois mêmes ombres. La première montre 30,24px sous sa boîte : à partir de y = 105 pour le premier p, de y = 85 pour le second. Ensemble, elles font un carré de 50px, qui couvre aussi le haut du trait vertical. Les p héritent de la taille de texte du h4, leur troisième ombre reste donc cachée elle aussi.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| carré | 75 à 125 | 85 à 135 | 50 × 50px |
| barres | 145 à 255 | 85 à 115, 135 à 165, 185 à 215 | 110 × 30px chacune |
| trait vertical | 95 à 105 | 135 à 205 | 10 × 70px |
| traits horizontaux | 105 à 145 | 145 à 155, 195 à 205 | 40 × 10px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- C'est le h4 qui retire un trait. Avec un troisième `<h1>` à sa place (160 caractères aussi), la barre du haut a un trait, et deux autres dépassent à gauche du carré. 1 750 pixels changent.
- `1.25ch` fait 20px dans un h1, mais `20px` ne fait pas le même travail. Avec lui (158 caractères), l'ombre descend aussi de 20px autour du h4 et des p : un trait rejoint la barre du haut, deux autres dépassent à gauche du carré, et 700 pixels changent.
- C'est pareil pour `-3.1ch`. Avec `-50px` (159 caractères), les ombres des deux p dépassent et font une bande verticale de 10px de large, à gauche du canevas. 840 pixels changent.
- L'ordre des ombres compte. Avec la turquoise à la fin (160 caractères aussi), elle ne cache rien : les L deviennent des blocs pleins, et 5 350 pixels changent. Sans elle (143 caractères), 5 350 pixels changent aussi.
- Sans la troisième ombre (146 caractères), les traits disparaissent, et 1 550 pixels changent.
- Le violet n'est écrit qu'une fois, dans `color` : une ombre sans couleur prend celle du texte. Avec `#724faf` dans les deux ombres et plus de `color`, la même image prend 161 caractères.
- `color:724faf` n'a pas de `#` : le mode quirks l'accepte. Avec le `#`, la même image prend 161 caractères. L'ombre, elle, ne l'accepte pas : avec `10px b6ebe7` (160 caractères), tout le `box-shadow` est ignoré et le canevas est vide.
- Les titres doivent remonter. Avec `77 87-77` (159 caractères), ils descendent, et chacun cache la barre et le trait horizontal du précédent. 16 509 pixels changent.
- Un seul p ne suffit pas. Avec un seul (157 caractères), le carré perd ses 20px du haut.
- Seul le padding donne une hauteur aux boîtes. Sans lui (149 caractères), rien n'est dessiné.
- Pas d'espace avant un signe moins dans les marges. Avec les trois espaces, la même image prend 163 caractères.
- `32q` prend un caractère de moins que `30px`.
- Les h1 ne sont pas fermés. Avec deux `</h1>`, la même image prend 170 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 179 caractères.
- Rien n'est fermé à la fin. Avec `}}}}</style>` en plus, la même image prend 172 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 548 pixels diffèrent de la cible, tous sur les bords des formes. Les formes sont les mêmes, mais certains bords ne tombent pas sur des pixels entiers : 30,24px, 39,69px et 49,6px au lieu de 30, 40 et 50. Avec `30px`, `-40px` et `-3.125ch` (164 caractères), aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et le canevas est vide. Le juge de CSS Battle donne 100 % au code officiel.
