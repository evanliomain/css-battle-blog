---
title: "Quatre boîtes façonnées par leurs marges : quatre cadres en 133 caractères"
ref: 2025-12-30
permalink: /fr/2025/12/30/quatre-boites-faconnees-par-leurs-marges/
description: "Comment html, body et deux paragraphes vides deviennent les quatre cadres de la cible CSS Battle du 30 décembre 2025, avec une bordure et trois marges."
target: /assets/targets/2025-12-30.png
target_url: https://cssbattle.dev/play/OT43VySYioPTTSLrga9X
colors: ["#f8d2d1", "#5aa4b7"]
player: nicktheromaniancoder
chars: 133
score: 712.6
match: 100
code: |
  <p><p><style>*{background:#F8D2D1;border:5vw solid#5AA4B7;margin:90 75%90 40;*{margin:-20-280-20 240;p{height:20;margin:90 80-310-180
---

La cible du 30 décembre montre quatre cadres bleu-vert sur un fond rose pâle : deux verticaux à gauche et à droite, deux horizontaux en haut et en bas. Nick fait chaque cadre avec un seul élément : html, body et deux paragraphes vides. Tous ont la même bordure. Leurs marges suffisent à donner leur position et leur largeur.

Les **Couleurs pédagogiques** montrent quel élément dessine quel cadre, et la **Vue large** le point au-dessus du canevas d'où part le dernier cadre.

{% include animations/2025-12-30.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                          /* deux paragraphes vides */
<style>
* {                             /* html, body et les deux p */
  background: #F8D2D1;
  border: 5vw solid #5AA4B7;    /* 20px */
  margin: 90 75% 90 40;         /* html : le cadre de gauche */
  * {
    margin: -20 -280 -20 240;   /* body : le cadre de droite */
    p {                         /* les cadres du bas et du haut */
      height: 20;
      margin: 90 80 -310 -180;
```

## Comment ça marche

### 1. Quatre éléments, une bordure

La page affiche quatre éléments : html, body, et deux p, l'un après l'autre, dans body. La balise `<style>` se retrouve dans le second p, mais elle n'est pas affichée.

Le `*` extérieur les vise tous : ils ont donc le même fond et la même bordure. `5vw`, c'est 5 % de la largeur de la fenêtre : 20px.

Les règles sont imbriquées, et chaque niveau remplace la marge du niveau d'avant :

- le `*` extérieur donne la marge de html ;
- le `*` imbriqué demande un élément placé dans un autre. Il vise body, et aussi les p ;
- le `p` placé dedans vient en dernier, et l'emporte pour les deux p.

Je mesure ces boîtes, bordures comprises :

| | x | y | taille | trou |
| --- | --- | --- | --- | --- |
| html | 40 à 100 | 90 à 210 | 60 × 120 | 20 × 80 |
| body | 300 à 360 | 90 à 210 | 60 × 120 | 20 × 80 |
| premier p | 140 à 260 | 200 à 260 | 120 × 60 | 80 × 20 |
| second p | 140 à 260 | 40 à 100 | 120 × 60 | 80 × 20 |

Les quatre cadres ne se chevauchent jamais.

### 2. html, à gauche

Aucune largeur n'est écrite. Un bloc prend la largeur que ses marges lui laissent. Pour html, `75%` vaut 75 % des 400px de la fenêtre : 300px. Avec 40 à gauche, il reste 400 − 40 − 300 = 60px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 90 − 90 = 120px.

### 3. body, à droite

body est placé dans html, dans un trou de 20 × 80px seulement, de x = 60 à x = 80. Ses marges l'en font sortir.

- La marge de gauche de 240 met son bord gauche à 60 + 240 = 300.
- La marge de droite de -280 place son bord droit 280px après le trou : 80 + 280 = 360.
- Les marges de -20 en haut et en bas le font dépasser du trou de 20px de chaque côté. En mode quirks, body remplit la hauteur de html : 80 + 20 + 20 = 120px.

body a donc la même taille que html, 260px plus à droite.

### 4. Le premier p, en bas

Le trou de body va de x = 320 à x = 340, et commence à y = 110. Le premier p part de là.

- À gauche, -180 tire son bord jusqu'à 320 − 180 = 140.
- À droite, 80 ramène son bord à 340 − 80 = 260. Le p fait 120px de large.
- En haut, 90 le descend à 110 + 90 = 200.

Le p est vide, il faut donc écrire sa hauteur : 20px, plus les deux bordures, font 60px.

### 5. Le second p, en haut

Les deux p ont la même règle. Ce qui les sépare, c'est la marge du bas du premier, -310. Le premier p finit à y = 260. Le suivant partirait 310px plus haut, à y = -50, au-dessus du canevas. Sa propre marge du haut de 90 le redescend à y = 40.

Le premier p du code est donc le cadre du bas, et le second celui du haut.

### 6. Le fond

Le fond de html couvre tout le canevas, et pas seulement sa boîte. Les trois autres boîtes sont remplies du même rose : l'intérieur des cadres paraît donc vide.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- html et body sont gratuits : ils existent sans aucune balise. Seuls deux `<p>` sont écrits, soit 6 caractères. Avec un seul (130 caractères), le cadre du haut manque, et 5 600 pixels changent.
- La bordure et le fond sont écrits une seule fois, pour les quatre boîtes. Avec le fond sur html seulement, `&{background:#F8D2D1}*{…`, la même image prend 135 caractères.
- `75%` fait gagner un caractère sur `300`, car il ne faut pas d'espace après le `%`. Avec `90 300 90 40`, la même image prend 134 caractères.
- Avec une largeur pour html, `margin:90 40;width:20` (136 caractères), les p reçoivent aussi cette largeur. Ils font 60px de large au lieu de 120, et 6 400 pixels changent.
- Les signes moins remplacent les espaces, dans `-20-280-20` et dans `80-310-180`. Avec les quatre espaces, la même image prend 137 caractères.
- La marge du bas des p évite une seconde règle. Avec 0 à la place de -310 (131 caractères), le second p commence à y = 350, sous le canevas, et html et body font 340px de haut. 13 600 pixels changent.
- `height:20` fait le trou des cadres horizontaux. Sans lui (123 caractères), les p font 40px de haut et n'ont pas de trou. 9 600 pixels changent.
- `5vw` prend un caractère de moins que `20px`. Avec `20px`, la même image prend 134 caractères.
- Pas d'unité dans les marges ni dans la hauteur : le mode quirks les lit en pixels. Avec `px`, il faut de nouveau un espace avant chaque signe moins, et la même image prend 161 caractères.
- Les règles sont imbriquées. Avec `}*>*{` pour body et `}p{` pour les p, la même image prend 135 caractères. Avec `}body{`, elle en prend 136.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 144 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sont ignorées, et 60 896 pixels changent. Avec les `px` en plus, 8 000 pixels changent encore : html et body ne remplissent plus la hauteur, et ne font que 40px de haut. Avec aussi `height:80px` pour les deux, l'image est de nouveau celle de la cible. Le juge de CSS Battle donne 100 % au code officiel.
