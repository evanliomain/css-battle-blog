---
title: "Le même disque rose, 25 fois plus grand : trois montres en 155 caractères"
ref: 2025-09-20
permalink: /fr/2025/09/20/le-meme-disque-rose-25-fois-plus-grand/
description: "Comment un seul dégradé radial, zoomé différemment sur body et sur trois img, dessine les disques et les rectangles de la cible CSS Battle du 20 septembre 2025."
target: /assets/targets/2025-09-20.png
target_url: https://cssbattle.dev/play/5DLn67b60dPtr0qUsJWT
colors: ["#db5ead", "#492fb0"]
player: selenit
chars: 155
score: 691.3
match: 100
code: |
  <img r=30><img r=15><img><style>& *{background:radial-gradient(1q,#DB5EAD 53q,#492FB0)50%/26px;zoom:5;*{padding:3 1;margin:1.4-139%0 10.6;rotate:attr(r deg
---

La cible du 20 septembre montre trois formes roses sur un fond violet. On dirait des montres : chacune est un disque traversé par un rectangle. Le rectangle est vertical à gauche, incliné de 15° au milieu et de 30° à droite. Ilya Streltsyn écrit un seul dégradé pour tout. Sur le canevas, il dessine trois disques. Dans trois img vides, le même disque est 25 fois plus grand, si grand qu'il les remplit de rose : ce sont les rectangles.

Les **Couleurs pédagogiques** permettent de distinguer les disques et les rectangles, et la **Vue large** de suivre les marges en dehors du canevas.

{% include animations/2025-09-20.html lang=page.lang %}

## Le code, aéré

```css
<img r=30><img r=15><img>       /* droite, milieu, gauche */
<style>
& * {                           /* tout ce qui est dans html : body et les img */
  background:
    radial-gradient(1q, #DB5EAD 53q, #492FB0)  /* un disque rose sur du violet */
    50% / 26px;                 /* centré, en carreaux de 26px de large */
  zoom: 5;                      /* ×5 sur body, ×25 sur les img */
  * {                           /* les img seulement */
    padding: 3 1;               /* 2 × 6px, donc 50 × 150px */
    margin: 1.4 -139% 0 10.6;   /* 35px, -444,8px, 0, 265px */
    rotate: attr(r deg          /* 30deg, 15deg, rien */
```

## Comment ça marche

### 1. Deux règles, quatre boîtes visibles

Le navigateur ajoute html, head et body. Les trois img et la balise `<style>` se retrouvent dans body. head et style ne sont pas affichés.

En dehors de toute autre règle, `&` vise html. `& *` vise donc body et les trois img, mais pas html. Le `*` imbriqué a besoin d'un parent déjà visé par `& *` : il vise les img, pas body. Les img suivent les deux règles.

### 2. Un disque sur le canevas

html n'a pas de fond, celui de body va donc à tout le canevas.

Le dégradé est un cercle, avec un rayon de `1q`. Le rose s'arrête à `53q`, déjà au-delà de ce rayon. Le violet n'a pas de position, il irait donc au bout du rayon, à `1q`. Un arrêt ne peut pas venir avant le précédent : il est ramené à `53q` lui aussi. Le rose et le violet se rejoignent au même endroit, et le bord est net. 1q est un quart de millimètre, environ 0,945px, donc 53q font environ 50,08px.

`26px` est la largeur d'un carreau. Le dégradé n'a pas de hauteur à lui, le carreau est donc aussi haut que le canevas, 300px, et le disque est centré à y = 150.

### 3. Le zoom élargit le carreau, pas le disque

Avec `zoom:5`, le carreau de body fait 5 × 26 = 130px de large. Le disque ne suit pas. Dans mon Chrome, sur le canevas, `53q` reste à 50,08px. J'ai vérifié avec `20px` à la place de `53q` : les disques font 40px de large, pas 200px.

J'ai aussi donné à html un fond à lui. Le dégradé de body reste alors dans body, une boîte de 320 × 220px. Là, le zoom s'applique aussi au disque, et body est tout rose.

Avec `50%`, un carreau est centré sur x = 200. Ses voisins sont 130px plus loin de chaque côté. Les trois disques sont centrés sur x = 70, 200 et 330.

### 4. Des rectangles faits du même disque

Un img sans image n'a ici aucune taille. Ses paddings lui donnent 2 × 6px. Il est dans body, zoomé 5 fois, et il a son propre `zoom:5` : 5 × 5 = 25. La boîte fait 50 × 150px.

Dans un img, le disque est zoomé aussi : 25 × 50,08 font environ 1 252px de rayon. Les coins de la boîte ne sont qu'à 79px de son centre. Le bord du disque est loin dehors, et l'img est tout rose. Avec `1px` à la place de `53q`, les img montrent des disques de 25px de rayon.

### 5. La ligne recule

Les trois img sont sur la même ligne. body a une marge de 5 × 8 = 40px, la ligne commence donc à x = 40.

| marge | valeur | en px |
| --- | --- | --- |
| haut | 1.4 | 25 × 1,4 = 35px |
| droite | -139% | -1,39 × 320 = -444,8px |
| gauche | 10.6 | 25 × 10,6 = 265px |

Une marge en % se rapporte à la largeur de body, 320px, déjà zoomée. Elle n'est pas multipliée par 25.

Le premier img commence à 40 + 265 = 305. Ensuite, chaque img déplace la ligne de 265 + 50 − 444,8 = -129,8px. Le suivant arrive à gauche du précédent :

| img | bord gauche dans Chrome | forme visible |
| --- | --- | --- |
| `r=30` | 305 | à droite |
| `r=15` | 175,2 | au milieu |
| sans `r` | 45,4 | à gauche |

Ce sont les bords avant la rotation. En haut, 40 + 35 = 75px. Les boîtes vont de y = 75 à y = 225.

### 6. Un angle par img

`attr(r deg` lit l'attribut `r` et lui ajoute l'unité `deg`. `r` n'est pas un attribut d'img, il est là seulement pour porter un nombre. Le premier img tourne de 30deg, le deuxième de 15deg.

Le troisième n'a pas de `r`. La déclaration ne donne rien, et la valeur calculée de `rotate` est `none` : la boîte reste droite.

Une boîte tourne par défaut autour de son centre. Tous les centres sont à y = 150, et à moins d'un demi-pixel des centres des disques.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disques | 20 à 120, 150 à 250, 280 à 380 | 100 à 200 |
| rectangle de gauche | 45 à 95 | 75 à 225 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le zoom permet à un seul fond de jouer deux rôles. Sans lui, `130px`, `padding:75 25`, `margin:67-477 0 297` et un `background:#DB5EAD` pour les img prennent 168 caractères. Les formes sont aux mêmes endroits, avec 730 pixels qui changent sur les bords. Sans ce deuxième fond (149 caractères), les img dessinent des disques sur les disques : les rectangles disparaissent, et 8 346 pixels changent.
- `attr()` garde les angles dans le HTML. Avec `rotate:30deg;+*{rotate:15deg;+*{rotate:0deg` et trois img sans attribut, la même image prend 171 caractères.
- La marge négative garde les trois img sur une seule ligne. De gauche à droite, avec les img dans l'autre ordre et `margin:1.4 3 0 .2`, le code prend 151 caractères. Mais trois fois 130px ne tiennent pas dans 320px : le troisième img passe à la ligne, et 32 688 pixels changent.
- L'ordre des img compte. Avec `<img><img r=15><img r=30>` et rien d'autre de changé, le rectangle le plus incliné est à gauche, et 7 160 pixels changent.
- `-139%` peut toucher le `0` qui suit. Avec `-17.8`, il faut un espace, et la même image prend 156 caractères.
- Pas d'espace non plus avant le signe moins. Avec les deux espaces, `1.4 -139% 0 10.6`, la même image prend 157 caractères.
- `& *` laisse html de côté. Avec `*` seul (153 caractères), html est zoomé aussi, et 35 149 pixels changent.
- `1q` donne un cercle et un bord net. Sans lui (152 caractères), le dégradé est une ellipse qui fond vers le violet, et 88 509 pixels changent. Avec `#492FB0 0` pour retrouver le bord net (154 caractères), l'ellipse reste, et 23 433 pixels changent.
- `53q` prend un caractère de moins que `50px`, qui change 30 pixels.
- `50%` centre les carreaux. Avec `0` (153 caractères), les disques se décalent de 5px vers la gauche, et 2 459 pixels changent.
- Les paddings et les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 164 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 166 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 834 pixels diffèrent de la cible. Ils sont tous sur les bords des disques et des deux rectangles inclinés, à moins de 1px de la ligne idéale. Le rectangle vertical n'a aucun pixel faux sur ses bords droits.

La page ne doit pas avoir de doctype. Avec un doctype, les paddings et les marges sans unité sont ignorés, et 56 076 pixels changent : les rectangles disparaissent. Ajouter `px` ne suffit pas : html ne fait plus que 285px de haut, les disques montent de 7,5px, et 2 410 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
