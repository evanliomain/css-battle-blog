---
title: "20px vers la gauche cachent deux coins : un bloc bleu à deux fentes en 112 caractères"
ref: 2024-11-23
permalink: /fr/2024/11/23/20px-vers-la-gauche-cachent-deux-coins/
description: "Comment la même bordure épaisse sur html et body, et une marge de -20px qui cache les coins ronds de body, dessinent la cible CSS Battle du 23 novembre 2024."
target: /assets/targets/2024-11-23.png
target_url: https://cssbattle.dev/play/geGOt4quVsvk0SoIniNT
colors: ["#eeb850", "#243d83"]
player: jrojko
chars: 112
score: 737.55
match: 100
code: |
  <style>*{margin:95 90;background:#EEB850;border:solid#243D83;border-width:20 75;border-radius:21q;*{margin:15-20
---

La cible du 23 novembre montre un bloc bleu foncé aux coins arrondis sur un fond jaune orangé. Deux fentes horizontales sont découpées en son centre, l'une au-dessus de l'autre. Juraj Rojko le dessine avec deux boîtes qui partagent la même bordure. Celle de html fait le bloc, avec un trou carré au milieu. body traverse le trou et laisse une fente au-dessus et une en dessous. Les coins ronds de body pourraient se voir dans le trou : une marge de -20px les cache.

Les **Couleurs pédagogiques** permettent de distinguer html et body : dans les vraies couleurs, leurs bordures ont le même bleu.

{% include animations/2024-11-23.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  margin: 95 90;             /* html : 220 × 110px */
  background: #EEB850;       /* le canevas, qu'on voit dans le trou */
  border: solid#243D83;
  border-width: 20 75;       /* haut et bas, puis les côtés */
  border-radius: 21q;        /* 19,84px */
  * {                        /* body seulement */
    margin: 15-20            /* 15px en haut et en bas, -20px sur les côtés */
```

## Comment ça marche

### 1. html est un bloc troué

Le navigateur ajoute html, head et body. head et style ne sont pas affichés. Il reste deux boîtes : html, et body à l'intérieur. Le premier `*` leur donne la même bordure.

Les marges de html laissent 400 − 2 × 90 = 220px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 95 = 110px.

Les bordures prennent 20px en haut et en bas, et 75px de chaque côté. Au milieu, il reste 220 − 2 × 75 = 70px de large et 110 − 2 × 20 = 70px de haut. C'est un trou carré, de x = 165 à 235 et de y = 115 à 185.

Le fond de html va à tout le canevas. Le trou a donc la même couleur que l'extérieur.

### 2. Rond dehors, carré dedans

`1q` vaut un quart de millimètre, donc `21q` fait 19,84px. C'est le rayon des coins extérieurs.

À l'intérieur d'une bordure, le rayon est ce qui reste une fois l'épaisseur retirée. Ici, la bordure la plus fine fait 20px, plus que 19,84px. Il ne reste rien, et les coins du trou sont carrés.

### 3. body n'est que bordure

Le `*` imbriqué vise seulement body, et remplace ses marges par `15-20` : 15px en haut et en bas, -20px sur les côtés.

- En hauteur, 70 − 2 × 15 = 40px. C'est exactement ses deux bordures de 20px.
- En largeur, 70 + 2 × 20 = 110px. Mais ses deux bordures de côté prennent déjà 2 × 75 = 150px. Une boîte ne peut pas être plus étroite que ses bordures, body fait donc 150px de large. Les 40 pixels en trop partent à droite.

Il n'y a pas de place à l'intérieur : Chrome donne un contenu de 0 × 0px. body n'est qu'une barre bleue.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 310 | 95 à 205 | 220 × 110px |
| trou de html | 165 à 235 | 115 à 185 | 70 × 70px |
| body | 145 à 295 | 130 à 170 | 150 × 40px |

### 4. 20px pour cacher deux coins

body a le même arrondi que html, il a donc lui aussi des coins ronds. La barre doit traverser le trou d'un bord à l'autre, et ces coins ne doivent pas se voir.

À droite, ils sont loin du trou. À gauche, tout dépend de la marge. J'ai essayé plusieurs valeurs :

| marge de côté | body, en x | ce qui se voit |
| --- | --- | --- |
| 0 | 165 à 315 | deux coins ronds dans le trou, et 5px de trop à droite du bloc |
| -5px | 160 à 310 | une bonne partie des deux coins |
| -10px | 155 à 305 | un bout des deux coins |
| -20px | 145 à 295 | rien |

Avec -20px, body commence à x = 145. L'arrondi de ses coins finit 19,84px plus loin, à x = 164,84. Le trou commence à x = 165. Les quatre coins sont donc peints sur la bordure de html, bleu sur bleu.

### 5. Deux fentes

Dans le trou, body couvre 40px sur 70. Ses marges du haut et du bas laissent 15px au-dessus et 15px en dessous. Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bloc | 90 à 310 | 95 à 205 | 220 × 110px |
| fente du haut | 165 à 235 | 115 à 130 | 70 × 15px |
| fente du bas | 165 à 235 | 170 à 185 | 70 × 15px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change de plus d'un niveau sur 255, par rapport à mon rendu du code officiel. Les nombres de pixels ne comptent pas ces écarts d'un niveau.

- La bordure est écrite une seule fois pour les deux boîtes. Avec un body sans bordure et à fond bleu, `border:0;background:#243D83` après sa marge, la même image prend 140 caractères.
- `border` puis `border-width` n'écrit la couleur qu'une fois. Avec `border-block:20px solid#243D83` et `border-inline:75px solid#243D83`, la même image prend 136 caractères.
- `border` vient avant `border-width`, car il redonne aux épaisseurs leur valeur de départ. Dans l'autre ordre (112 caractères aussi), chaque côté fait 3px d'épaisseur, et 20 078 pixels changent.
- -20px est la plus petite valeur ronde qui cache les coins. Avec `15-5` (111 caractères), 82 pixels changent. Avec `15 0` (111 caractères), 312 pixels changent.
- Elle pourrait être plus grande. Avec `15-30` ou `15-70` (112 caractères aussi), l'image est la même.
- Une autre façon de cacher les coins est de les retirer. Avec `margin:15-5;border-radius:0` sur body, la même image prend 127 caractères.
- La marge de droite de body ne joue aucun rôle. Avec `15 0 15-20`, où elle vaut 0, la même image prend 117 caractères.
- Sans la règle imbriquée (97 caractères), body garde les marges `95 90`. html s'étire jusqu'à y = 365 pour le contenir, et 22 213 pixels changent.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 114 caractères.
- Le fond est dans la règle des deux boîtes, mais celui de body ne se voit jamais : avec un fond rouge, aucun pixel ne change. Avec une règle pour html seul, `&{background:#EEB850}`, la même image prend 114 caractères.
- `21q` prend un caractère de moins que `20px`. Avec `20px` (113 caractères), 117 pixels changent sur les arrondis, de 12 niveaux sur 255 au maximum.
- L'arrondi a besoin de son unité. Avec `20` (111 caractères), les coins sont carrés, et 417 pixels changent.
- Les marges et les épaisseurs de bordure n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 125 caractères.
- `15-20` n'a pas besoin d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 113 caractères. C'est pareil avec un espace avant le `#` de la bordure.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 122 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 134 pixels diffèrent de la cible de plus d'un niveau. Ils sont tous sur les quatre coins extérieurs, à moins de 1px de la courbe. Les bords rectilignes et les deux fentes sont au bon endroit.

134 autres pixels diffèrent d'un seul niveau sur 255, ce qui ne se voit pas. 133 d'entre eux longent les coins ronds de body, cachés sur la bordure de html.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et les épaisseurs sans unité sont ignorées, et 26 634 pixels changent. Ici, ajouter `px` suffit pour retrouver la même image. html ne remplit plus la fenêtre, mais son contenu lui donne la même hauteur : 15 + 40 + 15 = 70px pour body et ses marges, plus 2 × 20px de bordures, soit 110px. Le juge de CSS Battle donne 100 % au code officiel.
