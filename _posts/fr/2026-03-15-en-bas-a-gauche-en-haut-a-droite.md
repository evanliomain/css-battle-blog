---
title: "En bas, à gauche, en haut, à droite : cinq carrés en 111 caractères"
ref: 2026-03-15
permalink: /fr/2026/03/15/en-bas-a-gauche-en-haut-a-droite/
description: "Comment quatre boîtes imbriquées sans taille, un quart de tour chacune et deux ombres donnent la cible CSS Battle du 15 mars 2026 : un carré jaune entre quatre carrés olive."
target: /assets/targets/2026-03-15.png
target_url: https://cssbattle.dev/play/r9NcBBGREPMLI6uilqJN
colors: ["#0b2429", "#f3ac3c", "#998235"]
player: deleted
chars: 111
score: 738.87
match: 100
code: |
  <dl><p><style>*{background:#0B2429;margin:37.5%50%;rotate:90deg;box-shadow:0 0 0 58q#F3AC3C,138q 0 0 5ch#998235
---

La cible du 15 mars montre un grand carré jaune-orangé au centre d'un canevas bleu nuit. Quatre carrés olive plus petits l'entourent, et le canevas coupe ceux du haut et du bas. La solution vient d'une personne dont le compte a été supprimé depuis. Le code imbrique quatre boîtes sans taille, toutes au centre. Chacune a les deux mêmes ombres, et un quart de tour de plus que la précédente. La même ombre olive arrive en bas, puis à gauche, en haut et à droite.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quel carré olive.

{% include animations/2026-03-15.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>
<style>
* {                        /* html, body, dl et p */
  background: #0B2429;
  margin: 37.5% 50%;       /* html : une boîte de 0 × 0 au centre */
  rotate: 90deg;           /* s'ajoute à la rotation du parent */
  box-shadow:
    0 0 0 58q #F3AC3C,     /* grand carré jaune, centré */
    138q 0 0 5ch #998235   /* carré olive, décalé sur le côté */
```

## Comment ça marche

Quand je dis qu'un pixel change, l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

### 1. html n'est qu'un point

Les marges en % se calculent sur la largeur du parent, même les marges verticales. Pour html, ce sont les 400px du canevas :

- `50%` donne 200px à gauche et 200px à droite. Il reste une largeur de 400 − 200 − 200 = 0.
- `37.5%` donne 150px en haut et 150px en bas. Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où html remplit la hauteur de la page. Il reste une hauteur de 300 − 150 − 150 = 0.

html est une boîte de 0 × 0 en (200 ; 150), le centre du canevas. Sa couleur de fond remplit quand même tout le canevas.

### 2. Trois autres boîtes sur le même point

body, dl et p sont imbriqués dans html. Ils ont les mêmes marges en %, mais leur parent fait 0px de large : 50 % de 0, c'est 0. J'ai mesuré leurs marges : 0px de tous les côtés. Les quatre boîtes font 0 × 0 en (200 ; 150).

### 3. Un carré à partir d'un point

La quatrième longueur d'une ombre est son étalement : il ajoute la même taille de tous les côtés. Autour d'un point, cela donne un carré.

- `0 0 0 58q` ne bouge pas. 1q est un quart de millimètre, environ 0,945px : 58q font donc 54,8px. Le carré jaune est deux fois plus large : 109,6px.
- `138q 0 0 5ch` est décalé de 130,4px. 1ch est la largeur d'un « 0 » : 8px dans mon Chrome, avec la police par défaut en 16px. 5ch font 40px, et le carré olive fait 80px de large.

Entre les deux carrés, il y a un vide de 130,4 − 40 − 54,8 = 35,6px.

### 4. Les rotations s'additionnent

`rotate` fait tourner une boîte avec ses ombres et tout ce qu'elle contient. Chaque boîte ajoute son quart de tour à la rotation de son parent. Le décalage de l'ombre olive est toujours de 138q vers la droite, mais cette « droite » tourne avec la boîte.

| Boîte | Rotation totale | Carré olive | Centre |
| --- | --- | --- | --- |
| html | 90° | en bas | (200 ; 280,4) |
| body | 180° | à gauche | (69,6 ; 150) |
| dl | 270° | en haut | (200 ; 19,6) |
| p | 360° | à droite | (330,4 ; 150) |

Pour le vérifier, j'ai donné une couleur différente à l'ombre olive de chaque boîte. Les quatre couleurs sont bien sur ces quatre côtés.

Une boîte sans taille tourne sur elle-même, les quatre centres restent donc ensemble.

### 5. Quatre carrés jaunes, un seul visible

Chaque boîte peint aussi son carré jaune. Un carré garde le même aspect après un quart de tour : les quatre sont donc exactement l'un sur l'autre. Avec une couleur par boîte, on ne voit que celui de p : c'est la boîte la plus imbriquée, peinte en dernier.

### 6. Deux carrés coupés par le canevas

Les quatre carrés olive sont à la même distance du centre. Le canevas fait 400px de large, ceux de gauche et de droite tiennent donc en entier. Il ne fait que 300px de haut : ceux du haut et du bas dépassent de 20,4px.

## Notes de golf

- Une seule ombre olive suffit pour quatre carrés. Sans les rotations et les deux balises, il faut écrire les quatre : `138q 0 0 5ch,-138q 0 0 5ch,0 138q 0 5ch,0-138q 0 5ch`. Même avec leur couleur écrite une seule fois, dans `color:#998235`, le code prend 138 caractères.
- `<dl><p>` ajoute deux boîtes en 7 caractères. Avec html et body seulement, il faut une seconde ombre olive, `,-138q 0 0 5ch#998235`, et le code prend 125 caractères.
- Les deux balises doivent être imbriquées. Un `<p>` ferme le `<p>` qui le précède : avec `<p><p>` (110 caractères), les deux sont dans body, avec la même rotation. Le carré de droite manque, et 6 560 pixels changent.
- `rotate:90deg` prend 12 caractères, plus un point-virgule. Sans eux (98 caractères), les quatre carrés olive sont tous à droite, et 16 240 pixels changent.
- Les marges doivent être en %. Avec `150px 200px` (114 caractères), body, dl et p reçoivent aussi ces marges, et 54 738 pixels changent.
- Une seule marge ne suffit pas. Avec `margin:50%` (106 caractères), le centre descend à y = 200, et 35 360 pixels changent.
- `58q`, `138q` et `5ch` font chacun un caractère de moins que `55px`, `130px` et `40px` : 114 caractères avec des pixels.
- Un `%` ou une unité peut toucher ce qui suit : `37.5%50%`, `58q#F3AC3C`, `5ch#998235`. Avec un espace à ces trois endroits, le code prend 114 caractères.
- La fin du code ferme tout. Avec `}</style>`, la même image prend 120 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 480 pixels s'écartent de la cible de plus de 8 sur un canal. Ils sont tous sur des bords des carrés olive. 138q font 130,4px, ces bords tombent donc entre deux pixels : 29,6 ; 109,6 ; 290,4 et 370,4 en largeur, 59,6 et 240,4 en hauteur. Bords de la cible : 30, 110, 290, 370, 60 et 240. Avec `130px` à la place de `138q` (112 caractères), il ne reste aucun de ces 480 pixels. Avec `55px`, `130px` et `40px`, aucun pixel n'est différent. Le juge de CSS Battle donne au code 100 % de ressemblance.
