---
title: "Un second slash dans une variable : quatre T en 123 caractères"
ref: 2026-01-08
permalink: /fr/2026/01/08/un-second-slash-dans-une-variable/
description: "Comment un seul border-image, lu de deux façons par html et body, dessine les quatre T de la cible CSS Battle du 8 janvier 2026."
target: /assets/targets/2026-01-08.png
target_url: https://cssbattle.dev/play/yP1VuaIYYF5x5SVRHKha
colors: ["#f1eba7", "#ee7766", "#84be8d"]
player: h_blierzt
chars: 123
score: 723.86
match: 100
code: |
  <style>*{*{background:#DC26;--b:38%5ch/11q}margin:40 35;border-image:linear-gradient(#E76,50%,#84BE8D 0)50%/var(--b,5ch 5lh
---

La cible du 8 janvier montre quatre T sur un fond jaune pâle : deux T corail en haut, et deux T verts à l'envers en bas. H_Bliertz les dessine tous avec un seul `border-image`, partagé par html et body. html fait les barres, et body fait les pieds. Les tailles viennent d'une variable que seul body possède, et cette variable apporte même un slash avec elle.

Les **Couleurs pédagogiques** permettent de distinguer les barres de html et les pieds de body.

{% include animations/2026-01-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                 /* html et body */
  * {                               /* body */
    background: #DC26;              /* le jaune pâle de tout le canevas */
    --b: 38% 5ch / 11q;             /* taille des coins / débord */
  }
  margin: 40 35;                    /* html : 330 × 220px, body : 260 × 140px */
  border-image:
    linear-gradient(#E76, 50%, #84BE8D 0)   /* corail, puis vert */
    50% /                           /* coupé au milieu, dans les deux sens */
    var(--b, 5ch 5lh                /* html n'a pas de --b : 40px et 90px */
```

## Comment ça marche

### 1. Deux boîtes, l'une dans l'autre

Seuls html et body sont affichés : head et style ne le sont pas. Le `*` extérieur désigne les deux boîtes. Le `*` imbriqué a besoin d'un élément placé dans un autre : il désigne body, mais pas html.

`margin` et `border-image` sont écrits après la règle imbriquée, mais ils appartiennent toujours à la règle extérieure. Les deux boîtes les reçoivent donc.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et chaque boîte remplit la hauteur disponible, moins ses marges. Je mesure :

| | x | y | largeur | hauteur |
| --- | --- | --- | --- | --- |
| html | 35 à 365 | 40 à 260 | 330px | 220px |
| body | 70 à 330 | 80 à 220 | 260px | 140px |

### 2. Un dégradé en deux moitiés nettes

`linear-gradient(#E76,50%,#84BE8D 0)` va de haut en bas. Le `50%` seul, entre les deux couleurs, est une indication : il dit où se trouve le milieu de la transition. Le vert vient ensuite, avec une position de `0`. Il ne peut pas revenir avant l'indication, il commence donc à 50 % lui aussi. Il ne reste pas de place pour une transition : la moitié du haut est corail, et celle du bas est verte.

### 3. Quatre coins et rien d'autre

Après le dégradé, `50%` est la découpe. Elle coupe l'image au milieu, depuis les quatre côtés. Chaque coin prend un quart de l'image, et il ne reste rien pour les bords et le centre. Chaque boîte peint donc quatre morceaux : deux corail en haut, et deux verts en bas.

Aucune des deux boîtes n'a de bordure : son style est `none`. L'image est peinte quand même, car le code lui donne ses propres tailles.

### 4. Une déclaration, deux lectures

Après la découpe et son slash vient `var(--b,5ch 5lh`. `--b` est définie sur body seulement. Une variable descend vers les enfants, mais ne remonte jamais vers le parent. html ne l'a donc pas, et prend la valeur de secours, après la virgule :

- sur html : `50%/5ch 5lh`, une découpe et une épaisseur ;
- sur body : `50%/38%5ch/11q`, une découpe, une épaisseur et un débord.

Le navigateur met le texte de la variable à sa place, puis il lit le résultat. Le second slash est dans la variable, et seul body a donc un débord.

### 5. Les barres, sur html

La première épaisseur est pour le haut et le bas, la seconde pour la gauche et la droite. Dans mon Chrome, `5ch` valent 40px et `5lh` valent 90px. Les quatre coins font donc 90px de large et 40px de haut, pile dans les coins de html.

### 6. Les pieds, sur body

`11q` valent 10,39px. L'image dépasse de body d'autant, de chaque côté. Dans mon rendu, elle couvre 280 × 160px, de (60 ; 70) à (340 ; 230).

- `5ch` donne des morceaux de 40px de large.
- `38%` est une part de la hauteur de l'image, débord compris : 38 % de 160 font 60,8. Les morceaux font 60px de haut dans mon rendu.

| | x | y |
| --- | --- | --- |
| barres du haut | 35 à 125 et 275 à 365 | 40 à 80 |
| pieds du haut | 60 à 100 et 300 à 340 | 70 à 130 |
| pieds du bas | 60 à 100 et 300 à 340 | 170 à 230 |
| barres du bas | 35 à 125 et 275 à 365 | 220 à 260 |

Chaque pied est centré sur sa barre, et en recouvre 10px. Ils ont la même couleur, et cela ne se voit donc pas. Il reste 50px de pied hors de la barre, et chaque T fait 90px de large et 90px de haut.

### 7. Le fond

html n'a pas de fond. Celui de body passe donc à tout le canevas, derrière les T. `#DC26` est l'abrégé de `#DDCC2266`, un jaune dont l'opacité est de 102 / 255, soit 40 %. Sur le blanc de la page, je mesure `#f1eba7`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite un second `border-image`. Avec `border-image-width:38%5ch;border-image-outset:11q` sur body, la même image prend 150 caractères. Avec tout le `border-image` écrit deux fois, elle en prend 163.
- La valeur de secours évite une règle pour html. Avec `&{--b:5ch 5lh}` au début et `var(--b` tout seul, la même image prend 129 caractères.
- `border-image` vient en dernier, et sa `)` peut donc être omise. Avec `margin` après lui, la même image prend 124 caractères. Avec la règle imbriquée après lui, 124 aussi.
- Le vert à `0` commence à l'indication. Avec `50%` écrit une seconde fois, la même image prend 125 caractères. Sans l'indication (119 caractères), le vert commence tout en haut : les T corail deviennent verts, et 11 200 pixels changent.
- `50%` pour la découpe ne laisse que les coins. Avec `1` (121 caractères), les bords sont peints aussi, et 44 200 pixels changent.
- `11q` prend un caractère de moins que `10px`, pour la même image. `10q` et `12q` ne conviennent pas : 560 et 400 pixels changent.
- `38%5ch` se passe d'espace après le `%`. Avec `60px 5ch`, la même image prend 125 caractères. `37%` et `39%` ne conviennent pas : 160 et 320 pixels changent.
- `5ch` prend un caractère de moins que `40px`, et `5lh` un de moins que `90px`. Chacun de ces échanges donne la même image en 124 caractères.
- `#DC26` fait 5 caractères, et la couleur opaque `#f1eba7` en fait 7. Avec elle, la même image prend 125 caractères.
- Le fond est dans la règle imbriquée. Dans l'autre, la longueur est la même, mais body peint aussi sa propre boîte, par-dessus le canevas. Le jaune y est plus foncé, et 30 400 pixels changent.
- Pas d'unité dans les marges. Avec `px`, la même image prend 127 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), chaque bord tombe sur le même pixel que dans la cible. Les couleurs sont à un niveau près, au plus, sur chaque canal : le fond est `#f1eba7` dans mon rendu et `#f2eaa8` dans la cible, et le corail `#ee7766` et `#ee7667`. Le vert est le même.

La page ne doit pas avoir de doctype. Avec un doctype, et avec `px` dans les marges, html ne fait que 40px de haut et body 0px, et 20 040 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
