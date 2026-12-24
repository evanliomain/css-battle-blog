---
title: "Deux pilules grignotent les coins : un canapé en 146 caractères"
ref: 2025-06-09
permalink: /fr/2025/06/09/deux-pilules-grignotent-les-coins/
description: "Comment une seule ombre de 8em, immense autour de html et body et petite autour de deux images vides, dessine les formes beiges de la cible CSS Battle du 9 juin 2025."
target: /assets/targets/2025-06-09.png
target_url: https://cssbattle.dev/play/jMuBUSMPP6d2aWgFhtuc
colors: ["#dcc6a8", "#4f55a2"]
player: selenit
chars: 146
score: 699.48
match: 100
code: |
  <img><img><style>*{padding:40 15;background:#DCC6A8;border-radius:32q;box-shadow:0 0 0 8em#4F55A2;margin:55 45;* *{margin:-105-380 40 160;font:8%a
---

La cible du 9 juin montre une forme beige sur un fond bleu-violet, un peu comme un canapé. Un large rectangle a deux coins arrondis en bas. En haut, il manque un quart de disque à chaque coin, et une petite pilule verticale se dresse au-dessus de chaque creux. Ilya Streltsyn donne la même ombre de `8em` à html, à body et à deux images vides. Autour de html et de body, elle est immense et fait le fond. Autour des images, avec une police minuscule, c'est un anneau fin qui grignote les coins du rectangle.

Les **Couleurs pédagogiques** permettent de distinguer les ombres, et la **Vue large** montre jusqu'où elles dépassent du canevas.

{% include animations/2025-06-09.html lang=page.lang %}

## Le code, aéré

```css
<img><img>                        /* deux images vides, dans body */
<style>
* {                               /* html, body et les images */
  padding: 40 15;                 /* donne une image de 30 × 80px */
  background: #DCC6A8;            /* beige */
  border-radius: 32q;             /* 30,24px */
  box-shadow: 0 0 0 8em#4F55A2;   /* 128px, ou 10,24px sur les images */
  margin: 55 45;                  /* html et body */
  * * {                           /* seulement les images */
    margin: -105-380 40 160;      /* vers le haut, et la seconde à gauche */
    font: 8%a                     /* 1,28px : un em bien plus petit */
```

## Comment ça marche

### 1. Une règle, quatre boîtes

Le navigateur ajoute html, head et body. Les deux images et la balise `<style>` se retrouvent dans body. head et style ne sont pas affichés, il reste donc quatre boîtes : html, body et les deux images.

`*` les vise toutes. Le `* *` imbriqué demande deux niveaux au-dessus de l'élément, il ne vise donc ici que les images. Les quatre boîtes ont le même padding, le même fond beige, le même arrondi et la même ombre de `8em`.

| | x | y | taille | ombre |
| --- | --- | --- | --- | --- |
| html | 45 à 355 | 55 à 340 | 310 × 285px | 128px |
| body | 105 à 295 | 150 à 245 | 190 × 95px | 128px |
| première image | 280 à 310 | 85 à 165 | 30 × 80px | 10,24px |
| seconde image | 90 à 120 | 85 à 165 | 30 × 80px | 10,24px |

### 2. html et body s'additionnent

`margin:55 45` et `padding:40 15` n'ont pas d'unité. La page n'a pas de doctype, elle est donc en mode quirks, où un nombre sans unité est lu en pixels.

body reçoit la même marge que html, et il commence aussi après le padding de html. À gauche, 45 + 15 + 45 = 105px. En haut, 55 + 40 + 55 = 150px. C'est le coin en haut à gauche du rectangle.

### 3. Deux ombres font le fond

Les ombres n'ont ni décalage ni flou. Elles ont seulement un étalement : elles dépassent de la boîte de la même distance de tous les côtés. La police de html et de body fait 16px, `8em` fait donc 128px.

- Le fond de html va à tout le canevas : le canevas est d'abord beige.
- L'ombre de html couvre ce qui entoure sa boîte. Une ombre extérieure n'est pas peinte sous sa propre boîte, celle de html reste donc beige.
- body est peint après html. Son ombre va de x = -23 à x = 423 et de y = 22 à y = 373. Elle couvre toute la boîte de html.

L'ombre de body commence à y = 22 et a des coins arrondis. La bande au-dessus vient de html : sans l'ombre de html, 10 770 pixels en haut deviennent beiges.

Ce qui reste beige, c'est la boîte de body : un rectangle aux quatre coins arrondis.

### 4. Deux images vides

Une image sans source n'a pas de contenu : dans mon Chrome, sa boîte de contenu fait 0 × 0px. Il n'y a ni bordure ni icône d'image cassée. Avec `padding:40 15`, la boîte fait 2 × 15 = 30px de large et 2 × 40 = 80px de haut.

`32q`, c'est 32 quarts de millimètre, soit 30,24px. C'est trop pour une largeur de 30px. Le navigateur réduit le rayon à 15px, et les images deviennent des pilules.

`margin:-105-380 40 160` se lit -105px en haut, -380px à droite, 40px en bas et 160px à gauche. Le contenu de body commence à x = 120 et y = 190 :

- la marge gauche place la première image à x = 120 + 160 = 280 ;
- la marge du haut la fait monter à y = 190 − 105 = 85 ;
- sur la ligne, chaque image prend 160 + 30 − 380 = -190px. La ligne recule, et la seconde image atterrit à x = 280 − 190 = 90.

Les 40px du bas règlent la hauteur de body. La ligne fait 80 − 105 + 40 = 15px de haut. Avec le padding, body fait 15 + 2 × 40 = 95px de haut.

### 5. La même ombre, en plus petit

Un `em` est la taille de police de l'élément. `font:8%a` donne aux images une police de 8 % de 16px, soit 1,28px, et `a` n'est qu'un nom de police, car `font` en exige un. Sur les images, `8em` fait 8 × 1,28 = 10,24px.

Sans ce `font`, l'ombre des images fait elle aussi 128px. Elle est peinte par-dessus body, et il ne reste que les deux pilules sur le canevas.

### 6. L'ombre grignote les coins

Les images sont peintes après body. Le bas de chaque pilule est un demi-cercle de 15px de rayon, et son centre tombe pile sur un coin du haut de body : (105 ; 150) et (295 ; 150).

Avec l'ombre, le rayon passe à 15 + 10,24 = 25,24px. L'ombre a la couleur du fond, elle enlève donc un quart de disque à chaque coin. Elle laisse aussi un vide entre la pilule et le rectangle.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| pilules | 90 à 120, 280 à 310 | 85 à 165 | 30 × 80px chacune |
| rectangle | 105 à 295 | 150 à 245 | 190 × 95px |
| creux dans ses coins du haut | 105 à 130, 270 à 295 | 150 à 175 | 25 × 25px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule ombre a deux rôles. Avec `box-shadow:0 0 0 10.24px#4F55A2` pour les images à la place de `font:8%a`, la même image prend 169 caractères.
- Sans le `font` (137 caractères), body disparaît et 17 522 pixels changent.
- Le nom de police est obligatoire. Sans le `a` (145 caractères), toute la déclaration est ignorée, et les mêmes 17 522 pixels changent. Avec `font-size:8%`, qui n'a pas besoin de nom, la même image prend 150 caractères.
- `* *` saute body. Avec un seul `*` (144 caractères), body reçoit aussi les marges et la police des images, et 51 791 pixels changent. `img` est aussi long que `* *`, et donne la même image en 146 caractères.
- Un seul `padding` donne leur taille aux images, et il aide aussi à placer body et à régler sa hauteur. Sans lui (132 caractères), les images font 0 × 0px, body se déplace, et 20 314 pixels changent.
- Un seul arrondi pour tout : il arrondit le rectangle, et il fait les pilules. `32q` prend un caractère de moins que `30px`. Avec `30px` (147 caractères), le rayon est plus petit de 0,24px, et 314 pixels changent, tous sur des bords arrondis : ceux du rectangle, et celui de l'ombre de body.
- Les deux images partagent une seule règle. Avec un seul `<img>` (141 caractères), la pilule de gauche et son creux manquent, et 2 758 pixels changent.
- Avec `0` à la place des -380px (144 caractères), les deux images ne tiennent plus sur une ligne. La seconde passe sous la première, 15px plus bas, et 7 154 pixels changent.
- Avec `0` à la place des 40px du bas (145 caractères), body ne fait que 80px de haut, et 2 960 pixels changent.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 163 caractères.
- Pas d'espace dans `-105-380`, avant le `#` ni après le `%`. Chacun de ces espaces donne la même image en 147 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 156 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 058 pixels diffèrent de la cible. Pour 658 d'entre eux, l'écart est d'au plus 2 niveaux sur 255 pour chaque canal de couleur, et la plupart sont dans le fond bleu-violet. Les 400 autres sont tous sur les bords des formes. Sur la cible, les creux font 25px de large. Dans mon rendu, ils font 25,24px. Les bords rectilignes sont à la même place.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 53 697 pixels changent. Ajouter `px` ne suffit pas : body fait 99px de haut au lieu de 95px, et 870 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
