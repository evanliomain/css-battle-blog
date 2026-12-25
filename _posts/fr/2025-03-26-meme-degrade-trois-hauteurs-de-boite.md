---
title: "Même dégradé, trois hauteurs de boîte : un dôme à encoche en 136 caractères"
ref: 2025-03-26
permalink: /fr/2025/03/26/meme-degrade-trois-hauteurs-de-boite/
description: "Comment un seul dégradé radial, sur html, body et un img vide de hauteurs différentes, dessine le dôme à encoche de la cible CSS Battle du 26 mars 2025."
target: /assets/targets/2025-03-26.png
target_url: https://cssbattle.dev/play/AItSgneucDUxqPuTAZk1
colors: ["#dab897", "#2d3464"]
player: copper_forest
chars: 136
score: 709.43
match: 100
code: |
  <img><style>*{background:radial-gradient(1q at 50%107.7%,#DAB897 106q,#2D3464)0-128q;*{margin:120 185 90;*{margin:141-35 0;padding:20 50
---

La cible du 26 mars montre un dôme beige sur un fond bleu nuit. Le dôme est coupé à plat en bas et repose sur un pied plus étroit. Une encoche bleue le fend au milieu, et un petit rectangle vertical flotte au-dessus. Copper Forest donne le même fond à html, à body et à un img vide. Le centre du dégradé dépend de la hauteur de la boîte, chaque boîte montre donc autre chose.

La **Vue large** montre les tuiles du fond qui dépassent du canevas, et les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2025-03-26.html lang=page.lang %}

## Le code, aéré

```css
<img>                          /* body > img, sans image */
<style>
* {                            /* html, body et img */
  background:
    radial-gradient(
      1q at 50%107.7%,         /* centre sous le bas de la boîte */
      #DAB897 106q,            /* disque beige, rayon de 100,2px */
      #2D3464                  /* bleu nuit autour */
    )
    0-128q;                    /* la tuile monte de 120,9px */
  * {                          /* body et img */
    margin: 120 185 90;        /* body : 30px de large */
    * {                        /* img */
      margin: 141-35 0;
      padding: 20 50           /* 100 × 40px */
```

## Comment ça marche

### 1. Trois boîtes, trois hauteurs

Le navigateur ajoute html, head et body. La balise `<img>` ouvre body, et la balise `<style>` vient après, dans body elle aussi. head et style ne sont pas affichés. Il reste trois boîtes.

Les règles sont imbriquées, et chaque niveau descend d'un cran. Le premier `*` vise tout. `* *` laisse html de côté. `* * *` laisse de côté html, head et body. La dernière marge écrite gagne, img garde donc la sienne.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge ou un padding sans unité est en pixels.

- img n'a pas de `src`. C'est une boîte en ligne, avec un contenu vide de 0 × 0px. Son padding lui donne 100 × 40px. Avec les marges de -35px, il n'occupe que 100 − 70 = 30px sur la ligne, la largeur de body.
- body fait 400 − 2 × 185 = 30px de large. Sa hauteur vient de img : 141px de marge et 40px de boîte, donc 181px.
- html prend la hauteur de body et de ses marges : 120 + 181 + 90 = 391px. C'est 91px de plus que le canevas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 391 | 400 × 391px |
| body | 185 à 215 | 120 à 301 | 30 × 181px |
| img | 150 à 250 | 261 à 301 | 100 × 40px |

### 2. Un disque net

`1q` est un quart de millimètre, soit 0,945px. C'est le rayon du dégradé, mais le beige continue jusqu'à `106q`, soit 100,2px, bien plus loin. Le bleu n'a pas de position. Par défaut, il serait à la fin du dégradé, à 1q. Un arrêt ne peut pas venir avant le précédent, il passe donc à 106q lui aussi. Les deux couleurs changent au même endroit : le bord est net.

Le centre est à 50 % de la largeur et à `107.7%` de la hauteur. Le rayon ne change jamais, mais le centre bouge avec la hauteur de la boîte.

### 3. html : un dôme coupé à plat

La tuile du fond est aussi grande que html, 400 × 391px. Le centre du disque est à 107,7 % de 391px, donc à y = 421,1, sous le bas de la tuile. Seul le haut du disque est dans la tuile.

`0-128q` fait ensuite monter la tuile de 120,9px :

- le centre passe à y = 300,2 ;
- la tuile finit à y = 391 − 120,9 = 270,1, et c'est la coupe à plat du dôme ;
- dessous, le fond se répète. Le disque de la tuile suivante est bien plus bas, cette partie est donc bleue.

### 4. body : un rectangle et une encoche

Dans body, la tuile fait 30 × 181px. Le centre est à 107,7 % de 181px, soit 194,9px sous le haut de la tuile. La tuile monte aussi de 120,9px, et finit à y = 120 + 181 − 120,9 = 180,1.

- De y = 120 à y = 180,1, body ne montre que l'intérieur du disque. Il fait 30px de large, tout en beige : c'est le petit rectangle.
- À partir de y = 180,1, la tuile suivante commence. Son disque ne débute qu'à y = 274,8. Jusque-là, body est bleu, et il est peint par-dessus le dôme : c'est l'encoche.

### 5. img : un pied tout beige

Dans img, une tuile ne fait que 40px de haut. Le centre du disque est à 43,1px sous le haut de la tuile. Les coins les plus éloignés sont à 66px, et le rayon fait 100,2px. Le disque couvre toute la tuile, et chacune de ses copies : img est entièrement beige.

img est peint en dernier. Il ferme l'encoche à y = 261. Il fait aussi le pied, sous la coupe du dôme, jusqu'en bas du canevas.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| rectangle | 185 à 215 | 120 à 180 |
| dôme, sur un cercle de centre (200 ; 300) et de 100px de rayon | 104 à 295 | 200 à 270 |
| encoche | 185 à 215 | jusqu'à 261 |
| pied | 150 à 250 | 270 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul fond sert à trois boîtes, et le code ne dit jamais quelle couleur va où. Ce sont les hauteurs qui décident.
- Les règles sont imbriquées. Avec `body{` et `img{` écrits côte à côte après la première règle, la même image prend 141 caractères. Avec `img{` imbriqué dans le premier `*`, elle en prend 138.
- `<img>` est en ligne, sa marge du haut reste donc dans body et le rend plus haut. Avec `<p>` à la place (134 caractères), la marge sort par le haut de body, qui commence à y = 141 et ne fait que 69px de haut. 21 638 pixels changent.
- Le padding donne sa taille à img. Avec `width:100;height:40` (142 caractères), Chrome dessine aussi le cadre gris d'une image manquante, et 176 pixels changent.
- La marge du bas de body fixe l'endroit où le dôme est coupé. Avec `120 185` (133 caractères), html fait 421px de haut, le dôme descend jusqu'en bas du canevas, et 7 150 pixels changent.
- `107.7%` a besoin de sa décimale. Avec `108%` (134 caractères), le dôme est 1,2px plus bas et 352 pixels changent. Avec `107%` (134 caractères), il est 2,7px plus haut et 604 pixels changent.
- La tuile doit bouger. Sans `0-128q` (130 caractères), le dôme reste sous le canevas, et 10 398 pixels changent.
- Les copies servent aussi. Avec `no-repeat` (146 caractères), le canevas est blanc sous le dôme, l'encoche disparaît, et 14 010 pixels changent.
- Un rayon de `1q` est le plus court chemin vers un cercle. Avec `circle at` et un `0` après le bleu, la même image prend 142 caractères.
- Le bleu n'a pas de position. Avec un `0`, la même image prend 138 caractères.
- Des unités courtes : `1px` à la place de `1q` donne la même image en 137 caractères. Avec `100px` à la place de `106q` (137 caractères), 88 pixels changent. Avec `-121px` à la place de `-128q` (137 caractères), 280 pixels changent.
- Pas d'espace après un `%`, après la `)` ni avant un signe moins. Avec `50% 107.7%`, `) 0 -128q` et `141 -35`, la même image prend 140 caractères.
- Avec `px` sur les marges et le padding, la même image prend 151 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 147 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 358 pixels diffèrent de la cible :

- 120 sont sur deux lignes. Les tuiles finissent à y = 180,06 et y = 270,06, et non à 180 et 270 : les lignes juste en dessous sont très légèrement teintées. Cela fait 30 pixels sous le rectangle et 90 de part et d'autre du pied ;
- 238 sont sur le bord du dôme, à moins de 1px du cercle.

La page fait 391px de haut, elle peut donc défiler. Je l'ai rendue avec les barres de défilement masquées. Avec une barre visible de 15px de large, body ne fait plus que 15px de large, et 7 514 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 46 198 pixels changent. Ajouter `px` ne suffit pas : body fait 4px de haut en plus, le dôme est 4px plus bas, et 1 452 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
