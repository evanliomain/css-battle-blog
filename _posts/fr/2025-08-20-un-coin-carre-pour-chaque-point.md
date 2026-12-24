---
title: "Un coin carré pour chaque point : quatre feuilles et un bloc en 140 caractères"
ref: 2025-08-20
permalink: /fr/2025/08/20/un-coin-carre-pour-chaque-point/
description: "Comment un outline en pointillés et un seul border-image, partagé par html et body, dessinent les quatre feuilles et le bloc de la cible CSS Battle du 20 août 2025."
target: /assets/targets/2025-08-20.png
target_url: https://cssbattle.dev/play/85q9Sojc2ESQgfPdccqx
colors: ["#414b81", "#fade8b"]
player: ludvig
chars: 140
score: 705.33
match: 100
code: |
  <STYLE>&{background:#414B81;margin:125 160;outline:25vw dotted#FADE8B}*{*{--a:50%/8px}border-image:conic-gradient(#FADE8B)99/var(--a,53q/53q
---

La cible du 20 août montre quatre feuilles jaune pâle sur un fond bleu nuit. Chaque feuille est un disque avec un coin carré, tourné vers le centre. Un rectangle jaune, au milieu, touche les quatre coins carrés. Ludvig dessine les disques avec l'outline en pointillés de html. Un seul border-image fait le reste : sur html, il peint les quatre coins carrés, et sur body, il peint le rectangle.

Les **Couleurs pédagogiques** permettent de distinguer l'outline et les deux border-image.

{% include animations/2025-08-20.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
& {                             /* html */
  background: #414B81;          /* va à tout le canevas */
  margin: 125 160;              /* laisse une boîte de 80 × 50px */
  outline: 25vw dotted#FADE8B   /* 100px d'épaisseur : quatre points géants */
}
* {                             /* html et body */
  * {                           /* ce qui est dans html : body, pas html */
    --a: 50%/8px
  }
  border-image: conic-gradient(#FADE8B)   /* une image d'une seule couleur */
    99                          /* coupée à 99px de chaque bord */
    / var(--a, 53q/53q          /* largeur / débord : 53q sur html, --a sur body */
```

## Comment ça marche

### 1. Deux boîtes

La page n'a pas d'autre balise que `<STYLE>`. Le navigateur ajoute html, head et body. head et le style qu'il contient ne sont pas affichés, il reste donc deux boîtes : html et body.

Les marges donnent à html une largeur de 400 − 2 × 160 = 80px. La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges, soit 300 − 2 × 125 = 50px. body garde sa marge par défaut de 8px et remplit le reste.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 160 à 240 | 125 à 175 | 80 × 50px |
| body | 168 à 232 | 133 à 167 | 64 × 34px |

### 2. Quatre points géants

`25vw` fait 25 % des 400px du canevas : 100px. L'outline fait le tour de html, à l'extérieur. Il couvre la zone de (60 ; 25) à (340 ; 275).

Les points d'une ligne en pointillés sont aussi larges que la ligne est épaisse, donc 100px ici. Il y en a un à chaque coin. Entre deux points, il reste 80px en haut et 50px sur les côtés : Chrome n'y met pas d'autre point. Avec une boîte de 180 × 150px, un point apparaît au milieu du côté haut, et un autre en bas.

Les quatre points ont leur centre en (110 ; 75), (290 ; 75), (110 ; 225) et (290 ; 225).

### 3. Une image autour de html

Un border-image n'a pas besoin de bordure ici, parce que le code donne sa largeur. Après l'image viennent trois valeurs, séparées par des slashs : la découpe, la largeur et le débord.

Sur html, la largeur et le débord valent tous les deux `53q`. Un `q` est un quart de millimètre, environ 0,945px, donc `53q` fait 50,08px. Le débord fait dépasser l'image de html de chaque côté. Elle couvre 180,16 × 150,16px.

### 4. Seulement les coins

`99` est la découpe : l'image est coupée à 99px de chacun de ses bords. Cela donne neuf morceaux : quatre coins, quatre côtés et le centre.

- Le centre n'est jamais peint sans le mot-clé `fill`.
- 99 + 99 = 198. C'est plus que 180,16 et plus que 150,16. Les découpes se chevauchent, les quatre côtés sont donc vides.
- Il ne reste que les coins. Chacun est réduit à 50,08 × 50,08px.

Ces quatre carrés vont du centre de chaque point au coin de html le plus proche. La plus grande partie de chaque carré est sous son point. Ce qui dépasse est le coin carré de la feuille.

### 5. La même image sur body

`*{…}` vise aussi body, qui reçoit donc le même border-image. La différence est dans `var(--a,53q/53q`.

`--a` est défini par `*{*{…}}`, sur chaque élément placé dans un autre. html n'est dans rien : il n'a pas de `--a` et prend le repli, `53q/53q`. body prend `50%/8px` :

- le débord de 8px annule la marge de body. L'image couvre 64 + 2 × 8 = 80px sur 34 + 2 × 8 = 50px, le même rectangle que html ;
- la largeur de 50 % se mesure sur ce rectangle, dans chaque direction. Chaque coin fait 40 × 25px, et les quatre coins le remplissent.

Ici, 99 est plus grand que l'image. Chaque coin montre alors l'image entière : j'ai vérifié avec un dégradé de quatre couleurs, et body en montre quatre petites copies.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite d'écrire deux fois le border-image. Avec un border-image pour html et un pour body, la même image prend 165 caractères.
- body peint son rectangle avec une image qu'il a déjà. Avec `margin:0` et un fond sur body, et le border-image sur html seulement, la même image prend 146 caractères.
- Une variable peut contenir un slash : `50%/8px` remplit deux valeurs d'un coup, et le repli `53q/53q` aussi.
- Sans `--a` (126 caractères), body peint quatre carrés à lui, décalés de 8px, et il n'y a plus de rectangle. 6 432 pixels changent.
- La règle de `--a` est imbriquée dans `*`, html ne la reçoit donc pas. Avec `--a` directement dans `*` (138 caractères), html prend aussi `50%/8px`, les coins carrés disparaissent, et 4 147 pixels changent. Avec les deux règles côte à côte, `*>*{` en premier, la même image prend 142 caractères.
- `99` doit dépasser la moitié de la largeur de l'image. Avec `9` (139 caractères), les quatre côtés sont peints, et 13 000 pixels changent. Avec `90` (140 caractères), le haut et le bas sont encore peints, et 8 000 pixels changent.
- `8px` a besoin de son unité. Un débord sans unité est un multiple de la largeur de la bordure, qui vaut 0 ici. Avec `8` (138 caractères), le rectangle ne fait que 64 × 34px, et 1 824 pixels changent.
- La largeur sur body a besoin d'un pourcentage. Avec `1in` (140 caractères), Chrome réduit les quatre coins du même facteur : ils deviennent des carrés de 25px, un trou reste au milieu, et 1 500 pixels changent.
- `53q` prend un caractère de moins que `50px`. Avec deux fois `50px`, la même image prend 142 caractères. De même, `25vw` en prend un de moins que `100px` : 141 caractères.
- Un dégradé d'une seule couleur suffit. `conic-gradient` prend un caractère de moins que `linear-gradient`, qui donne la même image en 141 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 144 caractères.
- Pas d'espace avant le `#` de l'outline. Avec un espace, la même image prend 141 caractères.
- Rien n'est fermé à la fin. Avec `)}</STYLE>` en plus, la même image prend 150 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 278 pixels diffèrent de la cible. Ils sont tous sur les bords ronds des feuilles, à moins de 1px d'un cercle de 50px de rayon. Le rectangle est identique. Avec `100px` et `50px` à la place de `25vw` et `53q`, le même nombre de pixels diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 45 093 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 8px de haut, et 19 864 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
