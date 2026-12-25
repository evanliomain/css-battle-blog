---
title: "L'anneau prend la tangente : un 6 bleu en 115 caractères"
ref: 2024-12-21
permalink: /fr/2024/12/21/l-anneau-prend-la-tangente/
description: "Comment un seul dégradé radial, lu avec deux tailles de police, et une rotation de 45° dessinent l'anneau et la barre droite de la cible CSS Battle du 21 décembre 2024."
target: /assets/targets/2024-12-21.png
target_url: https://cssbattle.dev/play/B3vyJ5qdX51ml7949Dxa
colors: ["#ea9a52", "#435998", "#ea9a53"]
player: jrojko
chars: 115
score: 733.67
match: 100
code: |
  <style>*{background:radial-gradient(1q,#EA9A52 6.8ex,#435998 0 5pc,#EA9A53);*{margin:3 185 186;rotate:45deg;font:0'
---

La cible du 21 décembre ressemble à un 6 bleu sur un fond orange : un anneau, et une barre droite qui part de son haut gauche et monte vers la droite. Juraj Rojko dessine l'anneau sur html et la barre sur body, avec un seul dégradé pour les deux. La barre a l'épaisseur de l'anneau, et elle est placée pour que ses deux côtés frôlent les deux cercles. La courbe file tout droit, et on ne voit pas où une forme finit et où l'autre commence.

Les **Couleurs pédagogiques** distinguent html de body.

{% include animations/2024-12-21.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                        /* html et body */
  background:
    radial-gradient(
      1q,                  /* un cercle */
      #EA9A52 6.8ex,       /* orange jusqu'à 48,8px, ou 0 sur body */
      #435998 0 5pc,       /* bleu jusqu'à 80px */
      #EA9A53);            /* orange au-delà */
  * {                      /* body seulement */
    margin: 3 185 186;     /* 30 × 111px */
    rotate: 45deg;         /* autour de son propre centre */
    font: 0'               /* sur body, 1ex = 0 */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second est imbriqué dedans, il ne vise donc que ce qui se trouve dans un autre élément : parmi les deux boîtes, c'est body.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et html et body remplissent la hauteur qu'on leur laisse. Voici ce que je lis :

| | x | y | taille | police | 6.8ex |
| --- | --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px | 16px | 48,8px |
| body, avant la rotation | 185 à 215 | 3 à 114 | 30 × 111px | 0px | 0px |

### 2. Un anneau sur html

`ex` est la hauteur d'un x minuscule. Dans mon Chrome, avec la police par défaut, il fait 7,18px sur html. Le dégradé est donc orange jusqu'à 48,8px du centre, bleu jusqu'à `5pc`, soit 80px, puis de nouveau orange. Le centre est celui du canevas, en (200 ; 150).

`1q` est un quart de millimètre, 0,945px. C'est le rayon du dégradé, mais l'anneau est bien plus grand : des positions en px, en ex ou en pc peuvent aller plus loin. Ici, il ne sert qu'à deux choses :

- une seule longueur demande un cercle, et pas une ellipse ;
- le dernier orange n'a pas de position, il serait donc au bout du rayon, à 0,945px. Il ne peut pas être avant le bleu, le navigateur le ramène donc à 80px. Le bleu s'arrête là et l'orange y commence, sans fondu.

### 3. Pas de trou sur body

body a le même dégradé, centré sur sa propre boîte. `font:0'` met sa taille de police à 0, 6.8ex font donc 0 aussi, et le trou disparaît. `5pc` ne dépend pas de la police : le bleu va toujours jusqu'à 80px. Les angles de body sont à 57,5px de son centre, le dernier orange ne s'y voit donc jamais. Je l'ai vérifié avec du vert à la place des deux oranges, sur body seulement : aucun pixel ne change.

`font` demande une taille et un nom de police. L'apostrophe ouvre un nom vide, et la fin du fichier le ferme.

Sans `font:0'`, body a un trou de 48,8px de rayon, plus large que sa boîte. Il ne reste bleu qu'à ses deux bouts, et son orange entame l'anneau.

### 4. Les côtés de la barre frôlent l'anneau

`rotate:45deg` fait tourner body autour de son propre centre, en (200 ; 58,5). Ce point est 91,5px au-dessus du centre de l'anneau. Une fois tournée, la barre monte vers la droite, et la ligne qui passe en son milieu est à 91,5 × cos 45° = 64,7px du centre de l'anneau. La barre fait 30px d'épaisseur, 15px de chaque côté de cette ligne :

| | barre | anneau |
| --- | --- | --- |
| intérieur | 64,7 − 15 = 49,7px | 48,8px |
| extérieur | 64,7 + 15 = 79,7px | 80px |

Les deux côtés de la barre sont presque tangents aux deux cercles : il s'en faut de moins de 1px. C'est pour cela que l'anneau semble se dérouler en ligne droite.

### 5. Le bout qui se cache

Le bout du bas de la barre est carré, et il doit tenir dans l'anneau. Après la rotation, ses deux angles sont en (171,4 ; 108,4) et (150,1 ; 87,1). Ils sont à 50,5px et 80,2px du centre de l'anneau :

- le premier est juste après le trou, rien ne dépasse donc à l'intérieur ;
- le second est sur le bord extérieur, à 0,2px près.

Le bout est bleu sur bleu, et il disparaît. L'autre bout reste carré, en haut à droite.

### 6. Sur la cible

| | x | y |
| --- | --- | --- |
| anneau, extérieur | 120 à 280 | 70 à 230 |
| anneau, intérieur | 150 à 250 | 100 à 200 |
| barre, angle du haut | | 9 |
| barre, angle de droite | 249 | |

Les rayons sont de 50 et 80px. L'orange est `#ea9a52` partout, dans l'anneau comme autour.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `;font:0'` coûte 8 caractères et économise un second fond. Sans lui (107 caractères), body garde le trou, et 2 990 pixels changent. Avec `background:#435998` sur body à la place, et un trou de `53q`, le code prend 124 caractères.
- Le trou doit suivre la police. `50px` prend un caractère de moins (114), mais body a un trou aussi, et 3 422 pixels changent.
- L'apostrophe compte. Avec `font:0` seul (114 caractères), la déclaration est ignorée, et 2 990 pixels changent. Avec `font:0 a`, la même image prend 116 caractères, et avec `font-size:0`, 119.
- `1q` est plus court que `circle`, et le dernier orange se passe de position. Avec `circle` (119 caractères), le bleu s'efface peu à peu jusqu'aux angles du canevas, et 97 763 pixels changent. Il faut un `0` après le dernier orange, et la même image prend alors 121 caractères.
- Sans `1q,` (112 caractères), le trou est une ellipse, le bleu s'efface peu à peu, et 103 726 pixels changent. Avec un rayon de `0` (114 caractères), tout est orange.
- Le `0` après `#435998` remplace un second `6.8ex`. Avec `6.8ex`, la même image prend 119 caractères. Sans rien (113 caractères), l'orange devient bleu peu à peu, et 14 970 pixels changent.
- `5pc` prend un caractère de moins que `80px`, qui donne la même image en 116 caractères.
- Trois valeurs suffisent pour la marge : 185 sert à gauche et à droite. Le haut et le bas règlent la longueur de la barre et sa place. Avec `3 185` (111 caractères), le centre de body descend sur celui de l'anneau, et 5 438 pixels changent.
- `rotate:45deg` est sur body seulement. Sans lui (102 caractères), la barre reste debout, et 2 841 pixels changent. Avec `50grad`, le même angle prend un caractère de plus.
- `#EA9A53` est à un niveau de bleu de `#EA9A52`, pour la même longueur. Avec `#EA9A52` deux fois, le fond autour de l'anneau a exactement la couleur de la cible.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 117 caractères. Avec `body{` à la place du second `*{`, elle en prend 118.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 121 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 126 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 98 322 pixels diffèrent de la cible. Pour 97 319 d'entre eux, c'est d'un seul niveau sur 255 : il s'agit de l'orange autour de l'anneau. Les 1 003 autres sont sur les bords :

- 427 autour du trou, qui a un rayon de 48,8px dans mon Chrome et de 50px sur la cible ;
- 240 sur le bord extérieur de l'anneau, à moins de 1px de la ligne ;
- 336 sur les bords de la barre, à moins de 1px aussi.

Dans mon Chrome, les deux cercles ne sont pas lissés, et ceux de la cible le sont.

Le trou dépend de la police par défaut. Avec Arial sur html, toujours à 16px, son rayon est de 56,4px, et 2 439 pixels changent. Avec la police par défaut à 20px, il est de 61px, et 4 056 pixels changent.

La page ne défile pas. Elle ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 35 028 pixels changent. Ajouter `px` ne suffit pas : body n'a pas de hauteur, html ne fait que 186px de haut, et 32 828 pixels changent. Avec `height:111px` sur body en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
