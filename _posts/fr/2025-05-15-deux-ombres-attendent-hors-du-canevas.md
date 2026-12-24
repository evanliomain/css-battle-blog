---
title: "Deux ombres attendent hors du canevas : une croix bleu marine en 137 caractères"
ref: 2025-05-15
permalink: /fr/2025/05/15/deux-ombres-attendent-hors-du-canevas/
description: "Comment une seule liste de cinq ombres, sur html puis sur body avec une police 20 fois plus petite, dessine la croix bleu marine et rouge de la cible CSS Battle du 15 mai 2025."
target: /assets/targets/2025-05-15.png
target_url: https://cssbattle.dev/play/8TjzzhXBIKN8k7qsUtdn
colors: ["#243d83", "#f4da64", "#d95f5b"]
player: gabriele19
chars: 137
score: 708.39
match: 100
code: |
  <style>*{color:D95F5B;margin:130 90;box-shadow:inset 0 5pc#243D83,0 12em,0 15lh#243D83,0-11q,0 0 0 12em#F4DA64;*{margin:-90 90 0;font:5%a
---

La cible du 15 mai montre une croix bleu marine sur un fond jaune, avec des bandes rouge corail. Un espace de 10px sépare la barre verticale des deux bras. Gabriele écrit une seule liste de cinq ombres et la donne à html et à body. Sur html, deux de ces ombres tombent sous le canevas. Sur body, la police est 20 fois plus petite, les décalages rétrécissent, et les deux mêmes ombres terminent la barre verticale.

La **Vue large** montre les deux ombres sous le canevas, et les **Couleurs pédagogiques** montrent quelle boîte peint quoi.

{% include animations/2025-05-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html, puis body */
  color: D95F5B;               /* la couleur des ombres qui n'en ont pas */
  margin: 130 90;              /* html : 220 × 40px */
  box-shadow:
    inset 0 5pc#243D83,        /* 80px de bleu marine, depuis le haut */
    0 12em,                    /* rouge : +192px sur html, +9,6px sur body */
    0 15lh#243D83,             /* bleu marine : sous le canevas, puis sous body */
    0-11q,                     /* rouge : 10,39px vers le haut */
    0 0 0 12em#F4DA64;         /* jaune : +192px, puis +9,6px, tout autour */
  * {                          /* body */
    margin: -90 90 0;          /* 40 × 130px, 90px plus haut que html */
    font: 5%a                  /* 0,8px : em et lh rétrécissent */
```

## Comment ça marche

### 1. Deux boîtes

Le premier `*` vise tous les éléments, html en premier. Le `*` imbriqué ne vise que les éléments placés dans un autre. head et style ne sont pas affichés, il sert donc pour body.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité est en pixels, et une couleur sans son `#` est acceptée. html remplit la hauteur de la fenêtre moins ses marges, et body fait pareil dans html :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 310 | 130 à 170 | 220 × 40px |
| body | 180 à 220 | 40 à 170 | 40 × 130px |

Pour body, 220 − 2 × 90 = 40px de large, et 40 + 90 = 130px de haut. Son bord du bas reste sur celui de html.

Aucune des deux boîtes n'a de fond. Tout ce qu'on voit est une ombre.

### 2. La même liste, deux tailles de police

`font:5%a` donne à body 5 % de 16px, donc 0,8px. Le `a` est le nom d'une police, que le raccourci exige. Les unités `em` et `lh` suivent la police. Les unités `pc` et `q` ne la suivent pas. J'ai mesuré les décalages dans mon Chrome, pour les cinq ombres dans l'ordre du code :

| | sur html | sur body |
| --- | --- | --- |
| `inset 0 5pc` | 80px | 80px |
| `0 12em` | 192px | 9,6px |
| `0 15lh` | 270px | 120px (bord de la cible : 90px) |
| `0-11q` | -10,39px | -10,39px |
| `0 0 0 12em` | 192px tout autour | 9,6px tout autour |

La troisième ligne est celle que mon Chrome ne dessine pas comme la cible. J'y reviens à la fin.

### 3. Les ombres de html

- `inset 0 5pc#243D83` entre par le haut, sur 80px. html ne fait que 40px de haut, il est donc tout bleu marine. C'est la barre horizontale.
- `0-11q` n'a pas de couleur, cette ombre prend donc celle du texte, `D95F5B`. Elle dépasse de 10,39px au-dessus de la barre : ce sont les bandes rouges des bras.
- `0 0 0 12em#F4DA64` grandit de 192px de chaque côté, de x = -102 à x = 502 et de y = -62 à y = 362. Elle couvre tout le canevas : c'est le fond jaune.
- `0 12em` commence à 130 + 192 = 322 et `0 15lh` à 130 + 270 = 400. Le canevas s'arrête à 300, on ne voit donc jamais ces deux ombres.

### 4. Les ombres de body

- L'ombre `inset` s'arrête après 80px, de y = 40 à y = 120. body fait 130px de haut, il reste donc 50px sans rien dedans.
- `0-11q` fait la bande rouge en haut de la barre.
- `0 12em` descend de 9,6px : c'est la bande rouge juste sous body.
- `0 15lh#243D83` est le bas de la barre. Sur la cible, elle s'arrête à y = 260, soit 90px sous body.

Une ombre extérieure n'est jamais peinte à l'intérieur de sa propre boîte. Dans les 50px qui restent en bas de body, on voit donc html à travers : 10px de sa bande rouge, puis ses 40px de bleu marine. C'est le centre de la croix.

### 5. Les espaces sont une ombre jaune

L'ombre jaune de body ne grandit que de 9,6px. body est peint après html, cet anneau jaune passe donc sur la barre de html. Il la coupe des deux côtés de body, et la barre devient deux bras. Partout ailleurs, c'est du jaune sur du jaune.

### 6. La première ombre est au-dessus

Dans une liste `box-shadow`, la première ombre est peinte au-dessus des autres. La bande rouge sous body vient avant l'ombre bleu marine, elle reste donc visible. Le jaune vient en dernier, il ne cache donc aucune des quatre autres.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bras, rouge | 90 à 170, 230 à 310 | 120 à 130 |
| bras, bleu marine | 90 à 170, 230 à 310 | 130 à 170 |
| barre, rouge | 180 à 220 | 30 à 40, 120 à 130, 170 à 180 |
| barre, bleu marine | 180 à 220 | 40 à 120, 130 à 170, 180 à 260 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste sert à deux boîtes, grâce à `em` et `lh`. Avec `0 10px` à la place de `0 12em` (137 caractères aussi), html a aussi une bande rouge sous ses bras, et 1 678 pixels changent.
- Avec `0 90px` à la place de `0 15lh` (137 caractères aussi), html a une deuxième barre bleu marine, de y = 220 à y = 260. 8 400 pixels changent.
- Sans `;font:5%a` (128 caractères), l'ombre jaune de body garde ses 192px et couvre les bras. 13 692 pixels changent.
- `font:5%a` a besoin de son `a`. Avec `font:5%` (136 caractères), la déclaration est ignorée, et le résultat est le même que sans police du tout. `font-size:5%` donne la même image en 141 caractères.
- L'ordre ne coûte rien, mais il compte. Avec le `0 15lh` bleu marine avant le `0 12em` rouge, 400 pixels changent : la bande rouge sous body devient bleu marine. Avec le jaune en premier, 2 982 pixels changent.
- Le rouge est écrit une seule fois, dans `color`. Écrit dans les deux ombres qui s'en servent, sans `color`, la même image prend 138 caractères.
- `color:D95F5B` n'a pas de `#` : le mode quirks l'accepte à cet endroit. Avec le `#`, la même image prend 138 caractères. Dans `box-shadow`, toutes les couleurs gardent le leur.
- `5pc` prend un caractère de moins que `80px`, pour la même image. `11q` en prend un de moins que `10px` : 10,39px au lieu de 10px.
- Pas d'espace avant un `#`, ni entre `0` et `-11q`. Avec un espace avant les trois `#`, la même image prend 140 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 145 caractères.
- La deuxième règle est imbriquée. Écrite après la première, avec `* *{`, la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 147 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 772 pixels diffèrent de la cible.

- 1 200 d'entre eux sont en bas de la barre verticale. Elle descend jusqu'à y = 290, et la cible s'arrête à y = 260. Sur body, `1lh` fait 8px dans mon Chrome, `15lh` fait donc 120px. Avec une hauteur de ligne de 6px (`font:5%/6px a`), ces 1 200 pixels sont identiques à la cible.
- Les 572 autres sont sur les bords donnés par `12em` et `11q` : 9,6px et 10,39px, là où la cible a 10px. Avec `12.5em` et `10px` en plus, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 58 292 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
