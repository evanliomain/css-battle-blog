---
title: "Chaque boîte tourne une fois de plus : un serpent carré en 143 caractères"
ref: 2025-11-17
permalink: /fr/2025/11/17/chaque-boite-tourne-une-fois-de-plus/
description: "Comment une bordure et un demi-tour, partagés par html, body et p, dessinent la ligne en serpent de la cible CSS Battle du 17 novembre 2025."
target: /assets/targets/2025-11-17.png
target_url: https://cssbattle.dev/play/kc4dQiMabuiAleahvC4G
colors: ["#fef7f5", "#555fd9"]
player: to1ne
chars: 143
score: 702.36
match: 100
code: |
  <p><style>*{scale:-1;background:#fef7f5;margin:30;border:solid#555fd9;border-width:20 0 20 2.5ch;padding:20 120;*{margin:0-70 0-140;*{font:2ex"
---

La cible du 17 novembre montre une épaisse ligne bleu-violet sur un fond rose très pâle. Elle fait des allers-retours à angles droits, du haut à gauche jusqu'au bas à gauche. to1ne la dessine avec trois boîtes imbriquées, html, body et p, qui ont la même bordure, sans côté droit. Les trois boîtes ont aussi le même demi-tour, et les demi-tours s'ajoutent : un pour html, deux pour body, trois pour p. Le côté fermé est donc à droite, puis à gauche, puis de nouveau à droite.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** les montre quand elles dépassent du canevas en tournant.

{% include animations/2025-11-17.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide */
<style>
* {                             /* html, body et p */
  scale: -1;                    /* un demi-tour chacun */
  background: #fef7f5;          /* le canevas, et la couleur qui cache */
  margin: 30;                   /* html : 340 × 240px */
  border: solid#555fd9;
  border-width: 20 0 20 2.5ch;  /* haut, droite, bas, gauche */
  padding: 20 120;
  * {                           /* body et p */
    margin: 0-70 0-140;         /* 0, -70, 0, -140 */
    * {                         /* p */
      font: 2ex"                /* police plus petite, donc ch plus petit */
```

## Comment ça marche

### 1. Trois boîtes imbriquées

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Les règles sont imbriquées. Le premier `*` vise tout. Le deuxième vise ce qui est dans html : body et p. Le troisième vise ce qui est dans body : p.

Chaque boîte a une bordure en haut, en bas et à gauche. Le côté droit fait 0px. `2.5ch` fait 2,5 fois la largeur d'un 0 : 20px dans mon Chrome pour html et body.

### 2. Toutes sur le même bord gauche

D'abord, sans les demi-tours. html est à 30px de chaque bord : 400 − 2 × 30 = 340px de large, 300 − 2 × 30 = 240px de haut. Son padding laisse 80px au milieu, de x = 170 à x = 250.

body doit tenir là. Ses marges sont négatives, elles s'ajoutent donc : 80 + 140 + 70 = 290px. La bordure et le padding de gauche de html prennent 20 + 120 = 140px, et la marge reprend exactement ces 140px. body commence donc à x = 30, comme html.

p est dans la même situation à l'intérieur de body, avec la même marge. Il commence aussi à x = 30. Le côté gauche de chaque boîte couvre une partie du côté gauche de son parent.

Pour les hauteurs, chaque niveau perd les bordures et le padding : 240, puis 240 − 2 × 40 = 160, puis 160 − 2 × 40 = 80px.

| sans les demi-tours | x | y | taille |
| --- | --- | --- | --- |
| html | 30 à 370 | 30 à 270 | 340 × 240px |
| body | 30 à 320 | 70 à 230 | 290 × 160px |
| p | 30 à 287 | 110 à 190 | 257 × 80px |

On dirait un peigne : un côté à gauche, et six barres.

### 3. p est trop étroit pour son padding

body laisse 290 − 20 − 2 × 120 = 30px à p. Avec ses marges, p pourrait faire 30 + 140 + 70 = 240px de large. Mais ses deux paddings prennent déjà 240px, et il y a encore sa bordure gauche. Une boîte ne peut pas être plus étroite que ses bordures et son padding : p fait 240px plus la largeur de sa bordure, et son contenu fait 0px de large.

C'est à cela que sert la police. Dans mon Chrome, `2ex` donne une taille de police de 14,36px. `2.5ch` fait alors 17,94px, et le navigateur arrondit une bordure au pixel entier du dessous : 17px. p fait 257px de large. Avec la police normale, sa bordure fait 20px et p fait 260px de large.

### 4. Un, deux, trois demi-tours

`scale:-1` retourne une boîte de gauche à droite et de haut en bas. C'est la même chose qu'un demi-tour autour de son centre. Une boîte emporte tout ce qu'elle contient.

- html tourne autour de (200 ; 150). Son côté fermé passe à droite.
- body tourne avec html, puis autour de son propre centre. Son côté revient à gauche.
- p tourne avec html, avec body, puis autour de son propre centre. Son côté est à droite.

| avec les demi-tours | demi-tours | x | côté fermé |
| --- | --- | --- | --- |
| html | 1 | 30 à 370 | droite |
| body | 2 | 80 à 370 | gauche |
| p | 3 | 80 à 337 | droite |

Les trois boîtes sont centrées sur y = 150, elles restent donc à la même hauteur dans le canevas.

Le bord commun change aussi. html et body partagent maintenant leur bord droit, x = 370. body et p partagent leur bord gauche, x = 80. C'est là que la ligne passe d'une boîte à la suivante.

### 5. Les fonds ouvrent la ligne

Chaque boîte est peinte par-dessus son parent, avec un fond de la couleur du canevas.

- body cache 20 × 120px du côté droit de html. Sans son fond, ces 2 400 pixels deviennent bleu-violet.
- p cache 20 × 40px du côté gauche de body. Sans son fond, 800 pixels deviennent bleu-violet.

Ce qui reste est une seule ligne. Sur la cible, de l'extérieur vers l'intérieur, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| html, barres | 30 à 370 | 30 à 50, 250 à 270 | 340 × 20px chacune |
| html, côté | 350 à 370 | 50 à 70, 230 à 250 | 20 × 20px par morceau |
| body, barres | 80 à 370 | 70 à 90, 210 à 230 | 290 × 20px chacune |
| body, côté | 80 à 100 | 90 à 110, 190 à 210 | 20 × 20px par morceau |
| p, barres | 80 à 338 | 110 à 130, 170 à 190 | 258 × 20px chacune |
| p, côté | 320 à 338 | 130 à 170 | 18 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `scale:-1` est écrit une fois et appliqué trois fois. Sans lui (134 caractères), le peigne reste un peigne, et 12 560 pixels changent. `rotate:180deg` donne la même image en 148 caractères.
- `margin:0-70 0-140` est écrit une seule fois pour body et p. Sans le -70, avec `margin:0 0 0-140` (142 caractères), body ne fait que 260px de large, il commence à x = 110, et 6 560 pixels changent.
- `2.5ch` donne deux largeurs avec une seule valeur, parce qu'il suit la police. Avec `border:5vw solid#555fd9;border-right:0`, et `border-left-width:17` pour p à la place de la police, la même image prend 146 caractères.
- Sans la dernière règle (131 caractères), le côté intérieur fait 3px de plus à droite, et 240 pixels changent.
- Le `"` est nécessaire : `font` veut un nom de police après la taille. Le guillemet ouvre un nom vide, et la fin du code le ferme. Sans lui (142 caractères), la déclaration est ignorée, et les mêmes 240 pixels changent. Avec une lettre comme nom, `2ex a`, la même image prend 144 caractères.
- `font` est plus court que `font-size`. Avec `font-size:2ex`, la même image prend 147 caractères.
- `2ex` prend un caractère de moins que `14px`, qui donne la même image en 144 caractères.
- Le fond est sur les trois boîtes. Avec `&{background:#fef7f5}` pour html seulement, le code est plus long, 145 caractères, et les 3 200 pixels cachés reviennent.
- `<p>` fait la troisième boîte. Sans lui (140 caractères), la partie intérieure de la ligne disparaît, et 10 960 pixels changent.
- Pas besoin d'espace avant un signe moins : avec `0 -70 0 -140`, la même image prend 145 caractères. Pas besoin non plus avant le `#` : avec un espace, 144.
- Les longueurs n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 157 caractères.
- Rien n'est fermé à la fin. Avec `"}}}</style>` en plus, la même image prend 155 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 80 pixels diffèrent de la cible. Ils sont tous dans une seule colonne, x = 337, de y = 110 à y = 190. La bordure de p y fait 17px de large, et celle de la cible 18px. Avec `border-left-width:18` à la place de la police, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les longueurs sans unité sont ignorées, et 42 006 pixels changent. Avec `px` en plus, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
