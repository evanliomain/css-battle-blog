---
title: "Trois carrés sous une boîte penchée, rognés par body : un V à facettes en 136 caractères"
ref: 2025-05-18
permalink: /fr/2025/05/18/trois-carres-rognes-par-body/
description: "Comment trois ombres de html, tourné de 45°, dessinent la cible CSS Battle du 18 mai 2025, et comment body, tourné de 45° de plus, les coupe à plat."
target: /assets/targets/2025-05-18.png
target_url: https://cssbattle.dev/play/qyEAiuTbG8ej4o7OFmUF
colors: ["#f3ead2", "#c0d6e7", "#d96c7b", "#4c455b"]
player: underdude
chars: 136
score: 709.43
match: 100
code: |
  <style>*{background:#F3EAD2;rotate:45deg;margin:-22.5}&{margin:-8 150 208;box-shadow:54q 54q#C0D6E7,76pt 54q#D96C7B,81q 81q 0 26q#4C455B
---

La cible du 18 mai montre un large V au sommet plat, sur un fond beige. Une longue bande sombre fait le côté gauche, une bande rose plus courte fait le côté droit, et un triangle bleu pâle remplit l'espace entre les deux. Janne Ala-Äijälä tourne html de 45° et lui donne trois ombres carrées, qui se chevauchent en dessous. body, invisible, est tourné de 45° de plus. Il se retrouve droit, et son côté du bas coupe le haut du V.

Les **Couleurs pédagogiques** permettent de voir html et body, qui ont la couleur du canevas, et la **Vue large** montre ce qui en dépasse au-dessus du canevas.

{% include animations/2025-05-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                       /* html et body */
  background: #F3EAD2;    /* le canevas, et la couleur qui cache */
  rotate: 45deg;          /* html : 45°, body : 45° + 45° = 90° */
  margin: -22.5           /* seulement pour body : 145 × 145px */
}
& {                       /* html */
  margin: -8 150 208;     /* 100 × 100px, centré en (200 ; 42) */
  box-shadow:
    54q 54q#C0D6E7,       /* bleu pâle, au-dessus */
    76pt 54q#D96C7B,      /* rose, au milieu */
    81q 81q 0 26q#4C455B  /* sombre, au fond, 149,1px de large */
```

## Comment ça marche

### 1. Un carré en haut

Il y a deux boîtes : html, et body à l'intérieur. `*` met les deux en forme, puis `&`, qui vise html ici, remplace la marge de html.

150px de chaque côté laissent 400 − 2 × 150 = 100px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur de la fenêtre, moins ses marges : 300 + 8 − 208 = 100px. html est un carré, de y = -8 à y = 92. Son centre est en (200 ; 42).

Le fond de html va à tout le canevas. Il n'est pas limité au carré, et il ne tourne pas.

### 2. Des ombres en diagonale

`rotate:45deg` fait tourner html autour de son centre, et ses ombres tournent avec lui. Pour une ombre, « à droite » veut maintenant dire en bas à droite de l'écran, et « en bas » veut dire en bas à gauche. Avec deux valeurs égales, la gauche et la droite s'annulent, et l'ombre descend tout droit.

1q fait un quart de millimètre, soit 0,945px. 1pt fait 1,333px.

| | à droite | en bas | taille | centre à l'écran |
| --- | --- | --- | --- | --- |
| bleue | 51,02px | 51,02px | 100px | (200 ; 114,2) |
| rose | 101,33px | 51,02px | 100px | (235,6 ; 149,7) |
| sombre | 76,54px | 76,54px | 149,1px | (200 ; 150,2) |

### 3. La première ombre est au-dessus

La première ombre de la liste est peinte par-dessus les suivantes. La bleue est entière, sauf ce que les boîtes cachent.

La rose a la même valeur « en bas » que la bleue, et va 50,3px plus loin à droite. Une bande de 50,3px de large dépasse donc du carré bleu : c'est le côté droit du V.

### 4. Un étalement pour la longue bande

La quatrième valeur de la dernière ombre est son étalement. `26q` ajoute 24,57px de chaque côté : 100 + 2 × 24,57 = 149,1px.

Ce grand carré commence moins de 1px après le bleu, et il finit à moins de 0,3px du rose à droite. En bas à gauche, il va 50,1px plus loin que les deux autres. C'est la bande sombre. Elle passe sous le bleu et le rose, jusqu'à la pointe du V.

### 5. body coupe le haut

Sans body, les pointes des carrés dépasseraient au-dessus du V. body est peint après les ombres de html, avec la couleur du canevas.

En mode quirks, body remplit html. Sa marge de -22,5px l'agrandit de chaque côté : 100 + 2 × 22,5 = 145px, avec le même centre. html l'a déjà tourné de 45°, et il tourne lui-même de 45°. À 90°, un carré a l'air droit.

body va donc de x = 127,5 à x = 272,5, et de y = -30,5 à y = 114,5. Son côté du bas est le haut plat du V. Pour le voir, j'ai donné un fond rouge à body : un rectangle rouge de 145px de large va du haut du canevas jusqu'au V.

Avec un body transparent, 2 950 pixels changent : deux pointes bleues apparaissent, comme dans un cœur. Il y a une encoche entre les deux, parce qu'une ombre n'est pas peinte sous sa propre boîte, et que html est là.

Sur la cible, je mesure le V entier de la colonne 94 à la colonne 305, et de la ligne 114 à la ligne 255, pixels de bord mélangés compris.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `rotate` pour deux boîtes donne deux angles, 45° et 90°. Avec `rotate` sur html seulement (136 caractères aussi), body reste à 45° : il découpe une encoche en V au lieu d'un haut plat, et 2 107 pixels changent.
- La marge de body est écrite dans `*`, et `&` vient après pour la remplacer sur html. Avec `&` en premier (136 caractères aussi), html prend aussi -22,5px, et 18 388 pixels changent. Avec une règle pour body, `>*{margin:-22.5}` dans `&`, la même image prend 139 caractères.
- Avec `margin:0` (132 caractères), body n'est pas plus grand que html. Il s'arrête à y = 92, et 2 530 pixels changent.
- L'ordre des ombres compte. Dans l'ordre inverse (136 caractères aussi), la sombre est au-dessus et cache toute la bleue et presque toute la rose : 10 011 pixels changent.
- Le `0` avant `26q` est le flou. Sans lui (134 caractères), `26q` devient le flou, le carré sombre est estompé et reste petit, et 9 437 pixels changent. Sans l'étalement, avec `81q 81q` (130 caractères), 5 252 pixels changent.
- `q` fait gagner un caractère chaque fois qu'une longueur en `px` a deux chiffres : `54q` ou `51px`. Avec toutes les valeurs des ombres en px entiers, `51px 51px`, `101px 51px` et `77px 77px 0 25px`, le code prend 143 caractères. Les valeurs sont arrondies, et 1 004 pixels changent.
- Pas d'espace avant les trois `#`. Avec ces espaces, la même image prend 139 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 065 pixels diffèrent de la cible. Tous touchent un bord entre deux couleurs. Le haut plat est une ligne plus bas : il commence à la ligne 115, et à la ligne 114 sur la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 34 455 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, et 22 456 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
