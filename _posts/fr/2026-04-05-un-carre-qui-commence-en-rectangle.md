---
title: "Un carré qui commence en rectangle : une croix et quatre barres en 127 caractères"
ref: 2026-04-05
permalink: /fr/2026/04/05/un-carre-qui-commence-en-rectangle/
description: "Comment une bordure en tirets, deux contours et deux échelles imbriquées dessinent une croix rose et quatre barres bleu-vert, dans la cible CSS Battle du 5 avril 2026."
target: /assets/targets/2026-04-05.png
target_url: https://cssbattle.dev/play/PqOmJr58g8ZL4bZsZDAc
colors: ["#d7d7d7", "#457d81", "#c47f7d"]
player: h_blierzt
chars: 127
score: 719.23
match: 100
code: |
  <p><style>&{border:dashed 53q#457D81;scale:.8 1.6;background:#AAA7;*{outline:solid 33q#C47F7D;margin:33.3%39.6%;*{scale:5.333.4
---

La cible du 5 avril montre une croix rose au milieu d'un canevas gris clair : un bloc carré et une longue barre horizontale. Quatre barres bleu-vert entrent par le haut et par le bas. H_Bliertz dessine les quatre barres avec une seule bordure en tirets, et la croix avec deux contours. Au départ, rien n'a sa forme finale. Un `scale` sur html réduit ensuite le tout en largeur et l'étire en hauteur.

**Vue large** montre les tirets qui sortent du canevas. Avec **Couleurs pédagogiques**, chaque élément prend sa propre couleur.

{% include animations/2026-04-05.html lang=page.lang %}

## Le code, aéré

```css
<p>
<style>
& {                              /* html */
  border: dashed 53q #457D81;    /* 50px d'épaisseur, tirets de 100px */
  scale: .8 1.6;                 /* moins large et plus haut, contenu compris */
  background: #AAA7;             /* gris translucide : le canevas */
  * {                            /* body et p */
    outline: solid 33q #C47F7D;  /* 31px autour de la boîte */
    margin: 33.3% 39.6%;         /* presque plus de boîte */
    * { scale: 5.333 .4          /* p : une barre longue et fine */
    /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. Un voile gris

`#AAA7`, c'est `#AAAAAA` avec une opacité de 7/15. Derrière, la page est blanche : 170 × 7/15 + 255 × 8/15 = 215, soit `d7` en hexadécimal. Le canevas est `#d7d7d7`.

Le fond de html est peint sur tout le canevas, pas seulement sur sa boîte. Le `scale` de html ne le réduit pas. J'ai vérifié avec `scale:.4 .5` : les formes rapetissent, et le gris couvre toujours les 400 × 300.

### 2. Les tirets

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où html remplit la page : 400 × 300, bordure comprise. `53q`, c'est 53 quarts de millimètre, soit 50,08px, et mon Chrome calcule une bordure de 50px.

Dans mon Chrome, un tiret est deux fois plus long que l'épaisseur de la bordure : 100px. Sur les côtés de 400px, il y a la place pour trois tirets, avec deux vides de 50px. Sur les côtés de 300px, il y en a deux, avec un vide de 100px : de y = 0 à 100, puis de y = 200 à 300. Ce vide laisse le milieu libre.

### 3. body, un bloc fait d'un contour

La bordure laisse 300 × 200 à l'intérieur de html. Dans une marge, les pourcentages se calculent toujours sur la largeur, même en haut et en bas. `33.3%` fait donc 99,9px et `39.6%` fait 118,8px. Pour body, il reste 300 − 2 × 118,8 = 62,4px de large et 200 − 2 × 99,9 = 0,2px de haut.

Le contour fait `33q`, soit 31,18px, et mon Chrome calcule 31px. Il entoure la boîte et ne prend aucune place dans la mise en page. Avant le `scale` de html, le bloc que je mesure fait 124 × 63 : Chrome dessine cette boîte très fine comme une ligne de 1px de haut.

### 4. p, encore la même règle

`<p>` est dans body et reçoit la même règle. Mais ses pourcentages se calculent sur les 62,4px de body : `39.6%` fait maintenant 24,7px. Il reste 13px de large, et p n'a pas de contenu, donc pas de hauteur. Avec le contour, c'est une boîte de 75 × 62, au centre du bloc.

### 5. Un nombre avec deux points

`5.333.4` ressemble à une faute de frappe. Mais un nombre CSS n'a qu'un seul point : le deuxième commence donc un nouveau nombre. Le navigateur lit `5.333` et `.4` : en relisant la règle dans Chrome, j'ai trouvé `scale: 5.333 0.4`.

p devient 5,333 fois plus large : 75 × 5,333 = 399,98px, la largeur de html. Sa hauteur passe à 62 × 0,4 = 24,8px. La barre va maintenant d'un bord à l'autre de la bordure.

### 6. L'échelle de html, par-dessus

Un `scale` s'applique aussi à tout ce que l'élément contient. Celui de html est `.8 1.6`, autour du centre du canevas :

- le bloc passe de 124 × 63 à 99,2 × 100,8 : presque un carré ;
- la barre passe de 399,98 × 24,8 à 319,98 × 39,68 ;
- les tirets des côtés passent de 50 à 40px de large. Ils s'arrêtent à y = 70 et reprennent à y = 230 ;
- les bordures du haut et du bas sont maintenant entre y = −90 et −10, et entre y = 310 et 390. Elles sont hors du canevas : on ne voit que les tirets des côtés.

Pour p, les deux échelles se multiplient : 5,333 × 0,8 = 4,27 en largeur, et 0,4 × 1,6 = 0,64 en hauteur.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Le deuxième point sert aussi de séparateur. Avec une espace, `5.333 .4`, le code fait 128 caractères et l'image est la même.
- Les décimales règlent la longueur de la barre. Avec `5.3.4` (125 caractères), 160 pixels changent à ses deux bouts.
- Le `scale` de html sert à tout en même temps. Sans lui (114 caractères), les tirets encadrent le canevas, le bloc reste à 124 × 63, et 43 398 pixels changent.
- Grâce aux pourcentages, une seule marge convient à deux éléments. Avec `margin:100 119` (124 caractères), body reste presque à la même place. Mais p reçoit les mêmes 119px dans un body de 62px de large : il n'a plus de largeur et commence trop à droite. La barre sort du canevas, et 5 860 pixels changent.
- Les décimales de la marge comptent aussi. Avec `33%39.6%` (125 caractères), body fait 2px de haut au lieu de 0,2 : 1 411 pixels changent. Avec `33.3%40%` (125 caractères), le bloc et la barre sont moins larges : 530 pixels changent.
- Un contour ne déplace rien. Avec `border` à sa place (126 caractères), l'épaisseur s'ajoute à la mise en page : html grandit, la croix descend et change de forme, et 34 488 pixels changent.
- `<p>`, c'est la barre. Sans lui (124 caractères), il ne reste que le bloc, avec une fine ligne grise au centre, car un contour ne remplit pas la boîte : 9 020 pixels changent.
- `53q` fait un caractère de moins que `50px`, et `33q` un de moins que `31px`. Chaque écriture longue donne 128 caractères et la même image.
- Les valeurs voisines de `53q` ne vont pas. Avec `52q`, la bordure fait 49px d'épaisseur, et un troisième tiret tient à gauche et à droite : 10 656 pixels changent. Avec `54q`, 1 316 pixels changent.
- `#AAA7` fait deux caractères de moins que la couleur opaque `#D7D7D7`. Avec la couleur opaque (129 caractères), aucun pixel ne change de plus de 1.
- L'imbrication évite de répéter les sélecteurs. Avec trois règles séparées, `&{…}`, `* *{…}` et `p{…}`, le code fait 129 caractères et l'image est la même.
- `&` fait trois caractères de moins que `html`. Avec `html` (130 caractères), l'image est la même.
- Pas d'espace avant un `#` ni après un `%`. Avec une espace dans `53q #`, `33q #` et `33.3% 39.6%` (130 caractères), l'image est la même.
- La fin du code ferme tout. Avec `}}}</style>` (138 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible, mais certains bords tombent à l'intérieur d'un pixel. Le bloc va de y = 100,4 à 201,2 (bords de la cible : 100 et 200). Le fichier de la cible est aussi un JPEG, dont les couleurs varient un peu autour des formes. Au total, 1 829 pixels diffèrent de la cible de plus de 8 sur un canal, tous à 5,5px d'un bord au plus. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
