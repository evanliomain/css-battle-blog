---
title: "Les ombres s'arrêtent où body commence : une grenouille endormie en 226 caractères"
ref: 2025-07-22
permalink: /fr/2025/07/22/les-ombres-s-arretent-ou-body-commence/
description: "Comment trois ombres de body et deux images vides dessinent la grenouille de la cible CSS Battle du 22 juillet 2025."
target: /assets/targets/2025-07-22.png
target_url: https://cssbattle.dev/play/Fd3vvZivSEbFOZFxa2bk
colors: ["#eeeeee", "#246541", "#439f6c", "#000000"]
player: jrojko
chars: 226
score: 646.41
match: 100
code: |
  <img><img><style>*{margin:120 60-80;*{color:439F6C;box-shadow:0-50vw 0-32q#246541,0-5ch 0-15q#eee,0-5ch;background:radial-gradient(1q at top,#000 10px,#eee);*{margin:-195-259 0 1;padding:8 87;border:solid 18q;clip-path:circle(
---

La cible du 22 juillet montre une grenouille sur un fond gris clair : un bloc vert foncé, deux yeux ronds mi-clos en haut, et deux pattes vert clair en équerre en bas. Juraj Rojko dessine le bloc et les pattes avec trois ombres de body. La boîte de body ne se voit pas, mais aucune ombre n'est peinte dessous, et c'est ce qui coupe les pattes. Deux images vides font les yeux.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres et les deux images, et la **Vue large** montre body, qui dépasse en bas du canevas.

{% include animations/2025-07-22.html lang=page.lang %}

## Le code, aéré

```css
<img><img>                          /* deux images vides : les yeux */
<style>
* {
  margin: 120 60-80;                /* html : 280 × 260px */
  * {                               /* body, et les images */
    color: 439F6C;                  /* vert clair, sans # */
    box-shadow:
      0-50vw 0-32q#246541,          /* au-dessus : le bloc vert foncé */
      0-5ch 0-15q#eee,              /* dessous : gris, creuse les pattes */
      0-5ch;                        /* tout en bas : vert clair, les pattes */
    background:
      radial-gradient(1q at top,#000 10px,#eee);  /* un demi-disque noir sur du gris */
    * {                             /* les images seulement */
      margin: -195-259 0 1;         /* 195px plus haut, la deuxième 50px à gauche */
      padding: 8 87;
      border: solid 18q;            /* 17px, vert clair : les paupières */
      clip-path: circle(            /* le plus grand cercle centré : 50px de large */
```

## Comment ça marche

### 1. La même marge, deux fois

`*` vise html, body et les images. Le `*{…}` placé dedans vise body et les images, et le troisième niveau seulement les images. html et body partagent donc `margin:120 60-80`.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html et body remplissent la hauteur, moins leurs marges. Une marge négative ajoute de la hauteur :

- html : 300 − 120 + 80 = 260px ;
- body : 260 − 120 + 80 = 220px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 60 à 340 | 120 à 380 | 280 × 260px |
| body | 120 à 280 | 240 à 460 | 160 × 220px |
| première image | 121 à 329 | 45 à 95 | 208 × 50px |
| deuxième image | 71 à 279 | 45 à 95 | 208 × 50px |

### 2. Trois ombres de body

La première ombre d'une liste est peinte au-dessus, la dernière tout en bas. `5ch` fait 40px dans mon Chrome, et `50vw` fait 200px. La quatrième longueur, négative, rétrécit l'ombre de chaque côté : 1Q fait 0,945px, donc `-32q` retire 30,24px et `-15q` retire 14,17px.

| ombre | couleur | x | y |
| --- | --- | --- | --- |
| première | vert foncé | 150,24 à 249,76 | 70,24 à 229,76 |
| deuxième | gris | 134,17 à 265,83 | 214,17 à 405,83 |
| troisième | vert clair | 120 à 280 | 200 à 420 |

Une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. body commence à y = 240, la deuxième et la troisième ombre s'arrêtent donc là. De la troisième, il reste une bande de 40px. La deuxième en couvre le milieu avec la couleur du canevas : il reste une barre en haut et une patte de chaque côté. Le bloc vert foncé cache ensuite le milieu de la barre.

### 3. Le fond quitte body

html n'a pas de fond, celui de body passe donc à tout le canevas. C'est pour cela que body est transparent.

Le dégradé a un rayon de `1q`, mais sa première couleur s'arrête à `10px`. La deuxième ne peut pas venir avant la première, le passage est donc net : un disque noir de 10px de rayon, avec du gris autour. Avec `at top`, son centre est sur le bord haut de la boîte, et seule la moitié basse est visible.

Sur le canevas, le dégradé se cale sur la boîte de html. Son demi-disque va de x = 190 à 210 et de y = 120 à 130, juste derrière le bloc vert foncé.

### 4. Deux images, l'une sur l'autre

Une image sans source n'a pas de contenu ici. Ce sont son padding et sa bordure qui lui donnent une taille : 2 × 87 + 2 × 17 = 208px de large, 2 × 8 + 2 × 17 = 50px de haut. `18q` fait 17,01px, et Chrome arrondit à 17px.

Le fond est le même que celui de body, mais il commence à l'intérieur de la bordure : une bande grise de 16px de haut, avec un demi-disque noir accroché à son bord haut. La bordure prend la couleur du texte, le vert clair. Elle fait les deux paupières.

La marge haute de -195px fait passer les images de y = 240 à y = 45. La marge droite de -259px règle l'écart entre les deux : 1 + 208 − 259 = -50px. La deuxième image commence 50px à gauche de la première.

### 5. Un cercle sans rien dedans

`clip-path:circle(` n'a ni rayon ni position. Par défaut, le cercle est au centre de la boîte, bordure comprise, et il touche les côtés les plus proches. Ici, ce sont le haut et le bas : un rayon de 50 / 2 = 25px.

Il reste deux disques, centrés à x = 225 et x = 175. Les côtés des images disparaissent, et leurs ombres aussi : elles ont les trois mêmes que body.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bloc vert foncé | 150 à 250 | 70 à 230 |
| yeux | 150 à 200, 200 à 250 | 45 à 95 |
| bande grise des yeux | 150 à 250 | 62 à 78 |
| pupilles | 165 à 185, 215 à 235 | 62 à 72 |
| pattes, extérieur | 120 à 280 | 200 à 240 |
| pattes, intérieur | 134 à 266 | 214 à 240 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le vert clair est écrit une seule fois, dans `color`. La troisième ombre et la bordure des images le prennent toutes seules. Écrite aux deux endroits à la place, la couleur donne la même image en 227 caractères.
- `color:439F6C` n'a pas de `#` : le mode quirks l'accepte. Avec le `#`, la même image prend 227 caractères.
- Le vert clair de l'image cible est `#439e6b`, mais `color:439E6B` ne marche pas sans le `#` : `439E6` est lu comme un nombre, 439 suivi de six zéros. La couleur est ignorée et le vert clair devient noir : 4 152 pixels changent.
- Un seul fond pour le canevas et les yeux. Avec `background:#eee` sur body et le dégradé sur les images, la même image prend 242 caractères.
- La marge de html place aussi le demi-disque caché. Avec toutes les marges sur body, `*>*{margin:60%120-160` (227 caractères), body a la même boîte, mais le demi-disque apparaît en haut du canevas : 158 pixels changent.
- La troisième valeur, `-80`, donne sa hauteur à body. Sans elle (223 caractères), body a une hauteur de 0, les trois ombres disparaissent, et 15 802 pixels changent.
- Les images font 208px de large, mais on n'en voit que 50px. Avec `padding:8 25`, elles font 84px de large et il leur faut `margin:-195-197 0 63` : la même image prend 227 caractères.
- Sans les -259px, avec `margin:-195 0 0 1` (224 caractères), les deux images tombent au même endroit. L'œil gauche manque, et 1 940 pixels changent.
- Avec son rayon écrit, `circle(25px`, la même image prend 230 caractères. Sans le `clip-path` (208 caractères), les images se voient en entier, avec leurs ombres, et 13 670 pixels changent.
- L'ordre des ombres compte. Avec la grise en premier (226 caractères aussi), elle cache le bas du bloc vert foncé, et 1 600 pixels changent.
- `1q at top` fait un cercle sans écrire le mot. Avec `circle at top,#000 10px,#eee 0`, la même image prend 232 caractères.
- `50vw` prend un caractère de moins que `200px`, et `18q` un de moins que `17px` : avec l'une ou l'autre de ces valeurs, la même image prend 227 caractères. Avec `40px` pour les deux `5ch`, elle en prend 228.
- `-32q` et `-15q` prennent chacun un caractère de moins que `-30px` et `-14px`. Avec ces valeurs en px (228 caractères), 502 pixels changent, sur les bords du bloc et des pattes.
- Les signes moins et les `#` sont collés à la valeur qui précède. Avec un espace à chacun de ces neuf endroits, la même image prend 235 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 244 caractères.
- Les règles sont imbriquées. Côte à côte, avec `*{`, `* *{` et `* * *{`, la même image prend 232 caractères.
- Rien n'est fermé à la fin. Avec `)}}}</style>` en plus, la même image prend 238 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 4 600 pixels diffèrent de la cible :

- 3 744 sont vert clair, à un seul niveau d'écart en vert et en bleu : `#439f6c` au lieu de `#439e6b`. Avec `color:#439E6B`, il reste 856 pixels ;
- 486 viennent des bords en `q`, qui ne tombent pas sur des pixels entiers. Avec `-30px` et `-14px` en plus, il reste 370 pixels ;
- ces 370 pixels sont sur les bords des yeux et des pupilles, à moins de 1px de la courbe.

La page ne doit pas avoir de doctype. Avec un doctype, les marges, le padding et la couleur sont ignorés, et 22 912 pixels changent. Ajouter les `px` et le `#` ne suffit pas : html ne fait que 58px de haut, body 18px, et 19 304 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
