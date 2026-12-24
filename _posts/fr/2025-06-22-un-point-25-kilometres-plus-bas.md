---
title: "Un point 25 kilomètres plus bas : un losange fendu en 145 caractères"
ref: 2025-06-22
permalink: /fr/2025/06/22/un-point-25-kilometres-plus-bas/
description: "Comment deux boîtes faites seulement de bordures, un clip-path avec un point très lointain et un retournement dessinent le losange fendu de la cible CSS Battle du 22 juin 2025."
target: /assets/targets/2025-06-22.png
target_url: https://cssbattle.dev/play/nCkhRjSpKG3KerHDmAf4
colors: ["#48bf7d", "#394257"]
player: gunnar
chars: 145
score: 700.43
match: 100
code: |
  <dt><dt><style>*+*{background:#48BF7D;scale:1-1;*{border:76q solid#394257;clip-path:polygon(0 3in,50%97q,56.5%124q,51%146q,0 1e8q,56.5%97q,70%9em
---

La cible du 22 juin montre un petit losange bleu nuit fendu en deux, sur un fond vert. Le morceau de gauche est un losange avec une encoche à droite. Celui de droite est un triangle qui pointe vers la droite. Ils ne se touchent qu'en deux points. Gunnar Bittersmann dessine la moitié haute des deux morceaux avec un seul `clip-path`. Un de ses points se trouve 25 km sous la page. Une seconde boîte, retournée, fait la moitié basse.

Les **Couleurs pédagogiques** permettent de distinguer les deux boîtes, et la **Vue large** de suivre le tracé du `clip-path` sous le canevas.

{% include animations/2025-06-22.html lang=page.lang %}

## Le code, aéré

```css
<dt><dt>                        /* deux boîtes vides, l'une sous l'autre */
<style>
* + * {                         /* body et le second dt */
  background: #48BF7D;          /* le vert de body va à tout le canevas */
  scale: 1-1;                   /* retournés de haut en bas */
  * {                           /* les deux dt */
    border: 76q solid#394257;   /* 71px dans mon Chrome */
    clip-path: polygon(
      0 3in,                    /* 1 : sous la boîte */
      50%97q,                   /* 2 : sommet du morceau de gauche */
      56.5%124q,                /* 3 : sa pointe de droite */
      51%146q,                  /* 4 : début de l'encoche */
      0 1e8q,                   /* 5 : 25 km plus bas */
      56.5%97q,                 /* 6 : sommet du triangle */
      70%9em                    /* 7 : sa pointe de droite, juste sous la boîte */
```

## Comment ça marche

### 1. Deux règles, trois boîtes

Le navigateur ajoute html, head et body. Le second `<dt>` ferme le premier, les deux dt sont donc côte à côte dans body. La balise `<style>` se retrouve dans le second dt et n'est pas affichée.

`*+*` vise tout élément qui suit directement un frère. Deux boîtes sont dans ce cas :

- body, qui suit head ;
- le second dt, qui suit le premier.

Elles reçoivent le fond vert et le retournement. Le `*` imbriqué vise tout ce qui est dans ces boîtes, donc les deux dt. Ils reçoivent la bordure et le découpage. Le second dt est visé par les deux règles.

html n'a pas de fond, celui de body va donc à tout le canevas.

### 2. Des boîtes faites seulement de bordures

Un dt n'a ni marge extérieure ni marge intérieure par défaut. Ces deux-là n'ont pas non plus de contenu à l'écran, leur hauteur est donc seulement celle de leur bordure. 76q font 71,81px, et mon Chrome en fait 71px.

- Un dt : 2 × 71 = 142px de haut.
- Deux dt : 4 × 71 = 284px de haut.
- body, avec sa marge de 8px par défaut : 300 − 2 × 8 = 284px de haut.

Les deux dt remplissent donc exactement body, et ils se rejoignent à 8 + 142 = 150px, le milieu du canevas. Leur bordure couvre toute leur surface : chacun est un rectangle sombre de 384 × 142px.

### 3. Sept points, dont un très loin

Voici les points, comptés depuis le coin en haut à gauche d'un dt. Les pourcentages se calculent sur sa largeur, 384px.

| | dans le code | x | y |
| --- | --- | --- | --- |
| 1 | `0 3in` | 0 | 288px |
| 2 | `50%97q` | 192px | 91,65px |
| 3 | `56.5%124q` | 216,96px | 117,17px |
| 4 | `51%146q` | 195,84px | 137,95px |
| 5 | `0 1e8q` | 0 | très loin en bas |
| 6 | `56.5%97q` | 216,96px | 91,65px |
| 7 | `70%9em` | 268,8px | 144px |

Les points 1 à 4 dessinent le morceau de gauche : le grand côté, le sommet, la pointe et le début de l'encoche. Les points 6 et 7 dessinent le triangle.

Entre les deux morceaux, le tracé doit descendre d'un côté et remonter de l'autre. C'est le rôle du point 5. `1e8q` fait 100 000 000 q. Un q fait un quart de millimètre, le point est donc 25 km plus bas. Mon Chrome le ramène à 33 554 432px, ce qui reste énorme.

Son x vaut 0, mais à cette distance cela n'a pas d'importance. La ligne qui remonte au point 6 se décale de moins d'un millième de pixel sur la hauteur de la boîte. Un seul point donne donc deux lignes verticales : le fond de l'encoche, et le côté gauche du triangle.

### 4. La boîte coupe le bas

Le tracé descend bien plus bas que le dt, mais un dt ne peint que jusqu'à son propre bord, à 142px. Les points 1, 5 et 7, et la ligne qui ferme le tracé, sont tous plus bas. Les deux morceaux s'arrêtent donc sur une ligne horizontale nette, à y = 150 sur le canevas pour le premier dt.

Le point 1 ne sert qu'à donner une direction. Le grand côté du morceau de gauche le vise, et sort de la boîte en chemin.

### 5. Deux retournements

Sans aucun retournement, les deux dt montrent la même moitié haute, l'une de y = 99,65 à y = 150, l'autre de y = 241,65 à y = 292.

`scale:1-1` garde la largeur et retourne la hauteur, autour du centre de la boîte. Le second dt va de y = 150 à y = 292, sa moitié de dessin remonte donc contre y = 150. Les deux moitiés se rejoignent.

body se retourne aussi, avec tout ce qu'il contient. Son centre est à y = 150, juste sur la ligne où les moitiés se rejoignent. Elles échangent leur place : dans l'image finale, la moitié haute vient du second dt, retourné deux fois, et la moitié basse du premier. Le dessin est son propre reflet, la forme reste donc la même.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| morceau de gauche | 150 à 225 | 100 à 200 |
| triangle | 225 à 275 | 100 à 199 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un point lointain en remplace deux proches. Avec `51%9em,56.5%9em` à la place de `0 1e8q`, les deux lignes verticales s'arrêtent juste sous la boîte, et la même image prend 154 caractères.
- Le point doit vraiment être loin. Avec `9in` (144 caractères), la ligne qui remonte au point 6 penche : au milieu du dessin, le triangle commence 14px trop à gauche. 675 pixels changent. Avec `1e4q` (145 caractères aussi), 131 pixels changent encore.
- Sans ce point (138 caractères), le tracé va tout droit du point 4 au point 6. Le milieu de l'encoche est rempli, et 869 pixels changent.
- `*+*` choisit body et le second dt en trois caractères. Avec `body,dt+dt`, la même image prend 152 caractères.
- La seconde règle est imbriquée dans la première. Écrites côte à côte, avec `*+* *{`, elles donnent la même image en 149 caractères.
- Sans `scale:1-1;` (135 caractères), la seconde moitié reste en bas du canevas, et 6 661 pixels changent. `transform:scaleY(-1)` donne la même image en 156 caractères.
- Un dt n'a pas de marge. Avec `<p><p>` (143 caractères), les marges des p laissent un vide de 16px au milieu du dessin, et 3 589 pixels changent.
- `76q` prend un caractère de moins que `71px`, qui donne la même image en 146 caractères. Avec `75q`, la bordure fait 70px, les deux boîtes ne remplissent plus body, et 754 pixels changent.
- `3in` et `9em` remplacent `288px` et `144px`. Chacune de ces deux valeurs donne la même image en 147 caractères.
- Pas d'espace après un `%`, ni avant le `-1`, ni avant le `#` de la bordure. Avec les cinq espaces après les `%`, la même image prend 150 caractères. Avec un espace avant le `-1` ou avant le `#`, elle en prend 146.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 156 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 455 pixels diffèrent de la cible. Ils sont tous le long des bords des deux morceaux. Trois choses ressortent :

- le grand côté du haut du morceau de gauche est jusqu'à 1,3px trop à droite, mesuré le long d'une rangée ;
- l'encoche se termine par un côté plat, de 8px de haut, alors que celle de la cible est légèrement arrondie ;
- la colonne x = 224, juste à gauche du triangle, est très légèrement teintée.

La page marche avec ou sans doctype : avec `<!doctype html>` devant, aucun pixel ne change. Le juge de CSS Battle donne 100 % au code officiel.
