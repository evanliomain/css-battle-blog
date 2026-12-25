---
title: "La deuxième virgule fait partie du repli : quatre carrés et trois barres en 117 caractères"
ref: 2025-04-07
permalink: /fr/2025/04/07/la-deuxieme-virgule-fait-partie-du-repli/
description: "Comment un seul dégradé conique sur html et body, et une variable qui contient une hauteur et une couleur, dessinent les quatre carrés et les trois barres de la cible CSS Battle du 7 avril 2025."
target: /assets/targets/2025-04-07.png
target_url: https://cssbattle.dev/play/Bgmy61ozMHMMmQrOu6Aq
colors: ["#fcebeb", "#8e2c88"]
player: underdude
chars: 117
score: 731.15
match: 100
code: |
  <style>*{background:conic-gradient(at 6vw var(--a,6vw,#fcebeb)75%,#8e2c88 0)9em 9lh/93q;*{--a:9ch,#0000;margin:-48 44
---

La cible du 7 avril montre sept formes violettes en rangée, sur un fond rose très pâle. Des petits carrés et des barres hautes alternent, tous posés sur la même ligne. Janne Ala-Äijälä les peint avec un seul dégradé conique, donné à html et à body. html fait les quatre carrés, body fait les trois barres. Une seule variable change à la fois la hauteur des formes et la première couleur du dégradé.

Les **Couleurs pédagogiques** permettent de distinguer html et body, et la **Vue large** montre la boîte de body, plus haute que le canevas.

{% include animations/2025-04-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                           /* html, puis body */
  background:
    conic-gradient(
      at 6vw                  /* centre : à 24px de la gauche */
      var(--a, 6vw, #fcebeb)  /* html : à 24px du haut, puis rose pâle */
      75%,                    /* jusqu'aux trois quarts du tour */
      #8e2c88 0               /* le dernier quart : en haut à gauche */
    )
    9em 9lh / 93q;            /* en (144 ; 162), tuiles de 87,87px de large */
  * {                         /* body */
    --a: 9ch, #0000;          /* à 72px du haut, puis transparent */
    margin: -48 44            /* 44px vers la droite, 48px vers le haut */
```

## Comment ça marche

### 1. Un dégradé qui peint un seul coin

Un dégradé conique tourne autour d'un centre. Il commence en haut et va dans le sens des aiguilles d'une montre. Ici, la première couleur va de 0 à 75 %, et le violet prend le reste. Le `0` du violet est avant 75 %, il compte donc pour 75 % : le bord est net.

Le dernier quart du tour, c'est tout ce qui est au-dessus du centre et à sa gauche. Avec un centre proche du coin en haut à gauche, c'est un petit rectangle dans ce coin. Sa largeur est de 6vw, 6 % des 400px du canevas : 24px. Sa hauteur est la position verticale du centre.

### 2. Deux valeurs dans une variable

Le premier `*` vise toutes les boîtes. Le `*` imbriqué ne vise que ce qui est dans un autre élément : body, mais pas html. Il vise aussi head et style, mais ils ne sont pas affichés.

Dans `var(--a,6vw,#fcebeb)`, seule la première virgule sépare. Tout ce qui la suit est la valeur de repli, deuxième virgule comprise : `6vw,#fcebeb`. Sur html, `--a` n'existe pas, c'est donc le repli qui sert. Sur body, `--a` vaut `9ch,#0000`. Voici ce que calcule mon Chrome :

| | dégradé | coin violet |
| --- | --- | --- |
| html | `at 6vw 6vw, #fcebeb 75%, #8e2c88 0` | 24 × 24px |
| body | `at 6vw 9ch, #0000 75%, #8e2c88 0` | 24 × 72px |

`9ch` fait neuf fois la largeur d'un 0. Dans mon Chrome, cela donne 72px. La variable contient donc la fin du centre, une virgule et la première couleur. Le `75%` qui suit est commun aux deux.

`#0000` est transparent. body est peint par-dessus html, il faut donc que les carrés de html se voient au travers.

### 3. Des tuiles de 87,87px

Après la barre oblique, `93q` est la largeur de la tuile : 93 quarts de millimètre, soit 87,87px. La hauteur n'est pas donnée. Un dégradé n'a pas de hauteur à lui, la tuile prend donc celle de la boîte : 300px pour html, 396px pour body.

`9em 9lh` est la position de la première tuile. Dans mon Chrome, `9em` fait 144px, et `9lh`, neuf lignes de 18px, fait 162px. Le fond se répète ensuite dans les deux sens.

Pour html, un coin tombe tous les 87,87px, à y = 162. Les rangées voisines sont à y = -138 et y = 462, hors du canevas. Sur la rangée, les coins à -31,75 et 407,62 sont aussi hors du canevas. Il reste quatre carrés.

### 4. Les marges décalent les barres

html n'a pas de marge, sa boîte est donc le canevas. C'est la racine de la page, et son fond va à tout le canevas.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de html, moins ses propres marges. Celles du haut et du bas sont négatives, elles s'ajoutent donc : 300 + 2 × 48 = 396px. Sur les côtés, 400 − 2 × 44 = 312px. La boîte de body va de x = 44 à 356, et de y = -48 à 348.

La position de son fond se compte depuis cette boîte :

- 44 + 144 = 188px depuis la gauche : 44px après un carré, la moitié de l'écart entre deux carrés ;
- -48 + 162 = 114px depuis le haut : 48px au-dessus des carrés.

Une barre fait 48px de plus en hauteur qu'un carré : 72 − 24. Les deux finissent donc sur la même ligne : 162 + 24 = 186, et 114 + 72 = 186.

Le fond de body reste dans sa boîte. Les barres avant et après les trois autres iraient de 12,25 à 36,25 et de 363,75 à 387,75. C'est hors de la boîte, elles ne sont donc pas peintes.

### 5. Presque 88px

Sur la cible, les carrés sont espacés d'exactement 88px, et les barres aussi. Avec 87,87px, chaque tuile dérive de 0,126px. La première tuile, celle qui est à 144 ou à 188, est à la bonne place :

| | cible, bord gauche | calculé | dérive |
| --- | --- | --- | --- |
| carrés | 56 ; 144 ; 232 ; 320 | 56,13 ; 144 ; 231,87 ; 319,75 | +0,13 ; 0 ; -0,13 ; -0,25 |
| barres | 100 ; 188 ; 276 | 100,13 ; 188 ; 275,87 | +0,13 ; 0 ; -0,13 |

Tous les carrés vont de y = 162 à 186, et toutes les barres de y = 114 à 186.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé est écrit pour deux boîtes. Avec un deuxième sur body, dans un `background-image`, la même image prend 159 caractères.
- Une seule variable porte deux valeurs. Avec une variable pour la hauteur et une pour la couleur, la même image prend 130 caractères.
- La couleur doit changer aussi. Avec `--a:9ch` seul (111 caractères), le dégradé de body n'a plus de première couleur et n'est pas valide. body ne peint rien, et 5 328 pixels changent : les trois barres.
- Sans `--a` sur body (103 caractères), body est une copie de html, décalée et opaque. Il cache les quatre carrés et en montre trois autres, et 5 928 pixels changent.
- `#0000` prend 6 caractères de moins que `transparent`. Avec `#fcebeb` à sa place (119 caractères), body cache les carrés, et 2 376 pixels changent.
- `93q` prend un caractère de moins que `88px` ou `22vw`. Avec l'un ou l'autre, le code prend 118 caractères.
- `6vw` et `9ch` prennent un caractère de moins que `24px` et `72px`. `9em` et `9lh` en prennent deux de moins que `144px` et `162px`. Chaque échange donne la même image.
- Le `0` après le violet remplace un deuxième `75%`. Avec `75%`, la même image prend 119 caractères. Sans rien (115 caractères), le rose se fond dans le violet, et 7 624 pixels changent.
- Les -48px mettent les formes sur la même ligne. Avec `margin:0 44` (115 caractères), les barres pendent depuis le haut des carrés, et 7 104 pixels changent.
- Les 44px mettent les barres entre les carrés. Avec `margin:-48 0` (116 caractères), quatre barres recouvrent les carrés, et 10 248 pixels changent.
- Sans largeur de tuile (113 caractères), il ne reste qu'un carré et une barre, et 5 496 pixels changent.
- Les règles sont imbriquées. Avec `* *{` écrit après la première règle, la même image prend 119 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 121 caractères.
- Pas d'espace après les parenthèses fermantes, dans `)75%` et `)9em`. Avec un espace, chacun donne la même image en 118 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 127 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 528 pixels diffèrent de la cible. Ils sont tous dans des colonnes de 1px, sur les bords gauches ou droits des sept formes. Les hauts et les bas sont identiques. La largeur de la tuile en est la cause : avec `88px` à la place de `93q`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées et html ne fait que 8px de haut. Les tuiles font aussi 8px de haut : les carrés deviennent quatre bandes de haut en bas, et 32 652 pixels changent. Ajouter `px` ne suffit pas : html n'a plus de hauteur, et tout le canevas est blanc. Le juge de CSS Battle donne 100 % au code officiel.
