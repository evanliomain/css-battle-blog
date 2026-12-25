---
title: "100px de moins dans une ellipse : une amande pointue en 121 caractères"
ref: 2025-01-24
permalink: /fr/2025/01/24/100px-de-moins-dans-une-ellipse/
description: "Comment un border-image retire le milieu d'une ellipse et rapproche ses deux côtés pour dessiner l'amande à deux bleus de la cible CSS Battle du 24 janvier 2025."
target: /assets/targets/2025-01-24.png
target_url: https://cssbattle.dev/play/q2Ig5mxx6sjlLe3bCSm2
colors: ["#e0e7ff", "#328fc1", "#2d3464"]
player: selenit
chars: 121
score: 597.96
match: 99.9
code: |
  <style>&{background:linear-gradient(#328FC1 50%,#2D3464 0);border-image:radial-gradient(5%8%,#0000 85q,#E0E7FF)50%150/50%
---

La cible du 24 janvier montre une amande debout sur un fond lavande très pâle, avec une pointe en haut et une pointe en bas. Sa moitié haute est bleu moyen, sa moitié basse bleu marine. Ilya Streltsyn peint les deux bleus sur tout le canevas, puis les couvre d'une feuille lavande percée d'un trou ovale. Cette feuille est un `border-image` : elle retire les 100px du milieu du trou, et étire les deux côtés jusqu'à ce qu'ils se touchent. L'ovale devient une amande.

Les **Couleurs pédagogiques** permettent de distinguer les morceaux de gauche et de droite de la feuille, et la partie qui disparaît.

{% include animations/2025-01-24.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html : 400 × 300px */
  background:
    linear-gradient(
      #328FC1 50%,              /* bleu moyen, jusqu'à y = 150 */
      #2D3464 0                 /* bleu marine ensuite */
    );
  border-image:
    radial-gradient(
      5% 8%,                    /* une petite ellipse, 20 × 24px */
      #0000 85q,                /* le trou : 80,3px de chaque côté */
      #E0E7FF                   /* lavande partout ailleurs */
    )
    50% 150                     /* les coupes : à 150px de chaque bord */
    /50%                        /* chaque coin remplit un quart de html */
```

## Comment ça marche

### 1. Deux couches sur une boîte

Il n'y a qu'une balise `<style>`, et seul html a un style : en dehors de toute autre règle, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la fenêtre : 400 × 300px. body est vide et ne peint rien.

html reçoit deux couches :

- son fond, avec les deux bleus. `#328FC1` s'arrête à 50 %, soit y = 150. `#2D3464 0` ne peut pas commencer avant, il commence donc au même endroit, et le bord est net ;
- son image de bordure, peinte par-dessus le fond.

Les bleus sont partout sous le lavande. L'amande est le seul endroit où ils se voient.

### 2. Un trou ovale

Le dégradé n'a pas de taille à lui, il prend donc celle de html. `5%8%` donne une ellipse de 5 % × 400 = 20px sur 8 % × 300 = 24px, au centre.

Dans le dégradé, une longueur se mesure sur l'axe horizontal. Un `q` est un quart de millimètre, `85q` font donc 80,3px. La partie transparente va jusqu'à 80,3px à gauche et à droite. L'ellipse est 24 ÷ 20 = 1,2 fois plus haute que large, elle va donc jusqu'à 96,4px en haut et en bas.

`#E0E7FF` n'a pas de position. Cette couleur serait au bord de la petite ellipse, à 20px. C'est avant 80,3px, elle est donc repoussée à 80,3px, juste là où la partie transparente s'arrête. Le trou a un bord net.

À ce stade, c'est un simple ovale de 160,6 × 192,8px. Il n'y a pas encore de pointes.

### 3. Le milieu n'a pas de place

`50%150` dit où couper l'image : à 50 % de la hauteur, soit 150px, depuis le haut et depuis le bas, et à 150px depuis la gauche et depuis la droite. Les deux coupes horizontales tombent sur la même ligne. Les deux coupes verticales, à x = 150 et x = 250, laissent entre elles une bande de 100px.

`/50%` donne les tailles sur le canevas. Chaque coin prend la moitié de la largeur et la moitié de la hauteur de html : 200 × 150px. Les quatre coins remplissent tout. La bande du milieu a une largeur de 0 : elle n'est pas peinte du tout.

| | dans l'image | sur le canevas |
| --- | --- | --- |
| coins de gauche | x = 0 à 150 | x = 0 à 200 |
| bande | x = 150 à 250 | pas de place |
| coins de droite | x = 250 à 400 | x = 200 à 400 |

html n'a pas de bordure : son épaisseur calculée est de 0px. L'image est peinte quand même, car `/50%` lui donne ses propres épaisseurs.

### 4. Les deux côtés se touchent

Chaque coin fait 150px de large dans l'image et 200px sur le canevas. Il est étiré 1,333 fois en largeur. La hauteur ne change pas.

De chaque côté, le trou ne dépasse de la coupe que de 80,3 − 50 = 30,3px. Une fois étiré, cela fait 40,4px. L'amande fait 2 × 40,4 = 80,8px de large.

Les pointes viennent de la coupe. À 50px de son centre, le bord de l'ellipse n'est plus plat : il descend déjà. À gauche, il est à 75,4px au-dessus du centre quand il atteint la coupe, et il monte encore. À droite, c'est la même chose en miroir. Quand les deux coupes se touchent, à x = 200, les deux pentes forment un angle. Les pointes sont à y = 74,6 et y = 225,4.

### 5. Presque deux cercles

Les bords de la cible suivent deux arcs de cercle, de 90px de rayon, centrés en (150 ; 150) et (250 ; 150). L'amande est la partie commune aux deux cercles.

Les arcs du code viennent d'une ellipse étirée. Elle fait 80,3 × 1,333 = 107,1px sur un axe, et 96,4px sur l'autre. Ce n'est pas un cercle. Mais il n'en reste qu'une petite partie de chaque côté, et là, elle suit le cercle : elle passe toujours à l'extérieur, de 0,5px au plus.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| amande | 160 à 240 | 75 à 224 |
| moitié haute | 160 à 240 | 75 à 150 |
| moitié basse | 160 à 240 | 150 à 224 |

Dans mon rendu, la pointe du bas descend jusqu'à y = 225. Les autres limites sont les mêmes.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La découpe fait de l'ovale une amande. Avec les deux mêmes dégradés dans un seul `background`, le radial en premier (97 caractères), l'ovale entier se voit, et 15 808 pixels changent.
- `/50%` retire le milieu. Avec `/auto` (122 caractères), chaque morceau garde sa taille, la bande revient, et c'est le même ovale. Sans lui (117 caractères), l'image n'a aucune épaisseur, rien ne couvre les deux bleus, et 111 500 pixels changent.
- `150` règle ce qui est retiré. Avec `140` (121 caractères aussi), la bande fait 120px de large, l'amande est plus petite, et 3 396 pixels changent. Avec `160`, la bande fait 80px de large, l'amande est plus grande, et 3 464 pixels changent.
- `150` n'a pas d'unité : dans une découpe, un nombre seul compte des pixels de l'image. Avec `37.5%`, la même image prend 123 caractères.
- L'ellipse doit être plus haute que large. Avec un cercle, `1q` (119 caractères), l'amande est aussi large, mais elle ne fait que 126px de haut, et 1 420 pixels changent.
- `5%8%` se passe d'espace, grâce au `%`. Avec `5q 6q`, qui a les mêmes proportions, la même image prend 122 caractères. Avec `20px 24px`, elle en prend 126.
- Sans aucune taille (116 caractères), l'ellipse va jusqu'aux coins du canevas. Le trou n'a plus de bord, seulement un long fondu, et 114 540 pixels changent.
- `85q` prend un caractère de moins que `80px`, et tombe plus juste : avec `80px` (122 caractères), 148 pixels changent. Avec `84q`, 432 pixels changent, et avec `86q`, 440.
- La dernière couleur du trou se passe de position. Avec `#E0E7FF 0`, la même image prend 123 caractères.
- `#2D3464 0` prend deux caractères de moins que `#2D3464 50%`, pour la même image. Sans le `0` (119 caractères), la moitié basse passe en fondu d'un bleu à l'autre, et ses 4 250 pixels changent tous.
- `#0000` est la façon courte d'écrire `transparent`, qui donne la même image en 127 caractères.
- `&` prend trois caractères de moins que `html`, pour la même image. `*` est aussi court, mais il vise body aussi. body peint sa propre amande, plus grande, par-dessus, et 2 744 pixels changent.
- Pas d'espace après une `)` ni après un `%`. Avec `) 50% 150`, la même image prend 123 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 130 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs varient donc un peu autour de celles du code. Pour comparer, je donne à chaque pixel la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), 116 pixels diffèrent alors de la cible. Tous sont sur les bords courbes de l'amande, à moins de 0,5px des deux cercles. La ligne entre les deux bleus est au même endroit.

Tout tient dans la fenêtre, la page ne défile donc pas.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut, l'image est écrasée dans cette bande, et 112 782 pixels changent. Avec `;height:100%` en plus à la fin, je retrouve la même image. Le juge de CSS Battle donne 99,9 % au code officiel. Les dix premières solutions de ce jour-là ont toutes 99,9 %.
