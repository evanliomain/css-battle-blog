---
title: "Un carré étiré puis resserré : un ovale coupé et une barre en 135 caractères"
ref: 2026-01-29
permalink: /fr/2026/01/29/etire-puis-resserre/
description: "Comment trois scale emboîtés font d'un cadre et de deux carrés la cible CSS Battle du 29 janvier 2026."
target: /assets/targets/2026-01-29.png
target_url: https://cssbattle.dev/play/AClobsKr9B60m6UcxfVY
colors: ["#f0cd48", "#a82828"]
player: h_blierzt
chars: 135
score: 710.47
match: 100
code: |
  <dt><style>&,dt{border:solid#A82828 84q;scale:.14.8}*{background:#F0CD48;scale:8 .4}&{border-radius:50%;border-width:63 113;scale:.45.8
---

La cible du 29 janvier montre un épais anneau ovale rouge foncé sur un fond jaune, plus haut que large. Une bande jaune le coupe en deux, et une petite barre rouge foncé est posée au milieu. H_Bliertz dessine l'anneau avec la bordure de html. La bande, c'est body, et la barre est un `dt`. Au départ, ce sont deux carrés de même taille, l'un sur l'autre. body est étiré en travers du canevas, puis le `dt` est resserré.

Les **Couleurs pédagogiques** donnent une couleur à html, une à body et une au `dt`. La **Vue large** montre jusqu'où va la bande de chaque côté du canevas.

{% include animations/2026-01-29.html lang=page.lang %}

## Le code, aéré

```css
<dt>                       /* une boîte vide dans body */
<style>
&, dt {                    /* html et dt */
  border: solid #A82828 84q;
  scale: .14 .8;           /* gardé par dt seulement */
}
* {                        /* tout */
  background: #F0CD48;     /* le canevas et la bande */
  scale: 8 .4;             /* gardé par body */
}
& {                        /* html */
  border-radius: 50%;      /* l'ovale */
  border-width: 63 113;    /* remplace les 84q */
  scale: .45 .8;           /* gardé par html */
```

## Comment ça marche

### 1. Trois boîtes emboîtées

Le code ouvre un `<dt>`, et le `<style>` se retrouve dedans. Un `<style>` ne s'affiche pas, le `dt` est donc vide. Cela fait trois boîtes visibles, l'une dans l'autre : html, body et `dt`.

### 2. Qui garde quel scale

Chacune des trois règles a un `scale`, et chaque boîte en garde un différent.

- `&`, au premier niveau, désigne html. Comme `*`, il ne pèse rien. Entre des règles de même poids, la dernière gagne : html garde `.45 .8`.
- body n'est visé que par `*` : il reçoit `8 .4`.
- `dt` est un nom de balise, il pèse donc plus que `*`. Le `dt` garde `.14 .8`, même si `*` vient après.

Dans une liste comme `&,dt`, chaque sélecteur garde son propre poids. Le `dt` n'alourdit pas le `&` d'à côté.

### 3. html est un anneau

La première règle donne à html une bordure pleine. La dernière change son épaisseur : 63px en haut et en bas, 113px sur les côtés. La page n'a pas de doctype, ces valeurs se passent donc d'unité.

html fait 400 × 300px. L'ouverture fait 400 - 2 × 113 = 174px de large, et 300 - 2 × 63 = 174px de haut : un carré.

Avec `border-radius:50%`, le bord extérieur devient un ovale. Le rayon de l'ouverture est ce qui reste une fois la bordure enlevée : 200 - 113 = 87px et 150 - 63 = 87px. Avant le scale, le trou est un cercle.

### 4. Un carré fait de bordure

body a sa marge par défaut de 8px, il fait donc 174 - 2 × 8 = 158px de large.

`84q` font 79,4px, et le navigateur arrondit une bordure au nombre entier de pixels inférieur : 79. Les bordures gauche et droite du `dt` prennent 79 + 79 = 158px, toute la largeur de body. Sans contenu, sa hauteur fait aussi 79 + 79 = 158px. Le `dt` est un carré rouge plein, posé exactement sur body.

Cette hauteur tombe juste aussi pour html : 158px, deux marges de 8px et deux bordures de 63px font 300px.

### 5. Les scale se multiplient

Une boîte mise à l'échelle entraîne ce qu'elle contient. Chaque boîte change de taille depuis son propre centre, et les trois centres sont au même point, (200 ; 150). Rien ne bouge donc, seules les tailles changent.

- html : 400 × 0,45 = 180px sur 300 × 0,8 = 240px. Le trou passe à 78,3 × 139,2px.
- body : 158 × 0,45 × 8 = 568,8px sur 158 × 0,8 × 0,4 = 50,56px. Il va de x = -84,4 à x = 484,4, au-delà des deux côtés du canevas.
- `dt` : 568,8 × 0,14 = 79,6px sur 50,56 × 0,8 = 40,4px.

### 6. Un seul jaune pour le canevas et la bande

`*` donne le même jaune aux trois boîtes.

- Le fond de html couvre tout le canevas, pas seulement sa boîte. Dans mon Chrome, un fond vert mis sur html seul colore le canevas et le trou de l'anneau, et le scale de html ne le rétrécit pas.
- body est peint par-dessus la bordure de html. Sa bande jaune coupe l'anneau en deux, et rien ne la distingue du canevas.
- Le `dt` est peint par-dessus body. Son propre jaune est caché derrière sa bordure.

### 7. Sur la cible

L'anneau va de y = 30 à y = 270, et son trou de y = 80 à y = 220. La bande couvre de y = 125 à 175. La barre va de (160 ; 130) à (240 ; 170) : il reste 5px de jaune au-dessus et 5px en dessous.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change autant.

- `&,dt` écrit la bordure une fois pour deux boîtes. Avec `border:solid#A82828` réécrit dans la dernière règle, et `dt` seul dans la première, la même image prend 153 caractères.
- `&` est court, et ici il doit aussi être léger. Avec `html,dt` dans la première règle (138 caractères), html est visé par son nom de balise et garde la bordure et le scale de cette règle : 22 654 pixels changent.
- L'ordre des deux dernières règles compte. Avec `*` à la fin (135 caractères aussi), html prend `8 .4`, et 39 789 pixels changent.
- `*` colore le canevas et la bande d'un coup. Avec `&,body` à sa place, la même image prend 140 caractères.
- `.14.8` et `.45.8` se passent d'espace : un nombre ne peut pas avoir deux points, le second point commence donc un nouveau nombre. Avec les deux espaces, la même image prend 137 caractères.
- `8 .4` a besoin de son espace. Sans lui (134 caractères), `8.4` est un seul nombre pour les deux directions, et 22 082 pixels changent.
- `border-width:63 113` n'a pas d'unités. Avec `px` sur les deux valeurs, la même image prend 139 caractères.
- Le raccourci `border`, lui, a besoin d'une unité. Avec `79` à la place de `84q` (134 caractères), mon Chrome ignore la déclaration, le canevas est tout jaune, et 24 753 pixels changent. `84q` fait un caractère de moins que `79px`, qui donne la même image.
- `84q` tombe juste dans body. Avec `85q`, la bordure fait 80px d'épaisseur : le `dt` fait 160px de large et dépasse de body à droite, html passe à 302px de haut, et 2 290 pixels changent.
- `dt` n'a pas de marge à lui. Avec `p` à la place (133 caractères), sa marge fait passer html à 308px de haut, et 3 373 pixels changent. Avec `div`, la même image prend 137 caractères.
- `solid#A82828` n'a pas d'espace devant le `#`. Avec un espace, la même image prend 136 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 144 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 193 pixels diffèrent de la cible de plus de 8 sur un canal. Tous sont sur des bords.

- 448 sont le long de la bande et de la barre. Sur la cible, ces bords tombent sur des pixels entiers. Dans mon rendu, ils sont décalés de moins de 0,3px : la bande va de y = 124,72 à 175,28, et la barre de x = 160,18 à 239,82 et de y = 129,78 à 170,22.
- Les 745 autres sont sur les courbes de l'anneau. Un dessin propre avec les mêmes ovales, et la bande et la barre sur des pixels entiers, diffère encore de la cible sur 743 pixels.

Avec un doctype, mon Chrome ignore `63 113` : html garde sa bordure de 79px, et 16 869 pixels changent. Avec `63px 113px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
