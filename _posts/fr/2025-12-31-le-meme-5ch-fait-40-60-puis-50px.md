---
title: "Le même 5ch fait 40, 60, puis 50px : neuf barres crème en 157 caractères"
ref: 2025-12-31
permalink: /fr/2025/12/31/le-meme-5ch-fait-40-60-puis-50px/
description: "Comment une seule bordure, lue avec trois tailles de police, dessine les neuf barres crème de la cible CSS Battle du 31 décembre 2025."
target: /assets/targets/2025-12-31.png
target_url: https://cssbattle.dev/play/AguzBG5gcFu0H7E5zHvN
colors: ["#9d92c8", "#f9ddc6"]
player: pindaros
chars: 157
score: 689.58
match: 100
code: |
  <p><p><style>*{background:#9D92C8;border-block:5ch solid#F9DDC6;margin:60 40;*{margin:-100 220-100 60;font:6vw'';*{height:100;margin:90-160-490 160;font:5vw'
---

La cible du 31 décembre montre neuf barres crème sur un fond lavande. Trois sont alignées en haut, trois en bas. Deux barres verticales touchent les bords du canevas à gauche, et une autre se dresse à droite. Elles ne se touchent que par les coins. Pindaros écrit une seule bordure pour html, body et deux paragraphes. Son épaisseur est en `ch` : elle change donc avec la taille de police de chaque élément.

Les **Couleurs pédagogiques** montrent de quel élément vient chaque barre, et la **Vue large** les bordures qui tombent au-dessus et au-dessous du canevas.

{% include animations/2025-12-31.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                              /* deux boîtes vides */
<style>
* {                                 /* html, body et les deux p */
  background: #9D92C8;              /* lavande */
  border-block: 5ch solid #F9DDC6;  /* crème, en haut et en bas */
  margin: 60 40;                    /* pour html */
  * {                               /* body et les deux p */
    margin: -100 220 -100 60;       /* pour body */
    font: 6vw '';                   /* 24px : 5ch = 60px */
    * {                             /* les deux p */
      height: 100;
      margin: 90 -160 -490 160;
      font: 5vw '                   /* 20px : 5ch = 50px */
```

## Comment ça marche

### 1. Quatre boîtes, trois niveaux

Le second `<p>` ferme le premier : ils sont côte à côte dans body. La balise `<style>` est dans le second p, mais elle n'est pas affichée. Les quatre boîtes visibles sont html, body et les deux p.

Le `*` extérieur les vise toutes. Le `*` imbriqué demande un élément autour de lui : il vise body et les p. Le troisième en demande deux : il ne vise que les p. Toutes ces règles ont le même poids, c'est donc la dernière qui l'emporte. Le fond et la bordure ne sont écrits qu'une fois, et chaque boîte les reçoit. Je mesure :

| | x | y | bordure |
| --- | --- | --- | --- |
| html | 40 à 360 | 60 à 240 | 40px |
| body | 100 à 140 | 0 à 300 | 60px |
| premier p | 260 à 300 | 150 à 350 | 50px |
| second p | 260 à 300 | -50 à 150 | 50px |

### 2. Un seul 5ch, trois épaisseurs

Un `ch` est la largeur du chiffre 0 dans la police de l'élément. Dans mon Chrome, la police par défaut est Times, où un 0 est deux fois moins large que la taille de police.

- html garde la taille par défaut, 16px : `5ch` fait 5 × 8 = 40px.
- body a `6vw`, soit 24px : `5ch` fait 5 × 12 = 60px.
- Les p ont `5vw`, soit 20px : `5ch` fait 5 × 10 = 50px.

`font` demande un nom de police. Ici, c'est une chaîne vide, qui ne correspond à aucune police : Chrome revient donc à sa police par défaut. Si j'écris `Times` à la place, aucun pixel ne change.

### 3. Des hauteurs qui viennent du mode quirks

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, marges comprises : 300 - 2 × 60 = 180px. Ses deux bordures en prennent 80, et il reste 100px à l'intérieur.

body remplit ces 100px de la même façon. Ses marges de -100 y ajoutent 200px : body fait 300px de haut, du bord supérieur du canevas à son bord inférieur. Sa largeur est ce que laissent les marges des côtés : 320 - 60 - 220 = 40px.

### 4. Du lavande qui coupe les longues barres

Le fond de html couvre tout le canevas. Ses bordures dessinent deux barres de 320px de long et 40px de haut.

body est peint par-dessus html. Entre ses deux bordures, de y = 60 à y = 240, son fond lavande cache un carré de 40px dans chaque longue barre. Ses bordures dessinent les deux barres verticales de gauche, hautes de 60px.

### 5. Un second p qui remonte au-dessus du premier

Chaque p fait 200px de haut : 100px de hauteur, et deux bordures de 50px. Le premier commence 90px sous la bordure du haut de body, à y = 150, et finit à y = 350.

Entre les deux p, la marge du bas du premier, -490, rencontre la marge du haut du second, 90. Elles fusionnent en une seule marge de -400. Le second p commence donc à y = -50, et finit à y = 150, juste là où le premier commence.

La bordure du bas du second p et celle du haut du premier se touchent. Ensemble, elles forment la barre de droite, haute de 100px. Les deux autres bordures sont hors du canevas.

Les marges des côtés, 160 et -160, ne font que déplacer les p : ils gardent 40px de large, comme l'intérieur de body, mais 160px plus à droite. Leurs fonds cachent un carré de plus dans chaque longue barre. Chacune est maintenant en trois morceaux, longs de 60, 120 et 60px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est écrite une fois, et la police fait le reste. Avec `border-width:60 0` et `border-width:50 0` à la place des deux polices, la même image prend 172 caractères.
- `5ch` suit la police. Avec `40px` (158 caractères), les trois bordures font 40px d'épaisseur, et 7 200 pixels changent.
- `font` est plus court que `font-size`, même avec un nom de police. Avec `font-size:6vw` et `font-size:5vw`, la même image prend 164 caractères. Avec `font:6vw` et `font:5vw` seuls (154 caractères), les deux déclarations sont ignorées, et 7 200 pixels changent.
- `6vw` et `5vw` prennent un caractère de moins que `24px` et `20px`. Avec les pixels, la même image prend 159 caractères.
- `border-block` ne touche pas aux côtés. Avec `border` (151 caractères), chaque boîte a aussi des côtés crème, qui poussent les boîtes placées à l'intérieur. 61 600 pixels changent. Avec `border:solid#F9DDC6;border-width:5ch 0`, la même image prend 166 caractères.
- Il y a deux p, car chacun dessine une moitié de la barre. Avec un seul `<p>` (154 caractères), la moitié du haut manque, et la longue barre du haut garde son dernier carré. 3 600 pixels changent.
- La marge de -490 fait remonter le second p. Avec 0 à la place (155 caractères), le second p commence à y = 440, et html s'étire à 580px. 15 600 pixels changent.
- `height:100` garde du lavande entre les bordures des p. Sans elle (146 caractères), chaque p n'est plus que deux bordures, 100px de haut en tout. 5 600 pixels changent.
- Pas d'espace avant un signe moins, dans `220-100` et `90-160-490`. Avec les espaces, la même image prend 160 caractères. Avec un espace avant `#F9DDC6`, elle en prend 158.
- Pas d'unité dans les marges ni dans la hauteur : le mode quirks les lit comme des pixels. Avec les `px`, la même image prend 182 caractères.
- Les règles sont imbriquées. Avec `}body{` et `}p{` à la place de `;*{`, la même image prend 160 caractères.
- Rien n'est fermé à la fin, pas même la chaîne. Avec le second guillemet, la même image prend 158 caractères. Avec `'}}}</style>` en plus, elle en prend 169.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les neuf barres ont les mêmes bords que dans la cible. L'image de la cible est un fichier JPEG : ses couleurs sont légèrement décalées. Tous ses pixels diffèrent de mon rendu, mais seulement 184 de plus de 10 niveaux.

La page est plus haute que la fenêtre. Mon rendu cache les barres de défilement. Avec une barre de défilement de 15px à droite, html ne fait plus que 305px de large, et 11 400 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sont ignorées, et 78 048 pixels changent. Avec les `px` en plus, 24 800 pixels changent encore, car html et body ne remplissent plus la hauteur de la fenêtre. Avec aussi `height:100px` pour html et `height:180px` pour body, l'image est de nouveau la même que la mienne. Le juge de CSS Battle donne 100 % au code officiel.
