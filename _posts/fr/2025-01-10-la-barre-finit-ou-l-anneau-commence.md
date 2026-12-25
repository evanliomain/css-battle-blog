---
title: "La barre finit où l'anneau commence : un trident arrondi en 111 caractères"
ref: 2025-01-10
permalink: /fr/2025/01/10/la-barre-finit-ou-l-anneau-commence/
description: "Comment un seul dégradé, lu avec deux tailles de police, dessine bord à bord le demi-anneau et la barre verticale de la cible CSS Battle du 10 janvier 2025."
target: /assets/targets/2025-01-10.png
target_url: https://cssbattle.dev/play/yR1YMEZEO78DGeVBxnAQ
colors: ["#ffe4e0", "#e05947"]
player: h_blierzt
chars: 111
score: 738.87
match: 100
code: |
  <stylE>*{background:radial-gradient(1q at top,#F763,6.25em,#E05947 0 50vh,#F763)0 110px;*{margin:90 175;font:0'
---

La cible du 10 janvier montre un demi-anneau épais, rouge corail et ouvert vers le haut, sur un fond rose très pâle. Une barre verticale du même rouge se dresse au milieu : l'ensemble ressemble à un trident aux dents arrondies. H_Bliertz donne le même dégradé à html et à body. Sur html, il dessine le demi-anneau. Sur body, la taille de police est 0, le trou de l'anneau se ferme, et la boîte devient une simple barre rouge. La barre s'arrête exactement là où l'anneau commence.

Les **Couleurs pédagogiques** distinguent les tuiles de html de body, et la **Vue large** montre la tuile au-dessus du canevas.

{% include animations/2025-01-10.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  background:
    radial-gradient(
      1q at top,                /* un cercle, centré sur le bord haut */
      #F763,                    /* un rouge transparent : rose pâle sur blanc */
      6.25em,                   /* un repère : 100px sur html, 0 sur body */
      #E05947 0 50vh,           /* rouge, jusqu'à 150px */
      #F763)                    /* rose pâle au-delà */
    0 110px;                    /* les tuiles descendent de 110px */
  * {                           /* body seulement */
    margin: 90 175;             /* 50 × 120px */
    font: 0'                    /* sur body, 1em = 0 */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second est imbriqué dans le premier, il lui faut donc un parent visé lui aussi : parmi les deux boîtes, seul body en a un.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et html et body remplissent la hauteur qu'on leur laisse. Voici ce que je lis :

| | x | y | taille | police |
| --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px | 16px |
| body | 175 à 225 | 90 à 210 | 50 × 120px | 0px |

### 2. Un demi-anneau sur html

`at top` met le centre du dégradé au milieu du bord haut de la tuile. La moitié haute du cercle serait hors de la tuile, elle n'est donc jamais peinte.

En partant du centre, le dégradé est rose jusqu'à `6.25em`, rouge jusqu'à `50vh`, puis rose à nouveau. Sur html, 6.25em font 6,25 × 16 = 100px. `50vh` est la moitié de la hauteur du canevas, 150px.

### 3. Une longueur sans couleur, puis un 0

`6.25em` est seul entre deux virgules. Ce n'est pas la position d'une couleur. C'est un repère de mélange : il dit où tombe le milieu du mélange entre le rose et le rouge.

Le rouge demande la position 0. Mais une position ne peut pas venir avant la précédente, et le repère compte aussi : le 0 est repoussé à 100px. Le milieu du mélange se retrouve alors tout au bout, et rien n'est mélangé. Le rose reste uni jusqu'à 100px, et le rouge commence d'un coup. Je l'ai vérifié de deux façons :

- avec `6.25em` écrit à la place du `0`, aucun pixel ne change ;
- sur html seul, avec le rouge à `150px` au lieu de `0`, le mélange se voit. Il va du centre jusqu'à 150px, et il est à mi-chemin à 100px : `#ef9d93`.

### 4. Un bord net sans 0

Le dernier rose n'a pas de position. Il serait au bout du rayon, `1q` : un quart de millimètre, 0,945px. Il est repoussé lui aussi, à 150px, là où le rouge finit. Ce bord est donc net également, sans avoir à écrire un `0`.

### 5. La tuile du dessus coupe l'anneau

`0 110px` descend la tuile de 110px. Le centre de l'anneau est maintenant en (200 ; 110).

Le fond se répète, il y a donc une autre tuile juste au-dessus, de y = -190 à y = 110. Son propre demi-anneau finit 150px sous son bord haut, à y = -40, hors du canevas. La partie qui se voit dans le canevas est toute rose. C'est pour cela que l'anneau est coupé net à y = 110.

### 6. Pas de trou sur body

body a le même dégradé, mais ses tuiles font 50 × 120px, la taille de la boîte. Elles commencent aussi 110px plus bas, à y = 90 + 110 = 200. body montre donc deux morceaux : la fin d'une tuile sur 110px, puis le début de la suivante sur 10px.

Un `em` se compte avec la taille de police de l'élément. `font:0'` la met à 0 sur body, 6.25em font donc 0 aussi, et le premier rose n'a plus de place.

`50vh` ne dépend pas de la police : le rouge va toujours jusqu'à 150px. Le point le plus loin d'une tuile est à √(25² + 120²) = 122,6px de son centre. Le dernier rose ne se voit donc pas non plus. Avec du bleu à la place des deux roses, sur body seulement, aucun pixel ne change. body est tout rouge, et la jointure entre les deux morceaux ne se voit pas.

Sans `font:0'`, body a un trou de 100px. Son rose transparent s'ajoute à celui de html, et la plus grande partie de la barre devient d'un rose plus foncé, surtout `#ffcec8`.

### 7. La barre s'arrête à l'anneau

`margin:90 175` n'a que deux valeurs, le 90 sert donc en haut et en bas. La barre finit à y = 300 − 90 = 210. Le trou de l'anneau finit à 110 + 100 = 210, sur la ligne verticale x = 200. Les deux bords se rejoignent là.

Sur les côtés de la barre, le trou finit un peu plus haut, à y = 206,8. Les deux angles du bas de body passent par-dessus l'anneau, et c'est rouge sur rouge.

Avec `margin:90 175 91`, la barre est plus courte de 1px. Un vide de 20 pixels s'ouvre sur la ligne juste au-dessus de y = 210, de x = 190 à x = 210.

### 8. Un rose transparent

`#F763` a quatre chiffres : F, 7, 6 pour le rouge, le vert et le bleu, et 3 pour l'opacité. C'est `#ff7766` à 3/15, soit 20 %. La page en dessous est blanche. Dans mon Chrome, le mélange est `#ffe4e0`, le rose de la cible, à un niveau près sur 255.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| demi-anneau, extérieur | 50 à 350 | 110 à 260 |
| demi-anneau, intérieur, en haut | 100 à 300 | à partir de 110 |
| barre | 175 à 225 | à partir de 90 |

## Notes de golf

Mon Chrome ne donne pas une valeur unique au rose transparent : elle varie d'un niveau d'un pixel à l'autre. Ci-dessous, « la même image » veut donc dire qu'aucun pixel ne bouge de plus de 2 niveaux sur 255, par rapport à mon rendu du code officiel. Un pixel changé est un pixel qui bouge de plus que cela.

- `;font:0'` coûte 8 caractères et évite de nommer le rouge deux fois. Avec le dégradé sur html seulement, `25vw` à la place de `6.25em`, et `background:#E05947` sur body, la même image prend 120 caractères.
- Le trou doit être en `em`. `25vw` fait aussi 100px et économise 2 caractères (109), mais body garde le trou, et 4 948 pixels changent.
- La fin du rouge ne doit pas être en `em`. Avec `9.375em` (114 caractères), il n'y a plus de rouge sur body, et 6 000 pixels changent : toute la barre.
- `50vh` prend un caractère de moins que `150px`, pour la même image.
- Le repère n'économise rien à lui seul : `#F763,6.25em` et `#F763 6.25em` ont la même longueur, et les deux donnent la même image en 111 caractères.
- Sans `6.25em,` (104 caractères), le rouge part du centre sur html aussi. Le demi-anneau devient un demi-disque, et 10 766 pixels changent.
- Le `0` après le rouge garde net le bord intérieur. Sans lui (109 caractères), le rose vire au rouge petit à petit, jusqu'à 150px, et 29 654 pixels changent. Répéter `6.25em` à cet endroit donne la même image en 116 caractères.
- `1q` est plus court que `circle`, et il permet au dernier rose de se passer de position. Avec `circle` (115 caractères), le rouge s'estompe jusqu'aux angles de la tuile, et 83 634 pixels changent. Il faut alors un `0` après le dernier rose, et la même image prend 117 caractères.
- Avec une taille de `0` à la place de `1q` (110 caractères), plus aucun rouge n'est peint.
- `top` est une position complète : le navigateur ajoute le centre horizontal. Avec `50%0`, la même image prend 112 caractères. Sans ` at top` (104 caractères), l'anneau est entier, et 44 850 pixels changent.
- La répétition du fond est utile. Avec `no-repeat` après la position (121 caractères), le canevas est blanc au-dessus de y = 110, la barre perd ses 110 premiers pixels de hauteur, et 48 500 pixels changent.
- `110px` a besoin de son unité. Sans elle (109 caractères), tout le fond est ignoré, et le canevas est blanc.
- Une seule valeur suffit pour le haut et le bas, car la barre doit aussi s'arrêter à 90px du bas. Avec `91 175` (111 caractères), 70 pixels changent : les 50 de sa première ligne, et les 20 du vide.
- `#F763` est écrit deux fois, et prend à chaque fois 2 caractères de moins que `#FFE4E0`. Avec le rose opaque, la même image prend 115 caractères. L'opacité doit être 3 : avec `#F762`, le fond est `#ffedeb`, et avec `#F764`, il est `#ffdbd6`.
- `font` demande une taille et un nom de police. L'apostrophe ouvre un nom vide, et la fin du fichier le ferme. Avec `font:0` seul (110 caractères), la déclaration est ignorée, et 4 948 pixels changent. Avec `font:0 a`, la même image prend 112 caractères, et avec `font-size:0`, 115.
- Cette apostrophe ouverte doit venir en dernier. Avec la règle imbriquée placée avant le fond, elle avale le reste du code, et le canevas est blanc. Fermée, `font:0''}`, la même image prend 112 caractères.
- Les règles sont imbriquées. Avec `*{` et `* *{` écrites l'une après l'autre, la même image prend 113 caractères. Avec `body{` à la place du `*{` imbriqué, elle en prend 114.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 115 caractères.
- Pas d'espace entre la `)` et le `0`. Avec un espace, la même image prend 112 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 122 caractères.
- Le `E` majuscule de `<stylE>` n'économise rien : `<style>` donne la même image en 111 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 387 pixels diffèrent de la cible de plus d'un niveau. Ils sont tous sur les deux courbes de l'anneau, à moins de 0,6px du bord. Dans mon Chrome, les bords du dégradé ne sont pas lissés, et ceux de la cible le sont. Les bords droits sont identiques.

La page n'a pas de texte, mais le trou dépend de la taille de police par défaut. Avec 20px sur html au lieu de 16px, son rayon est de 125px, et 8 774 pixels changent. La police elle-même ne change rien : avec Arial ou monospace en 16px sur html, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 40 086 pixels changent. Ajouter `px` ne suffit pas : body n'a pas de hauteur, html ne fait que 90px de haut, et 38 412 pixels changent. Il faut aussi donner 120px de hauteur à body pour retrouver la même image. Le juge de CSS Battle donne 100 % au code officiel.
