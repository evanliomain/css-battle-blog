---
title: "Un coin par boîte : un carré coupé par une croix en 132 caractères"
ref: 2025-11-13
permalink: /fr/2025/11/13/un-coin-par-boite/
description: "Comment quatre boîtes sans taille, trois ombres et un quart de tour par boîte dessinent la cible CSS Battle du 13 novembre 2025."
target: /assets/targets/2025-11-13.png
target_url: https://cssbattle.dev/play/nCqCtEkddTqOjBVcC6gi
colors: ["#cf6939", "#d06838", "#f8b142", "#264629"]
player: selenit
chars: 132
score: 713.68
match: 100
code: |
  <dl><p><style>*{margin:37.5%50%;box-shadow:0 0 0 32q#CF6939,5ch 5ch 0 32q#b43a,64q 64q 0 50px#F8B142;background:#264629;rotate:90deg
---

La cible du 13 novembre montre un grand carré jaune orangé sur un fond vert foncé, avec un carré brun orangé plus petit en son centre. Une croix verte les coupe tous les deux en quatre coins, et un petit carré brun cache le milieu de la croix. Ilya Streltsyn place quatre boîtes sans taille sur le même point, au milieu du canevas. Elles ont toutes les trois mêmes ombres, et chaque boîte a un quart de tour de plus que son parent. Chacune dessine un coin.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quel coin.

{% include animations/2025-11-13.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                      /* deux boîtes, dans html et body */
<style>
* {                          /* la même règle pour les quatre boîtes */
  margin: 37.5%50%;          /* html : un point au milieu */
  box-shadow:
    0 0 0 32q#CF6939,        /* au-dessus : le carré central */
    5ch 5ch 0 32q#b43a,      /* la partie brune, translucide */
    64q 64q 0 50px#F8B142;   /* en dessous : le carré jaune */
  background: #264629;       /* le canevas */
  rotate: 90deg              /* un quart de tour de plus par boîte */
```

## Comment ça marche

### 1. Quatre boîtes, un seul point

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc quatre boîtes, l'une dans l'autre : html, body, dl et p.

Une marge en % se compte sur la largeur du parent, même en haut et en bas. Pour html, ce sont les 400px du canevas :

- 37,5 % de 400 = 150px en haut et en bas, donc 300 − 2 × 150 = 0px de haut ;
- 50 % de 400 = 200px de chaque côté, donc 400 − 2 × 200 = 0px de large.

html est un point en (200 ; 150). body, dl et p ont les mêmes marges, mais leur parent fait 0px de large. 37,5 % et 50 % de 0 font 0px. Dans mon Chrome, les quatre boîtes mesurent 0 × 0px, et elles sont toutes en (200 ; 150).

### 2. Trois ombres, trois carrés

Une ombre a la forme de sa boîte, plus son étendue de chaque côté. Ici, la boîte est un point : chaque ombre est donc un carré, deux fois plus large que son étendue. `1q` est un quart de millimètre, environ 0,945px.

| | décalage, à droite et en bas | étendue | carré |
| --- | --- | --- | --- |
| `0 0 0 32q` | 0px | 30,24px | 60,47px |
| `5ch 5ch 0 32q` | 40px | 30,24px | 60,47px |
| `64q 64q 0 50px` | 60,47px | 50px | 100px |

`5ch` fait cinq fois la largeur d'un 0 : 40px dans mon Chrome. La première ombre de la liste est peinte au-dessus, la dernière en dessous. Le deuxième carré passe donc sur le jaune, du côté du centre, et laisse un L jaune autour de lui.

### 3. Un rouge translucide qui paraît brun

`#b43a` est le raccourci de `#bb4433aa` : un rouge d'une opacité de 170/255, environ 67 %. Sur le jaune `#f8b142`, il donne `#d06838` dans mon Chrome. Le carré central est en `#cf6939`. Les deux bruns diffèrent d'une unité par canal.

### 4. Un quart de tour par boîte

`rotate:90deg` fait tourner chaque boîte autour de son centre, qui est le même point pour les quatre. Les ombres tournent avec leur boîte. Une boîte placée dans une autre suit aussi les tours de son parent, ils s'ajoutent donc :

| | rotation totale | coin |
| --- | --- | --- |
| html | 90° | en bas à gauche |
| body | 180° | en haut à gauche |
| dl | 270° | en haut à droite |
| p | 360° | en bas à droite |

Je l'ai vérifié en gardant les ombres d'une seule boîte à la fois.

### 5. La croix est ce qui reste

Le carré jaune commence à 60,47 − 50 = 10,47px du centre, dans les deux directions. Le brun commence à 40 − 30,24 = 9,76px. Rien n'est peint plus près des deux axes, à part les carrés centraux. Entre deux voisins, il reste donc une bande de canevas : 20,94px de large entre les parties jaunes, 19,53px entre les brunes.

Le carré central ne bouge pas quand il fait un quart de tour. Les quatre boîtes le peignent au même endroit. Chaque boîte est peinte après son parent, celui de p passe donc par-dessus tout le reste. Il cache le milieu de la croix.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| carré jaune | 90 à 310 | 40 à 260 |
| carré brun | 130 à 270 | 80 à 220 |
| carré central | 170 à 230 | 120 à 180 |
| bande verticale | 190 à 210 | 40 à 120, 180 à 260 |
| bande horizontale | 90 à 170, 230 à 310 | 140 à 160 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle dessine tout. Le fond ne sert que sur html, mais il peut rester dans `*` : les autres boîtes n'ont pas de taille, elles n'ont donc rien à remplir. Dans sa propre règle, `&{background:#264629}*{`, la même image prend 134 caractères.
- Les marges sont en % pour ne compter qu'une fois. Avec `150 200` (131 caractères), body, dl et p ont eux aussi de vraies marges. Les quatre boîtes ne sont plus sur le même point, et 57 209 pixels changent.
- Les deux balises doivent être l'une dans l'autre. `<p><p>` (131 caractères) donne deux p côte à côte dans body, avec la même rotation totale. Ils dessinent tous les deux le coin en haut à droite, celui en bas à droite manque, et 10 327 pixels changent.
- Sans la rotation (119 caractères), les quatre boîtes dessinent le même coin, en bas à droite. 30 092 pixels changent.
- `#b43a` prend 5 caractères, et `#CF6939` en prend 7. Avec deux fois `#CF6939`, le code prend 134 caractères. Sans le `a` final, `#b43` (131 caractères) est un rouge opaque, trop foncé : 13 612 pixels changent.
- L'ordre des ombres compte. Avec la jaune avant la translucide (132 caractères aussi), elle en cache presque tout, et 13 284 pixels changent.
- `5ch` prend un caractère de moins que `40px`. Avec `40px 40px`, la même image prend 134 caractères.
- `32q` et `64q` prennent aussi un caractère de moins que `30px` et `60px`, pour moins de 0,5px d'écart. Chaque valeur est écrite deux fois : avec `30px` ou avec `60px`, le code prend 134 caractères.
- `rotate:90deg` est plus court que `transform:rotate(90deg)`. Avec cette autre forme, la même image prend 143 caractères.
- Pas d'espace après le premier `%` : avec un espace, la même image prend 133 caractères. Pas d'espace avant le `#` des trois ombres : avec ces espaces, 135 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 141 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 39 604 pixels diffèrent de la cible, pour deux raisons :

- 37 128 d'entre eux sont des aplats, presque de la même couleur. Le jaune de la cible est `#f8b140`, à deux unités de `#f8b142` dans le canal bleu. Le brun est `#cf6939` partout, à une unité par canal de `#d06838`.
- Les 2 476 autres sont sur les bords des carrés, qui tombent à moins de 0,5px de ceux de la cible.

Avec `30px`, `40px` et `60px`, et avec les deux couleurs de la cible écrites en entier, aucun pixel ne diffère. Ce code prend 140 caractères. Le juge de CSS Battle donne 100 % au code officiel.
