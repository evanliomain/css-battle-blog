---
title: "La moitié du haut deux fois, celle du bas une fois : un cœur en 164 caractères"
ref: 2025-08-23
permalink: /fr/2025/08/23/la-moitie-du-haut-deux-fois-celle-du-bas-une-fois/
description: "Comment une seule ellipse, découpée par border-image, dessine le cœur de la cible CSS Battle du 23 août 2025, et comment une bordure en pointillés fait ses deux reflets."
target: /assets/targets/2025-08-23.png
target_url: https://cssbattle.dev/play/cOFdYyNGYDjt0EAAiXu6
colors: ["#d2495c", "#fade8b", "#f28997"]
player: selenit
chars: 164
score: 683.8
match: 100
code: |
  .<h6>.<style>&{border-image:radial-gradient(#D2495C 91q,#FADE8B 92q)51%114/37%27%70%/0 0 66q round;*{border-left:dotted 1.68em#F28997;margin:80 250 180;*{margin:7-1
---

La cible du 23 août montre un cœur rouge rosé sur un fond jaune pâle. Deux petits disques roses brillent en haut à droite. Ilya Streltsyn dessine une seule ellipse rouge et la découpe avec `border-image`. Sa moitié basse fait le bas du cœur. Sa moitié haute sert deux fois, une par lobe. Les deux reflets sont deux points d'une même bordure en pointillés, sur deux boîtes dont le texte n'a pas la même taille.

Les **Couleurs pédagogiques** permettent de distinguer les tranches, et la **Vue large** montre la partie de l'image qui dépasse du canevas.

{% include animations/2025-08-23.html lang=page.lang %}

## Le code, aéré

```css
.                                              /* texte de body : fait descendre h6 d'une ligne */
<h6>.                                          /* texte de h6 : lui donne une hauteur */
<style>
& {                                            /* html, 400 × 300px, sans bordure */
  border-image:
    radial-gradient(#D2495C 91q, #FADE8B 92q)  /* une ellipse rouge sur du jaune */
    51% 114                                    /* où l'image est coupée */
    / 37% 27% 70%                              /* les épaisseurs : 107 % en hauteur, donc réduites */
    / 0 0 66q                                  /* l'image dépasse de 62,4px sous html */
    round;                                     /* copies entières : 2 en haut, 1 en bas */
  * {                                          /* body */
    border-left: dotted 1.68em#F28997;         /* body : 26px, h6 : 18px */
    margin: 80 250 180;                        /* plus de largeur, 40px de haut */
    * {                                        /* h6 */
      margin: 7 -1                             /* 7px plus bas, 1px vers la gauche */
```

## Comment ça marche

### 1. Une ellipse, pas un cercle

Le dégradé est rouge jusqu'à `91q`, soit 86px, et jaune à partir de `92q`. Le code ne dit pas `circle`, la forme suit donc les proportions de l'image. Ces longueurs se comptent sur l'axe horizontal.

L'image fait 400px de large. Sa hauteur est celle de html, 300px, plus les `66q` de la troisième partie, 62,4px : 362,4px en tout. L'ellipse fait 2 × 86 = 172px de large, et son rayon vertical est de 86 × 362,4 / 400 = 77,9px. Le bas de l'image est hors du canevas.

html n'a aucune bordure : dans mon Chrome, son style de bordure est `none` et son épaisseur est 0. L'image de bordure est peinte quand même : ses épaisseurs viennent de sa deuxième partie, pas de la bordure.

### 2. Deux rangées de tranches

`51%114` découpe l'image : 51 % depuis le haut, 51 % depuis le bas, et 114px de chaque côté. Au milieu, il reste 400 − 2 × 114 = 172px, exactement la largeur de l'ellipse.

51 %, c'est un peu plus que la moitié. Les deux rangées partagent une bande de 2 %, et chacune contient la partie la plus large de l'ellipse. Entre les deux, il ne reste rien pour les tranches de gauche, de droite et du centre. Il y a donc six morceaux : une tranche en haut, une en bas et quatre coins. Les coins ne contiennent presque que du jaune.

### 3. Des épaisseurs qui font 107 %

`37%27%70%` donne les épaisseurs de la bordure : 37 % en haut, 27 % sur les côtés, 70 % en bas. En hauteur, 37 + 70 = 107 %. Quand les épaisseurs ne tiennent pas, le navigateur les réduit toutes du même facteur. Ici, il les divise par 1,07, y compris celles des côtés.

| | écrit | en px | divisé par 1,07 |
| --- | --- | --- | --- |
| haut | 37 % de 362,4px | 134,1px | 125,3px |
| côtés | 27 % de 400px | 108px | 100,9px |
| bas | 70 % de 362,4px | 253,7px | 237,1px |

Mon Chrome les peint sur des pixels entiers : les côtés font 100px de large, et les deux rangées se rejoignent à y = 125. Ensemble, elles couvrent tout le canevas. C'est de là que vient le fond jaune.

### 4. Deux lobes, un seul bas

`round` remplit un côté avec des copies entières de sa tranche, et change leur taille pour qu'elles tombent juste. Il reste 200px entre les coins.

- En haut, la tranche passe de 184,8 à 125px de haut. En proportion, elle ferait 116,3px de large. 200 / 116,3 = 1,72, arrondi à 2 : deux copies, de 100px chacune. Ce sont les deux lobes.
- En bas, elle passe de 184,8 à 237px de haut, elle ferait donc 220,6px de large. 200 / 220,6 = 0,91, arrondi à 1 : une seule copie, resserrée à 200px.

### 5. Deux points pour une bordure

`*{…}`, à l'intérieur de `&{…}`, vise body et h6. Les deux reçoivent une bordure gauche en pointillés de `1.68em`. Un em, c'est la taille du texte de chaque boîte :

| | texte | 1.68em | bordure | disque sur la cible |
| --- | --- | --- | --- | --- |
| body | 16px | 26,88px | 26px | x 250 à 276, y 80 à 106 |
| h6 | 10,72px | 18,01px | 18px | x 275 à 293, y 105 à 123 |

Le navigateur arrondit les épaisseurs de bordure au pixel inférieur. h6, le plus petit des titres, apporte son petit texte sans rien écrire de plus.

Avec 250px de marge de chaque côté, body n'a plus de largeur : il ne reste que sa bordure. La page n'a pas de doctype, elle est donc en mode quirks, et body prend la hauteur que ses marges lui laissent : 300 − 80 − 180 = 40px. Mon Chrome y dessine un seul point, en haut.

### 6. Deux points tapés au clavier

Le premier point tapé est une ligne de texte dans body. Elle fait 18px de haut, et h6 vient en dessous. Avec les 7px de sa marge, h6 commence à 80 + 18 + 7 = 105px. Le -1px le fait passer de x = 276 à x = 275.

Le second est dans h6. Il lui donne une hauteur de 13px. Le point de la bordure est plus large que ça, mais il est quand même dessiné en disque entier, de 18px de haut.

Sur la cible, le cœur va de x = 100 à x = 300, et de y = 70 à y = 230.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les 107 % font gagner des caractères. Les épaisseurs que Chrome peint, écrites directement, sont `125px 25%237px` : la même image prend 169 caractères. Avec `35%25%65%`, qui fait 100 % (164 caractères aussi), le cœur est 1px plus bas, et 1 193 pixels changent.
- `51%` est aussi long que `50%`, mais il donne un cœur plus haut. Avec `50%`, le rouge plein va de y = 71 à y = 227 au lieu de 70 à 230, et 1 622 pixels changent.
- Sans `round` (158 caractères), la tranche du haut est étirée une seule fois sur 200px. Le cœur n'a plus qu'un lobe, et 2 565 pixels changent.
- Sans `/0 0 66q` (155 caractères), l'image ne fait que 300px de haut. Le cœur est plus aplati et placé plus haut, et 10 377 pixels changent.
- Le jaune n'a pas besoin de `background` : c'est la fin du dégradé.
- Une bordure pour deux boîtes : avec `26px` pour body et un `border-width:18px` pour h6, la même image prend 180 caractères.
- h6 est là pour son petit texte. Avec `<p>`, plus court d'un caractère, et `font:.67em a` pour retrouver la taille, le code prend 176 caractères. 8 pixels changent, tous sur le second point tapé, qui n'est plus en gras.
- `1.68em` a besoin de ses deux décimales. Avec `1.7em` (163 caractères), la bordure de body passe à 27px, et 252 pixels changent.
- Sans le premier point tapé (163 caractères), h6 remonte à y = 80, et 567 pixels changent. Sans le second (163 caractères), h6 n'a plus de hauteur, le petit disque disparaît, et 284 pixels changent.
- La troisième valeur de `margin:80 250 180` garde body court. Sans elle (160 caractères), body fait 140px de haut et montre trois points. 1 199 pixels changent.
- Pas d'espace dans `margin:7-1` : le signe moins suffit à séparer les deux valeurs. Avec un espace, la même image prend 165 caractères. Un espace avant le `#` de la bordure coûte autant.
- Les règles sont imbriquées. Écrites côte à côte, avec `&{`, `& *{` et `& * *{`, la même image prend 170 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 175 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 175 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 926 pixels diffèrent de la cible. 910 d'entre eux sont sur les bords du cœur et des deux disques, à 1px au plus. Les 16 autres sont les deux points tapés : ils forment deux minuscules marques noires, à droite de chaque reflet. La cible ne les a pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 81 817 pixels changent. Ajouter `px` ne suffit pas : body fait alors 38px de haut au lieu de 40, html 298px au lieu de 300, et 1 052 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
