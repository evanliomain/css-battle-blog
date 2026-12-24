---
title: "Un seul -6.4em, deux longueurs : une croix bleu marine en 102 caractères"
ref: 2025-09-22
permalink: /fr/2025/09/22/un-seul-6-4em-deux-longueurs/
description: "Comment un body étroit, deux titres vides et un espace insécable dessinent la croix bleu marine de la cible CSS Battle du 22 septembre 2025."
target: /assets/targets/2025-09-22.png
target_url: https://cssbattle.dev/play/upBqtFnN4DS23SAHgFdV
colors: ["#fff6e2", "#161e44"]
player: eguiluz
chars: 102
score: 751.31
match: 100
code: |
   <h3><h5><style>&{background:#FB22;*{background:#161e44;margin:40 185;*{margin:31.5-6.4em 40;height:50
---

La cible du 22 septembre montre une croix bleu marine sur un fond crème. Une barre verticale fine traverse deux barres horizontales épaisses, et la plus large est en haut. David Eguiluz dessine la barre verticale avec body, et les deux autres avec deux titres vides, h3 et h5. Les deux titres ont la même marge de `-6.4em`. Leurs polices n'ont pas la même taille, les deux barres n'ont donc pas la même longueur.

Le code commence par un caractère qu'on ne voit pas : un espace insécable (U+00A0). Il compte dans les 102 caractères, et l'étape 3 montre à quoi il sert. Les **Couleurs pédagogiques** permettent de distinguer les boîtes.

{% include animations/2025-09-22.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<h3><h5>                /* un vrai espace insécable, puis deux titres */
<style>
& {                           /* html */
  background: #FB22;          /* le canevas crème */
  * {                         /* body, mais aussi h3 et h5 */
    background: #161e44;      /* bleu marine pour les trois */
    margin: 40 185;           /* body : 30 × 220px */
    * {                       /* h3 et h5 */
      margin: 31.5-6.4em 40;  /* haut, côtés, bas */
      height: 50
```

## Comment ça marche

### 1. Quelles boîtes sont là

Pour l'analyseur HTML, l'espace insécable est du texte : il ouvre body et y reste. Ensuite vient h3. Un titre ne peut pas contenir un autre titre : `<h5>` ferme h3, et h5 se place après lui, dans body aussi. La balise style se retrouve dans h5, et elle n'est pas affichée.

En dehors de toute autre règle, `&` vise html. Le premier `*` vise tout ce qui est dans html : body, h3 et h5. Le second `*` vise ce qui est un niveau plus bas : h3 et h5. Il vient après, sa marge remplace donc `40 185` sur les deux titres. Ils gardent le fond bleu marine.

Sur la cible, je mesure :

| | dessinée par | x | y | taille |
| --- | --- | --- | --- | --- |
| barre verticale | body | 185 à 215 | 40 à 260 | 30 × 220px |
| barre du haut | h3 | 65 à 335 | 90 à 140 | 270 × 50px |
| barre du bas | h5 | 100 à 300 | 180 à 230 | 200 × 50px |

### 2. body est la barre verticale

La page n'a pas de doctype, elle est donc en mode quirks, où une marge sans unité est lue en px. Les marges de côté laissent 400 − 2 × 185 = 30px. En mode quirks, body remplit aussi la hauteur de la fenêtre, moins ses marges : 300 − 2 × 40 = 220px.

Les deux titres ne changent pas cette hauteur. Ils sont plus larges que body, et ils en dépassent des deux côtés.

### 3. Une marge, deux longueurs

Un bloc vide prend la largeur de son parent, ici 30px. Une marge de côté négative l'élargit.

Un `em` est la taille de police de l'élément. Le navigateur donne à chaque titre sa propre taille, à partir des 16px de body :

| | taille de police | 6,4em | largeur |
| --- | --- | --- | --- |
| h3 | 1,17 × 16 = 18,72px | 119,8px | 30 + 2 × 119,8 = 269,6px |
| h5 | 0,83 × 16 = 13,28px | 85px | 30 + 2 × 85 = 200px |

Les largeurs de 269,6px et de 200px sont celles que je lis dans Chrome, arrondies au dixième. Chrome peint la première de x = 65 à x = 335, donc sur 270px.

### 4. Une ligne où rien ne se voit

L'espace insécable crée une ligne de texte dans body. Elle fait 18px de haut dans mon Chrome, et il n'y a rien à voir dessus.

Sans cette ligne, h3 est la première chose dans body. Sa marge haute fusionne avec celle de body, et seule la plus grande des deux compte : 40px. h3 commence alors à y = 40, tout en haut de la barre verticale.

Avec la ligne, il y a quelque chose entre les deux marges, et elles ne fusionnent plus. h3 commence à 40 + 18 + 31,5 = 89,5px. Chrome le peint à partir de y = 90.

### 5. 40px entre les barres

La marge a trois valeurs : 31.5 en haut, `-6.4em` sur les côtés, 40 en bas. Entre h3 et h5, les 40px sous h3 rencontrent les 31,5px au-dessus de h5. Ici aussi, deux marges qui se touchent fusionnent, et la plus grande gagne : 40px.

h5 commence donc à 89,5 + 50 + 40 = 179,5px, et Chrome le peint à partir de y = 180.

### 6. Une couleur avec un alpha

`#FB22` est `#FFBB22` avec un alpha de `22`, soit 34 sur 255, environ 13 %. Sur la page blanche, cet orange clair devient crème : `#fff6e2` dans mon Chrome.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Deux titres font gagner une règle. Avec deux p et des longueurs en px, le second p a besoin de sa propre marge, `+*{margin:40-85`, et la même image prend 111 caractères.
- Avec deux p et `-6.4em` (100 caractères), les deux barres ont la même longueur, 234px, et 3 500 pixels changent.
- L'ordre des titres compte. Avec `<h5><h3>` (102 caractères), la barre la plus large est en bas, et 7 000 pixels changent.
- La décimale de `-6.4em` est utile. Avec `-6em` (100 caractères), les barres font 254px et 190px de long, et 1 300 pixels changent.
- L'espace insécable coûte un caractère. Sans lui (101 caractères), les deux barres remontent, et 37 600 pixels changent. Un espace simple (102 caractères) est ignoré par l'analyseur, et les mêmes 37 600 pixels changent. Un point (102 caractères) crée aussi une ligne, mais il se voit sur le bleu marine : 8 pixels changent.
- Une marge haute plus grande ne remplace pas la ligne. Sans l'espace insécable et avec `49.5` à la place de `31.5` (101 caractères), la marge fusionne toujours avec celle de body. La barre verticale commence alors à y = 50 avec h3 tout en haut, et 30 040 pixels changent.
- La troisième valeur de la marge fixe l'écart entre les barres. Sans elle (99 caractères), la barre du bas commence à y = 171, et 3 060 pixels changent.
- Le fond est écrit une seule fois pour trois boîtes, parce que le premier `*` vise aussi les titres.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `* * *{` comme sélecteurs, la même image prend 108 caractères.
- `#FB22` prend deux caractères de moins que `#fff6e2`, qui donne la même image en 104 caractères.
- Pas d'espace avant le signe moins : `31.5-6.4em` est lu comme deux valeurs. Avec un espace, la même image prend 103 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 113 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 113 caractères.

## Si vous l'essayez chez vous

Copiez aussi le premier caractère. S'il est perdu, ou remplacé par un espace simple, la barre du haut remonte à y = 40.

Dans mon Chrome (version 159 au moment d'écrire), la croix est identique à la cible. Seul le crème est un peu différent : `#fff6e2` dans mon rendu, `#fef6e2` sur la cible, un niveau sur 255 pour le rouge. Il couvre 92 900 pixels. Avec `background:#fef6e2`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, et 34 012 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, la barre verticale s'arrête à y = 230, et 900 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
