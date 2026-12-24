---
title: "Sept boîtes, chacune tournée de 45° de plus : un cadre et une fleur en 161 caractères"
ref: 2025-06-07
permalink: /fr/2025/06/07/sept-boites-tournees-de-45-de-plus/
description: "Comment sept boîtes imbriquées au même endroit, chacune tournée de 45° de plus que son parent, dessinent la fleur et le cadre de la cible CSS Battle du 7 juin 2025."
target: /assets/targets/2025-06-07.png
target_url: https://cssbattle.dev/play/oAJaNdW4iLhnPkP2dKt1
colors: ["#5aa4b7", "#000000"]
player: jrojko
chars: 161
score: 686.23
match: 100
code: |
  <dl><dt><dl><dt><dl><style>&,dl{box-shadow:0 74q,63q 74q,-63q 74q}*{margin:35%40%;border-radius:1ic;border:solid 11q;*{margin:-10;rotate:45deg;background:#5AA4B7
---

La cible du 7 juin montre un cadre noir sur un fond bleu-vert. Ses quatre barres ont des bouts arrondis et se croisent aux coins. Au milieu, il y a une petite fleur noire à huit pétales. Juraj Rojko met sept boîtes au même endroit, l'une dans l'autre, et tourne chacune de 45° de plus que son parent. Les boîtes font la fleur. Les ombres de quatre d'entre elles font le cadre.

Les **Couleurs pédagogiques** permettent de distinguer les sept boîtes.

{% include animations/2025-06-07.html lang=page.lang %}

## Le code, aéré

```css
<dl><dt><dl><dt><dl>            /* cinq boîtes, l'une dans l'autre */
<style>
&, dl {                         /* html et les trois dl */
  box-shadow:
    0 74q,                      /* 69,9px plus bas */
    63q 74q,                    /* et 59,5px à droite */
    -63q 74q                    /* et 59,5px à gauche */
}
* {
  margin: 35% 40%;              /* html : 140px et 160px */
  border-radius: 1ic;           /* 16px dans mon Chrome, 10px suffisent */
  border: solid 11q;            /* dessinée sur 10px, en noir */
  * {                           /* toutes les boîtes sauf html */
    margin: -10;                /* juste sur le parent */
    rotate: 45deg;              /* s'ajoute à la rotation du parent */
    background: #5AA4B7         /* celui de body remplit le canevas */
```

## Comment ça marche

### 1. Sept boîtes à la suite

Un dt ferme le dt qui le précède, mais pas quand un dl les sépare. Les cinq balises restent donc l'une dans l'autre. Avec html et body, cela fait sept boîtes : html > body > dl > dt > dl > dt > dl. La balise `<style>` se retrouve dans la dernière, et elle n'est pas affichée.

### 2. Une bordure sans rien dedans

Une marge en % se compte sur la largeur du parent, même en haut et en bas. Pour html, ce sont les 400px du canevas :

- 35 % de 400 = 140px en haut et en bas. Il reste 300 − 2 × 140 = 20px ;
- 40 % de 400 = 160px sur les côtés. Il reste 400 − 2 × 160 = 80px.

`11q` fait 10,39px, et Chrome dessine la bordure sur 10px. Celle du haut et celle du bas remplissent les 20px de hauteur. La bordure n'a pas de couleur à elle, elle prend donc celle du texte : le noir.

`1ic` fait 16px dans mon Chrome. La boîte ne fait que 20px de haut, ses coins ne peuvent donc pas dépasser 10px. Les deux bouts sont des demi-cercles. html est une pilule noire de 80 × 20px.

### 3. La boîte suivante tombe au même endroit

L'intérieur de html fait 60px de large et 0px de haut. body a une marge de -10px de chaque côté, exactement l'épaisseur de la bordure. Il fait 60 + 2 × 10 = 80px de large, et il commence 10px plus haut. Il recouvre html exactement. Il a la même bordure, c'est donc la même pilule.

C'est pareil pour les boîtes suivantes, jusqu'au dernier dl. Les sept ont la même taille et le même centre, (200 ; 150).

### 4. Les rotations s'additionnent

Chaque boîte sauf html a `rotate:45deg`. Une boîte tourne aussi avec son parent, les angles s'additionnent donc :

| boîte | angle | pétales | barre |
| --- | --- | --- | --- |
| html | 0° | gauche et droite | en bas |
| body | 45° | en diagonale | |
| premier dl | 90° | haut et bas | à gauche |
| premier dt | 135° | l'autre diagonale | |
| deuxième dl | 180° | comme html | en haut |
| deuxième dt | 225° | comme body | |
| troisième dl | 270° | comme le premier dl | à droite |

Les quatre premières boîtes suffisent pour les huit pétales. Les trois autres passent sur des pétales déjà là. Les deux dl ajoutent des barres, et le deuxième dt ajoute les 45° qui les séparent.

### 5. Trois ombres pour une barre

Une ombre a la forme de sa boîte : ici, une pilule de 80px. Les trois ombres sont 74q = 69,9px plus bas que la boîte. L'une est juste en dessous, les deux autres sont décalées de 63q = 59,5px à droite et à gauche. Elles se chevauchent sur environ 20px. Ensemble, elles font 80 + 2 × 59,5 = 199px de large.

Les ombres n'ont pas de couleur non plus, elles sont donc noires aussi. Elles tournent avec leur boîte. Sur html, elles sont en bas. Après 90°, le bas est devenu la gauche. Après 180°, c'est le haut, et après 270°, la droite.

En dehors de toute autre règle, `&` vise html. Avec `&,dl`, les ombres ne vont qu'aux boîtes à 0°, 90°, 180° et 270°. body et les deux dt restent sans ombre.

### 6. Un seul fond pour le canevas

html n'a pas de fond, le navigateur prend donc celui de body et le peint sur tout le canevas, sans le tourner. Les dl et les dt ont le même fond, mais leur bordure le couvre en entier. Si je le mets en rouge sur ces boîtes, aucun pixel ne change.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barres du haut et du bas | 100 à 300 | 70 à 90, 210 à 230 | 200 × 20px chacune |
| barres de gauche et de droite | 120 à 140, 260 à 280 | 50 à 250 | 20 × 200px chacune |
| fleur, de gauche à droite | 160 à 240 | 140 à 160 | 80 × 20px |
| fleur, de haut en bas | 190 à 210 | 110 à 190 | 20 × 80px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le `*` imbriqué tourne six boîtes avec un seul `rotate`. Avec une règle à part, `}* *{`, la même image prend 163 caractères.
- dl et dt alternent, `dl` choisit donc à lui seul une boîte sur deux. Avec cinq `<dl>` (161 caractères aussi), les boîtes à 135° et 225° ont des ombres, deux barres en biais apparaissent, et 5 417 pixels changent. Avec les ombres directement dans la règle `*` (156 caractères), body et les deux dt en ont aussi, et 7 918 pixels changent.
- `<p>` prend un caractère de moins que `<dt>`, mais le `<dl>` suivant le ferme. Avec deux `<p>` (159 caractères), les boîtes ne sont plus toutes à la suite, et 17 323 pixels changent.
- `&,` donne les ombres à html. Sans lui (159 caractères), il manque la barre du bas, et 3 166 pixels changent. Sans le dernier `<dl>` (157 caractères), c'est la barre de droite, et 3 329 pixels changent.
- L'ombre du milieu bouche un trou. Avec seulement les deux autres (155 caractères), chaque barre est coupée en deux, et 3 775 pixels changent. Avec seulement `0 74q` (144 caractères), chaque barre fait 80px de long, et 8 401 pixels changent.
- La bordure et les ombres n'ont pas de couleur : elles utilisent le noir du texte. Avec `#000` sur chacune, la même image prend 177 caractères.
- `q` économise un caractère par longueur. Avec `10px` pour la bordure, la même image prend 162 caractères. Avec `10q` (161 caractères), la bordure ne fait que 9px, et la marge de -10px est trop grande pour elle. Les boîtes sont de plus en plus larges, jusqu'à 92px, et 4 894 pixels changent.
- Avec `70px` et `60px` dans les ombres, le code prend 166 caractères. 884 pixels changent, tous sur les bords.
- `1ic` prend un caractère de moins que `10px`, qui donne la même image en 162 caractères. `9q` est encore plus court (160 caractères), mais ne fait que 8,5px : les bouts sont moins ronds, et 850 pixels changent.
- `35%40%` n'a pas besoin d'espace après le premier `%`. Avec l'espace, ou avec `140 160`, la même image prend 162 caractères.
- Le fond est dans une règle qui existe déjà. Dans une règle à lui, `&{background:#5AA4B7}`, la même image prend 163 caractères.
- Le -10 n'a pas d'unité : le mode quirks le lit en pixels. Avec `-10px`, la même image prend 163 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 171 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 181 pixels diffèrent de la cible. Ils sont tous sur les bords des barres et des pétales : le centre de chacun est à moins de 1,3px du bord. 576 d'entre eux sont dans quatre colonnes, le long des grands bords des deux barres verticales. Les ombres sont à 69,9px de la boîte, et pas à 70px, ces bords sont donc légèrement flous. Avec `70px` et `60px` dans les ombres, 588 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, le -10 sans unité est ignoré, et 28 125 pixels changent. Avec un doctype et `-10px`, aucun pixel ne change. Le juge de CSS Battle donne 100 % au code officiel.
