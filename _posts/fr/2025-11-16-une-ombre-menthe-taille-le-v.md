---
title: "Une ombre menthe taille le V : deux lobes et un losange en 157 caractères"
ref: 2025-11-16
permalink: /fr/2025/11/16/une-ombre-menthe-taille-le-v/
description: "Comment une seule liste de quatre ombres, donnée à html et à un body tourné à la police minuscule, dessine les deux lobes, le V et le losange de la cible CSS Battle du 16 novembre 2025."
target: /assets/targets/2025-11-16.png
target_url: https://cssbattle.dev/play/eeT9VJRQxbeQJeAtKfTk
colors: ["#8cfadc", "#1a4341"]
player: h_blierzt
chars: 157
score: 689.58
match: 100
code: |
  <stylE>*{border-radius:4em;margin:97%35%-207;box-shadow:-20q -3in,20q -3in,66q 66q,0 0 0 488em#8CFADC;color:1A4341;*{rotate:45deg;margin:-381 35 450;font:1%a
---

La cible du 16 novembre montre une forme vert très foncé sur un fond menthe. Deux lobes ronds se chevauchent en bas, et un V les ouvre en haut. Un petit losange de la même couleur est posé au-dessus du V. H_Bliertz donne les quatre mêmes ombres à html et à body, et seules les ombres se voient. html dessine le fond et les deux lobes. body est tourné de 45° et sa taille de police est minuscule : son ombre menthe taille le V, et une ombre foncée fait le losange.

La **Vue large** montre html, sous le canevas, et les **Couleurs pédagogiques** permettent de distinguer les ombres de html de celles de body.

{% include animations/2025-11-16.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                          /* html, et body aussi */
  border-radius: 4em;        /* html : 64px, body : 0,64px */
  margin: 97% 35% -207;      /* html : 120 × 119px, sous le canevas */
  box-shadow:
    -20q -3in,               /* html : lobe de gauche */
    20q -3in,                /* html : lobe de droite */
    66q 66q,                 /* body : le losange */
    0 0 0 488em#8CFADC;      /* html : le fond, body : le V */
  color: 1A4341;             /* le vert foncé, sans son # */
  * {                        /* body */
    rotate: 45deg;           /* les ombres tournent aussi */
    margin: -381 35 450;     /* 50 × 50px, en haut du canevas */
    font: 1% a               /* em est 100 fois plus petit */
```

## Comment ça marche

### 1. Deux boîtes sans couleur

Le navigateur ajoute html, head et body, et range la balise style dans head. Ces deux-là ne sont pas affichés. Il reste deux boîtes : html et body.

`*` vise les deux. Le `*` à l'intérieur de la règle ne vise que ce qui est dans html, donc body. body reçoit toute la liste de html, plus une rotation, d'autres marges et une taille de police.

Aucune des deux boîtes n'a de fond. On ne voit que des ombres.

### 2. html se cache sous le canevas

Une marge en % est une part de la largeur, même en haut. `97%` fait 97 % de 400, donc 388px. Le canevas fait 300px de haut : html est entièrement dessous.

- Pour la largeur, 35 % de chaque côté laissent 400 − 2 × 140 = 120px.
- Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks, et html remplit la fenêtre moins ses marges : 300 − 388 + 207 = 119px.

`4em` fait 64px. Deux coins de cette taille ne tiennent pas dans 119px, le navigateur les réduit donc à 59,5px. html est presque un disque.

### 3. Deux copies remontent

`-3in` fait -288px. `20q` fait 18,9px. Les deux premières ombres sont des copies de html, 288px plus haut. L'une part vers la gauche, l'autre vers la droite :

- celle de gauche va de x = 121,1 à x = 241,1 ;
- celle de droite va de x = 158,9 à x = 278,9 ;
- les deux vont de y = 100 à y = 219.

Elles se chevauchent au milieu. Elles n'ont pas de couleur à elles, elles prennent donc celle du texte, `color:1A4341`.

La troisième ombre, `66q 66q`, ne sert à rien sur html. Elle part de 62,4px vers la droite et de 62,4px vers le bas, encore plus loin sous le canevas.

### 4. Le fond est une ombre

La dernière ombre n'est pas décalée. Sa quatrième valeur l'agrandit de chaque côté : 488 × 16 = 7 808px. Elle couvre tout le canevas de menthe.

Dans une liste d'ombres, la première est au-dessus. La menthe est la dernière, les deux lobes restent donc visibles.

### 5. body remonte tout en haut

body est dans html, il commence donc lui aussi sous le canevas. Sa marge du haut le ramène : 388 − 381 = 7px. Les autres marges laissent 120 − 2 × 35 = 50px en largeur, et 119 + 381 − 450 = 50px en hauteur.

body est un carré de 50px, de x = 175 à x = 225 et de y = 7 à y = 57. `rotate:45deg` le tourne autour de son centre, (200 ; 32).

### 6. La rotation envoie les ombres ailleurs

Les ombres d'une boîte tournent avec elle. Sur body, les mêmes décalages partent dans d'autres directions :

| | sur html | sur body |
| --- | --- | --- |
| `-20q -3in` | lobe de gauche | en haut à droite, hors du canevas |
| `20q -3in` | lobe de droite | en haut à droite, hors du canevas |
| `66q 66q` | sous le canevas | tout droit vers le bas |

62,4px vers la droite et 62,4px vers le bas, c'est une diagonale. Tournée de 45°, elle pointe vers le bas, et elle mesure 62,36 × √2 = 88,2px. Le centre de cette copie est à y = 32 + 88,2 = 120,2. C'est le losange foncé.

### 7. Un petit em pour le V

`font:1%a` donne à body une taille de police de 1 % de 16px, avec une police nommée `a`. Dans mon Chrome, `1em` fait maintenant 0,16px pour les coins et les ombres de body :

- `4em` fait 0,64px : les coins du carré sont presque pointus ;
- `488em` fait 78,08px : l'ombre menthe ne couvre plus tout.

Cette ombre est un carré de 50 + 2 × 78,08 = 206,2px, tourné comme body. body est peint après html, elle cache donc le haut des deux lobes. Son coin du bas arrive à y = 176,8 dans mon rendu : c'est le V. Le losange foncé vient plus tôt dans la liste, il reste donc au-dessus.

Une ombre n'est jamais peinte sous sa propre boîte. Le losange menthe a donc un trou, de la taille de body. À travers, on voit l'ombre menthe de html : c'est la même couleur, rien ne se remarque.

### 8. Sur la cible

| | x | y |
| --- | --- | --- |
| losange | 165 à 235 | 85 à 155 |
| deux lobes | 121 à 278,6 | 116 à 218,6 |
| bas du V | 200 | 177 |

22px séparent le losange du bas du V. Sous le V, les deux lobes se rejoignent à y = 216.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres fait tout le travail. Avec la menthe en `background` sur `*`, deux ombres pour html, et `66q 66q,0 0 0 78px#8CFADC` pour body, les mêmes formes prennent 186 caractères. 575 pixels changent un peu, mais aucun ne passe d'une couleur à l'autre.
- `font:1%a` coûte 9 caractères avec son point-virgule. Sans lui (148 caractères), l'ombre menthe de body couvre les deux lobes, et le losange devient un disque. 11 865 pixels changent.
- Le nom de police est nécessaire. Avec `font:1%` (156 caractères), la déclaration est ignorée, et les mêmes 11 865 pixels changent. `font-size:1%` donne la même image en 161 caractères.
- `9%` et `54em` donnent presque la même taille, 77,8px, en 156 caractères. Mais `4em` fait alors 5,76px sur body. Les coins s'arrondissent, le bas du V remonte de presque 9px, et 1 038 pixels changent.
- `4em` suit aussi la police. Avec `64px` (158 caractères), body devient un disque. Le losange foncé aussi, le V devient une morsure ronde, et 3 224 pixels changent.
- `488em` ne peut pas être `78px`. Avec cette valeur (156 caractères), la menthe n'entoure plus que body, pas les formes, et 83 448 pixels changent.
- L'ombre menthe doit être la dernière. Placée en premier (157 caractères aussi), elle couvre tout, et 13 155 pixels changent.
- Sans `rotate:45deg;` (144 caractères), le carré menthe coupe les lobes à plat, le carré foncé part à droite, et 7 456 pixels changent.
- `66q 66q` n'est là que pour body. Sans cette ombre (149 caractères), le losange disparaît, et 2 591 pixels changent.
- Le -207 donne sa hauteur à html. Sans lui (153 caractères), html ne fait que 69px de haut et body 0px. Le losange disparaît, les lobes sont aplatis, et 12 841 pixels changent.
- `97%` n'a pas besoin d'un espace après lui. Avec `388 35%-207`, la même image prend 158 caractères.
- `-3in` prend 2 caractères de moins que `-288px`. Avec les pixels aux deux endroits, la même image prend 161 caractères.
- Le vert foncé n'est écrit qu'une fois. Avec `#1A4341` dans chacune des trois ombres et sans `color`, la même image prend 165 caractères. Dans `color`, le mode quirks accepte la valeur sans son `#`. Avec le `#`, la même image prend 158 caractères.
- Quatre marges n'ont pas d'unité, dont le -207 : le mode quirks les lit en pixels. Avec `px` sur ces quatre valeurs, la même image prend 165 caractères.
- Les règles sont imbriquées. Avec la seconde écrite après la première, `}*>*{`, la même image prend 159 caractères.
- Pas d'espace avant le `#` de l'ombre. Avec un espace, la même image prend 158 caractères.
- Rien n'est fermé à la fin. Avec `}}</stylE>` en plus, la même image prend 167 caractères.

## Si vous l'essayez chez vous

Pour comparer, j'attribue chaque pixel à la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 179 pixels diffèrent alors de la cible. Ils sont tous le long des bords des formes, à environ 1px au plus. Dans mon rendu, les lobes descendent jusqu'à y = 219, contre 218,6 sur la cible. L'animation montre les formes là où la cible les place.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur sont ignorées, et 16 268 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne fait que 69px de haut, body 0px, et 12 550 pixels changent. Avec des hauteurs de 119px et 50px en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
