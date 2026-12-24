---
title: "Des colonnes vues par des fenêtres tournées : des parallélogrammes beiges en 114 caractères"
ref: 2025-05-22
permalink: /fr/2025/05/22/des-colonnes-vues-par-des-fenetres-tournees/
description: "Comment un seul fond, droit sur html et tourné de 45 degrés sur body, dessine les parallélogrammes beiges de la cible CSS Battle du 22 mai 2025."
target: /assets/targets/2025-05-22.png
target_url: https://cssbattle.dev/play/Pq6ITCn92oMLOk33StZp
colors: ["#243d83", "#e3ddd2"]
player: gabriele19
chars: 114
score: 734.95
match: 100
code: |
  <style>*{*{rotate:-45deg;--x:#0000;margin:-135}background:69q/45vh 1%radial-gradient(9q,var(--x,#A975)440%,#243D83
---

La cible du 22 mai montre des parallélogrammes beiges sur un fond bleu marine. Leurs côtés sont verticaux, leurs deux autres bords sont inclinés à 45 degrés, et le motif dépasse du canevas de tous les côtés. Gabriele peint les mêmes colonnes sur html et sur body. Sur body, une couleur transparente remplace le beige, et la boîte est tournée de 45 degrés. Les parallélogrammes sont ce qui reste des colonnes de html, vues par les fenêtres inclinées de body.

Les **Couleurs pédagogiques** permettent de distinguer les bandes de html de celles de body, et la **Vue large** montre jusqu'où body dépasse du canevas.

{% include animations/2025-05-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body aussi */
  * {                           /* seulement body */
    rotate: -45deg;             /* un tour vers la gauche */
    --x: #0000;                 /* transparent, à la place du beige */
    margin: -135                /* un carreau de plus de chaque côté */
  }
  background:
    69q /                       /* le premier carreau commence à x = 65,2px */
    45vh 1%                     /* carreau : 135px de large, 1 % de la boîte de haut */
    radial-gradient(9q,         /* un cercle, rayon 8,5px */
      var(--x, #A975) 440%,     /* la première couleur, jusqu'à 37,4px */
      #243D83                   /* puis du bleu marine, avec un bord net */
```

## Comment ça marche

### 1. Une tranche de disque fait une colonne

Après la barre oblique, `45vh 1%` est la taille du carreau. `45vh` fait 45 % des 300px du canevas : 135px. `1%` est la hauteur, 1 % de la boîte : 3px sur html.

`9q` est le rayon du dégradé, 9 × 0,945 = 8,5px. Une seule longueur donne un cercle. `440%` se compte à partir de ce rayon : 4,4 × 8,5 = 37,4px. La première couleur remplit donc un disque de 75px de large, au milieu du carreau. Dans un carreau de 3px de haut, il n'y a de place que pour une fine tranche du milieu de ce disque.

Le carreau se répète vers le haut et vers le bas, et les tranches s'empilent en colonne. Il se répète aussi sur les côtés. Sur 135px, il y a 75px de la première couleur et 60px de bleu marine.

`69q` décale les carreaux vers la droite de 69 × 0,945 = 65,2px. Le milieu du premier carreau entier est à 65,2 + 67,5 = 132,7px, et sa colonne va d'environ x = 95 à x = 170.

### 2. Un brun translucide donne le beige

html n'a pas de `--x`. `var(--x,#A975)` donne donc la couleur qui suit la virgule. `#A975` est la forme courte de `#AA997755` : un brun, opaque à un tiers. Derrière html, il n'y a que la page blanche.

Le mélange donne 0,667 × 255 + 0,333 × 170 = 226,7 pour le rouge, 221 pour le vert et 209,7 pour le bleu. Dans mon Chrome, les colonnes mélangent des pixels `#e3ddd2` et `#e2ddd1`. Le beige de la cible est `#e3dcd1`.

### 3. Des fenêtres sur body

`*` vise html et body, les deux reçoivent donc le même fond. Le `*` à l'intérieur de la règle ne vise que ce qui est dans html. head n'est pas affiché, body est donc la seule boîte qu'il change.

Sur body, `--x` vaut `#0000`, un noir totalement transparent. Le fond est le même, mais le beige a disparu. Les bandes bleu marine sont toujours là, et html se voit entre elles.

### 4. Une marge large comme un carreau

Une boîte de 400 × 300px, une fois tournée, ne couvrirait pas les coins du canevas. La page n'a pas de doctype, elle est donc en mode quirks, où body remplit la hauteur de html. Une marge de -135px lui donne 400 + 2 × 135 = 670px de large et 300 + 2 × 135 = 570px de haut.

135px, c'est aussi la largeur d'un carreau. Le fond de body commence un carreau entier plus à gauche, ses bandes retombent donc sur celles de html. J'ai vérifié en retirant la rotation : seules les colonnes de html se voient.

### 5. La rotation

body tourne de 45 degrés vers la gauche. Il tourne autour de son centre, qui est aussi celui du canevas : (200 ; 150). Ses bandes deviennent des diagonales qui descendent vers la droite. html ne tourne pas.

Le beige ne se voit que là où une colonne de html croise une fenêtre de body. html donne les côtés verticaux, body donne les bords inclinés. Une fenêtre fait 75px de large, mais elle est plus longue le long d'une ligne verticale : 75 × √2 = 106px. Le bleu marine entre deux parallélogrammes d'une colonne fait 60 × √2 = 85px de haut.

Sur la cible, je mesure :

| | position | taille |
| --- | --- | --- |
| colonnes | x = 95 à 170, 230 à 305 | 75px de large |
| colonnes coupées | x = 0 à 35, 365 à 400 | 35px de large |
| parallélogramme, le long de x = 95 | y = 88 à 194 | 106px de haut |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable permet aux deux boîtes de partager un seul fond. Avec un fond complet écrit pour chaque boîte, la même image prend 157 caractères.
- Sans `--x:#0000;` (104 caractères), body peint son propre brun translucide par-dessus html. Les fenêtres ne sont plus transparentes, et 68 284 pixels changent.
- La règle imbriquée vient en premier, pour que le fond vienne en dernier. Sa `)` et son `}` peuvent alors rester ouverts. Avec le fond en premier, la même image prend 115 caractères.
- Sans le `1%` (112 caractères), le carreau est aussi haut que sa boîte, et chacun contient un disque entier. Il ne reste que deux petites formes beiges sur le canevas, et 36 549 pixels changent.
- `9q` garde le dégradé rond. Sans lui, le dégradé est une ellipse aussi plate que le carreau. Avec `radial-gradient(var(--x,#A975)39%,#243D83 0` (112 caractères), les colonnes sont pleines de lignes bleu marine, et 37 641 pixels changent. Avec `circle` et `55%`, la même image prend 119 caractères.
- `440%` est au-delà de la fin du dégradé, qui est à 100 %. `#243D83` n'a donc pas besoin de position : cette couleur commence juste là où la première s'arrête. Sans le `440%` (110 caractères), le beige se fond dans le bleu en 8,5px, et 38 300 pixels changent.
- `#A975` prend deux caractères de moins que `#E3DCD1`. Avec le beige opaque (116 caractères), 36 862 pixels changent, d'un seul niveau sur 255.
- `45vh` prend un caractère de moins que `135px`, pour la même image.
- `69q` prend un caractère de moins que `65px`. Avec `65px` (115 caractères), les colonnes bougent de 0,2px, et 2 416 pixels changent sur les bords.
- La marge doit faire un carreau entier. Avec `-99` (113 caractères), body couvre encore le canevas, mais ses bandes se décalent, et 36 706 pixels changent. Sans la marge (102 caractères), les bouts de body se voient sur le canevas, et 10 406 pixels changent.
- `rotate:-45deg` est une propriété à part entière. Avec `transform:rotate(-45deg)`, la même image prend 125 caractères.
- `#0000` prend six caractères de moins que `transparent`. Avec le mot entier, la même image prend 120 caractères.
- Pas d'espace après `1%`, ni après la `)` de la variable. Avec les deux, la même image prend 116 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 124 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 37 641 pixels diffèrent de la cible. Pour 35 740 d'entre eux, c'est d'un seul niveau sur 255 : c'est le beige, `#e3ddd2` ou `#e2ddd1` au lieu de `#e3dcd1`. Les 1 901 autres sont sur les bords des parallélogrammes. Les bords verticaux sont 0,2px à droite de ceux de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée et body n'a pas de hauteur : il ne reste que les colonnes de html, et 42 516 pixels changent. Ajouter `px` ne suffit pas : html n'a alors plus de hauteur non plus, et toute la page est blanche. Le juge de CSS Battle donne 100 % au code officiel.
