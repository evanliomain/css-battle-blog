---
title: "Une tuile de 52 pouces et une de 9q : trois anneaux et trois barres en 123 caractères"
ref: 2025-11-04
permalink: /fr/2025/11/04/une-tuile-de-52-pouces-et-une-de-9q/
description: "Comment html et body partagent un seul dégradé, avec une tuile très haute et une très mince, pour dessiner les anneaux et les barres de la cible CSS Battle du 4 novembre 2025."
target: /assets/targets/2025-11-04.png
target_url: https://cssbattle.dev/play/tRh3L59qSLA4fqIE7jxr
colors: ["#000", "#00d47e"]
player: selenit
chars: 123
score: 723.86
match: 100
code: |
  <style>*{margin:71-37;*{--s:9q}background:radial-gradient(circle,#0000 1%,0,#000 2%5vw,#0000 0)50%/27.4%var(--s,52in#00D47E
---

La cible du 4 novembre montre trois anneaux noirs identiques, en rangée sur un fond vert vif. Chaque trou contient un morceau de barre noire : dans la moitié gauche pour le premier, au milieu pour le deuxième, dans la moitié droite pour le troisième. Ilya Streltsyn dessine tout avec un seul dégradé, sur html et sur body. Seule la hauteur de la tuile change : 52 pouces sur html, ce qui donne les anneaux, et 9q sur body, ce qui donne les barres.

Les **Couleurs pédagogiques** permettent de distinguer html de body, et la **Vue large** montre les deux boîtes qui dépassent du canevas.

{% include animations/2025-11-04.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html et body */
  margin: 71 -37;           /* 474 × 158px, puis 548 × 16px */
  * {                       /* body seulement */
    --s: 9q                 /* une hauteur, 8,5px */
  }
  background:
    radial-gradient(
      circle,               /* va jusqu'aux angles de la tuile */
      #0000 1%,             /* un trou transparent */
      0,                    /* un repère de transition : bord net */
      #000 2% 5vw,          /* noir jusqu'à la plus grande des deux */
      #0000 0               /* transparent à nouveau */
    )
    50% / 27.4%             /* centré, largeur d'une tuile */
    var(--s, 52in #00D47E   /* html : une hauteur et une couleur */
```

## Comment ça marche

### 1. Deux boîtes avec une seule marge

Le navigateur ajoute html, head et body. Seuls html et body sont affichés. La page n'a pas de doctype, elle est donc en mode quirks : les marges se passent d'unité, et les deux boîtes remplissent la hauteur disponible, moins leurs marges.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -37 à 437 | 71 à 229 | 474 × 158px |
| body | -74 à 474 | 142 à 158 | 548 × 16px |

Les marges négatives sur les côtés rendent html plus large que le canevas, et body plus large que html. Les deux restent centrés en (200 ; 150).

### 2. Une variable, deux sens

Le `*` imbriqué vise tout ce qui est dans html, donc body, mais pas html. Là, `--s` vaut `9q`, soit 8,5px : seulement la hauteur de la tuile.

Sur html, `--s` n'existe pas. `var()` prend alors ce qui suit la virgule, `52in#00D47E` : une hauteur de 4992px et une couleur de fond. Ce vert va à tout le canevas. body n'a pas de couleur, les anneaux restent donc visibles autour de ses barres.

### 3. La tuile de html

`27.4%` est la largeur d'une tuile. Sur html, c'est 27,4 % de 474px : 129,88px. La hauteur est de 4992px.

Un `circle` sans taille va jusqu'à l'angle le plus éloigné. Depuis le centre de la tuile, cela fait 64,94px sur le côté et 2496px vers le bas : un rayon de 2496,8px. Les pourcentages se comptent le long de ce rayon :

- `1%` donne 25px, le bord du trou ;
- `2%` donne 49,9px, le bord extérieur de l'anneau.

`5vw` fait 20px. Cette position vient après `2%`, mais une position ne peut pas reculer : elle passe donc à 49,9px. Le `0` de la dernière couleur s'y place aussi. Au-delà, tout est transparent.

### 4. Le 0 entre deux virgules

Une longueur seule entre deux couleurs est un repère de transition. Elle dit où placer le milieu du mélange. Ici, `0` ne peut pas venir avant `1%`, il passe donc à 1 %. Le milieu du mélange est alors à son tout début : le noir est plein dès 25px, avec un bord net.

Sans ce `0`, les anneaux passent peu à peu du vert au noir.

### 5. Trois anneaux

`50%` met une tuile au centre de html. Le fond se répète à partir de là, tous les 129,88px. Les anneaux sont centrés à x = 70,12 ; 200 ; 329,88. Les suivants, à x = -59,75 et 459,75, sont hors du canevas.

### 6. La tuile de body

Sur body, une tuile fait 27,4 % de 548px : 150,15px de large, et 8,5px de haut. Le rayon jusqu'à l'angle n'est que de 75,2px. `1%` donne donc 0,75px, et `2%` donne 1,5px.

Cette fois, `5vw` est après `2%`. Le noir continue jusqu'à 20px. Ce serait un disque de 40px de large, mais la tuile n'en garde qu'une tranche de 8,5px de haut. Elle ressemble à une barre, aux bouts légèrement arrondis.

### 7. Trois barres

body fait 16px de haut. Une tuile est au milieu, et celles du dessus et du dessous remplissent le reste. Ensemble, les tranches font une barre de 40 × 16px.

En largeur, les barres sont espacées de 150,15px, contre 129,88px pour les anneaux. Leurs centres sont donc différents :

| | anneau | barre | visible dans le trou, sur la cible |
| --- | --- | --- | --- |
| gauche | 70,12 | 49,85 | x = 45 à 70 |
| milieu | 200 | 200 | x = 180 à 220 |
| droite | 329,88 | 350,15 | x = 330 à 355 |

Le reste des barres de côté est noir sur noir, par-dessus les anneaux. Sur la cible, les anneaux font 100px de large, leurs trous 50px, et les barres vont de y = 142 à y = 158.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La valeur de secours donne la hauteur et la couleur de html, sans règle pour lui. Avec `--s:52in#00D47E` déclaré dans la première règle et un simple `var(--s`, la même image prend 127 caractères.
- Sans la règle imbriquée (114 caractères), body prend aussi la valeur de secours. Il peint du vert par-dessus les anneaux et dessine des morceaux d'anneaux, et 4 272 pixels changent.
- Le repère remplace un deuxième noir. Avec `#000 0,#000 2%5vw`, la même image prend 128 caractères. Sans le repère (121 caractères), 17 444 pixels changent.
- `2%5vw` contient une taille pour chaque boîte. Sans `5vw` (120 caractères), les barres disparaissent, et 1 456 pixels changent. Sans `2%` (121 caractères), les anneaux disparaissent, et 17 560 pixels changent.
- La hauteur de 52in fixe la taille des anneaux. Avec `26in` (123 caractères aussi), ils sont deux fois plus petits, et 21 212 pixels changent.
- `27.4%` donne une largeur différente sur chaque boîte. Avec `130px`, qui a besoin d'un espace après lui (124 caractères), les trois barres sont centrées dans les anneaux, et 1 732 pixels changent.
- Cette différence vient des marges sur les côtés. Avec `71 0` (122 caractères), html et body font tous les deux 400px de large, leurs tuiles font 109,6px, et 15 392 pixels changent.
- Sans `circle,` (116 caractères), le dégradé est une ellipse aux proportions de la tuile. Les anneaux deviennent trois barres verticales, et 40 876 pixels changent.
- Sans la dernière couleur (115 caractères), le noir ne s'arrête jamais, et 97 840 pixels changent.
- La règle imbriquée vient avant le fond, dont la parenthèse peut rester ouverte. Avec la règle imbriquée à la fin, la même image prend 124 caractères.
- `5vw` prend un caractère de moins que `20px`, et `52in` deux de moins que `4992px`. La même image prend alors 124 et 125 caractères.
- Pas d'espace dans `71-37`, dans `2%5vw`, après `27.4%` ni avant le `#`. Chacun de ces espaces donne la même image en 124 caractères.
- Les marges n'ont pas d'unité. Avec `71px -37px`, la même image prend 128 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 364 pixels diffèrent de la cible :

- 1 272 sont sur les bords des anneaux, à moins de 1px des cercles ;
- 80 sont aux bouts des barres, légèrement arrondis dans mon rendu et droits sur la cible ;
- 12 forment trois points minuscules, vert très sombre, au milieu des barres. C'est le trou de 1 % du dégradé, large de 1,5px sur body. La cible ne les a pas.

html et body dépassent de la fenêtre, une barre de défilement peut donc apparaître en bas. Quand elle est visible, avec 15px de haut, html ne fait plus que 143px de haut et body 1px. Les barres deviennent de fines lignes, et 15 268 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 31 354 pixels changent. Avec `71px -37px` en plus, les boîtes ne remplissent plus la hauteur : body fait 0px de haut, les barres disparaissent, et 27 648 pixels changent. Avec aussi `height:158px` sur html et `height:16px` sur body, l'image est à nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
