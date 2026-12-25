---
title: "Chaque boîte commence 25px plus bas : quatre barres montantes en 103 caractères"
ref: 2025-03-30
permalink: /fr/2025/03/30/chaque-boite-commence-25px-plus-bas/
description: "Comment quatre boîtes imbriquées, un padding et une ombre dessinent les quatre barres montantes de la cible CSS Battle du 30 mars 2025."
target: /assets/targets/2025-03-30.png
target_url: https://cssbattle.dev/play/zLo2NHCDQAaTEcBdtCJq
colors: ["#e25c57", "#eddf5a"]
player: selenit
chars: 103
score: 749.87
match: 100
code: |
  <dl><p><style>*{box-shadow:-26q 0#EDDF5A;padding:25 25 0;margin:0-60}&{background:#E25C57;margin:25%265
---

La cible du 30 mars montre quatre barres verticales jaunes sur un fond rouge saumon. Elles sont posées sur la même ligne, et chacune fait 25px de plus que celle à sa gauche, comme une icône de réseau. Ilya Streltsyn utilise quatre boîtes, l'une dans l'autre. Le même padding rend chaque boîte 25px moins haute que sa parente, et la même ombre dessine une barre à gauche de chaque boîte.

Les **Couleurs pédagogiques** montrent quelle boîte fait quelle barre, et la **Vue large** montre la dernière boîte qui dépasse du canevas.

{% include animations/2025-03-30.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                          /* deux boîtes de plus, dans body */
<style>
* {                              /* html, body, dl et p */
  box-shadow: -26q 0#EDDF5A;     /* la barre : une copie, 24,57px à gauche */
  padding: 25 25 0;              /* chaque enfant commence 25px plus bas */
  margin: 0-60                   /* et 60 − 25 = 35px plus à gauche */
}
& {                              /* html */
  background: #E25C57;           /* le canevas */
  margin: 25%265                 /* gagne contre 0-60 : une boîte de 50 × 100px */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. dl va dans body, p dans dl, et la balise `<style>` dans p. head et style ne sont pas affichés. Il reste quatre boîtes, pour quatre barres : html, body, dl et p.

`*` les vise toutes. En dehors de toute autre règle, `&` vise html. Les deux règles donnent une marge à html, et `&` ne pèse pas plus que `*`. C'est donc la dernière écrite qui gagne : html reçoit `25%265`, et les trois autres gardent `0-60`.

### 2. html se réduit à son padding

Une marge en pourcentage se calcule sur la largeur, même en haut et en bas : 25 % de 400px font 100px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 100 = 100px.

Pour la largeur, 400 − 2 × 265 est négatif. Le contenu de html fait 0px de large, et la boîte garde seulement ses deux paddings de côté : 2 × 25 = 50px. Elle va de x = 265 à x = 315.

### 3. Chaque boîte est 25px moins haute

`padding:25 25 0` laisse 25px en haut et rien en bas. Chaque enfant commence donc 25px sous le haut de sa boîte parente, et finit sur la même ligne :

- body remplit html en mode quirks : 100 − 25 = 75px ;
- p est vide, sa hauteur est donc celle de son padding du haut : 25px ;
- dl contient p sous son propre padding : 25 + 25 = 50px, juste ce qui reste dans body.

### 4. Chaque boîte commence 35px plus à gauche

Le padding de côté pousse l'enfant de 25px vers l'intérieur. La marge de -60px le tire vers l'extérieur. Au final, chaque boîte dépasse sa parente de 60 − 25 = 35px de chaque côté, elle est donc 70px plus large.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 265 à 315 | 100 à 200 | 50 × 100px |
| body | 230 à 350 | 125 à 200 | 120 × 75px |
| dl | 195 à 385 | 150 à 200 | 190 × 50px |
| p | 160 à 420 | 175 à 200 | 260 × 25px |

### 5. L'ombre est la barre

`box-shadow:-26q 0` fait une copie de la boîte, décalée vers la gauche. 1q fait un quart de millimètre, environ 0,945px, donc 26q font 24,57px. Une ombre n'est jamais peinte sous sa propre boîte. Il ne reste de la copie que la bande qui dépasse à gauche : 24,57px de large, et la hauteur de la boîte.

Le bord droit de chaque barre est le bord gauche de sa boîte. C'est pour cela que les barres sont décalées de 35px.

| barre | faite par | x | y |
| --- | --- | --- | --- |
| 1re | p | 135,43 à 160 | 175 à 200 |
| 2e | dl | 170,43 à 195 | 150 à 200 |
| 3e | body | 205,43 à 230 | 125 à 200 |
| 4e | html | 240,43 à 265 | 100 à 200 |

### 6. Des boîtes transparentes

Trois des barres sont en partie dans d'autres boîtes. Celle de html est derrière body, dl et p, celle de body est derrière dl et p, et celle de dl est derrière p. Ces boîtes sont peintes par-dessus les barres, mais elles n'ont pas de fond, et les barres restent donc visibles. Seul html a un fond, et il va à tout le canevas.

Sur la cible, les barres vont de x = 135 à 160, de 170 à 195, de 205 à 230 et de 240 à 265. Elles commencent à y = 175, 150, 125 et 100, et finissent toutes à y = 200. Chacune fait 25px de large.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle dessine les quatre barres. Aucune barre n'a sa propre taille ni sa propre position.
- Le fond est dans la règle de html, pas dans celle de `*`. Placé dans `*` (103 caractères aussi), chaque boîte cache les barres derrière elle, il ne reste que les 25px du haut de chaque barre, et 3 750 pixels changent.
- `&` doit venir après `*`. Avec les deux règles inversées (103 caractères aussi), html prend la marge `0-60`, les quatre boîtes commencent toutes hors du canevas, à gauche, et il ne reste aucune barre. 6 250 pixels changent.
- `&` est plus court que `html`, qui donne la même image en 106 caractères.
- Le `0` du padding garde les barres sur la même ligne. Avec `padding:25` (98 caractères), les barres s'allongent aussi vers le bas, jusqu'à 200px de haut pour la plus grande, et 6 250 pixels changent.
- `<dl>` est une boîte qui peut contenir p. Avec `<div>`, la même image prend 104 caractères. Avec un deuxième `<p>` à la place (102 caractères), les deux p se suivent dans l'arbre au lieu d'être l'un dans l'autre : la plus petite barre manque, et 625 pixels changent.
- `25%` est aussi long que `100`, mais le `%` n'a pas besoin d'espace après lui. Avec `100 265`, la même image prend 104 caractères.
- `-26q` prend un caractère de moins que `-25px`. Avec `-25px` (104 caractères), les barres font exactement 25px de large, et 250 pixels changent : la colonne de gauche de chaque barre.
- La couleur est dans l'ombre. Avec `color:EDDF5A` à côté, la même image prend 109 caractères.
- Pas d'espace avant le `#` de l'ombre, ni avant le signe moins de la marge. Avec l'un ou l'autre de ces espaces, la même image prend 104 caractères.
- Les paddings et les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 111 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 112 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son fond est surtout `#e15c57`, pas `#e25c57`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère alors de la cible. Le bord gauche de chaque barre est 0,43px trop à droite, et les autres bords sont en place.

Il faut masquer les barres de défilement : p dépasse de 20px à droite du canevas. Avec des barres de défilement visibles de 15px, les 25 % se calculent sur 385px, et les barres finissent à y = 196,25 au lieu de 200.

La page ne doit pas avoir de doctype. Avec un doctype, les paddings et les marges sans unité sont ignorés, et il ne reste aucune barre. Avec un doctype et `px`, l'image est de nouveau la même : les paddings suffisent à donner les quatre hauteurs. Le juge de CSS Battle donne 100 % au code officiel.
