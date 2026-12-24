---
title: "Neuf points, cinq visibles : une rangée de disques en 140 caractères"
ref: 2025-05-06
permalink: /fr/2025/05/06/neuf-points-cinq-visibles/
description: "Comment une seule bordure pointillée, à la taille du texte de body, h2 et h1, dessine les cinq disques verts de la cible CSS Battle du 6 mai 2025."
target: /assets/targets/2025-05-06.png
target_url: https://cssbattle.dev/play/KqqVsiGHvJ8j5uxoMofQ
colors: ["#4e4b44", "#ebf6f0", "#4a9a86"]
player: selenit
chars: 140
score: 705.33
match: 100
code: |
  <h2><h1><style>&{background:#4E4B44;border-top:solid 58vw#EBF6F0;*{border-top:5ch dotted#4A9A86;margin:-5%36;*{margin:-50 min(9em - 41vw)-70
---

La cible du 6 mai montre cinq disques verts en rangée, sur la ligne entre un ciel blanc verdâtre et un sol brun gris. Ils grandissent jusqu'au milieu, puis rapetissent. Ilya Streltsyn donne la même bordure pointillée du haut à body, h2 et h1. Son épaisseur suit la taille du texte, chaque boîte a donc des points plus gros que la précédente. Les trois bordures ont neuf points en tout, et quatre d'entre eux finissent sous de plus gros.

Les **Couleurs pédagogiques** montrent de quelle boîte vient chaque disque.

{% include animations/2025-05-06.html lang=page.lang %}

## Le code, aéré

```css
<h2><h1>                               /* deux titres vides, côte à côte dans body */
<style>
& {                                    /* html */
  background: #4E4B44;                 /* le sol, sur tout le canevas */
  border-top: solid 58vw#EBF6F0;       /* le ciel : 232px */
  * {                                  /* body, h2 et h1 */
    border-top: 5ch dotted#4A9A86;     /* 40px, 60px, 80px dans mon Chrome */
    margin: -5%36;                     /* body : monte de 20px, 328px de large */
    * {                                /* h2 et h1 seulement */
      margin: -50 min(9em - 41vw)-70   /* côtés : 52px pour h2, 124px pour h1 */
```

## Comment ça marche

### 1. Une bordure fait le ciel

Le fond brun gris de html couvre tout le canevas. Sa bordure du haut est peinte par-dessus. `58vw` fait 58 % des 400px du canevas : 232px. Les derniers 300 − 232 = 68px sont le sol.

Tout le reste est dans html, et commence donc sous cette bordure, à y = 232.

### 2. Trois boîtes, une bordure pointillée

Un h1 ne peut pas rester ouvert dans un h2 : quand le navigateur lit `<h1>`, il ferme le h2. Les deux titres sont donc côte à côte, tous les deux dans body.

`*` à l'intérieur de `&{…}` vise tout ce qui est dans html. body, h2 et h1 ont donc tous la bordure. Dans une bordure `dotted`, chaque point est aussi large que la bordure est épaisse. `5ch` fait cinq fois la largeur d'un 0, qui suit la taille du texte de chaque boîte. Dans mon Chrome :

| | texte | largeur d'un 0 | bordure |
| --- | --- | --- | --- |
| body | 16px | 8px | 40px |
| h2 | 24px | 12px | 60px |
| h1 | 32px | 16px | 80px |

Ce sont les tailles des disques de la cible : 40, 60, 80, 60 et 40px. Les boîtes sont vides et n'ont pas de fond, seuls les points se voient.

### 3. Trois rangées sur la même ligne

Pour que ses points soient centrés sur y = 232, chaque bordure doit commencer plus haut, de la moitié de son épaisseur : à 212, 202 et 192.

- **body** : une marge en % est une part de la largeur, même en haut. `-5%` fait -20px : 232 − 20 = 212.
- **h2** : l'intérieur de body commence sous sa bordure, à 212 + 40 = 252. Avec `-50`, h2 commence à 202.
- **h1** : h2 finit à 202 + 60 = 262. Entre h2 et h1, deux marges se rencontrent : le `-70` sous h2 et le `-50` au-dessus de h1. Deux marges négatives qui se touchent ne s'ajoutent pas, seule la plus grande compte : 262 − 70 = 192.

J'ai vérifié ce dernier point en mettant -60 à la place de `-50` : h2 passe à 192, et h1 à 182, toujours 70px au-dessus du bas de h2.

### 4. Une marge pour deux largeurs

body a 36px de chaque côté, il fait donc 400 − 2 × 36 = 328px de large. Il faut ensuite deux marges différentes sur les côtés des titres, et `9em - 41vw` donne les deux. `1em` est la taille du texte, et `41vw` fait 164px :

- h2 : 9 × 24 − 164 = 52px, ce qui laisse 328 − 2 × 52 = 224px ;
- h1 : 9 × 32 − 164 = 124px, ce qui laisse 328 − 2 × 124 = 80px.

`min()` avec une seule valeur n'a rien à comparer. Il n'est là que parce qu'une soustraction a besoin d'une fonction autour d'elle.

### 5. Neuf points, cinq visibles

Le navigateur choisit le nombre de points, et les répartit d'un bout à l'autre de la bordure. J'ai coloré chaque bordure seule dans mon Chrome pour les compter :

| | largeur | points | centres (x) |
| --- | --- | --- | --- |
| body | 328px | 5 | 56, 128, 200, 272, 344 |
| h2 | 224px | 3 | 118, 200, 282 |
| h1 | 80px | 1 | 200 |

h2 et h1 viennent après body, ils sont donc peints par-dessus. Les points de 60px de h2 couvrent le deuxième et le quatrième point de body. Le point de h1 couvre les deux points du milieu. Tout est du même vert, et il reste cinq disques à voir.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul calcul remplace deux marges. Avec `*{margin:-50 52}h1{margin:-70 124`, la même image prend 142 caractères.
- Avec 52px pour les deux titres, `margin:-50 52-70` (127 caractères), h1 est aussi large que h2 et montre deux points. 6 591 pixels changent.
- `min(` prend un caractère de moins que `calc(`. Avec `calc(`, la même image prend 141 caractères.
- Les espaces autour du signe moins doivent rester. Sans le second (139 caractères), toute la marge est ignorée, les titres reprennent `-5%36`, et 11 976 pixels changent.
- `5ch` grandit avec le texte. Avec `40px` (141 caractères), tous les points font 40px de large, et 7 163 pixels changent. `2.5em` donne la même image en 142 caractères.
- L'ordre des titres compte. Avec `<h1><h2>` (140 caractères aussi), h2 est peint par-dessus h1, les deux rangées sont 10px trop bas, et 4 592 pixels changent.
- Sans le dernier `-70` (137 caractères), h1 est 20px trop bas, et 3 022 pixels changent.
- `-5%` se passe d'espace après lui, pas `-20`. Avec `-20 36`, la même image prend 141 caractères.
- `58vw` prend un caractère de moins que `232px`. Avec `232px`, la même image prend 141 caractères.
- Les règles sont imbriquées. Avec les trois règles côte à côte, `&{`, `& *{` et `& * *{`, la même image prend 146 caractères.
- Les marges n'ont pas d'unité : la page n'a pas de doctype, elle est donc en mode quirks, qui les lit en pixels. Avec `px`, la même image prend 146 caractères.
- Pas d'espace avant les deux `#` des bordures. Avec ces espaces, la même image prend 142 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 151 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 997 pixels diffèrent de la cible. Ils sont tous sur les bords des cinq disques, à moins de 1px du cercle. Le ciel, le sol et la ligne qui les sépare sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 15 717 pixels changent. Avec `px` en plus, les bordures reprennent leur place, et seuls 263 pixels changent, sur les bords des disques. Le juge de CSS Battle donne 100 % au code officiel.
