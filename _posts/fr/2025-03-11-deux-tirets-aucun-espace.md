---
title: "Deux tirets, aucun espace : une bande trouée et deux blocs en 93 caractères"
ref: 2025-03-11
permalink: /fr/2025/03/11/deux-tirets-aucun-espace/
description: "Comment une seule bordure en tirets, coupée sur html et pleine sur body, dessine la bande et les deux blocs de la cible CSS Battle du 11 mars 2025."
target: /assets/targets/2025-03-11.png
target_url: https://cssbattle.dev/play/RYCxX2CF02kaOp214C13
colors: ["#01b0c8", "#313131"]
player: jrojko
chars: 93
score: 764.86
match: 100
code: |
  <style>*{margin:-20%30%;border:dashed 5pc#01B0C8;*{margin:-10-90;background:#111D;scale:4 .25
---

La cible du 11 mars est sur un fond gris très foncé. Une bande turquoise traverse le milieu, avec un petit rectangle foncé en son centre. Deux rectangles turquoise, centrés, touchent les bords du haut et du bas. Juraj Rojko dessine tout avec une seule bordure en tirets, sur html et sur body. Sur html, les tirets laissent un espace. Sur body, il n'y a pas la place, et la bordure est pleine. body est ensuite étiré pour devenir une bande.

Les **Couleurs pédagogiques** distinguent html de body, et la **Vue large** montre jusqu'où ils dépassent du canevas.

{% include animations/2025-03-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body à l'intérieur */
  margin: -20% 30%;             /* -80px et 120px */
  border: dashed 5pc#01B0C8;    /* 80px */
  * {                           /* body */
    margin: -10 -90;
    background: #111D;          /* un peu transparent */
    scale: 4 .25                /* 4 fois plus large, 4 fois moins haut */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux, et leur donne la même bordure. Le second `*` est dans le premier : il vise ce qui est à l'intérieur d'un autre élément. Des deux boîtes, c'est seulement body. body reçoit ses propres marges, le fond et `scale`.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 120 à 280 | -80 à 380 | 160 × 460px |
| body, avant `scale` | 110 à 290 | -10 à 310 | 180 × 320px |
| intérieur de body, avant `scale` | 190 à 210 | 70 à 230 | 20 × 160px |
| body, après `scale` | -160 à 560 | 110 à 190 | 720 × 80px |
| intérieur de body, après `scale` | 160 à 240 | 130 à 170 | 80 × 40px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html et body remplissent la hauteur, moins leurs marges. Ici elles sont négatives : les deux boîtes sont plus hautes que la place qu'elles ont.

### 2. html, un tiret, un espace, un tiret

Les pourcentages d'une marge se comptent sur la largeur, même en haut et en bas. `-20%` de 400px font -80px, et `30%` font 120px. html fait 160px de large, et ses deux bordures de 80px prennent tout. L'intérieur fait 0px de large : les bordures gauche et droite se touchent.

CSS ne dit pas quelle est la longueur d'un tiret : c'est le navigateur qui décide. Dans mon Chrome, les tirets de html font 160px, deux fois l'épaisseur de la bordure. Ses côtés font 460px de long. Chacun montre deux tirets, et les 140px qui restent entre eux :

- un tiret de y = -80 à y = 80 ;
- un espace de y = 80 à y = 220 ;
- un tiret de y = 220 à y = 380.

Le canevas va de 0 à 300. Il reste deux rectangles, de 160px de large et 80px de haut.

### 3. body, deux tirets et aucun espace

body est dans html, où la largeur est de 0px. Ses marges de -90px lui donnent 2 × 90 = 180px. Celles de -10px lui donnent 300 + 2 × 10 = 320px de haut.

Ses côtés font 320px de long, juste assez pour deux tirets de 160px. Il ne reste rien pour un espace, et la bordure est pleine. Le haut et le bas font 180px de large, et n'ont pas d'espace non plus.

C'est très précis. Avec 1px de plus, à 321px, un espace d'environ 64px s'ouvre au milieu de chaque côté.

### 4. La bande et son trou

`scale:4 .25` rend body 4 fois plus large et 4 fois moins haut. Tout part du centre de body, à (200 ; 150), qui est aussi le centre du canevas.

- La bordure devient la bande. Les côtés dépassent du canevas, et le haut et le bas font 80 × 0,25 = 20px d'épaisseur.
- L'intérieur devient le petit rectangle : 20 × 4 = 80px sur 160 × 0,25 = 40px.

### 5. Un gris, peint une seule fois

html n'a pas de fond, celui de body va donc à tout le canevas. body lui-même ne peint rien à l'intérieur de sa bordure : le petit rectangle laisse voir le canevas.

`#111D`, c'est `#111` avec une opacité de 221 sur 255, environ 87 %. Le blanc de la page se voit à travers : (17 × 221 + 255 × 34) / 255 = 48,7. Le navigateur peint `#313131`, soit 49. La cible est en `#323130`.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| rectangles, en x | 120 à 280 | 120 à 280 |
| rectangles, en y | 0 à 80, 220 à 300 | 0 à 80, 220 à 300 |
| bande, en y | 110 à 190 | 110 à 190 |
| petit rectangle, en x | 160 à 240 | 160 à 240 |
| petit rectangle, en y | 130 à 170 | 130 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure dessine tout. Avec `solid` (92 caractères), html n'a plus d'espace : le milieu se remplit de turquoise, petit rectangle compris, et 12 800 pixels changent.
- `*{` pour body prend trois caractères de moins que `body{`, qui donne la même image en 96 caractères. Avec `}* *{` après la première règle, la même image prend 95 caractères.
- Les -10px sont nécessaires. Avec `margin:0-90` (91 caractères), body fait 300px de haut, la bande n'en fait que 75, et 2 880 pixels changent. Avec `margin:-11-90` (93 caractères), les côtés de body font 322px de long, un espace coupe la bande sur toute sa largeur, et 6 080 pixels changent.
- Le 90 fait le trou. Avec `margin:-10-80` (93 caractères), l'intérieur de body fait 0px de large, le petit rectangle disparaît, et 3 200 pixels changent.
- Sans `scale` (81 caractères), body reste un bloc vertical avec une fente, et 33 600 pixels changent.
- `#111D` prend deux caractères de moins qu'un gris opaque à six chiffres. Avec `#313131`, la même image prend 95 caractères. Avec `#323130`, 95 caractères aussi, le gris est exactement celui de la cible.
- Le fond doit être sur body seulement. Dans la première règle (93 caractères aussi), html le donne au canevas, et body le peint une deuxième fois. Le petit rectangle est plus foncé, `#161616`, et ses 3 200 pixels changent.
- `5pc` prend un caractère de moins que `80px`, qui donne la même image en 94 caractères.
- `-20%30%` se passe d'espace : le `%` termine le premier nombre. `-80 120` a la même longueur et donne la même image.
- `-10-90` se passe d'espace aussi : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 94 caractères.
- Ces marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `-10px -90px`, la même image prend 98 caractères.
- Il n'y a pas d'espace avant le `#` de la bordure, ni de 0 avant `.25`. Chacun des deux fait gagner un caractère.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 103 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords sont à la même place que sur la cible. Seules les couleurs diffèrent, d'un niveau sur 255 : `#01B0C8` pour `#00B0C8`, et `#313131` pour `#323130`.

La page ne doit pas avoir de doctype. Avec un doctype, les marges de body sont ignorées, html et body sont moins hauts, et 51 200 pixels changent. Avec `px` sur ces marges, `height:300px` sur html et `height:160px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
