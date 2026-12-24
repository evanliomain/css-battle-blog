---
title: "Deux boîtes côte à côte, trois ombres chacune : une bande en escalier en 114 caractères"
ref: 2026-01-07
permalink: /fr/2026/01/07/deux-boites-cote-a-cote/
description: "Comment html et body, à 160px l'un de l'autre, dessinent la bande orange en escalier de la cible CSS Battle du 7 janvier 2026 avec une seule liste de trois ombres."
target: /assets/targets/2026-01-07.png
target_url: https://cssbattle.dev/play/uDLV0PMB1y2pcpTCka6f
colors: ["#2f434e", "#cf6939"]
player: cubachatou
chars: 114
score: 734.95
match: 100
code: |
  <style>*{background:#2F434E;color:CF6939;box-shadow:5vh 90q,65px 122q,122q 153q;width:110;height:70;*{margin:0 160
---

La cible du 7 janvier montre une bande orange sur un fond gris-bleu foncé. Ses bords descendent vers la droite en escalier, avec une encoche en haut et une en bas. Vegy la dessine avec six rectangles de la même taille. html et body sont côte à côte, invisibles, et chacun projette les trois mêmes ombres.

Les **Couleurs pédagogiques** permettent de distinguer les six ombres.

{% include animations/2026-01-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                        /* html et body */
  background: #2F434E;     /* le canevas, et les deux boîtes */
  color: CF6939;           /* l'orange des ombres */
  box-shadow:
    5vh 90q,               /* 15px à droite, 85,04px plus bas */
    65px 122q,             /* 65px à droite, 115,28px plus bas */
    122q 153q;             /* 115,28px à droite, 144,57px plus bas */
  width: 110;
  height: 70;
  * {                      /* body */
    margin: 0 160          /* 160px à droite de html */
```

## Comment ça marche

### 1. Deux boîtes de 110 × 70px

La balise `<style>` va dans head, et head n'est pas affiché. Seuls html et body le sont. Le `*` extérieur les vise tous les deux : ils ont donc la même taille, les mêmes couleurs et les mêmes ombres.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, `110` et `70` se passent d'unité.

### 2. 160px entre les deux

Le `*` imbriqué demande un élément placé dans un autre : il vise body, mais pas html. Pour body, `margin:0 160` remplace la marge par défaut de 8px. html n'a toujours pas de marge. Je mesure :

| | x | y |
| --- | --- | --- |
| html | 0 à 110 | 0 à 70 |
| body | 160 à 270 | 0 à 70 |

La marge de droite ne change rien ici, car body a une largeur fixe.

### 3. Des boîtes qu'on ne voit pas

Le fond de html passe à tout le canevas. body peint la même couleur dans sa propre boîte, et cela ne se voit donc pas. Les deux boîtes s'arrêtent à y = 70, et la bande commence à y = 85 : aucune des deux n'en cache une partie.

### 4. Une couleur qui vient du texte

Les ombres n'ont pas de couleur à elles. Dans ce cas, elles prennent la couleur du texte de l'élément. `color:CF6939` n'a pas de `#` : le mode quirks l'accepte pour `color`.

### 5. Trois ombres, deux fois

Chaque ombre n'a que deux longueurs : le décalage vers la droite, et le décalage vers le bas. Il n'y a ni flou ni étalement. Chacune est donc un rectangle net de 110 × 70px, comme sa boîte. Sur la cible, les six rectangles sont ici :

| | x, depuis html | x, depuis body | y |
| --- | --- | --- | --- |
| première ombre | 15 à 125 | 175 à 285 | 85 à 155 |
| deuxième ombre | 65 à 175 | 225 à 335 | 115 à 185 |
| troisième ombre | 115 à 225 | 275 à 385 | 145 à 215 |

Chacune est 50px plus à droite que la précédente, et 30px plus bas. Les ombres de body sont celles de html, 160px plus à droite.

### 6. Une bande, deux encoches

Les six rectangles se recouvrent ou se touchent, et ils ont la même couleur. Ensemble, ils font une seule forme, de 370px de large et 130px de haut.

Dans chaque liste, la première ombre est au-dessus. body est peint après html : sa première ombre recouvre une bandelette de 50 × 10px de la troisième ombre de html. Avec une seule couleur, rien de tout cela ne se voit.

Entre les premières ombres de html et de body, il reste 50px vides : c'est l'encoche du haut. Entre les troisièmes, il reste 50px aussi : c'est l'encoche du bas. Les deux encoches font 30px de haut.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste sert à deux boîtes. Avec les six ombres sur html seul (`&{…}`, et `175px 90q,225px 122q,275px 153q` ajouté à la liste), le code prend 131 caractères. 241 pixels changent, de 44 niveaux au plus.
- La règle imbriquée laisse html à gauche. Avec `margin:0 160` pour les deux boîtes, html bouge aussi, et body va à x = 320. Les décalages doivent alors être `-145px`, `-95px` et `-45px` : cela prend 117 caractères, et 161 pixels changent, de 44 niveaux au plus.
- Sans la règle imbriquée (99 caractères), body garde sa marge par défaut et se place en (8 ; 8). 20 264 pixels changent.
- La règle est imbriquée. Avec `}*>*{` à la place de `;*{`, la même image prend 116 caractères.
- `margin:0 160` a deux valeurs. Avec `margin:0 0 0 160`, la même image prend 118 caractères. Avec `margin:160` (112 caractères), body descend aussi jusqu'à y = 160, et 28 925 pixels changent. Avec `margin-left:160` (117 caractères), body garde 8px en haut, et 3 695 pixels changent.
- La couleur est écrite une seule fois, dans `color`. Avec `#CF6939` dans chaque ombre à la place, la même image prend 122 caractères.
- Pas de `#` dans `color`. Avec lui, la même image prend 115 caractères. Dans `background`, le `#` est nécessaire : sans lui (113 caractères), le fond est blanc, et 84 498 pixels changent.
- `5vh` prend un caractère de moins que `15px`, pour la même image.
- `90q`, `122q` et `153q` prennent un caractère de moins que `85px`, `115px` et `145px`. Ils tombent à 0,04px, 0,28px et 0,43px de ces valeurs. Avec des px dans toute la liste, le code prend 119 caractères.
- Pas d'unité dans les tailles ni dans la marge. Avec `px`, la même image prend 120 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 124 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), la forme est la même que dans la cible, mais certains bords sont mélangés. `90q`, `122q` et `153q` ne font pas un nombre entier de pixels. Les lignes et les colonnes de ces bords mêlent donc l'orange et le fond. 1 186 pixels diffèrent de la cible, dont 288 d'un seul niveau : ceux-là sont à l'intérieur de la bande. Avec `15px 85px,65px 115px,115px 145px` comme liste, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, `width`, `height`, la marge et `color` sont ignorés, et 38 596 pixels changent. Avec les `px` et le `#` en plus, l'image est de nouveau la même que la mienne. Le juge de CSS Battle donne 100 % au code officiel.
