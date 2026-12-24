---
title: "Douze carrés, dont deux cachés dans le cadre : un calendrier en 162 caractères"
ref: 2025-08-02
permalink: /fr/2025/08/02/douze-carres-dont-deux-caches/
description: "Comment cinq bordures sur html, body, p, h2 et h1, et une marge en em, dessinent le cadre et les dix carrés de la cible CSS Battle du 2 août 2025."
target: /assets/targets/2025-08-02.png
target_url: https://cssbattle.dev/play/XB5N3yznafRYaug2oWEO
colors: ["#31938c", "#ffffff"]
player: selenit
chars: 162
score: 685.41
match: 100
code: |
  <p><h2><h1><style>*{border:solid 5pc#31938C}&{margin:-55-20;border-radius:25vw;*{margin:60 30 30;*{border:5vh dashed#fff;width:150;margin:35 min(6.3em - 352%)-115
---

La cible du 2 août ressemble à un calendrier. Un cadre blanc aux coins arrondis est posé sur un fond turquoise. À l'intérieur, un panneau turquoise contient dix petits carrés blancs, en rangées de trois, quatre et trois. Ilya Streltsyn dessine le tout avec des bordures, sur cinq boîtes. Chaque rangée est une bordure en tirets, avec quatre carrés. Les trois rangées ont la même marge, mais pas la même taille de texte : deux d'entre elles glissent donc sur le côté. Un carré de chacune arrive alors sur le cadre blanc, où il ne se voit pas.

Les **Couleurs pédagogiques** montrent les deux carrés cachés, et la **Vue large** montre la bordure de html qui dépasse du canevas.

{% include animations/2025-08-02.html lang=page.lang %}

## Le code, aéré

```css
<p><h2><h1>                         /* trois rangées : texte de 16px, 24px et 32px */
<style>
* {
  border: solid 5pc#31938C          /* 80px, sur html et body */
}
& {                                 /* html */
  margin: -55-20;                   /* 440 × 410px, plus grand que le canevas */
  border-radius: 25vw;              /* 100px dehors, 20px dedans */
  * {                               /* body */
    margin: 60 30 30;               /* 220 × 160px, rempli par ses bordures */
    * {                             /* p, h2 et h1 */
      border: 5vh dashed#fff;       /* 15px : remplace la bordure turquoise */
      width: 150;                   /* 180px avec les bordures */
      margin:
        35                          /* en haut */
        min(6.3em - 352%)           /* côtés : -110,4px, -60px, -9,6px */
        -115                        /* en bas : la rangée suivante monte */
```

## Comment ça marche

### 1. Cinq boîtes, trois règles

Le navigateur ajoute html, head et body. Un titre ne peut pas contenir un autre titre : `<h1>` ferme donc `<h2>`, et `<h2>` ferme `<p>`. Les trois balises sont côte à côte dans body. La balise `<style>` se retrouve dans h1. head et style ne sont pas affichés. Il reste cinq boîtes.

Les règles sont imbriquées, et chaque niveau descend d'un cran :

- `*` vise tout ;
- `&` vise html ;
- `*` dans `&{…}` vise tout ce qui est dans html, donc body et ses enfants ;
- `*` à l'intérieur de celui-ci commence un niveau plus bas, aux enfants de body.

Quand deux règles donnent la même propriété, c'est ici la dernière qui gagne. p, h2 et h1 perdent donc la bordure turquoise et les marges de body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -20 à 420 | -55 à 355 | 440 × 410px |
| body | 90 à 310 | 85 à 245 | 220 × 160px |
| p | 59,6 à 239,6 | 200 à 230 | 180 × 30px |
| h2 | 110 à 290 | 150 à 180 | 180 × 30px |
| h1 | 160,4 à 340,4 | 100 à 130 | 180 × 30px |

### 2. html fait le fond et les coins arrondis

`5pc` fait 5 × 16 = 80px. Les marges de html sont négatives, html est donc plus grand que le canevas : 400 + 2 × 20 = 440px de large et 300 + 2 × 55 = 410px de haut. Sa bordure couvre les bords du canevas et laisse un trou de 280 × 250px, de (60 ; 25) à (340 ; 275).

Rien dans le code ne peint ce trou. On y voit le blanc de la page.

`25vw` fait 100px. C'est le rayon à l'extérieur de la bordure. À l'intérieur, il perd l'épaisseur de la bordure : 100 − 80 = 20px. Les coins extérieurs sont coupés aussi, mais tout ce qu'ils enlèvent est hors du canevas.

### 3. body n'est que bordure

Avec 30px de chaque côté, body fait 280 − 2 × 30 = 220px de large. Sa hauteur est de 250 − 60 − 30 = 160px. Ses bordures prennent 2 × 80 = 160px dans les deux sens. Le contenu fait 60px de large et 0px de haut : une ligne au milieu du panneau, à y = 165. Le panneau est tout turquoise, sans aucun fond.

Les 60px qui restent serviront plus loin : les pourcentages des enfants se calculent dessus.

### 4. Une bordure en tirets, quatre carrés

p, h2 et h1 sont vides et n'ont pas de hauteur. `5vh` fait 15px, chaque boîte fait donc 15 + 0 + 15 = 30px de haut, et 150 + 2 × 15 = 180px de large.

Un tiret est deux fois plus long qu'épais : ici, 30 × 15px. Les tirets de la bordure du haut sont posés juste sur ceux de la bordure du bas, et chaque paire fait un carré de 30 × 30px. Les bordures gauche et droite font partie du premier et du dernier carré. Il y a la place pour quatre carrés et trois espaces de 20px : 4 × 30 + 3 × 20 = 180px.

### 5. Les rangées montent

p vient en premier, 35px sous la ligne au milieu de body : 165 + 35 = 200. Ensuite, la marge du bas d'une boîte et la marge du haut de la suivante fusionnent. L'une est négative et l'autre positive, elles s'additionnent donc : 35 − 115 = -80px. La boîte fait 30px de haut, la suivante commence donc à 30 − 80 = -50px de la précédente. h2 est à y = 150, et h1 à y = 100. La première balise est la rangée du bas.

### 6. La taille du texte décale les rangées

`min()` n'a qu'une seule valeur à comparer. Il est là parce qu'une soustraction dans une marge a besoin d'une fonction de calcul. `352%` se calcule sur les 60px du contenu de body : 211,2px. Le `em` dépend de la boîte :

| | taille du texte | 6.3em | moins 211,2px | bord gauche |
| --- | --- | --- | --- | --- |
| p | 16px | 100,8px | -110,4px | 59,6 |
| h2 | 24px | 151,2px | -60px | 110 |
| h1 | 32px | 201,6px | -9,6px | 160,4 |

D'une balise à la suivante, le texte grandit de 8px, la rangée se décale donc de 6,3 × 8 = 50,4px. C'est presque un carré plus un espace, soit 50px. Dans mon Chrome, les carrés des trois rangées sont peints dans les mêmes colonnes, sur des pixels entiers.

### 7. Deux carrés disparaissent

Les trois rangées ont douze carrés. Le premier carré de p est peint de x = 60 à x = 90, et le dernier de h1 de x = 310 à x = 340. Ce sont les deux côtés du cadre blanc, larges de 30px chacun. Blanc sur blanc, ces carrés ne se voient pas. Avec des tirets rouges, ils apparaissent tous les deux.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| cadre blanc, extérieur | 60 à 340 | 25 à 275 |
| panneau turquoise | 90 à 310 | 85 à 245 |
| rangée du haut | 160, 210, 260 | 100 à 130 |
| rangée du milieu | 110, 160, 210, 260 | 150 à 180 |
| rangée du bas | 110, 160, 210 | 200 à 230 |

Pour les rangées, x est le bord gauche de chaque carré de 30px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La première bordure est écrite sur `*`, et celle en tirets la remplace sur les rangées. Avec `&,&>*` à la place du premier `*`, seuls html et body ont la bordure turquoise, et la même image prend 166 caractères.
- `min(` prend un caractère de moins que `calc(`. Avec `calc(`, la même image prend 163 caractères.
- `6.3em` et `352%` donnent des pas de 50,4px. Pour des pas de 50px exactement, `6.25em - 350%` donne la même image en 163 caractères.
- `352%` remplace `211.2px`. Écrite en pixels, la même image prend 165 caractères.
- Les balises choisissent les tailles de texte. Avec `<p><p><p>` (160 caractères), les trois rangées se placent toutes comme celle du bas, et 2 700 pixels changent : trois carrés.
- Avec un simple `-60` sur les côtés (147 caractères), les douze carrés sont visibles, et 1 800 pixels changent : les deux carrés qui devraient être cachés.
- Avec `solid` à la place de `dashed` (161 caractères), chaque rangée est une barre pleine, et 5 400 pixels changent.
- Sans le `-115` (158 caractères), les rangées descendent au lieu de monter, body devient plus haut, et 17 507 pixels changent.
- Sans l'arrondi (143 caractères), 419 pixels changent, tous dans les quatre coins du cadre.
- `5pc` prend un caractère de moins que `80px`, `5vh` un de moins que `15px`, et `25vw` un de moins que `100px`. Chacune de ces valeurs donne la même image en 163 caractères.
- Les marges et la largeur n'ont pas d'unité : sans doctype, le navigateur les lit en pixels. Avec `px`, la même image prend 179 caractères.
- Pas d'espace avant un `#` ou un signe moins, sauf dans `min()`, où le moins en a besoin de chaque côté. Un espace avant chaque `#` donne la même image en 164 caractères, et un espace avant `-20` et `-115` aussi.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `* * *{`, la même image prend 168 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 173 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 141 pixels diffèrent de la cible. Ils sont tous sur les bords des quatre coins arrondis du cadre, à moins de 1px de la courbe. Les bords rectilignes et les dix carrés sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la largeur sans unité sont ignorées, et 45 938 pixels changent. Avec un doctype et des `px` partout, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
