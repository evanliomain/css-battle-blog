---
title: "Un dégradé, deux fins : une boule et son ombre en 104 caractères"
ref: 2026-01-22
permalink: /fr/2026/01/22/un-degrade-deux-fins/
description: "Comment un seul dégradé radial, terminé par une variable, dessine un disque gris et son ombre plate dans la cible CSS Battle du 22 janvier 2026."
target: /assets/targets/2026-01-22.png
target_url: https://cssbattle.dev/play/mPx3LYeNmrzJB983ygKc
colors: ["#c7b46d", "#8b7e4c", "#38373a"]
player: gunnar
chars: 104
score: 748.45
match: 100
code: |
  <style>*{*{--g:,#38373A 5em,#0000}background:radial-gradient(4q var(--g,1q at 30%70%,#8B7E4C 5em,#C7B46D
---

La cible du 22 janvier montre un grand disque gris anthracite au centre d'un fond ocre. En bas à gauche, une ellipse brune et plate passe derrière lui, comme une ombre au sol. Gunnar Bittersmann écrit le début d'un seul dégradé radial, et une variable écrit la fin. Sur html, le dégradé se termine par l'ombre et le fond. Sur body, il se termine par le disque.

Une partie de l'ombre est derrière le disque. L'étape 7 de l'animation en montre le contour.

{% include animations/2026-01-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  * {                        /* body seulement */
    --g: , #38373A 5em,      /* commence par une virgule, puis le gris */
         #0000               /* puis transparent */
  }
  background:
    radial-gradient(
      4q                     /* le début, commun aux deux */
      var(--g,               /* body : la fin est dans --g */
        1q at 30% 70%,       /* html : une ellipse et son centre */
        #8B7E4C 5em,         /* le brun de l'ombre */
        #C7B46D              /* l'ocre du fond */
```

## Comment ça marche

### 1. Deux règles pour deux boîtes

La page ne contient que html, head, body et `<style>`. Head et `<style>` ne s'affichent pas : html et body sont donc les seules boîtes.

Le `*` extérieur les désigne tous les deux : ils reçoivent le même `background`. Le `*` imbriqué désigne tout ce qui est dans un autre élément, donc body mais pas html. Des deux boîtes, seul body reçoit `--g`.

### 2. Un dégradé, deux fins

Le dégradé commence par `4q`. Ensuite, `var(--g,…` écrit la suite.

- Sur html, `--g` n'est pas définie. `var()` donne sa valeur de repli : tout ce qui suit la première virgule, les autres virgules comprises. Le dégradé devient `4q 1q at 30%70%,#8B7E4C 5em,#C7B46D`.
- Sur body, `--g` vaut `,#38373A 5em,#0000`. La valeur d'une variable peut commencer par une virgule. Le dégradé devient `4q ,#38373A 5em,#0000`.

`4q` a donc deux sens. Suivi de `1q`, c'est le rayon horizontal d'une ellipse. Suivi d'une virgule, c'est le rayon d'un cercle.

### 3. Sur html, une ellipse minuscule

1q est un quart de millimètre, soit 0,945px. L'ellipse a un rayon horizontal de 4q, soit 3,78px, et un rayon vertical de 0,945px. Elle est quatre fois plus large que haute.

Le fond de html couvre tout le canevas. `30%70%` place le centre à 30 % de 400 et 70 % de 300 : (120 ; 210).

### 4. 5em, bien au-delà de l'ellipse

La taille de l'ellipse ne limite pas les couleurs. On peut placer une couleur beaucoup plus loin, et la distance se mesure vers la droite, le long du rayon horizontal.

La police fait 16px, donc `5em` vaut 80px. Le brun va jusqu'à 80px sur la droite. Dans les autres directions, le dégradé garde la forme de l'ellipse : un quart de 80px, soit 20px, vers le haut et vers le bas.

Cela donne une ellipse brune, avec des rayons de 80px et 20px. Elle va de x = 40 à 200 et de y = 190 à 230.

### 5. Un bord net sans deuxième position

`#C7B46D` n'a pas de position. La dernière couleur va alors à la fin du dégradé, c'est-à-dire au bord de l'ellipse minuscule, à 3,78px. C'est avant les 80px du brun : le navigateur la remonte donc à 80px.

Les deux couleurs sont maintenant au même endroit, et il n'y a plus de place pour un mélange. Le brun s'arrête, et l'ocre remplit le reste du canevas.

### 6. Sur body, un disque

body a la marge par défaut de 8px. Il n'y a pas de doctype, il remplit donc la hauteur de html : sa boîte fait 384 × 284px, à (8 ; 8).

Cette fois, le dégradé n'a pas de `at`. Son centre est celui de la boîte : (200 ; 150), qui est aussi le centre du canevas.

Le gris va jusqu'à 5em : le disque a donc un rayon de 80px. `#0000` est transparent et n'a pas de position non plus : c'est un autre bord net, et on voit html autour du disque. Le disque tient en entier dans la boîte, et le dégradé n'a besoin d'aucune copie.

### 7. Le disque devant l'ombre

body est peint par-dessus html. Dans mon rendu, l'ellipse seule couvre 5 028 pixels. Le disque en cache 1 403, à droite, et il en reste 3 625.

| Forme | Sur la cible |
| --- | --- |
| Disque | centre (200 ; 150), de x = 120 à 280 et de y = 70 à 230 |
| Ombre | bout gauche à x = 40, de y = 190 à 230 |

Le disque et l'ombre s'arrêtent tous les deux à y = 230.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un dégradé pour deux boîtes. Avec un `background` complet pour html et un autre pour body, sans variable, la même image prend 120 caractères, même avec `3%1%`, une façon plus courte d'écrire ici la taille de l'ellipse.
- Avec les deux dégradés complets dans un seul `background`, sur html seulement, et toujours `3%1%`, elle prend 107 caractères.
- La virgule au début de `--g` est nécessaire. Sans elle (103 caractères), le dégradé de body n'est pas valide : le disque disparaît, et 20 108 pixels changent.
- La règle imbriquée vient en premier : rien n'est donc à fermer après le `background`. Avec la règle imbriquée à la fin, la même image prend 106 caractères.
- Sans imbrication, html reçoit aussi `--g`. Avec `--g` directement dans la règle extérieure (102 caractères), le disque est seul sur une page blanche, et 99 892 pixels changent.
- Le `1q` aplatit l'ombre. Sans lui (101 caractères), html dessine un second disque au lieu d'une ellipse, et 11 261 pixels changent.
- `4q` et `1q` sont si petits que les dernières couleurs n'ont pas besoin de position. Avec `4in` et `1in`, plus longs que 5em ou 20px (106 caractères), les bords deviennent flous, et 93 652 pixels changent.
- `q` a un caractère de moins que `px`. Avec `4px` et `1px`, la même image prend 106 caractères.
- `5em` a un caractère de moins que `80px`, et il est écrit deux fois. Avec `80px`, la même image prend 106 caractères.
- `30%70%` est plus court que `120px 210px`, qui prend 109 caractères pour la même image. L'espace après le premier `%` n'est pas nécessaire non plus.
- `#0000` a six caractères de moins que `transparent`.
- Avec `&>*` à la place du `*` imbriqué, la même image prend 106 caractères.
- Rien n'est fermé à la fin. Avec `))}</style>`, la même image prend 115 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les formes sont là où la cible les place. Les trois couleurs ont une unité d'écart en vert : l'ocre est `#c7b46d` dans mon rendu et `#c7b56d` sur la cible. Cela ne se voit pas.

2 247 pixels diffèrent de la cible de plus de 8 sur un canal. Ils sont tous à moins de 9px du bord d'une forme. La cible est une image JPEG : ses bords sont lisses, avec de petites variations de couleur autour. Dans mon rendu, il n'y a que trois couleurs, et les bords ont de petites marches.

Avec un doctype, body a une hauteur de 0 et html ne fait que 8px de haut. Le disque disparaît. Le dégradé de html se répète tous les 8px, et l'ombre devient une bande brune verticale. Le juge de CSS Battle donne 100 % au code officiel.
