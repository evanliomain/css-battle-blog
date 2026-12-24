---
title: "Quatre boîtes sans taille : quatre carrés blancs et leur bande noire en 108 caractères"
ref: 2025-09-26
permalink: /fr/2025/09/26/quatre-boites-sans-taille/
description: "Comment quatre boîtes de 0 × 0px, deux ombres et un seul rotate dessinent les quatre carrés blancs et les bandes noires de la cible CSS Battle du 26 septembre 2025."
target: /assets/targets/2025-09-26.png
target_url: https://cssbattle.dev/play/4rn3OujQguFV5FpcmH0f
colors: ["#4763b1", "#ffffff", "#000000"]
player: beo
chars: 108
score: 742.9
match: 100
code: |
  <dl><p><style>*{background:#4763B1;margin:37.5%50%;rotate:90deg;box-shadow:15vw 64q 0 5ch#FFF,15vw 5pc 0 5ch
---

La cible du 26 septembre montre quatre carrés blancs, deux par deux, sur un fond bleu. Chacun a une bande noire sur un côté : en haut, à droite, en bas, à gauche. Les bandes tournent autour du centre. Beo met quatre boîtes l'une dans l'autre, toutes de 0 × 0px, en plein centre du canevas. On ne voit que leurs ombres : un carré blanc par-dessus un carré noir. Chaque boîte ajoute un quart de tour, et chaque paire d'ombres tombe donc à un endroit différent.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quel carré.

{% include animations/2025-09-26.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                           /* deux boîtes, l'une dans l'autre */
<style>
* {                               /* html, body, dl et p */
  background: #4763B1;            /* celui de html remplit le canevas */
  margin: 37.5%50%;               /* html : 150px et 200px, les autres : 0 */
  rotate: 90deg;                  /* s'ajoute au tour du parent */
  box-shadow:
    15vw 64q 0 5ch#FFF,           /* le carré blanc, au-dessus */
    15vw 5pc 0 5ch                /* le noir, 19,53px plus bas */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. dl va dans body, p va dans dl, et la balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste quatre boîtes : html, body, dl et p.

### 2. Ni largeur, ni hauteur

Une marge en % se compte sur la largeur du parent, même en haut et en bas. Pour html, ce sont les 400px du canevas :

- en haut et en bas : 37,5 % de 400 = 150px ;
- à gauche et à droite : 50 % de 400 = 200px.

Les marges de gauche et de droite prennent 2 × 200 = 400px, toute la largeur. Celles du haut et du bas prennent 2 × 150 = 300px, toute la hauteur. html fait 0 × 0px, en (200 ; 150), au centre du canevas.

Les trois autres boîtes ont un parent de 0px de large. 37,5 % et 50 % de 0 donnent 0 : toutes leurs marges sont à 0. Elles font aussi 0 × 0px, sur le même point.

Ces boîtes ont un fond, mais aucune surface où le peindre. Seul celui de html sert : il va à tout le canevas.

### 3. Les ombres font les carrés

Une ombre a la taille de sa boîte, plus son étalement de chaque côté. Ici, l'étalement vaut `5ch`, cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px. La boîte est vide, l'ombre n'est donc faite que d'étalement : 0 + 2 × 40 = 80px de côté, un carré de 80 × 80px.

Sans l'étalement, les ombres font elles aussi 0 × 0px, et le canevas est tout bleu.

### 4. La blanche cache presque toute la noire

Les deux ombres sont décalées de `15vw`, 15 % de 400 = 60px, vers la droite. Vers le bas, le décalage n'est pas le même :

- `64q` pour la blanche. Un q est un quart de millimètre, 0,945px, ce qui donne 60,47px ;
- `5pc` pour la noire. Un pc fait 16px, ce qui donne 80px.

La première ombre de la liste est peinte au-dessus. La blanche cache la noire, sauf en bas, où 80 − 60,47 = 19,53px dépassent. C'est la bande. L'ombre noire n'a pas de couleur dans le code : elle prend celle du texte, le noir.

### 5. Les quarts de tour s'ajoutent

`rotate:90deg` tourne chaque boîte autour de son propre centre. Les quatre boîtes sont sur le même point, tout tourne donc autour du centre du canevas. Une boîte emporte celles qu'elle contient, et les tours s'ajoutent :

| | tour total | carré blanc, x | carré blanc, y | bande |
| --- | --- | --- | --- | --- |
| html | 90° | 100 à 180 | 170 à 250 | à gauche, x = 80 à 100 |
| body | 180° | 100 à 180 | 50 à 130 | en haut, y = 30 à 50 |
| dl | 270° | 220 à 300 | 50 à 130 | à droite, x = 300 à 320 |
| p | 360° | 220 à 300 | 170 à 250 | en bas, y = 250 à 270 |

Ces positions sont celles que je mesure sur la cible. p a fait un tour complet, ses ombres sont donc là où le code les place : à droite et en bas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les marges en % ne valent quelque chose que sur html. En pixels, `margin:150 200` prend un caractère de moins (107), mais les autres boîtes reçoivent aussi ces marges, et 44 085 pixels changent. Avec `;*{margin:0` ajouté à la fin pour les annuler, la même image prend 118 caractères.
- dl et p doivent être l'un dans l'autre. `<p><p>` prend un caractère de moins (107), mais le second p ferme le premier. Ils sont côte à côte, avec le même tour total : le carré en bas à droite et sa bande disparaissent, et 8 080 pixels changent. Avec `<p><dl>` (108 caractères), dl ferme p, et les mêmes 8 080 pixels changent.
- L'ordre des ombres compte. Avec la noire en premier (108 caractères aussi), elle cache presque toute la blanche, et 19 520 pixels changent.
- `64q` prend un caractère de moins que `60px`, pour 0,47px de plus. `5pc` en prend un de moins que `80px` : avec `80px`, la même image prend 109 caractères.
- `5ch` prend un caractère de moins que `40px`, et il est là deux fois. Avec `40px`, la même image prend 110 caractères.
- L'ombre noire n'a pas de couleur. Avec `#000` à la fin, la même image prend 112 caractères.
- `rotate:90deg` est une propriété à part entière. Avec `transform:rotate(90deg)`, la même image prend 119 caractères.
- Le fond est dans la règle des quatre boîtes, même si seul html en a besoin. Dans une règle à part, `}&{background:#4763B1` à la fin, la même image prend 110 caractères.
- Pas d'espace après le `%`, ni avant le `#` de l'ombre blanche. Avec l'un ou l'autre, la même image prend 109 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 640 pixels diffèrent de la cible. Ils forment huit lignes de 80 pixels, deux par carré blanc : le bord le long de la bande, et le bord du côté opposé. Ils viennent des 0,47px de `64q` : les carrés blancs sont décalés un peu trop loin vers leur bande, et Chrome mélange les deux couleurs sur ces bords. Avec `60px` à la place de `64q` (109 caractères), aucun pixel ne diffère.

Un doctype ne change rien ici : avec `<!doctype html>` devant le code, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
