---
title: "Deux intérieurs, deux vides : quatre équerres emboîtées en 82 caractères"
ref: 2024-12-17
permalink: /fr/2024/12/17/deux-interieurs-deux-vides/
description: "Comment un seul contour double, donné à html, à body et à une image vide, laisse apparaître les quatre équerres blanches de la cible CSS Battle du 17 décembre 2024."
target: /assets/targets/2024-12-17.png
target_url: https://cssbattle.dev/play/U4VF4JxYrkQSFIEv8Kod
colors: ["#588a95", "#ffffff"]
player: h_blierzt
chars: 82
score: 783.08
match: 100
code: |
  <img><stylE>*{margin:60 110;outline:double 51ch#588A95;*{margin:96 0-6 96;font:3q'
---

La cible du 17 décembre montre quatre équerres blanches sur un fond bleu-vert. Elles sont emboîtées, et s'ouvrent toutes vers le bas à droite. La dernière est si petite qu'elle ressemble à un carré avec un coin en moins. H_Bliertz ne peint jamais de blanc. html, body et une image vide reçoivent le même contour `double` bleu-vert, et le blanc est ce que ces contours laissent : l'intérieur de html, un vide, l'intérieur de body, un autre vide.

Les **Couleurs pédagogiques** permettent de distinguer les trois contours, et la **Vue large** montre ce que html cache.

{% include animations/2024-12-17.html lang=page.lang %}

## Le code, aéré

```css
<img>                             /* sans source : 0 × 0px */
<stylE>
* {                               /* html, body et img */
  margin: 60 110;                 /* html : un carré de 180px */
  outline: double 51ch #588A95;   /* html : 408px, body et img : 72px */
  * {                             /* seulement body et img */
    margin: 96 0 -6 96;           /* 96px plus bas, 96px plus à droite */
    font: 3q '                    /* un texte minuscule, donc un ch minuscule */
```

## Comment ça marche

### 1. Trois boîtes en diagonale

Le navigateur ajoute html, head et body autour de l'image. head et style ne sont pas affichés, il reste donc trois boîtes : html, body et img.

Le premier `*` les vise toutes. Le second est dans le premier, il ne vise donc que ce qui est dans un autre élément : body et img, mais pas html.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité y compte en pixels, et html et body y remplissent la hauteur qu'on leur donne.

- html : 400 − 2 × 110 = 180px de large, 300 − 2 × 60 = 180px de haut.
- body : il commence 96px plus bas et 96px plus à droite que html. Il fait 180 − 96 = 84px de large, et 180 − 96 + 6 = 90px de haut.
- img : encore 96px plus bas et 96px plus à droite. L'image n'a pas de source, ce n'est donc qu'un point.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 110 à 290 | 60 à 240 | 180 × 180px |
| body | 206 à 290 | 156 à 246 | 84 × 90px |
| img | 302 | 252 | 0 × 0px |

### 2. Une longueur, deux épaisseurs

Un `ch` est la largeur d'un 0 dans la police de l'élément. Le même `51ch` dépend donc de la taille du texte.

| | texte | contour | chaque trait |
| --- | --- | --- | --- |
| html | 16px | 408px | 136px |
| body et img | 2,83px | 72px | 24px |

html garde la police par défaut, où un 0 fait 8px de large : 51 × 8 = 408px. body et img ont `font:3q'`. Un `q` est un quart de millimètre, le texte fait donc 2,83px de haut. Là, 51 zéros prennent un peu plus de 72px, et mon Chrome arrondit le contour à 72px.

`double` coupe un contour en trois : un trait, un vide, un trait. 408px et 72px se divisent tous les deux par trois.

### 3. html cache tout autour du carré

Le trait intérieur de html fait 136px d'épaisseur, et il commence au bord de la boîte. Le canevas dépasse du carré de 110px au plus, ce trait le couvre donc entièrement. Le vide et le trait extérieur tombent hors du canevas.

Il reste l'intérieur de html, un carré de 180px. Aucun fond n'est défini, il est donc blanc, comme le canevas.

Ce trait cache aussi les autres contours. Quand je donne une couleur différente à chaque contour, celui de html est toujours au-dessus. body et img dépassent à droite et en bas, mais rien ne s'en voit.

### 4. body dessine deux équerres

Le contour de body dépasse de 72px au-dessus et à gauche de sa boîte. Le long du bas de html, en partant de son bord gauche :

- de x = 110 à 134, rien : c'est l'intérieur de html, la première équerre blanche ;
- de 134 à 158, le trait extérieur, bleu-vert ;
- de 158 à 182, le vide. Il est transparent, on voit donc le canevas blanc : deuxième équerre ;
- de 182 à 206, le trait intérieur, bleu-vert.

Le long du bord droit de html, les mêmes étapes descendent à partir de y = 60. Les côtés droit et bas de ce contour sont sous celui de html. C'est pourquoi on ne voit que des équerres, et pas des cadres entiers.

### 5. L'image recommence la même chose

Le contour de img est le même, 96px plus loin. 96px, c'est deux blancs et deux bleu-vert de 24px : le motif continue donc sans rupture.

- De x = 206 à 230, l'intérieur de body : troisième équerre ;
- de 230 à 254, le trait extérieur de img ;
- de 254 à 278, son vide : quatrième équerre ;
- à partir de 278, son trait intérieur.

Ce trait intérieur entoure un point, il fait donc un carré plein de 48px, de (278 ; 228) à (326 ; 276). Seuls ses 12 premiers pixels sont dans le carré de html. C'est le coin qui manque à la dernière équerre.

Sur la cible, je mesure :

| | x | y | ce que c'est |
| --- | --- | --- | --- |
| équerre 1 | 110 à 290 | 60 à 240 | intérieur de html |
| équerre 2 | 158 à 290 | 108 à 240 | vide de body |
| équerre 3 | 206 à 290 | 156 à 240 | intérieur de body |
| équerre 4 | 254 à 290 | 204 à 240 | vide de img |

Elles font toutes 24px d'épaisseur.

### 6. Pourquoi -6 ?

L'image est posée sur une ligne de texte, et ses marges comptent dans la hauteur de cette ligne. Avec `0` au lieu de `-6`, la ligne a besoin de 96px, et body ne peut pas être plus petit. html doit alors contenir 96 + 96 = 192px : il est trop haut de 12px, et le blanc descend jusqu'à y = 252.

Avec `-6`, la ligne n'a besoin que de 90px, body fait 90px de haut, et html revient à 96 + 90 − 6 = 180px. Avec `-5`, il est encore trop haut de 2px. Avec `-7` ou `-9`, l'image est la même qu'avec `-6`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change par rapport à mon rendu du code officiel.

- Le contour est écrit une fois et reçoit deux épaisseurs, grâce à `ch`. Avec `9in` pour html et `outline-width:72px` pour les deux autres, et sans `font`, la même image prend 91 caractères.
- `51` n'a pas de marge d'erreur. Avec `50ch` (82 caractères aussi), body et img reçoivent 70px, et 1 428 pixels changent. Avec `52ch`, ils reçoivent 73px, et 772 pixels changent.
- `font:3q'` finit par une apostrophe jamais refermée. `font` a besoin d'un nom de police, et une chaîne vide suffit : la fin du code la ferme. Sans l'apostrophe (81 caractères), la déclaration n'est pas valide, tous les contours font 408px, et le canevas est tout bleu-vert. Avec une lettre comme nom, `font:3q a`, la même image prend 83 caractères. Avec `font-size:3q`, elle en prend 86.
- L'unité `q` est nécessaire. Avec `3px'` (83 caractères), le texte est un peu plus grand, et 3 028 pixels changent.
- `double` donne deux équerres par contour. Avec `solid` (81 caractères), les vides sont remplis. Les équerres 2 et 4 disparaissent, et 6 912 pixels changent.
- `<img>` est plus long que `<p>`, mais sa marge du haut tient. Avec `<p>` (80 caractères), les marges de body et de p fusionnent : p n'est plus sous le haut de body, et 11 448 pixels changent. Avec `<a>` (80 caractères), la marge du haut ne déplace pas du tout la boîte, et 8 280 pixels changent.
- Un contour ne prend pas de place, les marges donnent donc directement la position des boîtes. Avec une bordure, les marges doivent retirer son épaisseur : `<p><stylE>*{margin:-348-298;border:double 51ch#588A95;*{margin:24-72-78 24;font:3q'` donne la même image en 83 caractères.
- `0-6` se passe d'espace : le signe moins suffit pour commencer un nouveau nombre.
- Le `*` imbriqué est plus court qu'une seconde règle. Avec `}* *{`, la même image prend 84 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 92 caractères.
- Pas d'espace avant le `#`. Avec un espace, la même image prend 83 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 93 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible, au pixel près. La page ne défile pas.

La police par défaut compte, puisque le `ch` en dépend. La mienne est Times. Avec Arial partout, les contours font 453px et 80px, et 6 052 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 56 464 pixels changent. Avec `px` en plus, html fait 181px de haut, et 96 pixels changent encore, tous sur la rangée sous le carré. Avec aussi une hauteur de ligne de 0, `font:3q/0'`, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
