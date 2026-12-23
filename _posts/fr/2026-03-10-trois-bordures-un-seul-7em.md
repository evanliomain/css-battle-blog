---
title: "Trois bordures, un seul 7em : un losange de pixels en 96 caractères"
ref: 2026-03-10
permalink: /fr/2026/03/10/trois-bordures-un-seul-7em/
description: "Comment une bordure en tirets, donnée à html, body et h1 avec trois tailles de police, laisse un losange de pixels blanc sur du bleu : la cible CSS Battle du 10 mars 2026."
target: /assets/targets/2026-03-10.png
target_url: https://cssbattle.dev/play/1cMzN7xLDRYLfZQf5QBh
colors: ["#243d83"]
player: selenit
chars: 96
score: 760.21
match: 100
code: |
  <h1>.<style>*{border:dashed 7em#243D83;margin:-52-2;+*{margin:-10;*{margin:-70-150}font:36%/8.7'
---

La cible du 10 mars montre un losange de pixels blanc au milieu d'un fond bleu marine, avec une pointe carrée de chaque côté. Ilya Streltsyn ne dessine jamais le losange. Le code écrit une seule bordure en tirets, épaisse de `7em`, et la donne à html, à body et à h1. Chaque boîte a sa taille de police, donc chaque bordure a son épaisseur et ses tirets. Le losange, c'est ce que les trois bordures laissent en blanc.

La **Vue large** montre les boîtes qui dépassent du canevas, et les **Couleurs pédagogiques** distinguent les trois bordures.

{% include animations/2026-03-10.html lang=page.lang %}

## Le code, aéré

```css
<h1>.                              /* une boîte dans body, avec un seul caractère */
<style>
* {                                /* html, body, h1 */
  border: dashed 7em #243D83;      /* 112px, 40px, 80px */
  margin: -52 -2;                  /* seul html la garde */
  + * {                            /* body, qui vient après head */
    margin: -10;
    * {                            /* h1 */
      margin: -70 -150
    }
    font: 36%/8.7 '                /* de retour dans body : taille de police et hauteur de ligne */
```

## Comment ça marche

### 1. Qui reçoit quoi

Le navigateur ajoute html, `<head>` et body autour du code. `<head>` et `<style>` correspondent aussi à certains sélecteurs, mais ils ne sont pas affichés.

- `*` vise html, body et h1. Les trois reçoivent la bordure.
- `+*`, à l'intérieur, donne `*+*` : un élément juste après un frère. body vient après `<head>`, donc il est visé. h1 est le premier enfant de body, donc il ne l'est pas.
- Le dernier `*` donne `*+* *` : ce qui est dans body. C'est h1.

Un `*` ne pèse rien, donc ces sélecteurs ont tous le même poids. La dernière règle gagne : `-10` remplace `-52-2` sur body, et `-70-150` le remplace sur h1.

Le `}` ferme la règle de h1. `font` appartient donc à la règle de body, et h1 ne fait qu'en hériter.

### 2. Un seul 7em, trois épaisseurs

Un em est la taille de police de l'élément. Les trois boîtes n'ont pas la même :

| | Taille de police | `7em` | Bordure dessinée |
| --- | --- | --- | --- |
| html | 16px, par défaut | 112px | 112px |
| body | 36 % de 16px : 5,76px | 40,32px | 40px |
| h1 | le double de celle de body : 11,52px | 80,64px | 80px |

Le code ne dit nulle part que h1 est deux fois plus grand. C'est le style par défaut du navigateur pour `<h1>`. Les décimales disparaissent parce que Chrome arrondit l'épaisseur d'une bordure au pixel inférieur.

### 3. html : un cadre plein

Les pages de CSS Battle n'ont pas de doctype. Un nombre seul compte alors en px dans `margin`, et html remplit la hauteur de la page. Avec des marges de −52px et −2px, html fait 300 + 2 × 52 = 404px de haut et 400 + 2 × 2 = 404px de large. C'est un carré.

Dans Chrome, un tiret aussi épais est deux fois plus long que la bordure n'est épaisse : ici, 224px. Deux tirets ne tiennent pas sur 404px, donc les quatre côtés sont pleins. La bordure laisse une fenêtre carrée de 180px, de x = 110 à 290 et de y = 60 à 240.

### 4. body : deux tirets par côté

body part de la fenêtre de html, et ses marges de −10px le font dépasser de 10px de chaque côté. Il fait 200 × 200px, de (100 ; 50) à (300 ; 250).

Ses tirets font 80px de long. Chaque côté en contient deux, un à chaque bout, avec un trou de 40px au milieu. Les tirets se rejoignent dans les coins : body dessine donc quatre équerres.

### 5. h1 : deux crochets

h1 part du contenu de body, un carré de 120px, de (140 ; 90) à (260 ; 210). Ses marges de −150px à gauche et à droite lui donnent 420px de large, de x = −10 à 410. Sa marge de −70px en haut fait monter son bord haut à y = 20.

Ses tirets font 160px de long. En haut et en bas, deux tirets laissent un trou de 100px. Les côtés gauche et droit font 260px de haut, trop peu pour deux tirets : ils sont pleins. h1 dessine donc deux crochets, ouverts vers le milieu.

### 6. Un point pour la hauteur

Une marge négative élargit une boîte, mais ne la rend pas plus haute quand sa hauteur vient de son contenu. La hauteur de h1, ce sont donc ses deux bordures, plus son texte : un simple point.

`/8.7` est la hauteur de ligne : 8,7 fois la taille de police. h1 hérite du nombre 8,7, pas d'une longueur, et l'applique à sa propre police : 8,7 × 11,52 = 100,2px. h1 fait 260,2px de haut, de y = 20 à y = 280. Il est centré sur le canevas.

### 7. Ce qui reste blanc

Un pixel est blanc quand aucune des trois bordures ne le couvre. Du haut vers le centre :

| Lignes | Largeur blanche | Ce qui la fixe |
| --- | --- | --- |
| 60 à 90 | 40px | le trou entre les tirets de body |
| 90 à 100 | 100px | le trou entre les tirets de h1 |
| 100 à 130 | 120px | l'intérieur de la bordure de body |
| 130 à 170 | 180px | la fenêtre de html, à travers les trous des côtés de body |

Les trois boîtes sont centrées, donc la moitié du bas est la même, à l'envers.

## Notes de golf

Ici, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Le `em` permet à une bordure de faire le travail de trois. En pixels, il faut `border-width:40` pour body et `border-width:80` pour h1 : la même image prend 130 caractères.
- `<h1>` apporte la police doublée. Avec `<p>` (95 caractères), la police de la boîte est celle de body, sa bordure ne fait que 40px, et 5 246 pixels changent.
- Le point donne sa hauteur à h1. Sans lui (95 caractères), h1 ne fait que 160px de haut, et 4 204 pixels changent.
- `font` fixe la taille et la hauteur de ligne d'un coup. Avec `font-size:36%;line-height:8.7`, la même image prend 112 caractères.
- `font` a besoin d'un nom de police. Un `'` seul ouvre une chaîne, et la fin du code la ferme, vide. Avec un nom, `font:36%/8.7 a`, l'espace revient et la même image prend 97 caractères.
- C'est pour cela que `font` vient en dernier. Placé avant la règle de h1, il faut fermer sa chaîne : avec `font:36%/8.7'';*{margin:-70-150`, la même image prend 97 caractères.
- Le `}` avant `font` ne peut pas être un `;`. La longueur est la même, mais la police irait à h1 et plus à body, dont la bordure ferait 112px : 18 806 pixels changent.
- `+*{` fait deux caractères de moins que `body{`, qui donne la même image en 98 caractères. Sans le `+` (95 caractères), h1 reçoit aussi les 36 %, en plus de ceux de body. Sa bordure ne fait plus que 14px, et 930 pixels changent.
- Ce sont les tirets qui font les marches. Avec `solid` (95 caractères), il ne reste qu'un rectangle blanc de 120 × 100px, et 6 800 pixels changent.
- Pas besoin d'espace avant un `#` ou un signe moins. Avec `7em #243D83`, `-52 -2` et `-70 -150`, la même image prend 99 caractères.
- Les marges n'ont pas besoin d'unité. Avec `-52px -2px`, `-10px` et `-70px -150px`, la même image prend 108 caractères. Avec `<!DOCTYPE html>` devant le code officiel, 34 940 pixels changent.
- La fin du code ferme tout. Avec `''}}</style>`, la même image prend 107 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le losange est exactement celui de la cible. Seul le point est en trop : il apparaît comme une minuscule marque noire sur le bleu, à gauche, vers (72 ; 153), et 8 pixels ne sont pas identiques à la cible. Quand je rends le texte transparent, plus aucun pixel ne diffère. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
