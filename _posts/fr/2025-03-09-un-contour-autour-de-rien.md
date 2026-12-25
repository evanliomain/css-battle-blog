---
title: "Un contour autour de rien : deux bandes coudées en 141 caractères"
ref: 2025-03-09
permalink: /fr/2025/03/09/un-contour-autour-de-rien/
description: "Comment deux paragraphes vides, un contour géant, un clip-path avec deux points très lointains et un miroir dessinent les deux bandes coudées de la cible CSS Battle du 9 mars 2025."
target: /assets/targets/2025-03-09.png
target_url: https://cssbattle.dev/play/bongqJ1YnIs68AAGptPs
colors: ["#c12e33", "#323130"]
player: gunnar
chars: 141
score: 704.33
match: 100
code: |
  <p><p><style>*+*{background:#C12E33;scale:-1 1}p{outline:9in solid#323130;clip-path:polygon(161q 9ch,9ch 4cm,0 1e8q,7em 4cm,50%9ch,-2e3%-81in
---

La cible du 9 mars montre deux bandes gris foncé sur un fond rouge, en miroir l'une de l'autre. Chacune descend du haut en biais, se plie vers le centre, repart en biais, puis descend tout droit. Elles se touchent en un point, au milieu. Gunnar Bittersmann dessine chaque bande avec un paragraphe vide, sans hauteur. Son contour géant couvre le canevas, et un `clip-path` ne garde que la bande. Deux de ses six points sont très loin du canevas.

Les **Couleurs pédagogiques** permettent de distinguer les deux paragraphes, et la **Vue large** de suivre le tracé du `clip-path` hors du canevas.

{% include animations/2025-03-09.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                          /* deux paragraphes vides */
<style>
*+* {                           /* body et le second p */
  background: #C12E33;          /* le rouge de body va au canevas */
  scale: -1 1                   /* gauche et droite échangées */
}
p {                             /* les deux p */
  outline: 9in solid#323130;    /* 864px de chaque côté */
  clip-path: polygon(
    161q 9ch,                   /* 1 : le coude, côté extérieur */
    9ch 4cm,                    /* 2 : haut de la partie verticale, extérieur */
    0 1e8q,                     /* 3 : 25 km plus bas */
    7em 4cm,                    /* 4 : haut de la partie verticale, intérieur */
    50%9ch,                     /* 5 : le coude, où les bandes se touchent */
    -2e3%-81in                  /* 6 : très loin en haut à gauche */
```

## Comment ça marche

### 1. Deux règles, trois boîtes

Le navigateur ajoute html, head et body. Le second `<p>` ferme le premier, les deux p se suivent donc dans body. La balise `<style>` se retrouve dans le second p et n'est pas affichée.

`*+*` vise tout élément qui suit directement un frère. C'est le cas de deux boîtes :

- body, qui vient après head ;
- le second p, qui vient après le premier.

Elles reçoivent le fond rouge et le miroir. html n'a pas de fond, celui de body va donc à tout le canevas. La seconde règle donne aux deux p le contour et la découpe.

### 2. Deux p au même endroit

Les p n'ont rien à afficher, leur hauteur est donc de 0px. Leur fond ne pourrait rien montrer.

Un p a une marge de 16px au-dessus et en dessous. Ici, ces marges ne décalent rien. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, la marge par défaut d'un p en haut de body est ignorée. Et comme les p sont vides, les marges du premier fusionnent avec celles du second. Dans mon Chrome, les deux p sont à x = 8 et y = 8, et font 384px de large.

Les deux bandes sont donc à la même hauteur, sans aucun réglage.

### 3. Un contour autour de rien

`9in` font 9 × 96 = 864px. Un contour se dessine à l'extérieur de sa boîte, même quand elle n'a pas de hauteur. Celui-ci dépasse du p de 864px de chaque côté. Tout le canevas est dessous.

Un `clip-path` coupe aussi le contour. Le contour donne le gris foncé, et le polygone donne la forme.

### 4. Quatre points dans le canevas

Les points se comptent depuis le coin haut gauche du p. Les pourcentages se prennent sur sa largeur, 384px. Pour la place sur le canevas, il faut ajouter 8px dans les deux sens.

| | dans le code | depuis le p | sur le canevas |
| --- | --- | --- | --- |
| 1 | `161q 9ch` | 152,1 ; 72 | 160,1 ; 80 |
| 2 | `9ch 4cm` | 72 ; 151,2 | 80 ; 159,2 |
| 3 | `0 1e8q` | 0 ; très loin en bas | 8 ; très loin en bas |
| 4 | `7em 4cm` | 112 ; 151,2 | 120 ; 159,2 |
| 5 | `50%9ch` | 192 ; 72 | 200 ; 80 |
| 6 | `-2e3%-81in` | -7680 ; -7776 | -7672 ; -7768 |

Un q est un quart de millimètre, environ 0,945px. `1ch` est la largeur d'un 0 : 8px dans mon Chrome, `9ch` font donc 72px.

La ligne de 1 à 2 et la ligne de 4 à 5 sont les deux bords du biais du bas.

### 5. Un point en bas, deux bords verticaux

Entre les points 2 et 4, le tracé doit descendre d'un côté et remonter de l'autre. Le point 3 suffit. `1e8q` font 100 000 000 quarts de millimètre : 25 km. Mon Chrome les ramène à 33 554 432px.

Les deux lignes se rejoignent là-bas. Mais sur les 141px qui restent dans le canevas, elles se rapprochent de moins d'un millième de pixel. Elles ont l'air verticales et parallèles.

### 6. Un point en haut, deux biais

Le point 6 fait le même travail pour le haut. Du point 5, le tracé file jusqu'à lui, puis revient au point 1.

`-2e3%` font -2000 % de 384px : -7680px. `-81in` font -7776px. L'écart entre les deux est de 96px. Une ligne à exactement 45° par le point 5 demande un écart de 192 − 72 = 120px. Par le point 1, il faut 152,1 − 72 = 80,1px. Les 96px sont entre les deux, chaque ligne est donc un peu décalée :

- le bord qui part du point 5 penche de 44,91° ;
- le bord qui part du point 1 penche de 45,06°.

En haut du canevas, ils sont à x = 119,8 et x = 80,3, pour une cible à 120 et 80.

### 7. Un miroir, ou deux

`scale:-1 1` garde la hauteur et échange la gauche et la droite, autour du centre de la boîte. body et les p ont le même centre : x = 200, le milieu du canevas.

Sans miroir, les deux p dessinent la même bande, à gauche. Ensuite :

- body se retourne avec tout ce qu'il contient. La bande du premier p passe à droite ;
- le second p se retourne aussi de son côté. Retournée deux fois, sa bande revient à gauche.

Le point 5 est sur l'axe du miroir. Il ne bouge pas, les deux bandes se touchent donc là, à (200 ; 80).

### 8. Face à la cible

J'ai mesuré les bords sur les pixels, sur trois lignes :

| | rendu | cible |
| --- | --- | --- |
| bande gauche, première ligne | 80,8 à 120,3 | 80,5 à 120,5 |
| bande droite, première ligne | 279,7 à 319,2 | 279 à 319 |
| bande gauche, y = 100,5 | 139,4 à 179,3 | 139 à 179 |
| bande droite, y = 100,5 | 220,8 à 260,6 | 220,5 à 260,5 |
| bande gauche, y = 250,5 | 80 à 120 | 80 à 120 |
| bande droite, y = 250,5 | 280 à 320 | 280 à 320 |

Les parties verticales sont identiques.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un point lointain en remplace deux proches. Avec `9ch 4in,7em 4in` à la place de `0 1e8q`, les bords verticaux s'arrêtent sous le canevas, et la même image prend 150 caractères.
- Il doit vraiment être loin. Avec `0 9in` (140 caractères), les parties verticales penchent, et 5 378 pixels changent. Avec `0 1e4q` (141 caractères aussi), 674 pixels changent encore.
- Sans le point 3 (134 caractères), le tracé va directement du point 2 au point 4 : les parties verticales disparaissent, et 11 280 pixels changent. Sans le point 6 (130 caractères), les biais du haut disparaissent, et 6 930 pixels changent.
- `-2e3%` vaut -80in ici. Mais `-80in` a besoin d'un espace avant `-81in`, et le `%` non. Avec `-80in -81in`, la même image prend 142 caractères.
- `50%9ch` se passe aussi d'espace. Avec `12em 9ch`, la même image prend 143 caractères.
- `40%9ch` à la place de `161q 9ch` fait gagner deux caractères (139), mais déplace le coude de 1,5px, et 836 pixels changent.
- `9ch` est écrit trois fois, et prend un caractère de moins que `72px`. Avec `72px`, la même image prend 144 caractères. Avec `112px` à la place de `7em`, elle en prend 143.
- `4cm` font 151,2px. La cible place le coude du bas à y = 160, à 152px du p. `152px`, écrit deux fois, prend 145 caractères.
- Un contour n'a pas besoin de hauteur. Avec une hauteur et un fond, `height:9in;background:#323130` (146 caractères), rien n'est peint au-dessus du p, les 8 premières lignes du canevas restent donc rouges. Le premier p pousse aussi le second sous le canevas, à y = 888, et la bande de gauche disparaît : 12 892 pixels changent.
- Une ombre marche aussi, mais elle est plus longue. Avec `box-shadow:0 0 0 9in#323130`, la même image prend 144 caractères.
- `*+*` vise body et le second p en trois caractères. Avec `body,p+p`, la même image prend 146 caractères.
- Le miroir prend 11 caractères, avec son point-virgule. Sans lui (130 caractères), les deux bandes sont à gauche, et 12 629 pixels changent. `transform:scaleX(-1)` donne la même image en 151 caractères.
- Avec un seul `<p>` (138 caractères), il ne reste que la bande de droite, et 12 605 pixels changent.
- Pas d'espace avant le `#` du contour. Avec un espace, la même image prend 142 caractères.
- Rien n'est fermé à la fin, pas même la parenthèse. Avec `)}</style>` en plus, la même image prend 151 caractères. Avec `}</style>` seulement, la parenthèse reste ouverte et le `clip-path` est perdu : les contours rendent tout le canevas gris foncé, et 96 460 pixels changent.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 864 pixels diffèrent de la cible. Ils sont tous sur les bords en biais, qui sont à moins de 0,8px de ceux de la cible. Les parties verticales et les couleurs sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, la marge des p compte : ils commencent à y = 16 au lieu de y = 8. L'image descend de 8px, et 5 996 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
