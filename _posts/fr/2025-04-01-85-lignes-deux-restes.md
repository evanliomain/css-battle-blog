---
title: "85 lignes, deux restes : six blocs en 74 caractères"
ref: 2025-04-01
permalink: /fr/2025/04/01/85-lignes-deux-restes/
description: "Comment un seul dégradé, décalé de 85 lignes sur html et sur body, dessine les six blocs de la cible CSS Battle du 1er avril 2025."
target: /assets/targets/2025-04-01.png
target_url: https://cssbattle.dev/play/XvTml39fx0hCsxmeIrGk
colors: ["#51a499", "#eac049"]
player: beo
chars: 74
score: 797.59
match: 100
code: |
  <style>*{background:conic-gradient(#51A499,50%,#EAC049 0)85lh;margin:30-50
---

La cible du 1er avril montre six blocs en deux couleurs, comme un damier irrégulier. Les rangées du haut et du bas sont jaunes puis sarcelle. Celle du milieu, trois fois plus haute, est sarcelle puis jaune. Beo écrit une seule règle, pour html et body : le même dégradé, la même marge, le même décalage de 85 lignes. Les deux boîtes n'ont pas la même largeur, le même décalage met donc des couleurs opposées au même endroit.

La **Vue large** montre les deux boîtes qui dépassent du canevas, et les **Couleurs pédagogiques** permettent de les distinguer.

{% include animations/2025-04-01.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                         /* html et body */
  background:
    conic-gradient(#51A499, 50%, #EAC049 0) /* moitié droite sarcelle, moitié gauche jaune */
    85lh;                                   /* décalé de 1530px */
  margin: 30 -50                            /* chaque boîte fait 100px de plus en largeur que celle qui l'entoure */
```

## Comment ça marche

### 1. Deux boîtes, deux fois la même marge

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, et ni l'un ni l'autre n'est affiché. `*` ne compte donc que pour html et body.

`margin:30-50` veut dire 30px en haut et en bas, et -50px sur les côtés. Une marge négative élargit la boîte : html fait 400 + 2 × 50 = 500px de large. body est dans html et reprend les mêmes marges : 500 + 2 × 50 = 600px.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre et body remplit html, moins leurs marges : 300 − 60 = 240px, puis 240 − 60 = 180px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -50 à 450 | 30 à 270 | 500 × 240px |
| body | -100 à 500 | 60 à 240 | 600 × 180px |

### 2. Un dégradé sans fondu

Un dégradé conique tourne autour du centre de la boîte, dans le sens des aiguilles d'une montre, en partant du haut. Ici, il est sarcelle sur le premier demi-tour et jaune sur le second. La moitié droite est sarcelle, la moitié gauche est jaune.

`50%` est seul entre deux virgules : c'est un repère, l'endroit où le fondu est à mi-chemin. La dernière couleur demande `0`, mais elle ne peut pas passer avant ce repère, le navigateur la repousse donc elle aussi à 50 %. Il ne reste pas de place pour un fondu, et la limite est nette. `#51A499 50%`, avec un espace à la place de la virgule, donne la même image.

### 3. Un décalage, deux restes

C'est le cœur de la solution. `85lh` fait 85 fois la hauteur d'une ligne. Dans mon Chrome, une ligne fait 18px de haut, le dégradé se décale donc de 1530px vers la droite.

Aucune taille n'est donnée : un motif du dégradé est aussi grand que la boîte, et il se répète. Le décaler d'un motif entier ne change rien. Seul le reste compte :

- pour html, 1530 = 3 × 500 + 30 : le motif se décale de 30px ;
- pour body, 1530 = 2 × 600 + 330 : le motif se décale de 330px.

| | un motif commence à | son milieu | autour de x = 230 |
| --- | --- | --- | --- |
| html | -50 + 30 = -20 | -20 + 250 = 230 | jaune, puis sarcelle |
| body | -100 + 330 = 230 | 230 + 300 = 530 | sarcelle, puis jaune |

À x = 230, html a le milieu d'un motif, et body a le bord entre deux motifs. Au milieu, on passe du jaune au sarcelle. Au bord, c'est l'inverse.

Les autres limites sont hors du canevas. Pour html, les plus proches sont à x = -20 et x = 480. Pour body, elles sont à x = -70 et x = 530.

Sans `85lh`, les deux boîtes ont leur limite à x = 200, avec les mêmes couleurs de chaque côté. On ne distingue plus body de html, et il ne reste que deux blocs.

### 4. Les rangées viennent de body

Le fond de html va à tout le canevas, mais ses motifs se mesurent toujours à partir de la boîte de html. C'est pour cela qu'ils font 500px de large, et non 400px.

Les motifs se répètent aussi de haut en bas, tous les 240px. Cela ne se voit pas : la limite est une ligne verticale qui traverse tout le motif, elle continue donc dans le suivant. Les bords haut et bas de html, à y = 30 et y = 270, sont invisibles.

body est peint par-dessus html, dans sa boîte seulement, de y = 60 à y = 240. Ce sont les deux bords entre les rangées. Les 30px de html comptent quand même ici : ils font descendre body, et les 30px de body s'y ajoutent.

Sur la cible, je mesure :

| | y | bloc de gauche | bloc de droite |
| --- | --- | --- | --- |
| rangée du haut | 0 à 60 | jaune, 230px | sarcelle, 170px |
| rangée du milieu | 60 à 240 | sarcelle, 230px | jaune, 170px |
| rangée du bas | 240 à 300 | jaune, 230px | sarcelle, 170px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule longueur sert deux fois. Avec `30px` pour html et `330px` pour body, dans un `*{background-position:330px` imbriqué, la même image prend 102 caractères.
- `30px` seul (74 caractères) convient à html, mais pas à body : ses 72 000 pixels changent. `330px` seul (75 caractères) convient à body, mais pas à html, et 38 400 pixels changent.
- Le décalage doit laisser un reste de 30 quand on le divise par 500, et de 330 quand on le divise par 600. En pixels, 1530 est le premier nombre qui convient, et le suivant est 4530. `1530px` donne la même image en 76 caractères.
- J'ai essayé tous les nombres entiers de `1lh` à `99lh` : seul 85 donne la même image. Avec 84 ou 86, la limite bouge de 18px sur chaque rangée, et 5 400 pixels changent.
- Une seule valeur suffit pour la position. L'autre est alors centrée, et ici elle ne change rien.
- Un dégradé linéaire dessine les deux mêmes moitiés, mais il lui faut un angle. Avec `linear-gradient(90deg,#EAC049 50%,#51A499 0)`, la même image prend 81 caractères.
- Les marges ont besoin de leurs deux valeurs. Avec `margin:30` (71 caractères), html et body font 340px et 280px de large, et 57 000 pixels changent. Avec `margin:0-50` (73 caractères), body couvre toute la hauteur, il ne reste que deux blocs, et 48 000 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 79 caractères.
- `85lh` touche la `)`, et `-50` touche le `30`. Un espace à l'un de ces deux endroits donne la même image en 75 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 83 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bords sont les mêmes que sur la cible : à x = 230, y = 60 et y = 240, au pixel près. L'image de la cible est un JPEG, ses couleurs ne sont donc pas exactes, et les 120 000 pixels diffèrent un peu. Si je classe chaque pixel en sarcelle ou en jaune, selon la couleur la plus proche, aucun ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 61 800 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus html, sa hauteur est de 0, et la rangée du milieu disparaît. 72 000 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
