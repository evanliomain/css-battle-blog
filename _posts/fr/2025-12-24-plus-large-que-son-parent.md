---
title: "Plus large que son parent : un bloc à deux languettes entre deux barres en 105 caractères"
ref: 2025-12-24
permalink: /fr/2025/12/24/plus-large-que-son-parent/
description: "Comment une seule bordure sur html, body et p, et des marges qui font dépasser p de body, dessinent le bloc bleu et les deux barres de la cible CSS Battle du 24 décembre 2025."
target: /assets/targets/2025-12-24.png
target_url: https://cssbattle.dev/play/H9JrvODFbvSNLt55U6CA
colors: ["#302562", "#0098d1"]
player: emohdaziz
chars: 105
score: 747.04
match: 100
code: |
  <p><stYle>*{border-block:2cm solid#0098d1;margin:-35 115;*{background:#302562;margin:6%45;*{margin:-50-70
---

La cible du 24 décembre montre un grand bloc bleu au milieu d'un fond violet foncé. Une languette plus étroite dépasse au-dessus et en dessous, et deux barres bleues touchent les bords haut et bas. Mohamed Ali dessine tout avec une seule bordure, partagée par trois boîtes imbriquées : html, body et p. Seules les marges changent d'une boîte à l'autre, et celles de p sont négatives : il est plus large que body, son parent.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre ce qui dépasse du canevas.

{% include animations/2025-12-24.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* body > p, sans rien à afficher */
<stYle>
* {                                 /* html, body et p */
  border-block: 2cm solid#0098d1;   /* 75px en haut, 75px en bas */
  margin: -35 115;                  /* html : 170px, dépasse du canevas */
  * {                               /* body et p */
    background: #302562;            /* le canevas */
    margin: 6%45;                   /* body : 10,2px et 45px */
    * {                             /* p */
      margin: -50-70                /* p dépasse de body */
```

## Comment ça marche

### 1. Trois boîtes, trois règles

Le navigateur ajoute html, head et body. La balise `<stYle>` se retrouve dans p : la casse ne compte pas dans les noms de balises, c'est donc une balise style normale. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et p.

Chaque `*` imbriqué descend d'un niveau :

- le premier vise html, body et p ;
- le deuxième demande un parent : il vise body et p ;
- le troisième demande un parent et un grand-parent : il vise p.

Quand plusieurs règles donnent une marge à la même boîte, la dernière gagne. Chaque boîte a donc sa propre marge, et les trois partagent la bordure.

### 2. Trois fois la même bordure

`border-block` met une bordure en haut et en bas, pas sur les côtés. `2cm` fait 75,59px, et Chrome la dessine à 75px.

Aucune largeur et aucune hauteur n'est écrite. La largeur de chaque boîte est ce que ses marges laissent, et les bordures font l'essentiel de la hauteur.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 115 à 285 | -35 à 335,38 | 170 × 370,38px |
| body | 160 à 240 | 50,19 à 250,19 | 80 × 200px |
| p | 90 à 310 | 75,19 à 225,19 | 220 × 150px |

À l'écran, les bords tombent sur des pixels entiers : les formes sont nettes.

### 3. html fait les deux barres

115px de chaque côté laissent 400 − 2 × 115 = 170px. La marge de -35px en haut fait monter html au-dessus du canevas. Sa bordure du haut va de y = -35 à y = 40 : 40px sont visibles.

En bas, la bordure va de y = 260 à y = 335. Le canevas s'arrête à 300 : là aussi, 40px sont visibles.

### 4. body fait les languettes

`6%` est une part de la largeur du parent, même pour les marges du haut et du bas. Dans html, cela fait 6 % de 170 = 10,2px. C'est l'écart violet entre une barre et une languette.

Sur les côtés, 170 − 2 × 45 = 80px : la largeur des languettes.

### 5. p fait le bloc

p n'a rien à afficher, sa hauteur entre les bordures est donc de 0. Ses deux bordures se touchent : 75 + 0 + 75 = 150px. La limite entre les deux, à y = 150, ne se voit pas, car elles ont la même couleur.

Une marge négative fait dépasser une boîte de son parent. Avec -70px de chaque côté, p fait 80 + 2 × 70 = 220px de large.

Les -50px en haut et en bas font deux choses :

- p monte de 50px, par-dessus la bordure du haut de body ;
- p ne compte que pour 150 − 50 − 50 = 50px dans body. body fait donc 75 + 50 + 75 = 200px de haut.

p est peint après body. Il cache 50px de chaque bordure de body, et il en reste 25px au-dessus et en dessous : les deux languettes.

### 6. Un seul fond pour le canevas

html n'a pas de fond, celui de body va donc à tout le canevas. J'ai essayé un rouge transparent sur body : sa boîte a le même aspect que le reste du canevas, la couleur n'y est donc pas peinte une seconde fois.

p a le même fond, mais il n'est que sous ses propres bordures. Avec `red` sur p, aucun pixel ne change.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| barre du haut | 115 à 285 | 0 à 40 | 170 × 40px |
| languette du haut | 160 à 240 | 50 à 75 | 80 × 25px |
| bloc | 90 à 310 | 75 à 225 | 220 × 150px |
| languette du bas | 160 à 240 | 225 à 250 | 80 × 25px |
| barre du bas | 115 à 285 | 260 à 300 | 170 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `border-block` ne touche pas aux côtés. Avec `border` (99 caractères), html, body et p ont aussi des bordures à gauche et à droite, et 34 050 pixels changent.
- `2cm` prend un caractère de moins que `75px`, qui donne la même image en 106 caractères.
- `6%45` n'a pas besoin d'espace : le `%` termine la première valeur. Avec `10 45`, la même image prend 106 caractères. Avec `45` seul (103 caractères), l'écart fait 45px de haut, et 18 200 pixels changent.
- `-50-70` n'a pas besoin d'espace non plus : le signe moins commence une nouvelle valeur. Avec un espace, la même image prend 106 caractères.
- Les -50px comptent autant que les -70px. Avec `0-70` (103 caractères), body fait 300px de haut et p est 50px plus bas : 15 700 pixels changent.
- Sans les -35px, avec `margin:0 115` (103 caractères), tout est 35px plus bas, et 19 300 pixels changent.
- `<p>` donne la troisième boîte pour trois caractères. Sans lui (102 caractères), il ne reste au milieu que les deux bordures de body, à 50px l'une de l'autre, et 25 000 pixels changent.
- Les règles sont imbriquées. Avec `}*>*{` et `}p{` à la place des deux `;*{`, la même image prend 107 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, `-50px -70px` a de nouveau besoin de son espace, et la même image prend 116 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 106 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 116 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : aucun pixel ne diffère.

html descend jusqu'à y = 335, la page peut donc défiler. Mon rendu cache la barre de défilement. Avec une barre de 15px, la fenêtre ne fait plus que 385px de large, et les bords droits des formes se décalent de 15px vers la gauche. 4 580 pixels changent, sans compter la barre elle-même.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 67 144 pixels changent. Avec les `px` en plus, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
