---
title: "Des tirets en haut, un trait plein à gauche : un sac violet en 95 caractères"
ref: 2026-02-17
permalink: /fr/2026/02/17/des-tirets-en-haut-un-trait-plein-a-gauche/
description: "Comment une seule bordure en tirets, étirée à deux fois sa hauteur, dessine la cible CSS Battle du 17 février 2026, un sac violet à deux anses, avec une seule balise."
target: /assets/targets/2026-02-17.png
target_url: https://cssbattle.dev/play/Q26Hvqar178iEYCOkP6n
colors: ["#8c2c70", "#f4f4f4"]
player: emohdaziz
chars: 95
score: 761.74
match: 100
code: |
  <body bgcolor=8c2c7 style=border:dashed#f4f4f4;border-width:40+60;margin:97-25%9+120;scale:1+2>
---

La cible du 17 février ressemble à un sac violet. Un gros bloc violet est posé en bas à droite, avec deux fines barres qui montent jusqu'au bord du haut, comme des anses. Une bande gris clair le sépare d'un autre bloc violet, à gauche. Mohamed Ali dessine tout avec une seule balise `<body>`. Le violet est le fond, et tout le gris clair est une seule bordure en tirets, étirée à deux fois sa hauteur.

Avec la **Vue large**, on voit la partie de la bordure qui est hors du canevas. Avec les **Couleurs pédagogiques**, chacun de ses quatre côtés a sa couleur.

{% include animations/2026-02-17.html lang=page.lang %}

## Le code, aéré

```css
<body
  bgcolor=8c2c7               /* lu comme #8c2c70 : il peint tout le canevas */
  style=
    border: dashed#f4f4f4;    /* des tirets gris clair */
    border-width: 40 +60;     /* 40px en haut et en bas, 60px sur les côtés */
    margin: 97 -25% 9 +120;   /* body fait 380 × 194, en (120 ; 97) */
    scale: 1 +2               /* même largeur, deux fois plus haut */
>
```

## Comment ça marche

### 1. Une couleur à cinq chiffres

`bgcolor` est un vieil attribut HTML, avec sa propre façon de lire une couleur. Il se passe de `#`, et il accepte cinq chiffres. Il ajoute des zéros à la fin jusqu'à ce que la longueur soit un multiple de 3 : `8c2c7` devient `8c2c70`. Puis il coupe le résultat en trois parts égales, 8c, 2c et 70. La couleur est `#8c2c70`.

html n'a pas de fond ici, celui de body est donc peint sur tout le canevas. J'ai vérifié avec un fond bleu sur html : le violet reste alors dans la boîte de body, et le bloc de gauche devient bleu.

### 2. Pas d'espaces, mais des + et des -

La valeur de `style` n'a pas de guillemets, elle s'arrête donc au premier espace ou au `>`. Le CSS ne peut contenir aucun espace.

Un nombre CSS peut commencer par un signe, et le signe termine aussi le nombre d'avant. `40+60` est lu comme 40 puis 60, et `1+2` comme 1 puis 2. Dans `97-25%9+120`, le `-` commence une deuxième valeur, et le `%` la termine. Ça fait quatre valeurs : 97, -25%, 9 et 120.

### 3. La boîte de body

Les quatre marges tournent dans le sens des aiguilles d'une montre : 97 en haut, -25% à droite, 9 en bas, 120 à gauche. Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px dans `margin` et dans `border-width`.

Un pourcentage dans une marge est une part de la largeur du parent. html fait 400px de large, donc `-25%` vaut -100px : body dépasse du canevas de 100px. Il fait 400 - 120 + 100 = 380px de large.

body est vide, mais en mode quirks il remplit la hauteur de la page, moins ses marges : 300 - 97 - 9 = 194px. La boîte va de (120 ; 97) à (500 ; 291).

### 4. Quatre tirets en haut

La bordure du haut fait 40px d'épaisseur. Dans mon Chrome, un tiret est deux fois plus long que la bordure est épaisse : 80px. Chrome voudrait des trous de 40px, mais un côté doit commencer et finir par un tiret entier. Avec 380px, il peut mettre trois tirets avec des trous de 70px, ou quatre tirets avec des trous de 20px. 20 est plus près de 40, il en met donc quatre : 4 × 80 + 3 × 20 = 380px.

Les trous vont de x = 200 à 220, de 300 à 320, et de 400 à 420.

### 5. Aucun trou à gauche

La bordure de gauche fait 60px d'épaisseur, ses tirets feraient donc 120px de long. Deux tirets demandent 240px, et le côté ne fait que 194px. Chrome ne le coupe pas : le côté reste plein.

J'ai vérifié sur une boîte avec la même bordure : à 240px de haut, le côté gauche est encore plein. À 241px, un trou apparaît.

### 6. Deux fois plus haut

`scale:1+2` garde la largeur et double la hauteur. Il s'applique après la mise en page, donc le nombre de tirets ne change pas : ils sont juste étirés. Le centre de body reste en place, à y = 97 + 194 / 2 = 194.

Le bord du haut était 97px au-dessus de ce centre. Il est maintenant 194px au-dessus, juste à y = 0. Le bord du bas descend à y = 388. Les tirets du haut font maintenant 80 × 80px, et les trous 20 × 80px.

### 7. Ce qui reste sur le canevas

Le côté droit va de x = 440 à 500 et celui du bas de y = 308 à 388 : les deux sont hors du canevas. Le quatrième tiret aussi. Il reste trois tirets et le côté gauche.

Le violet se voit partout ailleurs :

- à gauche de body, de x = 0 à 120 : le premier bloc ;
- à l'intérieur de la bordure, à partir de (180 ; 80) : le sac ;
- dans deux trous de la bordure du haut : les anses.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une balise suffit. Avec le même CSS dans un `<style>`, sur `&` (html) et avec le fond dedans, la même image prend 96 caractères.
- Les `+` économisent les guillemets. Avec des espaces et une paire de guillemets, la même image prend 97 caractères.
- `bgcolor=8c2c7` fait gagner 5 caractères sur `background:#8c2c70;` dans le style, qui donne la même image en 100.
- Le cinquième chiffre compte. Avec `8c2c` (94 caractères), deux zéros sont ajoutés : le violet devient #8c2c00, un marron, et 87 600 pixels changent.
- Les tirets font les anses sans rien coûter de plus. Avec `solid` (94 caractères), les deux trous disparaissent, et 3 200 pixels changent.
- C'est `scale` qui rend les tirets aussi hauts que larges. Sans lui, et avec `border-width:80+60;margin:0-25%0+120` (84 caractères), la bordure a la bonne épaisseur. Mais ses tirets devraient faire 160px de long, et deux tirets avec leur trou ne tiennent pas dans 380px. Chrome les réduit à 152px, avec un seul trou de 76px. Le côté gauche a un trou lui aussi, et 21 200 pixels changent.
- `scale` a besoin de ses deux valeurs. Avec `scale:2` (93 caractères), la largeur double aussi, et 35 400 pixels changent.
- `border-width` doit venir après `border`, qui remet l'épaisseur par défaut. Dans l'autre ordre (95 caractères), la bordure fait 3px, et 31 239 pixels changent.
- Les deux épaisseurs sont nécessaires. Avec `40` seul (92 caractères), le côté gauche fait 40px de large, et 7 520 pixels changent. Avec `60` seul (92 caractères), le haut est trop épais, et 19 200 pixels changent.
- `-25%` fait gagner un caractère sur `-100` : après un `%`, le 9 n'a pas besoin de signe. Avec `97-100+9+120`, la même image prend 96 caractères.
- La marge négative est nécessaire. Avec `97+0+9+120` (94 caractères), body s'arrête à x = 400, son côté droit se voit, et 13 200 pixels changent.
- Le `9` met le bord du haut juste à y = 0. Avec un `0` à la place (95 caractères), body est plus haut de 9px et commence 4,5px au-dessus du canevas, et 900 pixels changent.
- En mode quirks, les épaisseurs se passent d'unité. Avec `40px+60px`, la même image prend 99 caractères.
- La couleur est dans `border`. Avec `text=f4f4f4` en attribut et sans couleur dans la bordure, la même image prend 100 caractères.
- Le dernier `>` est nécessaire. Sans lui (94 caractères), la balise ne finit jamais, et le canevas reste blanc.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible, aux mêmes endroits. Le violet est #8c2c70 sur mon rendu et #8c2c73 sur la cible. 380 pixels diffèrent de la cible de plus de 8 dans un canal. Ce sont tous des pixels gris clair collés à un bord vertical, dans les colonnes x = 179, 220 et 299, où la cible est un peu plus bleue (#f2f6ff).

body dépasse de la page, il faut donc cacher les barres de défilement. Quand elles prennent de la place, la page est plus petite et l'image bouge : 19 669 pixels changent. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
