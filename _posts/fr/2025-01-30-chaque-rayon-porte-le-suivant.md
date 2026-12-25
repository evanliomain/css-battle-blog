---
title: "Chaque rayon porte le suivant : un soleil levant en 154 caractères"
ref: 2025-01-30
permalink: /fr/2025/01/30/chaque-rayon-porte-le-suivant/
description: "Comment un seul dégradé radial et un seul offset, répétés dans des boîtes imbriquées, dessinent le disque et les cinq rayons de la cible CSS Battle du 30 janvier 2025."
target: /assets/targets/2025-01-30.png
target_url: https://cssbattle.dev/play/uUo13cMDS9qDCdCycKSd
colors: ["#4b4d88", "#5aed9c"]
player: 7R9WlalkmnObnjX3U0aolPmO0vO2
chars: 154
score: 692.17
match: 100
code: |
  <dl><dl><dl><p><style>*{background:radial-gradient(1q,#4B4D88,53q,#5AED9C);*{width:60;height:30;margin:135 266;border-radius:2in;*{offset:3%-176%ray(45deg
---

La cible du 30 janvier montre un disque indigo sur un fond vert menthe. Cinq pilules indigo entourent sa moitié haute, comme les rayons d'un soleil levant. VerenaBerg emboîte les cinq pilules les unes dans les autres. Chacune est placée et tournée à partir de celle qui la contient, et toutes tournent autour du centre du disque. Un seul dégradé colore le tout.

Les **Couleurs pédagogiques** permettent de distinguer les cinq pilules.

{% include animations/2025-01-30.html lang=page.lang %}

## Le code, aéré

```css
<dl><dl><dl><p>                /* quatre boîtes, l'une dans l'autre */
<style>
* {                            /* html et tout ce qu'il contient */
  background:
    radial-gradient(
      1q,                      /* un cercle minuscule */
      #4B4D88,                 /* indigo depuis le centre */
      53q,                     /* un repère : jusqu'à 50,1px */
      #5AED9C                  /* vert menthe au-delà */
    );
  * {                          /* body, les trois dl et p */
    width: 60;
    height: 30;
    margin: 135 266;           /* place body, la première pilule */
    border-radius: 2in;        /* des bouts ronds */
    * {                        /* les trois dl et p, pas body */
      offset:
        3%-176%                /* un point au-dessus du parent */
        ray(45deg              /* et un huitième de tour */
```

## Comment ça marche

### 1. Six boîtes à la chaîne

Le navigateur ajoute html, head et body. Un dl peut contenir un autre dl, les trois dl vont donc l'un dans l'autre. Le p va dans le dernier dl, et la balise `<style>` dans le p. head et style ne sont pas affichés. Il reste six boîtes : html › body › dl › dl › dl › p.

Les trois `*` sont imbriqués, et chacun commence un niveau plus bas :

- le premier vise tout, html compris : c'est le fond ;
- le deuxième a besoin d'un parent : body et tout ce qui est dedans reçoivent la taille, les marges et les coins arrondis ;
- le troisième a besoin de deux niveaux au-dessus : les trois dl et p reçoivent l'`offset`.

html fait donc le disque, et les cinq autres boîtes font les cinq pilules.

### 2. Le disque

`53q` est seul entre deux virgules. C'est un repère de couleur : il dit où tombe le milieu du mélange entre deux couleurs. Le vert menthe n'a pas de position, il va donc à 100 %, au bout du cercle de `1q`. C'est à moins de 1px, il est donc repoussé jusqu'au repère. Le milieu du mélange se retrouve tout au bout. Rien ne se mélange : l'indigo reste uni jusqu'à 53q, soit 50,1px, puis le vert menthe commence.

html fait 400 × 300px, tout le canevas, et le dégradé est centré dedans. Le centre du disque est en (200 ; 150).

### 3. Le même disque, taillé en pilule

La page n'a pas de doctype, elle est donc en mode quirks, et `60`, `30` et `135 266` sont lus en pixels. body va de x = 266 à 326 et de y = 135 à 165. Son centre est en (296 ; 150), à la même hauteur que celui du disque.

body a le même dégradé, donc le même disque de 50,1px autour de son propre centre. Mais ses coins n'en sont qu'à √(30² + 15²) = 33,5px. Le vert menthe commence en dehors de la boîte : body est tout indigo. C'est pareil pour les quatre boîtes suivantes.

`2in` fait 192px, bien trop pour une boîte de 30px de haut. Le navigateur le ramène à 15px, et les bouts sont des demi-cercles.

### 4. Un point, puis une direction

Dans `3%-176%ray(45deg`, il y a deux choses.

`3%-176%` est l'`offset-position`, le point de départ du rayon `ray`. Il se compte depuis le coin en haut à gauche du parent. Le parent fait 60 × 30px, c'est donc 1,8px à droite et 52,8px au-dessus. Le centre de la boîte va sur ce point. Pour le premier dl, cela donne (266 + 1,8 ; 135 − 52,8) = (267,8 ; 82,2).

`ray(45deg)` est une direction, comptée depuis la verticale dans le sens des aiguilles d'une montre. Elle pointe en haut à droite. Par défaut, une boîte s'aligne sur son chemin. Une boîte non tournée pointe vers la droite, soit 90°. Elle tourne donc de 45° − 90° = -45°, un huitième de tour vers la gauche.

Aucune distance n'est donnée, elle vaut donc 0 : la boîte reste au départ du rayon.

### 5. Le pivot

Le centre de body est à 96px à droite du centre du disque. Une fois tourné, le premier dl pointe en haut à droite. Reculer de 96px sur son axe, c'est aller 67,9px à gauche et 67,9px plus bas :

(267,8 − 67,9 ; 82,2 + 67,9) = (199,9 ; 150,1)

On retombe sur le centre du disque. Déplacer la boîte puis la tourner revient donc à une seule rotation, autour du disque.

D'après mon calcul, les valeurs exactes seraient 3,14 % et -176,27 %. Avec 3 % et -176 %, le pivot est en (200,06 ; 150,14).

### 6. Les rotations s'ajoutent

Le deuxième dl est placé à partir du premier, qui est déjà tourné. « Au-dessus » veut maintenant dire en haut à gauche. La même ligne de code fait le même pas, 45° plus loin autour du disque. Voici ce que je mesure :

| boîte | centre | rotation totale | pilule |
| --- | --- | --- | --- |
| body | (296 ; 150) | 0° | à droite |
| premier dl | (267,80 ; 82,20) | -45° | en haut à droite |
| deuxième dl | (199,92 ; 54,20) | -90° | en haut |
| troisième dl | (132,12 ; 82,40) | -135° | en haut à gauche |
| p | (104,12 ; 150,28) | -180° | à gauche |

La petite erreur sur le pivot grandit à chaque boîte : 0,12, puis 0,22, puis 0,28, puis 0,30px d'écart avec le cercle parfait.

### 7. Des marges qui ne comptent plus

Les trois dl et p ont aussi `margin:135 266`. Leurs marges du haut fusionnent avec celle de body, elles ne le poussent donc pas vers le bas. L'`offset` part du parent, où que les marges mettent la boîte. Avec `margin:0 9` sur ces quatre boîtes, aucun pixel ne change.

### 8. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| disque | x = 149,9 à 250,1 | x = 150 à 250 |
| pilule de droite | x = 266 à 326 | x = 266 à 326 |
| pilule du haut | x = 184,9 à 214,9 | x = 185 à 215 |
| pilule du haut | y = 24,2 à 84,2 | y = 24 à 84 |
| pilule de gauche | x = 74,1 à 134,1 | x = 74 à 134 |
| pilule de gauche | y = 135,3 à 165,3 | y = 135 à 165 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `offset` déplace et tourne. Avec `margin:0;rotate:-45deg;transform-origin:-66px` à la place, le pivot est exactement au centre du disque, mais le code prend 176 caractères. 773 pixels changent, tous sur les bords.
- `3%-176%` se passe d'espace, au milieu comme à la fin. Avec les deux espaces, la même image prend 156 caractères. En pixels, `1.8px -52.8px ray(45deg` donne la même image en 161 caractères.
- Les 3 % comptent. Avec `0-176%` (153 caractères), le pivot se déplace, et 2 280 pixels changent.
- Sans la position (147 caractères), toutes les boîtes vont au centre de body, et 8 015 pixels changent.
- Sans le troisième `*{` (152 caractères), body reçoit aussi l'`offset`. Toutes les pilules sortent du canevas, et 8 425 pixels changent.
- dl est court, et il peut se contenir lui-même. Avec `<p><p><p><p>` (151 caractères), chaque p ferme le précédent. Les quatre boîtes se suivent dans body, elles tombent toutes sur la pilule en haut à droite, et 5 250 pixels changent.
- p vient en dernier, parce que sa balise a une lettre de moins. Avec un quatrième dl à la place, la même image prend 155 caractères.
- `ul` est aussi court que `dl`, mais il a une marge intérieure de 40px à gauche. Les boîtes font 100px de large, et 11 524 pixels changent.
- Le dégradé est partagé. Avec un simple `background:#4B4D88` en plus pour les pilules, le code prend 173 caractères. 707 pixels changent, de 2 niveaux sur 255 au plus.
- `1q` est plus court que `circle`, et la dernière couleur se passe de position. Avec `circle,#4B4D88 53q,#5AED9C 0`, la même image prend 160 caractères.
- Le repère ne fait rien gagner : `#4B4D88 53q` a la même longueur, et donne la même image.
- `53q` prend un caractère de moins que `50px`. Avec `50px`, 16 pixels changent au bord du disque.
- `2in` prend un caractère de moins que `15px`, pour la même image. Avec `50%` (154 caractères aussi), les pilules sont des ellipses, et 1 809 pixels changent.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `* * *{` côte à côte, la même image prend 160 caractères.
- Les tailles et les marges n'ont pas d'unité. Avec `px`, la même image prend 162 caractères.
- Rien n'est fermé à la fin. Avec `)}}}</style>` en plus, la même image prend 166 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 000 pixels diffèrent de la cible. Ils sont tous sur les bords des formes, à moins de 1px. Une partie vient du pivot : la pilule de gauche est 0,28px trop bas, et ses bords du haut et du bas sont un peu flous. Le reste est sur les courbes et les pentes.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles et les marges sans unité sont ignorées, et 26 763 pixels changent. Avec `px` en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
