---
title: "Une encoche de 90px resserrée à 80px : un ruban sous un bloc rouge en 123 caractères"
ref: 2024-12-09
permalink: /fr/2024/12/09/une-encoche-de-90px-resserree-a-80px/
description: "Comment html et body, avec la même bordure de 90px et une page resserrée à 89 % de sa largeur, dessinent le ruban à encoche et le bloc rouge de la cible CSS Battle du 9 décembre 2024."
target: /assets/targets/2024-12-09.png
target_url: https://cssbattle.dev/play/WgdukMssXEcCK6bI8nW5
colors: ["#f1dbc0", "#a52f28", "#c3463d"]
player: levito
chars: 123
score: 723.86
match: 100
code: |
  <style>*{margin:-9%90-30;border:96q solid#C3463D}&{margin:90-2 30-1450;border-color:A52F28#0000;background:#C714;scale:89%1
---

La cible du 9 décembre montre un ruban rouge foncé sur un fond beige. Il vient du bord gauche et finit à droite par une encoche en V. Un bloc d'un rouge plus clair est posé dessus, à gauche. Veit Lehmann donne la même bordure de 90px à html et à body. Celle de html fait le ruban, celle de body fait le bloc. Mais l'encoche de la cible fait 80px de large, pas 90px. Toute la page est donc resserrée en largeur, autour d'un point situé loin du canevas.

Les **Couleurs pédagogiques** permettent de distinguer les bordures, et la **Vue large** montre un petit plan de la boîte html entière : presque tout est à gauche du canevas.

{% include animations/2024-12-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html et body */
  margin: -9% 90 -30;              /* body : 150px plus haut, 90px sur les côtés */
  border: 96q solid#C3463D         /* 90px, le rouge clair */
}
& {                                /* html */
  margin: 90 -2 30 -1450;          /* 1852 × 180px */
  border-color: A52F28 #0000;      /* haut et bas rouge foncé, côtés transparents */
  background: #C714;               /* le beige, sur tout le canevas */
  scale: 89% 1                     /* moins large, même hauteur */
```

## Comment ça marche

### 1. Ce que demande la cible

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| ruban rouge foncé | 0 à 300 | 90 à 270 |
| fond de l'encoche | 220 | 180 |
| bloc rouge clair | 0 à 140 | 30 à 210 |

L'encoche fait 80px de profondeur et 180px de haut.

### 2. Deux boîtes, deux règles

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

`*` vise les deux. `&`, en dehors de toute autre règle, vise html seulement. Dans mon Chrome, ce `&` ne pèse pas plus lourd que `*` : il gagne parce qu'il vient après. html reçoit donc ses propres marges et ses propres couleurs de bordure. body garde la première règle. html garde l'épaisseur et le style de la bordure.

### 3. Une bordure qui remplit html

La page n'a pas de doctype, elle est donc en mode quirks, où une marge sans unité est lue en pixels. html est à 90px du haut et à 30px du bas : 300 − 90 − 30 = 180px. Sur les côtés, les marges sont négatives, donc html dépasse du canevas, de 2px à droite et de 1 450px à gauche. Il fait 400 + 2 + 1450 = 1 852px de large.

`96q` font 90,7px, et Chrome dessine une bordure de 90px. Celle du haut et celle du bas prennent les 180px, et il ne reste rien entre elles.

`border-color` a deux valeurs : rouge foncé pour le haut et le bas, `#0000`, transparent, pour les côtés. Quand deux bordures se rejoignent, le navigateur coupe l'angle le long d'une ligne qui va du coin extérieur au coin intérieur. Les deux lignes de droite se rejoignent à mi-hauteur, à 90px du bord. La bordure transparente entre elles est un triangle : c'est l'encoche. Il y a la même à gauche, loin du canevas.

### 4. body grimpe sur le ruban

Une marge en % se calcule sur la largeur du parent, même en haut. L'intérieur de html fait 1852 − 2 × 90 = 1 672px de large, et 9 % de cette largeur font 150,48px. body part du milieu de html, à y = 180, et monte jusqu'à y = 29,52. Chrome le peint à partir de y = 30.

Ses bordures du haut et du bas prennent aussi 180px, jusqu'à y = 210. Ses quatre bordures ont la même couleur, il n'y a donc pas d'encoche : body est un rectangle plein.

Les -30px du bas servent aussi. body monte de 150px, mais il fait 180px de haut : 30px dépasseraient encore en bas et rendraient html plus haut. Les -30px les annulent.

### 5. Resserré autour d'un point lointain

À ce stade, les hauteurs sont bonnes, mais pas les largeurs. L'encoche fait 90px de profondeur au lieu de 80px, et tout est trop à droite.

`scale:89%1` est l'écriture courte de `89% 1` : 89 % de la largeur, toute la hauteur. Le scale se fait autour du centre de html, et ce centre n'est pas sur le canevas : il est à mi-chemin entre -1450 et 402, à x = -524. Chaque point s'en rapproche, donc tout glisse vers la gauche. body est à l'intérieur de html, il bouge aussi.

Un point placé à x arrive à -524 + 0,89 × (x + 524) :

| | avant | après | cible |
| --- | --- | --- | --- |
| pointes du ruban | 402 | 300,14 | 300 |
| fond de l'encoche | 312 | 220,04 | 220 |
| bord droit du bloc | 222 | 139,94 | 140 |

Avant, les trois valeurs sont espacées de 90px. Après, elles sont espacées de 80,1px, et c'est ce qu'il faut pour la cible. Les deux marges de côté de html les mettent ensuite au bon endroit.

### 6. Le beige

`#C714` est #CC7711 avec un alpha de 4 sur 15 : un orange presque transparent. Sur la page blanche, mon Chrome le peint en `#f1dbc0`. Le fond de html va sur tout le canevas. Il n'est pas peint une seconde fois dans la boîte de html : le beige est le même dans l'encoche et autour.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une bordure sert à deux boîtes. Avec une bordure entière écrite pour chacune, `border:96q solid` pour html et `border:96q solid#C3463D` pour body, la même image prend 140 caractères.
- Sans le scale (112 caractères), le ruban et le bloc vont trop loin à droite, et 32 622 pixels changent. Avec `scale:89%` (122 caractères), la hauteur diminue aussi, et 8 422 pixels changent.
- `89%1` se passe d'espace grâce au `%`. `.89 1` donne la même image en 124 caractères.
- Le scale évite aussi d'écrire deux épaisseurs de bordure. Sans lui, `border-width:90 80` peut faire la bonne encoche, après un `border:solid#C3463D`. Avec `-9%80-30` pour body et `90 25%30-1527` pour html, cela prend 128 caractères. 458 pixels changent, tous sur l'encoche et sur le bord droit du bloc.
- Le -1450 fait deux choses : il place le centre du scale, et il donne la largeur sur laquelle se calculent les `-9%`. Avec `-1400` (123 caractères aussi), les pointes arrivent à x = 302,89, body commence 4,5px plus bas, et 3 982 pixels changent.
- `-9%90` prend deux caractères de moins que `-150 90`, qui donne la même image en 125 caractères.
- Le `-30` compte. Avec `-9%90 0` (122 caractères), html fait 209,5px de haut, et 13 311 pixels changent.
- `&` doit venir après `*`. Avec les deux règles échangées (123 caractères aussi), html perd ses marges et ses couleurs de bordure, et 98 016 pixels changent. `html` à la place de `&` donne la même image en 126 caractères.
- `96q` prend un caractère de moins que `90px`. La bordure a besoin de son unité : avec `90` (122 caractères), toute la déclaration est ignorée, et 55 365 pixels changent.
- `A52F28` n'a pas de `#` : le mode quirks l'accepte dans `border-color`. Avec le `#`, la même image prend 124 caractères.
- `#0000` suit directement la première couleur, sans espace. Avec ` transparent`, la même image prend 130 caractères.
- Sans le `#0000` (118 caractères), le ruban n'a pas d'encoche, et 7 526 pixels changent.
- `#C714` prend deux caractères de moins qu'une couleur complète. Avec `#F1DBC0`, le code prend 125 caractères, et 245 pixels changent, tous sur les bords.
- Il manque quatre espaces dans les marges : trois avant un signe moins, qui commence un nouveau nombre, et un après le `%`. Avec ces espaces, la même image prend 127 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 138 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 132 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 65 126 pixels diffèrent de la cible. Presque tous sont dans le beige : 64 635 pixels, de 1 niveau sur 255. La cible a `#f0dac1` là où j'obtiens `#f1dbc0`. Avec `#F0DAC1` comme fond, il reste 491 pixels :

- 180 sur le bord droit du bloc, de 8 niveaux au plus. Ce bord est à x = 139,94, ses derniers pixels sont donc un peu mélangés ;
- 311 sur les deux bords inclinés de l'encoche, tous à moins de 1px de ces bords, de 124 niveaux au plus.

La page ne défile pas, et la police par défaut ne change rien : avec une police monospace de 60px sur tous les éléments, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 89 578 pixels changent. Ici, ajouter `px` et le `#` suffit : je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
