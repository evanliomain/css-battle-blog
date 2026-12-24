---
title: "Deux anneaux de trop, sortis du canevas en tournant : une croix blanche et six anneaux en 151 caractères"
ref: 2025-08-07
permalink: /fr/2025/08/07/deux-anneaux-sortis-du-canevas/
description: "Comment un seul border-image sur html et body, et une rotation de 0,8 radian, dessinent la croix blanche et les six anneaux de la cible CSS Battle du 7 août 2025."
target: /assets/targets/2025-08-07.png
target_url: https://cssbattle.dev/play/0VNq91mJTcvFqX8rrcAj
colors: ["#f88889", "#ffffff"]
player: selenit
chars: 151
score: 694.85
match: 100
code: |
  <style>*{*{margin:0-137;--s:433;font:203%a;rotate:-.8rad}border-image:100%var(--s,212)/35vw 202q radial-gradient(5ch 80q,#F88889 42%,#fff 0%99%,#F88889
---

La cible du 7 août montre une croix blanche sur un fond rose saumon. Deux paires d'anneaux blancs sont posées sur son trait vertical. Deux autres anneaux sont coupés par les bords du canevas, un en bas à gauche, un en haut à droite. Ilya Streltsyn donne à html et à body la même image de bordure, avec un seul anneau au milieu. html fait la croix et les deux paires. body fait quatre anneaux de plus, deux de trop, et une rotation envoie ces deux-là hors du canevas.

Les **Couleurs pédagogiques** permettent de distinguer html et body, le **Canevas seul** montre les premières étapes en plus grand, et la **Vue large** montre body qui tourne.

{% include animations/2025-08-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  * {                           /* body */
    margin: 0-137;              /* 674px de large, 137px dehors de chaque côté */
    --s: 433;                   /* sa propre coupe */
    font: 203%a;                /* une police plus grande, donc un ch plus grand */
    rotate: -.8rad              /* presque un huitième de tour */
  }
  border-image:                 /* encore html et body */
    100%var(--s,212)            /* coupes : toute la hauteur, puis 212 ou 433px */
    /35vw 202q                  /* coins peints sur 140px de haut, 190px de large */
    radial-gradient(
      5ch 80q,                  /* html : 40 × 75,6px, body : 81,2 × 75,6px */
      #F88889 42%,              /* le trou */
      #fff 0%99%,               /* l'anneau */
      #F88889                   /* le fond */
```

## Comment ça marche

### 1. Un anneau au milieu de l'image

Le premier `*` vise html et body. Le `*` imbriqué a besoin d'un parent, il laisse donc html de côté : seul body reçoit une marge, une variable, une police et une rotation. head et style ne sont pas affichés.

Sur html, le dégradé a la taille du canevas, 400 × 300px. `5ch` fait cinq fois la largeur d'un 0, soit 40px dans mon Chrome. `80q` fait 80 quarts de millimètre, soit 75,6px. 100 % correspond donc à une ellipse, de 40px de chaque côté et de 75,6px vers le haut et vers le bas. Elle est rose jusqu'à 42 %, blanche jusqu'à 99 %, puis tout redevient rose jusqu'aux bords.

`0%` est plus petit que les 42 % juste avant. Un arrêt ne peut pas revenir en arrière : le blanc commence donc à 42 %, et le bord est net.

### 2. Une image qui n'a que des coins

`border-image` découpe l'image en neuf morceaux : quatre coins, quatre côtés et un milieu. La première coupe est à `100%` : les coins du haut prennent toute la hauteur, et ceux du bas aussi. La seconde est à 212px, depuis la gauche et depuis la droite.

212 + 212 = 424, plus que les 400px de l'image. Les morceaux de gauche et de droite se chevauchent, et il ne reste rien pour les côtés. Le milieu n'est pas peint non plus, car le mot `fill` n'est pas là. Il ne reste que quatre coins, chacun avec un morceau de 212 × 300px.

### 3. L'ovale devient rond

Après la barre oblique viennent les tailles des coins peints. `35vw` fait 35 % de 400, donc 140px de haut. `202q` fait 190,9px, et mon Chrome peint les coins sur 190px de large.

Le morceau rétrécit plus en hauteur qu'en largeur :

| | morceau | coin | anneau blanc, jusqu'à son bord extérieur |
| --- | --- | --- | --- |
| largeur | 212px | 190px | 39,6 → 35,5px |
| hauteur | 300px | 140px | 74,8 → 34,9px |

La grande ellipse devient presque un cercle. Son centre est à 200px de la gauche de l'image, 12px avant la coupe. Une fois le morceau tassé, il reste 11px entre le centre et le bord du coin. Chaque coin montre un peu plus de la moitié d'un anneau.

Aucune bordure n'est déclarée et le `border-width` calculé est de 0px. L'image est peinte quand même, à l'intérieur de la boîte.

### 4. La croix, c'est la page

Entre les coins, il reste 400 − 2 × 190 = 20px en largeur, et 300 − 2 × 140 = 20px en hauteur. Rien n'y est peint. Aucun fond n'est déclaré, on voit donc la page, qui est blanche. Les anneaux sont blancs aussi : ils se fondent dans le trait vertical.

### 5. Sur body, l'anneau est entier

Les marges de -137px donnent à body une largeur de 400 + 2 × 137 = 674px. Il fait 300px de haut, comme html : sans doctype, la page est en mode quirks, et body remplit la hauteur. Les coins peints gardent la même taille, 140px sur 190px, mais l'image fait maintenant 674px de large. Deux valeurs doivent changer avec elle :

- la coupe. Le centre de l'image est à 337px. Avec `--s:433`, le morceau dépasse le centre de 96px et contient tout l'anneau. html n'a pas de `--s`, `var(--s,212)` lui donne donc 212 ;
- la largeur de l'anneau. 433px sont tassés dans 190px. `font:203%a` donne à body une police de 32,48px, et `5ch` passe à 81,2px. Une fois tassé, le blanc s'arrête à 35,3px du centre.

Sans la rotation, body aurait un anneau dans chaque coin, tous les quatre coupés par les côtés du canevas.

### 6. Une rotation qui déplace deux anneaux et en cache deux

`-.8rad` est une rotation de 45,8° dans le sens inverse des aiguilles d'une montre, autour du centre du canevas. Avant la rotation, le centre de chaque anneau est à 189px sur le côté, et à 80px vers le haut ou vers le bas. La ligne qui va du centre du canevas à un anneau fait un angle de 22,9° avec l'horizontale. Le double de cet angle fait 45,9°. Donc :

- l'anneau en haut à gauche arrive là où était celui du bas à gauche ;
- l'anneau en bas à droite arrive là où était celui du haut à droite ;
- les deux autres sortent du canevas. Je calcule leurs centres à (274 ; -41) et (126 ; 341), et leur rayon est de 35px : ils sont 6px dehors.

Un anneau a la même allure sous tous les angles : rien n'a l'air tourné.

### 7. Rose sur rose

Les coins de body sont penchés, et ils sont peints par-dessus html. Mais ils sont roses, comme les coins de html. Je leur ai donné une autre couleur pour vérifier : dans le canevas, ils ne touchent ni la croix ni les quatre anneaux du milieu. On ne voit que les deux anneaux.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| trait vertical | 190 à 210 | 0 à 300 |
| trait horizontal | 0 à 400 | 140 à 160 |
| paire du haut | 144 à 256 | 35 à 105 |
| paire du bas | 144 à 256 | 195 à 265 |
| anneau du bord gauche | 0 à 46 | 195 à 265 |
| anneau du bord droit | 354 à 400 | 35 à 105 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé pour deux boîtes, grâce à `*`. Avec un `border-image` pour html et un pour body, et sans variable, la même image prend 221 caractères.
- La valeur de html est dans le repli de `var()`. Avec `--s:212` déclaré sur `*` et `var(--s)` dans le `border-image`, la même image prend 155 caractères.
- Changer seulement la coupe sur body, avec `border-image-slice:433` et sans variable, donne la même image en 158 caractères. Le `border-image` doit alors venir en premier, et il faut fermer sa parenthèse.
- Les deux boîtes ont besoin de deux coupes. Avec 212 pour les deux (134 caractères), il reste 250px de l'image de body entre les coupes. Ses côtés haut et bas reviennent, couvrent la croix, et 27 715 pixels changent. Avec 433 pour les deux (134 caractères), html reçoit quatre anneaux entiers et étroits, et 15 070 pixels changent.
- Le `border-image` vient en dernier, sa parenthèse n'est donc jamais fermée. Placé avant la règle imbriquée, la même image prend 152 caractères.
- La seconde règle est imbriquée. Avec deux règles côte à côte, `* *{…}*{…}`, la même image prend 153 caractères.
- `ch` est la seule longueur qui suit la police. Avec `40px` (152 caractères) ou sans la police (140 caractères), les deux anneaux de body sont trop étroits, et 3 222 pixels changent. En plus, on voit qu'ils sont penchés.
- `font:203%a` est plus court que `font-size:203%`, qui donne la même image en 155 caractères. Le `a` est là parce que `font` exige un nom de police. Avec `2em a` (151 caractères aussi), `5ch` fait 80px sur body et 164 pixels changent.
- Sans la rotation (137 caractères), les deux anneaux de trop sont dans le canevas, et 4 296 pixels changent. Sans le signe moins (150 caractères), les anneaux arrivent dans les deux autres coins, et 8 342 pixels changent.
- `-.8rad` est aussi long que `-46deg`, qui change 251 pixels.
- `0-137` est lu comme deux valeurs, sans espace. Avec un espace, la même image prend 152 caractères. Avec `-137` seul (150 caractères), body fait 574px de haut, ses anneaux sortent du canevas, et 4 170 pixels changent.
- `202q` prend un caractère de moins que `190px`, qui donne la même image. Avec `191px` (152 caractères), le trait vertical fait 18px de large et 1 265 pixels changent. Avec `201q` (151 caractères), il fait 22px de large et 1 240 pixels changent.
- `35vw` prend un caractère de moins que `140px`, qui donne la même image.
- `#fff 0%99%` met deux arrêts en un. Avec `42%99%`, la même image prend 152 caractères. Sans le `99%` (148 caractères), le blanc se fond dans le rose, et 12 496 pixels changent.
- Pas d'espace après un `%`. Avec un espace après `100%` et un après `0%`, la même image prend 153 caractères.
- Aucune couleur n'est déclarée pour la croix, et aucun fond : le blanc vient de la page, le rose vient du dégradé.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 161 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 788 pixels diffèrent de la cible. Ils sont tous sur les bords des anneaux, à moins de 1px de la courbe. La croix est identique.

La page ne doit pas avoir de doctype. Avec un doctype, html et body ne remplissent plus la hauteur de la fenêtre : la page est presque toute blanche, et 94 034 pixels changent. Ajouter `px` à la marge ne fait pas revenir l'image. Le juge de CSS Battle donne 100 % au code officiel.
