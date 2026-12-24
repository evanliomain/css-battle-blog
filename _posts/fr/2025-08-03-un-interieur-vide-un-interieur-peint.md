---
title: "Un intérieur vide, un intérieur peint : deux cadres réunis en 105 caractères"
ref: 2025-08-03
permalink: /fr/2025/08/03/un-interieur-vide-un-interieur-peint/
description: "Comment un body vide et trois ombres dessinent les deux cadres réunis de la cible CSS Battle du 3 août 2025."
target: /assets/targets/2025-08-03.png
target_url: https://cssbattle.dev/play/G0Lcplh7vINRgrkIu56D
colors: ["#243d80", "#243d83", "#ffffff"]
player: ludvig
chars: 105
score: 747.04
match: 100
code: |
  <BODY bgcolor=243D8 style=margin:20%190+35%130;box-shadow:64q+64q#243D83,64q+64q+0+5vw#FFF,0+0+0+5vw#FFF>
---

La cible du 3 août montre deux cadres carrés, blancs et épais, sur un fond bleu marine. Ils sont décalés en diagonale et se chevauchent par un coin. À cet endroit, le blanc a disparu, et les deux intérieurs ne font qu'un. Ludvig dessine tout avec un body vide et trois ombres. L'intérieur du premier cadre est body lui-même, où aucune ombre n'est peinte. L'intérieur du deuxième est une ombre bleue, peinte par-dessus le blanc.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres.

{% include animations/2025-08-03.html lang=page.lang %}

## Le code, aéré

```css
<BODY
  bgcolor=243D8                 /* lu comme #243d80, le canevas */
  style=
    margin: 20%190+35%130;      /* 80 190 140 130 : body fait 80 × 80px */
    box-shadow:
      64q+64q#243D83,           /* bleue, décalée de 60,47px, au-dessus */
      64q+64q+0+5vw#FFF,        /* blanche, décalée de 60,47px, agrandie de 20px */
      0+0+0+5vw#FFF             /* blanche, sur place, agrandie de 20px */
>
```

## Comment ça marche

### 1. Une couleur à cinq chiffres

`bgcolor` est un vieil attribut HTML, avec sa propre façon de lire les couleurs. Il n'a pas besoin de `#`. Quand le nombre de chiffres n'est pas un multiple de trois, il ajoute des zéros à la fin. `243D8` devient `243D80`, et mon Chrome peint `#243d80`.

La cible est en `#243d83`. Seul le bleu change : 128 au lieu de 131.

Le fond de body va à tout le canevas.

### 2. Un signe plus à la place d'un espace

L'attribut `style` n'a pas de guillemets, un espace y mettrait donc fin. Il faut séparer les valeurs autrement.

En CSS, un nombre peut commencer par son signe. `190+35%` est lu comme `190`, puis `+35%`. De la même façon, `64q+64q+0+5vw` donne quatre longueurs. Pas besoin de `+` après `20%` : le `%` termine la première valeur.

### 3. Les marges font un carré

Un pourcentage dans une marge est une part de la largeur, même pour le haut et le bas. `20%` fait 80px et `35%` fait 140px. Les deux valeurs sans unité sont lues en pixels, car la page n'a pas de doctype et elle est en mode quirks.

- Largeur : 400 − 130 − 190 = 80px.
- Hauteur : en mode quirks, body remplit la hauteur de la fenêtre, moins ses marges. 300 − 80 − 140 = 80px.

body va de x = 130 à x = 210, et de y = 80 à y = 160.

### 4. Le premier cadre : une ombre autour de body

`0+0+0+5vw#FFF` est une ombre sans décalage et sans flou. Sa quatrième valeur l'agrandit de 5 % de 400px, donc de 20px de chaque côté. Cela donne un carré de 120px.

Une ombre n'est jamais peinte sous sa propre boîte. Les 80px de body restent vides, et on y voit le canevas. Il reste un cadre de 20px d'épaisseur.

### 5. Le deuxième cadre : un carré blanc et un carré bleu

`64q+64q+0+5vw#FFF` est le même carré blanc, décalé. Un q est un quart de millimètre, soit 0,945px, et `64q` fait donc 60,47px. body ne couvre qu'un coin de ce carré. Sans l'ombre bleue, le reste serait tout blanc.

`64q+64q#243D83` est décalée d'autant, mais elle ne s'agrandit pas : elle garde ses 80 × 80px. Elle est la première de la liste, elle est donc peinte par-dessus les deux autres. Elle vide le carré blanc, et un deuxième cadre apparaît.

| | x | y | taille |
| --- | --- | --- | --- |
| body | 130 à 210 | 80 à 160 | 80 × 80px |
| ombre blanche sur place | 110 à 230 | 60 à 180 | 120 × 120px |
| ombre blanche décalée | 170,47 à 290,47 | 120,47 à 240,47 | 120 × 120px |
| ombre bleue | 190,47 à 270,47 | 140,47 à 220,47 | 80 × 80px |

### 6. Chaque intérieur coupe l'autre cadre

Les deux cadres se chevauchent, et chacun perd un coin :

- le cadre décalé n'a pas de coin en haut à gauche, car body est là et aucune ombre n'est peinte dessous ;
- le cadre autour de body n'a pas de coin en bas à droite, car l'ombre bleue le couvre.

Les deux intérieurs partagent un carré de 210 − 190,47 = 19,53px. C'est le passage d'un cadre à l'autre.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le cinquième chiffre est le dernier qui compte ici. Avec `bgcolor=243D83`, le code prend 106 caractères et le canevas a exactement la couleur de la cible. Avec `bgcolor=243D` (104 caractères), deux zéros s'ajoutent, et le canevas devient vert, `#243d00`.
- Cela ne marche pas dans l'ombre, qui est en CSS. Avec `#243D8` à cet endroit (104 caractères), la couleur n'est pas valide, et le navigateur ignore tout le `box-shadow` : les deux cadres disparaissent.
- Les signes `+` évitent les guillemets. Avec des guillemets et des espaces, la même image prend 107 caractères. Avec des espaces et sans guillemets, l'attribut s'arrête après `margin:20%190`, et il n'y a plus d'ombre.
- `35%` évite un `+` : avec `140+130` à la place de `35%130`, la même image prend 106 caractères.
- `64q` est écrit quatre fois et prend un caractère de moins que `60px`. Avec `60px`, le code prend 109 caractères.
- `5vw` prend un caractère de moins que `20px`. Avec `20px` aux deux endroits, la même image prend 107 caractères.
- Le `0` avant `5vw` est le flou. Sans lui dans les deux ombres blanches (101 caractères), `5vw` devient le flou, les ombres ne s'agrandissent plus, et 14 889 pixels changent.
- L'ombre bleue doit venir en premier. En dernière place (105 caractères aussi), elle passe sous le blanc, et le deuxième cadre est un carré plein : 6 161 pixels changent. C'est la même image que sans elle (90 caractères).
- Les deux ombres blanches peuvent changer de place entre elles : la même image, toujours en 105 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), il y a deux petites différences avec la cible.

- Le deuxième cadre est décalé de 60,47px, alors que la cible a 60px. Ses bords tombent entre deux pixels, et 642 pixels de ces bords ont une couleur mélangée.
- Le canevas est en `#243d80` au lieu de `#243d83`. Je ne le vois pas à l'œil nu.

Avec `60px` à la place de `64q` et `bgcolor=243D83` (110 caractères), mon rendu est identique à la cible, au pixel près. Le juge de CSS Battle donne 100 % au code officiel.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité ne sont pas valides, et tout le `margin` est ignoré.
