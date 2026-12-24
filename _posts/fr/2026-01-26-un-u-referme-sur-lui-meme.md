---
title: "Un U refermé sur lui-même : un trident et deux barres en 121 caractères"
ref: 2026-01-26
permalink: /fr/2026/01/26/un-u-referme-sur-lui-meme/
description: "Comment une seule bordure sans haut dessine un trident et deux barres dans la cible CSS Battle du 26 janvier 2026."
target: /assets/targets/2026-01-26.png
target_url: https://cssbattle.dev/play/JgRWl8HW7JykAFby14ha
colors: ["#e3ddd2", "#5370d9"]
player: jrojko
chars: 121
score: 726.24
match: 100
code: |
  <img><img><style>*{margin:50 120;background:#A975;border:solid 32q#5370D9;border-top:0;*{margin:0 20;*{margin:0-420 0 100
---

La cible du 26 janvier montre un trident bleu sur un fond beige : trois dents posées sur une base, celle du milieu deux fois plus large, avec une petite barre de chaque côté, en haut. Juraj Rojko le dessine avec une seule bordure pour quatre boîtes. Cette bordure n'a pas de haut, elle fait donc un U. Sur html, le U est ouvert. Sur body et sur deux images vides, il n'a pas de place à l'intérieur : il devient un bloc plein.

Avec les **Couleurs pédagogiques**, html, body et les deux images ont chacun leur couleur. La **Vue large** montre où part la ligne des images, à gauche du canevas.

{% include animations/2026-01-26.html lang=page.lang %}

## Le code, aéré

```css
<img><img>
<style>
* {                              /* tout */
  margin: 50 120;                /* html garde celle-ci */
  background: #A975;             /* un brun à un tiers */
  border: solid 32q #5370D9;     /* 30px au final */
  border-top: 0;                 /* un U */
  * {                            /* tout sauf html */
    margin: 0 20;                /* body garde celle-ci */
    * {                          /* le contenu de body */
      margin: 0 -420 0 100;      /* place les deux images */
```

## Comment ça marche

### 1. Trois étoiles imbriquées

La page contient html, body, les deux images et `<style>`, qui est dans body et ne s'affiche pas.

- `*` désigne tout. Le fond et la bordure ne sont écrits qu'ici, toutes les boîtes les reçoivent donc.
- Le deuxième `*` désigne ce qui est dans un autre élément : tout sauf html.
- Le troisième `*` est un niveau plus bas : les images, et `<style>`.

Chaque niveau ne change que la marge. Les trois sélecteurs ont le même poids, c'est donc la dernière règle qui gagne : html garde `50 120`, body garde `0 20`, et les images gardent `0-420 0 100`.

### 2. html, le U ouvert

Les marges de 120px sur les côtés laissent 400 - 240 = 160px. Il n'y a pas de doctype, html remplit donc aussi la hauteur de la fenêtre, moins ses marges : 300 - 100 = 200px. La boîte va de (120 ; 50) à (280 ; 250).

La bordure fait `32q`, soit 30,24px, que mon Chrome arrondit à 30px, vers le bas. `border-top:0` enlève ensuite celle du haut. Il reste trois côtés : deux colonnes fines et une base. À l'intérieur, il y a 100 × 170px de place.

### 3. body, le U refermé

Sans doctype, body remplit lui aussi la hauteur de html : 170px. En largeur, ses marges de 20px laissent 100 - 40 = 60px, et ses deux bordures de côté prennent 30px chacune. Le contenu fait 0px de large.

Les deux côtés du U se touchent, et body est un bloc plein de 60 × 170px, de x = 170 à 230. C'est la dent du milieu. Il reste un vide de 20px de chaque côté : c'est la marge de body.

Le bas de body touche la base de html, à y = 220. Les deux boîtes ont l'air d'une seule forme.

### 4. Une image est un U sans rien dedans

Les images n'ont pas de fichier, et leur contenu fait 0 × 0px. Il ne reste que la bordure : 30 + 30 = 60px de large, et 30px de haut. C'est encore un bloc plein.

Elles sont posées sur la ligne de base du texte, à y = 80. Leur haut est à y = 50, au niveau de body et de html.

### 5. Une marge, deux places

`0-420 0 100` donne quatre valeurs : 0 en haut, -420px à droite, 0 en bas, 100px à gauche. Les deux images l'ont.

Le contenu de body fait 0px de large, la ligne part donc de x = 200, le centre du canevas.

- La première image est poussée de 100px vers la droite. Elle va de x = 300 à 360.
- Sa marge de droite ramène la ligne de 420px en arrière, à x = -60.
- La seconde est aussi poussée de 100px vers la droite. Elle va de x = 40 à 100.

La première image est donc la barre de droite, et la seconde est celle de gauche. Chaque image déplace la ligne de 100 + 60 - 420 = -260px, et c'est la distance entre les deux barres.

### 6. Un fond transparent

`#A975` a quatre chiffres, et le dernier est l'opacité. C'est l'écriture courte de `#AA997755` : un brun à 33,3 %.

Le fond de html passe sur tout le canevas. Sur le blanc de la page, le brun donne un beige : `#e3ddd2`, le même sur les 91 200 pixels autour du bleu.

body et les images ont aussi ce fond, par-dessus le premier. Il ferait un beige plus foncé. Mais ces boîtes ne sont faites que de bordures, et le bleu est opaque : il cache tout. J'ai vérifié en donnant un fond rouge à body et aux images : aucun pixel ne change.

### 7. Sur la cible

Tous les bords tombent sur des pixels entiers.

| Forme | Position | Taille |
| --- | --- | --- |
| Barre de gauche | (40 ; 50) | 60 × 30px |
| Dent de gauche | (120 ; 50) | 30 × 170px |
| Dent du milieu | (170 ; 50) | 60 × 170px |
| Dent de droite | (250 ; 50) | 30 × 170px |
| Barre de droite | (300 ; 50) | 60 × 30px |
| Base | (120 ; 220) | 160 × 30px |

Les boîtes se touchent au plus, elles ne se recouvrent jamais. L'ordre de peinture ne compte donc pas ici.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change autant.

- `border-top:0` coûte 13 caractères avec son point-virgule. Sans lui (108 caractères), html reçoit un couvercle, body commence 30px plus bas, les images deviennent des carrés de 60px, et 12 000 pixels changent.
- Il doit venir après `border`, qui règle les quatre côtés. Placé avant, avec `border-top:0;border:solid 32q#5370D9` (121 caractères aussi), le couvercle revient, et autant de pixels changent.
- Les trois côtés peuvent s'écrire autrement. Avec `border:solid#5370D9;border-width:0 32q 32q`, la même image prend 127 caractères.
- `32q` est arrondi à 30px, vers le bas. Avec `30px`, la même image prend 122 caractères. `31q` est arrondi à 29px : une fente de 4px s'ouvre au milieu de body, et 1 872 pixels changent. Dans cette fente, je vois le beige plus foncé de body, `#d0c6b4`.
- La couleur transparente est plus courte. Avec `#E3DCD1`, la couleur de la cible, la même image prend 123 caractères.
- Les `*` imbriqués sont plus courts que des noms. Avec `body` pour le deuxième, la même image prend 124 caractères. Avec `img` pour le troisième, elle en prend 123.
- L'imbrication évite les accolades fermantes. Avec trois règles séparées, `*{…}body{margin:0 20}img{margin:0-420 0 100`, la même image prend 126 caractères.
- Le signe moins sépare les valeurs. Avec un espace, `0 -420`, la même image prend 122 caractères.
- La seconde image coûte 5 caractères. Sans elle (116 caractères), la barre de gauche manque, et 1 800 pixels changent.
- La page n'a pas de doctype, les longueurs peuvent donc se passer d'unité. Avec `px` sur les cinq valeurs qui en ont besoin, la même image prend 131 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>`, la même image prend 132 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords sont exactement à leur place. Seul le beige n'est pas tout à fait le même : `#e3ddd2` dans mon rendu, `#e3dcd1` dans la cible. C'est un niveau de vert et un niveau de bleu, trop peu pour que cela se voie.

Avec un doctype, les longueurs sans unité sont ignorées. Même en ajoutant `px`, html et body ne remplissent plus la hauteur : html fait 94px de haut au lieu de 200, et les dents sont bien plus courtes. Le juge de CSS Battle donne 100 % au code officiel.
