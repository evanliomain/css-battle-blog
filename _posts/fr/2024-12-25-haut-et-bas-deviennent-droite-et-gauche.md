---
title: "Haut et bas deviennent droite et gauche : huit barres en 113 caractères"
ref: 2024-12-25
permalink: /fr/2024/12/25/haut-et-bas-deviennent-droite-et-gauche/
description: "Comment html et body, deux boîtes de même taille, partagent quatre ombres verticales, et comment un quart de tour en fait les huit barres de la cible CSS Battle du 25 décembre 2024."
target: /assets/targets/2024-12-25.png
target_url: https://cssbattle.dev/play/A4yjOtRPOfmCTIEcmnxH
colors: ["#d96c7b", "#ffffff"]
player: evanliomain
chars: 113
score: 736.25
match: 100
code: |
  <style>*{background:#d96c7b;color:fff;margin:135 155;box-shadow:0-74q,0-29mm,0 74q,0 29mm;*{margin:0;rotate:90deg
---

La cible du 25 décembre montre huit barres blanches sur un fond rose, rangées par deux autour d'un centre vide. Celles du haut et du bas sont couchées, celles de gauche et de droite sont debout. Je les dessine avec une seule liste de quatre ombres, qui ne vont que vers le haut et vers le bas. html et body l'ont tous les deux, sur deux boîtes de même taille. Puis body fait un quart de tour : ses ombres partent à droite et à gauche, et ses barres se redressent.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html et celles de body.

{% include animations/2024-12-25.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html, et body aussi */
  background: #d96c7b;       /* celui de html va au canevas */
  color: fff;                /* blanc, pour les ombres */
  margin: 135 155;           /* html : 90 × 30px, au centre */
  box-shadow:
    0 -74q,                  /* vers le haut, 69,92px */
    0 -29mm,                 /* vers le haut, 109,61px */
    0 74q,                   /* vers le bas, 69,92px */
    0 29mm;                  /* vers le bas, 109,61px */
  * {                        /* body */
    margin: 0;               /* aussi grand que html */
    rotate: 90deg            /* la boîte et ses quatre ombres */
```

## Comment ça marche

### 1. Une boîte plate au centre

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` les vise toutes les deux. Le `*` imbriqué ne vise que ce qui est dans html, donc body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge peut se passer d'unité, et html remplit la hauteur de la fenêtre, moins ses marges :

- largeur : 400 − 2 × 155 = 90px ;
- hauteur : 300 − 2 × 135 = 30px.

C'est la taille d'une barre. La boîte est en plein centre du canevas. Son fond rose va à tout le canevas.

### 2. body, la même boîte

En mode quirks, body remplit aussi la hauteur de html. Avec `margin:0`, il ne reste rien autour : il fait lui aussi 90 × 30px, au même endroit.

Voici les valeurs que je mesure :

| | html | body |
| --- | --- | --- |
| marge | `135px 155px` | 0 |
| taille | 90 × 30px | 90 × 30px |
| fond | rose | rose |
| couleur | blanc | blanc |
| ombres | quatre | les quatre mêmes |
| rotation | aucune | 90° |
| x, à l'écran | 155 à 245 | 185 à 215 |
| y, à l'écran | 135 à 165 | 105 à 195 |

### 3. Quatre copies, vers le haut et vers le bas

Une ombre sans flou est une copie de sa boîte. Ici, la première longueur vaut toujours 0 : les copies ne bougent qu'à la verticale. `74q`, c'est 74 quarts de millimètre, soit 69,92px. `29mm` font 109,61px.

Aucune couleur n'est écrite dans la liste, les ombres prennent donc celle du texte. `color:fff` les rend toutes blanches, sur les deux boîtes.

Sur html, cela donne les quatre barres couchées : deux en haut, deux en bas.

### 4. La rotation change les directions

Sans la rotation, les ombres de body tombent exactement sur celles de html, et on ne voit que quatre barres.

`rotate:90deg` fait tourner body autour de son centre, (200 ; 150). Les ombres font partie du dessin, elles tournent donc avec lui. Chaque copie change de place, et se redresse aussi :

| ombre | sur html | sur body |
| --- | --- | --- |
| `0-29mm` | vers le haut, 109,61px | vers la droite, 109,61px |
| `0-74q` | vers le haut, 69,92px | vers la droite, 69,92px |
| `0 74q` | vers le bas, 69,92px | vers la gauche, 69,92px |
| `0 29mm` | vers le bas, 109,61px | vers la gauche, 109,61px |

Pour vérifier qui dessine quoi, j'ai donné à body une couleur de texte rouge : les quatre barres debout deviennent rouges, et les quatre barres couchées restent blanches.

### 5. Un centre qui a l'air vide

body a lui aussi un fond rose. Comme html donne déjà le sien au canevas, body peint sa boîte lui-même : un rectangle rose de 30 × 90px, debout au milieu. C'est du rose sur du rose, on ne le voit donc pas. Avec un fond bleu sur body, il apparaît : 2 700 pixels, et il ne touche aucune barre.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| barres couchées extérieures, y | 25,39 à 55,39 ; 244,61 à 274,61 | 25 à 55 ; 245 à 275 |
| barres couchées intérieures, y | 65,08 à 95,08 ; 204,92 à 234,92 | 65 à 95 ; 205 à 235 |
| barres couchées, x | 155 à 245 | 155 à 245 |
| barres debout extérieures, x | 75,39 à 105,39 ; 294,61 à 324,61 | 75 à 105 ; 295 à 325 |
| barres debout intérieures, x | 115,08 à 145,08 ; 254,92 à 284,92 | 115 à 145 ; 255 à 285 |
| barres debout, y | 105 à 195 | 105 à 195 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste pour deux directions. Avec `margin:-30 30` sur body et une deuxième liste, `box-shadow:-74q 0,-29mm 0,74q 0,29mm 0`, à la place de la rotation, la même image prend 144 caractères.
- Quatre ombres sur deux boîtes, c'est plus court que deux ombres sur quatre boîtes. Avec `<dl><dl>` au début, `height:30` dans la première règle, et seulement les deux ombres qui descendent, il y a quatre boîtes imbriquées, chacune un quart de tour plus loin que son parent. La même image prend 118 caractères.
- `margin:0` est nécessaire. Sans cette déclaration (104 caractères), body prend les marges de html. Il fait 0 × 0px, et ses marges étirent html à 135px de haut. Il reste deux blocs blancs, et 23 220 pixels changent.
- Sans la rotation (100 caractères), les barres debout manquent, et 11 880 pixels changent.
- `74q` et `29mm` prennent chacun un caractère de moins que `70px` et `110px`, et chacun est écrit deux fois. Avec les pixels, le code prend 117 caractères, et 1 440 pixels changent, tous sur les bords des barres.
- Un cran d'écart change déjà l'image. Avec `73q` (113 caractères aussi), 1 440 pixels changent, de 137 niveaux sur 255 au plus. Avec `28mm` ou `30mm`, 3 600 pixels changent.
- `90deg` est plus court que `100grad` ou `.25turn` : avec l'un ou l'autre, la même image prend 115 caractères. Avec `transform:rotate(90deg)`, elle en prend 124.
- `color` sert aux huit barres. Avec `#fff` dans chaque ombre à la place, la même image prend 119 caractères. Sans aucune couleur (103 caractères), les barres sont noires.
- En mode quirks, `color` accepte une valeur sans son `#`. Avec `#fff`, la même image prend 114 caractères, et avec `white`, 115. `background` garde son `#` : sans lui (112 caractères), la page est blanche, et les barres aussi.
- `0-74q` et `0-29mm` n'ont pas besoin d'un espace avant le signe moins. Avec les deux espaces, la même image prend 115 caractères. L'espace de `0 74q` doit rester : avec `074q` (112 caractères), le navigateur ignore toute la liste, et le canevas est entièrement rose.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 117 caractères.
- Les règles sont imbriquées. Avec `}*>*{` à la place de `;*{`, la même image prend 115 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 123 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 440 pixels diffèrent de la cible. Ils sont tous sur les bords longs des barres : les ombres ne tombent pas sur des pixels entiers, et Chrome y mélange du blanc et du rose. Les barres extérieures sont décalées de 0,39px, et leurs bords s'écartent de 58 niveaux sur 255 au plus. Les barres intérieures sont décalées de 0,08px, et s'écartent de 12 niveaux au plus. Avec `70px` et `110px`, aucun pixel ne diffère. L'animation finit avec les barres là où la cible les place.

La police par défaut ne change rien. Avec une police de 20px ou une police à chasse fixe de 40px sur html, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sont ignorées, html fait 0px de haut, et le canevas est entièrement rose : 22 320 pixels changent. Avec `px` et le `#` ajoutés, html fait toujours 0px de haut, et les mêmes 22 320 pixels changent. Avec `height:30px` en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
