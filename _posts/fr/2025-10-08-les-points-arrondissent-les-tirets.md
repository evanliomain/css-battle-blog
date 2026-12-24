---
title: "Les points arrondissent les tirets : quatre barres et deux disques en 111 caractères"
ref: 2025-10-08
permalink: /fr/2025/10/08/les-points-arrondissent-les-tirets/
description: "Comment un seul contour, en points sur html et en tirets sur body, dessine les quatre barres au bout rond et les deux disques de la cible CSS Battle du 8 octobre 2025."
target: /assets/targets/2025-10-08.png
target_url: https://cssbattle.dev/play/7vDkVGXDYLSjAqjAE5uN
colors: ["#0b2429", "#48bf7d"]
player: levito
chars: 111
score: 738.87
match: 100
code: |
  <style>*{margin:95 175;outline:var(--b,dotted)5ch#0B2429;*{--b:dashed;margin:0-160;scale:2 1;background:#48BF7D
---

La cible du 8 octobre montre quatre barres presque noires sur un fond vert vif. Deux entrent par le bord gauche et deux par le bord droit, et leur bout intérieur est rond. Deux disques sont entre elles, au milieu. Veit Lehmann n'écrit qu'un seul contour (`outline`) pour toute la page, avec une variable dedans. Sur html il fait six points, sur body il fait de longs tirets. Les tirets couvrent quatre des points à moitié, et les moitiés visibles arrondissent les barres.

Les **Couleurs pédagogiques** permettent de distinguer les points des tirets, et la **Vue large** montre les tirets qui finissent hors du canevas.

{% include animations/2025-10-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html et body */
  margin: 95 175;           /* html : 50 × 110px */
  outline: var(--b, dotted)5ch#0B2429;  /* html : six points de 40px */
  * {                       /* body */
    --b: dashed;            /* body : des tirets, même contour */
    margin: 0 -160;         /* 370 × 110px */
    scale: 2 1;             /* deux fois plus large, même hauteur */
    background: #48BF7D     /* va au canevas */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head n'est pas affiché, il reste donc deux boîtes. `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, sa règle va donc à body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 175 à 225 | 95 à 205 | 50 × 110px |
| body, avant `scale` | 15 à 385 | 95 à 205 | 370 × 110px |
| body | -170 à 570 | 95 à 205 | 740 × 110px |

La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges, 300 − 2 × 95 = 110px. body remplit html. Ses marges de -160px le font dépasser de 160px de chaque côté : 50 + 2 × 160 = 370px.

### 2. html prend le repli

`var(--b,dotted)` lit la variable `--b`, ou `dotted` quand elle n'existe pas. Elle n'existe jamais sur html, son contour est donc `dotted 5ch#0B2429`.

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px. Un contour entoure la boîte sans prendre de place dans la mise en page. Celui-ci couvre 50 + 2 × 40 = 130px en largeur et 110 + 2 × 40 = 190px en hauteur.

Les points sont ronds, et aussi larges que le contour est épais : 40px. Chrome en met deux sur les côtés horizontaux et trois sur les côtés verticaux. Ceux des coins sont partagés, ce qui fait six points. Leurs centres sont à x = 155 et x = 245, et à y = 75, y = 150 et y = 225.

### 3. body prend la variable

Sur body, `--b` vaut `dashed`. Le contour est déclaré sur `*`, body l'a donc aussi, mais chez lui il devient `dashed 5ch#0B2429`. L'épaisseur et la couleur ne changent pas.

Avant `scale`, le contour de body fait 370 + 2 × 40 = 450px de large. Dans mon Chrome, un tiret est deux fois plus long que le contour n'est épais : 80px. Chrome en met quatre en haut et quatre en bas, avec un tiret à chaque bout. Les trois vides se partagent le reste : (450 − 4 × 80) ÷ 3 = 43,3px. Les côtés gauche et droit reçoivent deux tirets chacun, qui rejoignent ceux des coins.

### 4. scale étire les tirets

`scale:2 1` rend body deux fois plus large et ne touche pas à sa hauteur. L'effet porte sur tout ce que body peint, donc aussi sur son contour. Les tirets du haut et du bas passent de 80 à 160px, et les vides de 43,3 à 86,7px. L'épaisseur reste de 40px.

L'étirement part du centre de body, à x = 200. Le vide du milieu y reste centré, de x = 156,7 à x = 243,3. Les deux tirets voisins vont de x = -3,3 à x = 156,7, et de x = 243,3 à x = 403,3. Ils dépassent des deux bords du canevas : ce sont les barres. Tous les autres tirets sont hors du canevas.

### 5. Les points font les bouts ronds

Un tiret finit droit. Un point de html se trouve juste là. Son centre est à x = 155, et le tiret s'arrête à x = 156,7, soit 1,7px plus loin. body est peint par-dessus html, le tiret couvre donc une moitié du point. L'autre moitié dépasse, jusqu'à x = 175. Elle a la même couleur et la même hauteur de 40px, et la barre a l'air ronde. C'est pareil aux quatre bouts.

Les deux points du milieu, à y = 150, sont entre les barres. Aucun tiret ne les touche : ce sont les deux disques.

### 6. Le fond va au canevas

html n'a pas de fond. Dans ce cas, celui de body va à tout le canevas, et body ne le peint pas dans sa propre boîte. C'est important ici : la boîte de body passe par-dessus les deux points du milieu. Elle reste vide, et les points se voient.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barres de gauche | 0 à 175 | 55 à 95, 205 à 245 |
| barres de droite | 225 à 400 | 55 à 95, 205 à 245 |
| disques | 135 à 175, 225 à 265 | 130 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite une deuxième déclaration. Avec `outline:dotted 5ch#0B2429` puis `outline-style:dashed` sur body, la même image prend 113 caractères. Avec le contour entier écrit deux fois, elle en prend 118.
- Le repli économise encore une déclaration. Avec `var(--b)` et `--b:dotted` sur `*`, la même image prend 115 caractères.
- Pas besoin d'espace après la parenthèse de `var()`, ni avant le `#`. Avec l'un ou l'autre de ces espaces, la même image prend 112 caractères.
- Sans `--b:dashed` (100 caractères), body prend aussi le repli. Ses points sont étirés en ovales, et 14 860 pixels changent.
- Sans les points, avec `none` comme repli (109 caractères), les barres finissent droit et les disques n'existent plus. 5 101 pixels changent.
- Avec `solid` à la place de `dashed` (110 caractères), les barres traversent le canevas, et 4 823 pixels changent.
- Sans `scale:2 1` (101 caractères), les tirets font 80px de long, et on en voit quatre en haut et quatre en bas. 10 924 pixels changent. Avec `scale:2` (109 caractères), la hauteur double aussi, et 47 554 pixels changent.
- `scale:2 1` est une propriété à part entière. Avec `transform:scale(2,1)`, la même image prend 122 caractères.
- Les -160px règlent les vides. Avec `margin:0-150` (111 caractères aussi), le vide du milieu ne fait que 73,3px de large. Les tirets s'arrêtent à x = 163,3, et leurs angles dépassent des points. Ils commencent aussi 3,3px à l'intérieur du canevas. 864 pixels changent.
- Le fond doit être dans la règle de body. Dans la première règle (111 caractères aussi), html le donne au canevas, et body peint sa propre boîte par-dessus les deux points du milieu. Ils disparaissent, et 2 629 pixels changent.
- `5ch` prend un caractère de moins que `40px`. Avec `40px`, la même image prend 112 caractères.
- Le signe moins sépare deux valeurs sans espace : `0-160`. Avec un espace, la même image prend 112 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 117 caractères.
- La règle de body est imbriquée. Écrite après l'autre, sous la forme `}* *{`, elle donne la même image en 113 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 121 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 536 pixels diffèrent de la cible. Ils sont tous sur les bords des disques et des bouts ronds, à moins de 1px de la courbe. Le reste est identique.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 45 971 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, ils font tous les deux 0px de haut, et 30 154 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
