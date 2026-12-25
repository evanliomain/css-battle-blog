---
title: "La pente tient dans un pixel : deux trapèzes et deux barres en 118 caractères"
ref: 2025-01-15
permalink: /fr/2025/01/15/la-pente-tient-dans-un-pixel/
description: "Comment quatre lignes de 1px, découpées dans deux dégradés puis étirées, dessinent les deux trapèzes et les deux barres de la cible CSS Battle du 15 janvier 2025."
target: /assets/targets/2025-01-15.png
target_url: https://cssbattle.dev/play/WI1Eob8i2saLtA9ChmGi
colors: ["#e0e7ff", "#4f77ff"]
player: selenit
chars: 118
score: 729.91
match: 100
code: |
  <style>*{margin:105;border-image:radial-gradient(7%2q,#4F77FF 341q,#0000 2424%)1/34%0;*{margin:-99%80;background:#68f3
---

La cible du 15 janvier montre quatre formes bleu vif sur un fond bleu très pâle. Une barre verticale descend du bord haut, une autre monte du bord bas. Entre les deux, il y a deux trapèzes, l'un au-dessus de l'autre, dont les grands côtés se font face. Ilya Streltsyn donne la même `border-image` à html et à body. Elle ne garde que la première et la dernière ligne de pixels de chaque boîte, et les étire. Sur html, toute la pente d'un trapèze tient dans un pixel de haut.

Les **Couleurs pédagogiques** permettent de distinguer html et body, et la **Vue large** montre jusqu'où body dépasse du canevas.

{% include animations/2025-01-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 105;                  /* html : 190 × 90px */
  border-image:
    radial-gradient(
      7% 2q,                    /* une ellipse plate, 13,3 × 1,9px sur html */
      #4F77FF 341q,             /* bleu jusqu'à 322,2px */
      #0000 2424%               /* transparent dès 322,4px sur html */
    )
    1                           /* garder des lignes de 1px aux bords */
    /34% 0;                     /* les étirer à 34 % de la hauteur */
  * {                           /* body seulement */
    margin: -99% 80;            /* 30 × 466,2px */
    background: #68f3           /* bleu à 20 %, pour tout le canevas */
```

## Comment ça marche

### 1. Une boîte large, une boîte haute

Il n'y a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le `*` imbriqué ne vise que ce qui est à l'intérieur de html, donc body.

La page n'a pas de doctype, elle est donc en mode quirks. html et body y remplissent la hauteur disponible, moins leurs marges. Avec `margin:105`, html fait 400 − 2 × 105 = 190px de large et 300 − 2 × 105 = 90px de haut.

body a ses propres marges, `-99%80`. Une marge en pourcentage se compte sur la largeur du parent, même en haut et en bas : 99 % de 190 font 188,1px. Ces marges sont négatives, body est donc plus haut : 90 + 2 × 188,1 = 466,2px. Sur les côtés, il reste 190 − 2 × 80 = 30px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 105 à 295 | 105 à 195 | 190 × 90px |
| body | 185 à 215 | -83,1 à 383,1 | 30 × 466,2px |

### 2. Une image presque pleine

Un dégradé n'a pas de taille à lui, il prend donc celle de la boîte. Sur html, `7%2q` donne une ellipse de 7 % × 190 = 13,3px sur 1,9px, car un `q` est un quart de millimètre. Elle est sept fois plus large que haute.

Dans le dégradé, une longueur se mesure sur l'axe horizontal. Le bleu va jusqu'à `341q`, soit 322,2px, de chaque côté. Vers le haut, il va sept fois moins loin, à 45,8px. Le bord haut de html est à 45px du centre. L'ellipse ne dépasse la boîte que de 0,8px.

L'image est donc bleue presque partout. Il ne manque qu'un éclat à chaque coin, d'environ 1,3px de haut et 34px de large. Quand je dessine ce dégradé seul, on dirait un simple rectangle.

### 3. Seulement la première et la dernière ligne

`1` coupe l'image à 1px de chaque bord. `34%0` donne les tailles dans la page : 34 % de la hauteur en haut et en bas, 0 sur les côtés. Les coins et les côtés n'ont aucune largeur. Le milieu n'est pas peint non plus : il faudrait le mot `fill`. Il reste la première ligne de pixels et la dernière.

html n'a pas de bordure : son épaisseur calculée est de 0px. L'image est peinte quand même, car `34%0` lui donne ses propres épaisseurs.

### 4. Un pixel en devient trente

Les éclats sont dans ces deux lignes. Du bord extérieur de la ligne du haut à son bord intérieur, le bleu passe de 59,3px à 89,0px de chaque côté du centre. Il avance donc de presque 30px pour 1px de descente.

34 % de 90 font 30,6px, et mon Chrome peint 30px. La ligne devient 30 fois plus haute. Le bord presque plat devient une pente à 45° environ, et la ligne devient un trapèze. La pente est lisse : Chrome n'étire pas une ligne de pixels unis, il calcule le dégradé à sa taille finale.

Les coupes retirent aussi 1px à gauche et à droite. La ligne fait 188px de large, et elle est étirée sur 190px. Le trapèze passe de 2 × 59,9 = 119,8px en haut à 2 × 89,9 = 179,9px en bas.

### 5. Un arc qui a l'air droit

La pente est un morceau d'ellipse, elle est donc un peu courbe. Celle de la cible est droite. L'arc commence à l'intérieur, la traverse, puis finit de nouveau à l'intérieur. L'écart reste partout sous 1px.

La deuxième couleur joue ici un rôle. `2424%` font 24,24 × 13,3 = 322,4px, seulement 0,2px après le bleu. Une fois étiré, ce court fondu fait 1px de large en haut de la pente et 0,7px en bas, mesuré à l'horizontale. Il adoucit le bord.

### 6. Sur body, pas de pente

body reçoit la même image de bordure, à sa propre taille. 7 % de 30px ne font que 2,1px, l'ellipse est donc presque un cercle, de 2,1 × 1,9px. Cette fois, le bleu va jusqu'à 289,9px vers le haut. Le haut de body n'est qu'à 233,1px du centre. Toute l'image est bleue, coins compris.

La première et la dernière ligne sont deux traits bleus de 30px de large. 34 % de 466,2 font 158,5px, peints sur 158px. Les barres vont de y = -83 à y = 75, et de y = 225 à y = 383. Le canevas les coupe à 0 et à 300.

Un seul pourcentage donne donc deux hauteurs : 30px sur html, 158px sur body.

### 7. Un fond transparent

`#68f3` a quatre chiffres, et le dernier est l'opacité : 3 fait 20 %. C'est `#6688ff` à 20 %. Sur le canevas blanc, le rouge fait 0,2 × 102 + 0,8 × 255 = 224,4, le vert 231,2 et le bleu 255. Je mesure (224 ; 231 ; 255), soit `#e0e7ff`, le fond de la cible.

Il est écrit sur body, mais html n'a pas de fond : il va donc à tout le canevas. body lui-même ne le peint pas. Quand je donne un fond blanc à html, body garde son bleu pour lui : le canevas devient blanc, avec une colonne pâle de 30px de large.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barres | 185 à 215 | 0 à 75, 225 à 300 |
| trapèze du haut, première ligne | 138 à 262 | 105 |
| trapèze du haut, dernière ligne | 109 à 291 | 134 |
| trapèze du bas, première ligne | 109 à 290 | 165 |
| trapèze du bas, dernière ligne | 138 à 261 | 194 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule image de bordure sert à deux boîtes. Avec `border-image` sur html seulement, `*{margin:105}&{border-image:…` (120 caractères), les barres disparaissent, et 4 500 pixels changent.
- Le `%` de `34%` donne les deux hauteurs. Avec `30px 0` (120 caractères), les morceaux de body font 30px de haut eux aussi. Ils se retrouvent au-dessus et au-dessous du canevas, et 4 500 pixels changent.
- `34%` est précis. Avec `33%`, 792 pixels changent, et avec `35%`, 817.
- Le `0` retire les côtés. Sans lui (117 caractères), ils prennent 34 % eux aussi, les trapèzes rétrécissent, des barres apparaissent à gauche et à droite, et 11 896 pixels changent.
- `1` garde juste ce qu'il faut. Avec `2`, la ligne prend une plus grande part de la partie pleine de l'image. Les trapèzes ont de petits côtés verticaux près de leur grand bord, et 1 216 pixels changent.
- Avec `1 fill` (123 caractères), le milieu revient, et 7 500 pixels changent.
- `7%2q` doit être aussi plat. Avec `6%2q` ou `7%3q`, l'ellipse couvre les coins de html, les trapèzes deviennent deux rectangles de 190px de large, et 2 272 pixels changent. Avec `7%1q`, l'ellipse est trop basse pour atteindre les bords des deux boîtes, et tout le bleu disparaît : 13 728 pixels changent.
- Le `7%` change aussi la forme de l'ellipse d'une boîte à l'autre. Avec `13.3px 2q` (123 caractères), html garde ses trapèzes, mais l'ellipse reste plate sur body et n'atteint pas les bouts de la boîte. Les barres disparaissent, et 4 500 pixels changent.
- `341q` prend un caractère de moins que `322px`, qui change 220 pixels. Avec `340q`, 614 pixels changent, et avec `342q`, 476.
- Avec `2500%`, le fondu est bien plus long. Les pentes deviennent floues, et 2 272 pixels changent.
- `-99%80` se passe d'espace, grâce au `%`. Avec `-188 80`, la même image prend 119 caractères. Avec `-98%80` (118 caractères) ou `-100%80` (119 caractères), chaque barre a une ligne de trop ou de moins, et 60 pixels changent.
- `#68f3` prend deux caractères de moins que `#e0e7ff`. Avec `#e0e7ff` (120 caractères), 50 pixels changent sur les pentes, d'un niveau au plus.
- `#0000` est la façon courte d'écrire `transparent`, qui donne la même image en 124 caractères.
- La deuxième règle est imbriquée dans la première. Avec `}* *{` à la place de `;*{`, la même image prend 120 caractères.
- Pas d'espace dans `7%2q`, dans `)1` ni dans `34%0`. Chacun ajouterait un caractère, pour la même image.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 122 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 128 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 157 pixels diffèrent de la cible. Ils sont tous sur les pentes des trapèzes, à moins de 1px du bord de la cible. Les bords horizontaux et les barres sont identiques.

body descend jusqu'à y = 383, la page défile donc. Si votre navigateur affiche une barre de défilement qui prend de la place, l'image se décale.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 15 088 pixels changent. Ajouter `px` ne suffit pas : les deux boîtes font 0px de haut, et tout le bleu disparaît. Avec des hauteurs de 90px et de 466,2px en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
