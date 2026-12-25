---
title: "Quatre points pour six sommets : une flèche épaisse en 106 caractères"
ref: 2025-02-01
permalink: /fr/2025/02/01/quatre-points-pour-six-sommets/
description: "Comment un body zoomé et un clip-path de quatre points seulement, dont deux à des milliers de pixels, dessinent la flèche épaisse de la cible CSS Battle du 1er février 2025."
target: /assets/targets/2025-02-01.png
target_url: https://cssbattle.dev/play/u9v0G8SKtJFl8BT8msRT
colors: ["#ebe77e", "#de817e"]
player: beo
chars: 106
score: 745.65
match: 100
code: |
  <style>*{background:#EBE77E;*{background:#DE817E;zoom:10;clip-path:polygon(4%50%,3e3%-880q,71%50%,3e3%890q
---

La cible du 1er février montre une flèche épaisse rose saumon sur un fond jaune pâle. Elle pointe vers la gauche, avec une encoche en V à droite. Cette forme a six sommets, mais Beo la découpe avec quatre points seulement. Deux d'entre eux sont à des milliers de pixels du canevas. Le haut et le bas de la flèche ne sont pas du tout dans le polygone : ce sont les bords de body.

Les **Couleurs pédagogiques** permettent de distinguer body et le polygone, et la **Vue large** montre où va le polygone hors du canevas.

{% include animations/2025-02-01.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                           /* html et body */
  background: #EBE77E;        /* jaune pâle, pour le canevas */
  * {                         /* seulement body */
    background: #DE817E;      /* rose saumon */
    zoom: 10;                 /* sa marge de 8px passe aussi à 80px */
    clip-path: polygon(
      4%50%,                  /* 1 : la pointe, (89,6 ; 150) */
      3e3%-880q,              /* 2 : loin en haut à droite */
      71%50%,                 /* 3 : l'encoche, (250,4 ; 150) */
      3e3%890q                /* 4 : loin en bas à droite */
```

## Comment ça marche

### 1. Deux boîtes

Le code est une seule balise `<style>`. Le navigateur ajoute html, head et body, et range la balise dans head. head et style ne sont pas affichés, il reste donc deux boîtes : html et body.

Le premier `*` vise les deux. Le `*` imbriqué vise ce qui est dans un autre élément : des deux, seulement body. html est donc jaune et body est rose. Le fond de html va à tout le canevas.

### 2. Une marge que personne n'a écrite

Il n'y a pas de marge dans le code, mais le navigateur en donne une à body par défaut : 8px de chaque côté. `zoom:10` agrandit body, et sa marge aussi : 8 × 10 = 80px.

La taille de body n'est pas multipliée par dix, car elle n'est fixée nulle part. body prend la place qui reste. En largeur, cela fait 400 − 2 × 80 = 240px. En hauteur, cela marche parce que la page n'a pas de doctype, elle est donc en mode quirks : body remplit la hauteur de la fenêtre, moins ses marges. Cela fait 300 − 2 × 80 = 140px.

body va de x = 80 à x = 320, et de y = 80 à y = 220. Sur la cible, la flèche va aussi de y = 80 à y = 220.

### 3. Les quatre points

`clip-path` garde ce qui est à l'intérieur du polygone. Les pourcentages sont ceux de body, 240 × 140px, et les longueurs sont multipliées par le zoom. `1q` est un quart de millimètre, 0,945px : `880q` devient donc 8 315px et `890q` devient 8 409px. `3e3%` vaut 3 000 % : 30 fois la largeur de body, 7 200px.

| point | depuis l'angle de body | sur le canevas |
| --- | --- | --- |
| 1 : `4%50%` | (9,6 ; 70) | (89,6 ; 150) |
| 2 : `3e3%-880q` | (7 200 ; -8 315) | (7 280 ; -8 235) |
| 3 : `71%50%` | (170,4 ; 70) | (250,4 ; 150) |
| 4 : `3e3%890q` | (7 200 ; 8 409) | (7 280 ; 8 489) |

Les points 1 et 3 sont la pointe et l'encoche. Ils sont à mi-hauteur de body, à 160,8px l'un de l'autre.

### 4. Deux côtés qui semblent parallèles

Le côté haut de la pointe et le côté haut de l'encoche vont tous les deux vers le point 2. Ils ne sont donc pas parallèles : ils s'y rejoignent. Mais ce point est si loin que cela ne se voit pas sur la flèche. À l'horizontale, les deux côtés sont à 160,8px l'un de l'autre à y = 150, et à 159,5px à y = 80.

Le point 4 fait la même chose en bas. Le polygone est formé de deux longues bandes, qui partagent la ligne entre la pointe et l'encoche.

### 5. body coupe les bandes

Les bandes continuent loin au-delà du canevas, mais body n'a rien à peindre hors de sa boîte. La flèche s'arrête donc à y = 80 et à y = 220. Ces deux coupes sont ses bords plats. Elles donnent aussi les quatre sommets qui ne sont pas dans le polygone :

| | gauche | droite |
| --- | --- | --- |
| y = 80 | x = 149,6 | x = 309,1 |
| y = 220 | x = 149,9 | x = 309,4 |

### 6. Pourquoi 880 et 890

Les distances verticales partent du haut de body, et pas de son milieu, où se trouve la pointe. Le milieu est 70px plus bas. De là, le point 2 est à 8 315 + 70 = 8 385px vers le haut, et le point 4 à 8 409 − 70 = 8 339px vers le bas.

Le nombre du bas doit donc être un peu plus grand pour donner la même pente. Elle n'est pas tout à fait la même : les sommets du bas sont 0,3px plus à droite que ceux du haut.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Deux points lointains remplacent quatre sommets. Avec les six sommets écrits un par un, `4%50%,29%0,95%0,71%50%,95%100%,29%100%`, le code prend 113 caractères, et 412 pixels changent, tous le long des côtés penchés.
- `zoom:10` prend deux caractères de moins que `margin:80`. Il rend aussi les longueurs dix fois plus grandes. Avec `margin:80`, elles deviennent `-88e2q` et `89e2q`, et la même image prend 110 caractères.
- Sans le zoom (98 caractères), body garde une marge de 8px. La flèche est bien plus grande, et 24 675 pixels changent.
- Les points lointains doivent être vraiment loin. Avec des points dix fois plus proches, `3e2%-88q` et `3e2%89q` (104 caractères), les côtés se rapprochent à vue d'œil, et 1 566 pixels changent.
- `-880q` et `890q` ont chacun leur nombre. Avec 880 des deux côtés (106 caractères aussi), 233 pixels changent, et avec 890 des deux côtés, 219.
- `-6e3%` et `6e3%` sont aussi longs que `-880q` et `890q`. Les deux points lointains montent un peu, et 373 pixels changent.
- `q` prend un caractère de moins que `px`. Avec `-831px` et `841px`, le code prend 108 caractères, et 108 pixels changent, car ces nombres sont arrondis.
- `3e3%` prend un caractère de moins que `3000%`. Avec `3000%` deux fois, la même image prend 108 caractères.
- Sans le troisième point (99 caractères), il n'y a pas d'encoche, et 5 860 pixels changent.
- Le fond de html ne fait pas que colorer le canevas. Sans lui (87 caractères), c'est celui de body qui va au canevas, et le polygone ne le coupe pas. Tout est rose, et 97 770 pixels changent.
- Il n'y a pas d'espace dans les points : un `%` peut toucher le nombre suivant ou le signe moins. Avec les quatre espaces, la même image prend 110 caractères.
- La deuxième règle est imbriquée. Écrite après la première, avec `}* *{`, la même image prend 108 caractères.
- Rien n'est fermé à la fin, pas même le polygone. Avec `)}}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG : ses couleurs varient un peu autour de la flèche, et ses aplats sont à un niveau du code sur le canal vert. Dans mon Chrome (version 159 au moment d'écrire), 1 139 pixels diffèrent de la cible de plus de 10 niveaux sur 255. Ils sont tous à moins de 8px des bords de la flèche.

Pour comparer les formes, j'ai ajusté une droite sur chaque côté penché de la cible. À y = 80 et y = 220, ces droites sont à moins de 0,5px des miennes. À l'encoche, l'écart va jusqu'à 0,9px. Les bords plats sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, body n'a aucune hauteur : la flèche disparaît, et 22 610 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
