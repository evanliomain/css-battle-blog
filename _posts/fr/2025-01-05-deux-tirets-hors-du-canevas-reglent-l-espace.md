---
title: "Deux tirets hors du canevas règlent l'espace : un disque coupé en quatre en 84 caractères"
ref: 2025-01-05
permalink: /fr/2025/01/05/deux-tirets-hors-du-canevas-reglent-l-espace/
description: "Comment une seule boîte, bien plus large que le canevas, dessine les quatre morceaux de disque de la cible CSS Battle du 5 janvier 2025 avec une bordure en tirets et un cercle."
target: /assets/targets/2025-01-05.png
target_url: https://cssbattle.dev/play/iRZKUPicHAnO63dDKBeV
colors: ["#b8f5a3", "#3ba44d"]
player: aleksia
chars: 84
score: 779.62
match: 100
code: |
  <style>&>*{background:#8E69;border:2cm dashed#3ba44d;margin:50-175;clip-path:circle(
---

La cible du 5 janvier montre un disque vert sur un fond vert clair. Une croix de la couleur du fond, large de 50px, le coupe en quatre morceaux égaux. aleksia dessine le tout avec body et sa bordure en tirets. Le bras horizontal de la croix est l'intérieur de body, le bras vertical est un espace entre deux tirets. body fait 750px de large, bien plus que le canevas. Cela laisse la place à deux tirets de plus, qu'on ne voit jamais, et l'espace du milieu fait alors exactement 50px.

La **Vue large** montre les deux tirets hors du canevas. Les **Couleurs pédagogiques** distinguent les bordures du haut et du bas de celles des côtés.

{% include animations/2025-01-05.html lang=page.lang %}

## Le code, aéré

```css
<style>
& > * {                         /* les enfants de html : body */
  background: #8E69;            /* va à tout le canevas */
  border: 2cm dashed#3ba44d;    /* 75px dans mon Chrome */
  margin: 50-175;               /* body : 750 × 200px */
  clip-path: circle(            /* un rayon de 100px */
```

## Comment ça marche

### 1. Une boîte plus large que le canevas

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. En dehors de toute autre règle, `&` vise html, donc `&>*` vise ses enfants : head et body. head n'est pas affiché, il ne reste que body.

- Sur les côtés, les marges sont négatives, elles s'ajoutent donc : 400 + 2 × 175 = 750px. body va de x = -175 à x = 575.
- La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, un body vide remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 50 = 200px, de y = 50 à y = 250.

### 2. Un vert transparent sur une page blanche

`#8E69` est l'écriture courte de `#88EE6699`. Les deux derniers chiffres donnent l'opacité : 60 %. Sur le blanc de la page, cela fait `#b8f5a3`.

html n'a pas de fond. Dans ce cas, le fond de body va à tout le canevas, et body ne le peint plus lui-même. C'est important pour deux raisons :

- le vert n'est pas peint une deuxième fois dans le disque, la croix et le fond ont donc la même couleur ;
- le `clip-path` de body ne le coupe pas.

J'ai vérifié en donnant un fond blanc à html. body garde alors son vert, qui ne se voit plus que dans le disque, sur un canevas blanc.

### 3. Le bras horizontal

`2cm` fait 75,59px, et Chrome arrondit cette bordure à 75px. Celle du haut va de y = 50 à y = 125, celle du bas de y = 175 à y = 250. Entre les deux, il reste 200 − 2 × 75 = 50px : c'est le bras horizontal.

Les bordures gauche et droite font aussi 75px de large. L'une s'arrête à x = -100, l'autre commence à x = 500 : elles sont hors du canevas.

### 4. Quatre tirets, trois espaces

CSS ne dit pas quelle longueur fait un tiret : c'est le navigateur qui décide. Ici, dans mon Chrome, un tiret fait deux fois l'épaisseur de la bordure : 150px. Il y en a un à chaque bout, et les espaces se partagent le reste : (750 − 4 × 150) / 3 = 50px.

| | de | à |
| --- | --- | --- |
| tiret, hors du canevas | x = -175 | x = -25 |
| espace | x = -25 | x = 25 |
| tiret | x = 25 | x = 175 |
| **espace** | **x = 175** | **x = 225** |
| tiret | x = 225 | x = 375 |
| espace | x = 375 | x = 425 |
| tiret, hors du canevas | x = 425 | x = 575 |

Les bordures du haut et du bas ont les mêmes tirets. L'espace du milieu est le bras vertical.

### 5. Pourquoi deux tirets de plus

Une boîte moins large aurait moins de tirets. J'ai mesuré la même bordure sur d'autres largeurs :

| largeur de la boîte | tirets | espaces | au milieu |
| --- | --- | --- | --- |
| 302px | 2 | 60,4px | un espace |
| 350px | 2 | 70px | un espace |
| 600px | 3 | 75px | un tiret |
| 689px | 3 | 119,5px | un tiret |
| 690px | 4 | 30px | un espace |
| **750px** | **4** | **50px** | **un espace** |
| 900px | 4 | 100px | un espace |

Avec trois tirets, il y en a un au milieu, juste là où il faut la croix. Avec deux, l'espace est au bon endroit, mais je n'ai jamais mesuré moins de 60px. Sur une petite boîte, Chrome raccourcit les deux tirets pour garder un espace entre eux : à 350px, ils font 140px de long.

Avec quatre tirets, l'espace commence à 30px et grandit avec la boîte. Il fait 50px à 750px de large.

### 6. Un cercle sans rien dedans

Sans le `clip-path`, il y a quatre rectangles de 150 × 75px sur le canevas. `circle(` n'a ni rayon ni position. Par défaut, le cercle est au centre de la boîte, bordure comprise, et il touche les bords les plus proches. Ici, ce sont le haut et le bas : un rayon de 200 / 2 = 100px, autour de (200 ; 150).

Il garde un coin de chaque rectangle. Tout le reste disparaît, avec les deux espaces à x = 0 et x = 400.

### 7. Par rapport à la cible

| | rendu | cible |
| --- | --- | --- |
| bras horizontal, en y | 125 à 175 | 125 à 175 |
| bras vertical, en x | 175 à 225 | 175 à 225 |
| disque | rayon 100px, centre (200 ; 150) | le même, à moins de 0,5px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `&>*` prend un caractère de moins que `body`, qui donne la même image en 85 caractères.
- La règle doit laisser html tranquille. Avec `*` (82 caractères), html reçoit aussi les marges, la bordure et le cercle, et 58 839 pixels changent. Avec `&` (82 caractères), le cercle coupe aussi le fond de la page : elle est blanche autour du disque, et 89 002 pixels changent.
- `#8E69` prend deux caractères de moins que la couleur opaque. Avec `#B8F5A3` (86 caractères), 331 pixels changent, d'un seul niveau, le long du bord du disque. Sans le 9, `#8E6` (83 caractères) est opaque et bien plus vif.
- Le mot `dashed` fait le bras vertical. Avec `solid` (83 caractères), le disque n'est coupé qu'en deux, et 7 428 pixels changent.
- Le -175 règle l'espace. Avec `-170` ou `-180` (84 caractères aussi), l'espace du milieu fait 46,7 ou 53,3px, et 580 ou 576 pixels changent. Avec seulement deux tirets, `margin:50 25` (83 caractères), il fait 70px, et 3 137 pixels changent.
- `50-175` se passe d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 85 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `50px -175px`, la même image prend 89 caractères. Cette fois, il faut l'espace.
- `2cm` prend un caractère de moins que `75px`, qui donne la même image en 85 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 85 caractères.
- `border` couvre les quatre côtés, mais on ne voit ni la gauche ni la droite. Avec `border-block`, la même image prend 90 caractères.
- `circle(` trouve son rayon tout seul. Avec `circle(100px`, la même image prend 89 caractères.
- `border-radius:50%` à la place du `clip-path` (84 caractères aussi) ne donne pas le disque. body devient une ellipse de 750px de large, ses tirets suivent la courbe, et 39 386 pixels changent.
- Le `clip-path` vient en dernier, sa parenthèse peut donc rester ouverte. Placé avant la marge, il faut la fermer, et la même image prend 85 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 94 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées presque partout. Son fond est surtout `#b7f4a6`, à 3 niveaux au plus de mon rendu. Pour comparer les formes, je range chaque pixel avec la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 91 pixels diffèrent alors de la cible. Ils sont tous sur le bord du disque, à moins de 0,5px de la courbe. body dépasse à droite du canevas, la page peut donc défiler sur le côté.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 13 685 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 150px de haut, et 13 088 pixels changent. Avec `height:50px` en plus, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
