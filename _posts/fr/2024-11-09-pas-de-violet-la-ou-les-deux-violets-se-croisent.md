---
title: "Pas de violet là où les deux violets se croisent : trois rectangles en 108 caractères"
ref: 2024-11-09
permalink: /fr/2024/11/09/pas-de-violet-la-ou-les-deux-violets-se-croisent/
description: "Comment une marge et trois ombres, dont deux transparentes, dessinent les trois rectangles de la cible CSS Battle du 9 novembre 2024."
target: /assets/targets/2024-11-09.png
target_url: https://cssbattle.dev/play/XoIJKqrbMPRkdBbK9NaT
colors: ["#e38f66", "#632f6d", "#aa445f"]
player: beo
chars: 108
score: 742.9
match: 100
code: |
  <style>*{margin:40 60;background:#E38F66;box-shadow:-97q -87q 0 34q#3279,97q 87q 0 34q#3279,0 0 0 9in#AA445F
---

La cible du 9 novembre montre un rectangle orange au centre, sur un fond rouge rosé. Derrière lui, deux grands rectangles violets remplissent deux angles opposés, en haut à gauche et en bas à droite. Beo dessine tout avec une marge, un fond et trois ombres, donnés à html et à body. Le violet est un bleu nuit transparent posé sur le rouge. Deux couches seraient plus sombres, et les deux rectangles violets se croisent bien. Mais ils se croisent sous le rectangle orange, là où le navigateur ne peint aucune ombre.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres, et la **Vue large** montre jusqu'où elles dépassent du canevas.

{% include animations/2024-11-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html, et body aussi */
  margin: 40 60;               /* html : 280 × 220px, body : 160 × 140px */
  background: #E38F66;         /* orange */
  box-shadow:
    -97q -87q 0 34q#3279,      /* en haut à gauche, transparente */
    97q 87q 0 34q#3279,        /* en bas à droite, transparente */
    0 0 0 9in#AA445F           /* tout autour, opaque */
```

## Comment ça marche

### 1. La même marge, deux fois

Le navigateur ajoute html, head et body. La balise `<style>` va dans head. head et style ne sont pas affichés, il reste donc deux boîtes, et `*` vise les deux.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge peut se passer d'unité, et html et body remplissent la hauteur qu'on leur donne, moins leurs marges :

- html : 400 − 2 × 60 = 280px de large, 300 − 2 × 40 = 220px de haut ;
- body, dans html : 280 − 2 × 60 = 160px de large, 220 − 2 × 40 = 140px de haut.

| | x | y |
| --- | --- | --- |
| html | 60 à 340 | 40 à 260 |
| body | 120 à 280 | 80 à 220 |

body est le rectangle orange de la cible.

### 2. Ce que html peint est recouvert

html a le même fond et les mêmes ombres que body. Son fond va à tout le canevas. Ses ombres entourent sa boîte.

Puis vient body, peint après. Sa troisième ombre, `0 0 0 9in`, n'a ni décalage ni flou, seulement un étalement de 9 × 96 = 864px. Elle est opaque, et elle va bien plus loin que les bords du canevas. Elle couvre tout ce qui entoure body, et body lui-même est orange.

Pour vérifier, j'ai donné à html un fond vert vif, deux ombres cyan et une bleue. Aucun pixel ne change. Tout ce qu'on voit vient de body.

### 3. Un violet fait de bleu nuit et de rouge

`#3279` a quatre chiffres. C'est la version courte de `#33227799` : le bleu nuit `#332277`, avec une opacité de 153/255, soit 60 %. Le reste laisse passer le rouge `#AA445F` :

- rouge : 0,6 × 51 + 0,4 × 170 = 98,6 ;
- vert : 0,6 × 34 + 0,4 × 68 = 47,6 ;
- bleu : 0,6 × 119 + 0,4 × 95 = 109,4.

Dans mon rendu, le violet est `#632f6d`. Sur la cible, c'est `#62306d`.

La première ombre d'une liste est peinte au-dessus des autres. Le rouge doit donc venir en dernier, sous les deux autres.

### 4. Deux bords à atteindre

Chaque ombre violette est une copie de body, déplacée, puis agrandie de chaque côté par son étalement. `1q` est un quart de millimètre, environ 0,945px. L'étalement reprend une partie du décalage, un bord se déplace donc de la différence :

- en largeur : 97q − 34q = 63q, soit 59,53px ;
- en hauteur : 87q − 34q = 53q, soit 50,08px.

| | calculé | sur la cible |
| --- | --- | --- |
| violet en haut à gauche, bord droit | x = 280 − 59,53 = 220,47 | x = 220 |
| violet en haut à gauche, bord du bas | y = 220 − 50,08 = 169,92 | y = 170 |
| violet en bas à droite, bord gauche | x = 120 + 59,53 = 179,53 | x = 180 |
| violet en bas à droite, bord du haut | y = 80 + 50,08 = 130,08 | y = 130 |

Des autres côtés, le décalage et l'étalement s'ajoutent : 97q + 34q = 131q, soit 123,78px. body est à 120px des bords gauche et droit du canevas, le violet les dépasse donc de 3,78px. En haut et en bas, il dépasse de 34,33px.

### 5. Là où les deux violets se croisent

Les deux copies partagent un rectangle au centre : de x = 179,53 à x = 220,47, et de y = 130,08 à y = 169,92. Cela fait environ 40 × 40px, avec deux couches de bleu nuit transparent.

Ce rectangle est à l'intérieur de body, et une boîte ne peint jamais ses ombres extérieures sous elle-même. Pour vérifier, j'ai rendu body transparent et html cyan. Le rectangle du milieu devient entièrement cyan, sur ses 22 400 pixels, sans trace de violet.

Pour voir à quoi ressemblerait le croisement, j'ai essayé une boîte plus petite, de 40 × 20px, avec un étalement plus grand qui garde les bords des ombres en place. Le croisement dépasse alors autour de la boîte, et il est `#462672`, plus sombre que le reste.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `*` applique la marge deux fois, ses nombres sont donc plus petits. Avec html seul, `&{margin:80 120`, la même image prend 109 caractères.
- `#3279` prend deux caractères de moins qu'une couleur à six chiffres, et il est là deux fois. Avec le `#632F6D` opaque, la même image prend 112 caractères.
- J'ai calculé le résultat de toutes les couleurs à quatre chiffres sur le rouge. `#3279` est la plus proche du violet de la cible : elle est à 0,6 niveau au plus sur chaque canal, et la suivante, `#2278`, est à 1,9 niveau.
- L'ordre des deux violets ne compte pas, puisque leur croisement n'est pas peint. Avec le deuxième en premier (108 caractères aussi), j'obtiens la même image. Le rouge doit être en dernier : écrit en premier (108 caractères aussi), il cache les deux violets, et 56 960 pixels changent.
- Plusieurs séries de nombres marchent. Les deux différences doivent rester à 63q et 53q. De `95q 85q 0 32q` à `99q 89q 0 36q`, la même image prend 108 caractères. Avec `94q 84q 0 31q`, les ombres s'arrêtent 1,89px avant les bords du canevas, et 680 pixels changent. Avec `100q 90q 0 37q`, la même image prend 110 caractères.
- Sans l'étalement, `-97q -87q#3279,97q 87q#3279` (96 caractères), les copies violettes restent aussi petites que body, et 21 146 pixels changent.
- `97q`, `87q` et `34q` prennent chacun un caractère de moins que `92px`, `82px` et `32px`. Avec les px, le code prend 114 caractères. Les bords tombent sur des pixels entiers, et 400 pixels changent, tous le long de ces bords.
- `9in` est plus que suffisant : `2in` donne la même image, en 108 caractères aussi. Avec `1in`, le rouge de body s'arrête 24px avant les bords gauche et droit du canevas. Les ombres violettes de html s'y voient, et 10 080 pixels changent. Avec `120px`, juste assez, la même image prend 110 caractères.
- Sans l'ombre rouge (91 caractères), l'arrière-plan est orange, le violet change aussi, et 97 600 pixels changent.
- Le fond reste dans la règle partagée. Avec `}&{background:#E38F66` pour html seul, la même image prend 110 caractères.
- L'espace de `-97q -87q` doit rester. Sans lui (107 caractères), le navigateur ignore toute la liste, et le canevas est entièrement orange. C'est pareil sans le `#` des deux `3279` (106 caractères).
- Pas d'espace avant le `#` des ombres. Avec les trois espaces, la même image prend 111 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 112 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, et ses couleurs varient un peu près des bords. Ses aplats sont `#e28f65`, `#62306d` et `#ab445f`. Dans mon Chrome (version 159 au moment d'écrire), j'obtiens `#e38f66`, `#632f6d` et `#aa445f` : un niveau d'écart par canal au plus.

159 pixels diffèrent de plus de 21 niveaux sur 255. Ils sont tous dans les colonnes x = 179 et x = 220, où le violet s'arrête au milieu d'un pixel. Avec `92px`, `82px` et `32px`, et avec les trois couleurs de la cible, 4 448 pixels diffèrent encore, de 21 niveaux au plus. Ils sont tous à 6px d'un bord au plus. L'animation montre les formes là où la cible les place.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 83 082 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 40px de haut, body 0px, et 65 271 pixels changent. Avec `height:220px` sur html et `height:140px` sur body en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
