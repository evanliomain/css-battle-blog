---
title: "Des marges qui ne comptent qu'une fois : trois L roses en 104 caractères"
ref: 2025-02-28
permalink: /fr/2025/02/28/des-marges-qui-ne-comptent-qu-une-fois/
description: "Comment des marges en pourcentage placent html, puis tombent à 0 pour body et p, et mettent coin à coin les trois L roses de la cible CSS Battle du 28 février 2025."
target: /assets/targets/2025-02-28.png
target_url: https://cssbattle.dev/play/gqN2oDmYNKih3WblYfrI
colors: ["#de817e", "#ebe77e"]
player: levito
chars: 104
score: 748.45
match: 100
code: |
  <p><style>*{height:0;margin:0 55%0 27.5%;padding:80 0 0 80;box-shadow:-32q 32q#DE817E;background:#EBE77E
---

La cible du 28 février montre trois L rose saumon sur un fond jaune clair. Ils descendent en escalier, du haut à gauche vers le bas à droite, et chacun touche le suivant par un coin. Veit Lehmann les dessine avec une seule règle pour html, body et p. Les marges sont en pourcentage : elles placent html, puis elles valent 0 pour les deux autres boîtes. Chaque boîte commence à l'angle en bas à droite de la précédente, et son ombre dessine un L.

La **Vue large** montre où iraient les boîtes avec des marges en pixels. Les **Couleurs pédagogiques** donnent une couleur à chaque boîte.

{% include animations/2025-02-28.html lang=page.lang %}

## Le code, aéré

```css
<p>                               /* la troisième boîte, dans body */
<style>
* {                               /* html, body et p, tous pareils */
  height: 0;                      /* pas d'étirement */
  margin: 0 55% 0 27.5%;          /* html : 220px à droite, 110px à gauche */
  padding: 80 0 0 80;             /* en haut et à gauche seulement */
  box-shadow: -32q 32q #DE817E;   /* le rose */
  background: #EBE77E             /* le jaune */
```

## Comment ça marche

### 1. Une règle, trois boîtes à l'écran

`*` vise tous les éléments de la page. Le navigateur a ajouté html, head et body au code, et la balise style est dans le p. head et style reçoivent aussi la règle, mais ils gardent leur `display:none`. Seuls html, body et p sont dessinés, chacun dans le précédent.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 110 à 190 | 0 à 80 | 80 × 80px |
| body | 190 à 270 | 80 à 160 | 80 × 80px |
| p | 270 à 350 | 160 à 240 | 80 × 80px |

### 2. html n'a pas de place pour son contenu

Une marge en pourcentage est une part de la largeur du contenu du parent. html n'a pas de parent, il prend donc le canevas : 400px. `27.5%` fait 110px à gauche, et `55%` fait 220px à droite.

Il reste 400 − 110 − 220 = 70px. À lui seul, le padding de gauche en demande 80. Le contenu de html fait donc 0px de large, et sa boîte a exactement la largeur du padding : 80px.

### 3. Le padding fait l'escalier

Le padding n'est qu'en haut et à gauche. Le contenu vient après lui, il se trouve donc dans l'angle en bas à droite de la boîte : le point (190 ; 80) pour html.

C'est de là que part body. body a le même padding, p part donc de l'angle en bas à droite de body, en (270 ; 160). À chaque niveau, la boîte avance de 80px vers la droite et de 80px vers le bas.

### 4. Les marges disparaissent après html

body reçoit les mêmes marges, mais le contenu de html fait 0px de large. 27,5 % de 0 font 0, et 55 % de 0 aussi. C'est pareil pour p, dans un body au contenu de 0px.

Les 110px de gauche ne comptent donc qu'une fois. Avec les mêmes marges en pixels, `margin:0 220 0 110`, body commencerait à x = 300, et p à x = 490, hors du canevas.

### 5. height:0 empêche l'étirement

La page n'a pas de doctype. Dans ce mode quirks, html remplit la hauteur du canevas, et body remplit le contenu de html. Sans `height:0`, html fait 300px de haut et body 300 − 80 = 220px. Leurs ombres s'allongent aussi. p ne s'étire pas : sa boîte garde 80px de haut.

Avec `height:0`, il ne reste dans chaque boîte que les 80px du padding du haut.

### 6. Un carré d'ombre, moins un angle

`32q` font 30,24px, car un `q` est un quart de millimètre. L'ombre de chaque boîte est un carré de 80px, décalé de 30,24px vers la gauche et de 30,24px vers le bas.

Le navigateur ne peint pas une ombre sous sa propre boîte. La partie sous la boîte est un carré de 49,76px, et il manque. Le reste est un L.

Le fond de html couvre tout le canevas, mais la coupe suit quand même sa boîte. Les boîtes de body et p sont en jaune sur jaune. Sans fond sur elles, aucun pixel ne change : la coupe ne vient pas de la couleur.

Aucune boîte ne couvre le L d'une autre. Sur la cible, je mesure :

| | x | y | branche |
| --- | --- | --- | --- |
| L du haut | 80 à 160 | 30 à 110 | 30px |
| L du milieu | 160 à 240 | 110 à 190 | 30px |
| L du bas | 240 à 320 | 190 à 270 | 30px |

## Notes de golf

Les nombres de pixels ci-dessous comparent chaque variante à mon rendu du code officiel. « Même image » veut dire 0 pixel.

- Les pourcentages évitent une seconde règle. `margin:0 220 0 110` prend 103 caractères, un de moins, mais body et p s'éloignent et 12 181 pixels changent.
- La marge de droite doit laisser 80px au plus. `53%` ou `99%` donne la même image que `55%`. Avec `52%`, le contenu de html fait 2px de large, les marges de body ne valent plus 0, et 637 pixels changent.
- Avec la même marge des deux côtés, `margin:0 27.5%` (99 caractères), html fait 180px de large et 11 039 pixels changent.
- Le `.5` place html à 110px. Avec `28%` (102 caractères), il commence à 112px et 1 302 pixels changent.
- Les quatre valeurs du padding mettent le contenu dans un angle. Avec `padding:40` (97 caractères), les boîtes font toujours 80px de large, mais chacune commence au milieu de la précédente. Les L se chevauchent et 6 292 pixels changent.
- `height:0` coûte 9 caractères. Sans lui (95 caractères), les deux premiers L s'étirent et 12 400 pixels changent. html n'est pas le seul à en avoir besoin : avec `}&{height:0` à la fin à la place (106 caractères), body fait 160px de haut et 5 611 pixels changent.
- Le p coûte 3 caractères et apporte le troisième L. Sans lui (101 caractères), 4 061 pixels changent.
- `32q` prend un caractère de moins que `30px`, deux fois. Avec `-30px 30px` (106 caractères), 661 pixels changent, tous le long des bords extérieurs des L.
- Seul html a besoin du fond, mais une règle rien que pour lui, `}&{background:#EBE77E`, donne 106 caractères pour la même image.
- Le padding n'a pas d'unité, ce que le mode quirks accepte. Avec `px`, la même image prend 108 caractères.
- Il n'y a pas d'espace après `55%`, ni avant le `#` de l'ombre. Chacun ajouterait un caractère pour la même image.
- La règle et la balise style restent ouvertes. Avec `}</style>`, la même image prend 113 caractères.

## Si vous l'essayez chez vous

Le fichier de la cible est un JPEG. Ses deux couleurs unies sont `#de807e` et `#ebe67e`, un niveau de vert sous les couleurs du code. Autour des L, 3 840 pixels n'ont ni l'une ni l'autre, tous à 6px au plus d'un bord.

Dans mon Chrome (version 159 au moment d'écrire), aucun des 120 000 pixels n'a donc exactement la couleur de la cible. La plupart sont à un niveau près, et 3 908 s'écartent de plus que ça. Les 0,24px en trop de `32q` y sont pour quelque chose : ils laissent une ligne pâle à gauche et en bas de chaque L, et des pixels un peu plus clairs en haut et à droite. Avec `30px`, les bords tombent sur des pixels entiers et 3 594 pixels s'écartent de plus d'un niveau.

Deux choses peuvent changer l'image :

- Avec un doctype, le padding sans unité est ignoré. Les boîtes font 0px de haut, il n'y a plus d'ombre, et la page est toute jaune. Avec un doctype et des `px`, l'image redevient la même.
- La marge de droite de html dépasse du canevas : 110 + 80 + 220 = 410px. Je cache les barres de défilement dans mes rendus. Quand elles sont affichées, une barre horizontale couvre les 15px du bas.

Le juge de CSS Battle donne 100 % au code officiel.
