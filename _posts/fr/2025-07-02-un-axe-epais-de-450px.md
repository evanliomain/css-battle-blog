---
title: "Un axe épais de 450px, coupé à 10px : un graphique en barres en 139 caractères"
ref: 2025-07-02
permalink: /fr/2025/07/02/un-axe-epais-de-450px/
description: "Comment une boîte vide et six ombres dessinent les axes et les trois barres de la cible CSS Battle du 2 juillet 2025, avec une ombre pâle qui coupe ce qui dépasse."
target: /assets/targets/2025-07-02.png
target_url: https://cssbattle.dev/play/qoEpGLPxUTEkKY6uWqNX
colors: ["#eff8ff", "#eff8fe", "#4f77ff"]
player: ludvig
chars: 139
score: 706.34
match: 100
code: |
  <STYLE>&{background:#19F1;color:4F77FF;margin:50 90%40-20;box-shadow:11q 0,2in 4in 0 58vh#EFF8FE,201q 80vw 0 30vw,25vw 64q,201q 0,70vw 25vw
---

La cible du 2 juillet montre un graphique en barres bleu vif sur un fond bleu très pâle. Il a un axe vertical fin à gauche, un axe horizontal en bas, et trois barres de hauteurs différentes. Celle du milieu est la plus haute. Ludvig dessine tout avec les ombres de html. Cinq ombres sont bleues, et trois d'entre elles descendent trop bas. Une sixième, de la couleur du fond, les coupe toutes à la même hauteur.

La **Vue large** montre jusqu'où les ombres descendent sous le canevas, et les **Couleurs pédagogiques** permettent de les distinguer.

{% include animations/2025-07-02.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
& {                             /* html */
  background: #19F1;            /* un bleu avec une opacité de 1/15 */
  color: 4F77FF;                /* la couleur des ombres qui n'en ont pas */
  margin: 50 90%40-20;          /* html : 60 × 210px, à partir de x = -20 */
  box-shadow:
    11q 0,                      /* l'axe vertical */
    2in 4in 0 58vh#EFF8FE,      /* l'ombre pâle : cache tout sous y = 260 */
    201q 80vw 0 30vw,           /* l'axe horizontal : 300 × 450px */
    25vw 64q,                   /* la barre de gauche */
    201q 0,                     /* la barre du milieu */
    70vw 25vw                   /* la barre de droite */
```

## Comment ça marche

### 1. Un bleu pâle tiré d'un bleu vif

`#19F1` est une couleur à quatre chiffres. Les trois premiers donnent `#19F`, un bleu vif. Le dernier est l'opacité : 1 sur 15. Sur la page blanche, mon Chrome peint `#eff8ff`. Le fond de html va à tout le canevas.

L'ombre pâle est en `#EFF8FE`. Seul le dernier chiffre diffère, d'un niveau de bleu sur 255. Sur la cible, le fond est `#eff8fe` partout.

### 2. Une boîte qui commence hors du canevas

Les marges sont, dans l'ordre : 50px en haut, 90 % à droite, 40px en bas et -20px à gauche. Le pourcentage se calcule sur les 400px du canevas, 90 % font donc 360px.

- Largeur : 400 − 360 + 20 = 60px. html va de x = -20 à x = 40.
- Hauteur : la page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur de la fenêtre moins ses marges. 300 − 50 − 40 = 210px, de y = 50 à y = 260.

60px, c'est la largeur d'une barre. 210px, c'est la hauteur de l'axe vertical. Et x = 40, c'est là que cet axe commence.

### 3. L'ombre à côté de la boîte

Une ombre sans étalement a la taille de sa boîte. Le navigateur ne la peint jamais sous la boîte elle-même, même quand cette boîte est transparente.

`11q 0` décale l'ombre vers la droite de 11 quarts de millimètre. 1q fait 0,945px, cela donne donc 10,39px. Seule la bande qui dépasse de html se voit : c'est l'axe vertical.

### 4. Trois copies pour les trois barres

Ces trois ombres font aussi 60 × 210px. Seul leur décalage change :

| | décalage | x | y |
| --- | --- | --- | --- |
| `25vw 64q` | 100px ; 60,47px | 80 à 140 | 110,47 à 320,47 |
| `201q 0` | 189,92px ; 0 | 169,92 à 229,92 | 50 à 260 |
| `70vw 25vw` | 280px ; 100px | 260 à 320 | 150 à 360 |

Elles ont toutes la même hauteur. Plus elles commencent bas, plus elles paraissent courtes, une fois leur pied caché.

### 5. L'axe horizontal est un grand bloc

`201q 80vw 0 30vw` contient quatre longueurs : les deux décalages, le flou et l'étalement. L'étalement de 30vw, soit 120px, agrandit l'ombre de chaque côté :

- largeur : 60 + 2 × 120 = 300px, de x = 49,92 à x = 349,92 ;
- hauteur : 210 + 2 × 120 = 450px, de y = 250 à y = 700.

300px, c'est la longueur de l'axe horizontal après l'axe vertical. La hauteur est bien trop grande : la cible n'en montre que 10px.

### 6. L'ombre pâle coupe tout à y = 260

La première ombre de la liste est peinte au-dessus, la dernière tout en dessous. L'ombre pâle est la deuxième. Elle passe donc devant le bloc et les barres, mais derrière l'axe vertical, qui s'arrête de toute façon à y = 260.

`58vh` fait 174px. L'ombre pâle mesure 408 × 558px :

- x : de -20 + 192 − 174 = -2 à 406, plus large que le canevas ;
- y : de 50 + 384 − 174 = 260 à 818.

Elle cache tout ce qui descend sous y = 260. Il reste 10px du bloc, et les barres semblent posées dessus.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| axe vertical | 40 à 50 | 50 à 260 | 10 × 210px |
| axe horizontal | 50 à 350 | 250 à 260 | 300 × 10px |
| barre de gauche | 80 à 140 | 110 à 250 | 60 × 140px |
| barre du milieu | 170 à 230 | 50 à 250 | 60 × 200px |
| barre de droite | 260 à 320 | 150 à 250 | 60 × 100px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une ombre sans couleur prend celle de `color`. Le bleu est donc écrit une fois pour cinq ombres. Avec `#4F77FF` dans chacune et sans `color`, la même image prend 161 caractères.
- `color:4F77FF` n'a pas de `#` : le mode quirks l'accepte à cet endroit. Avec le `#`, la même image prend 140 caractères. `background` n'a pas cette tolérance : avec `19F1` (138 caractères), le canevas reste blanc.
- `#19F1` prend deux caractères de moins que `#EFF8FE`. Avec `background:#EFF8FE` (141 caractères), 72 500 pixels changent, tous d'un niveau de bleu.
- L'ombre pâle a besoin de sa propre couleur. Avec `#19F1` là aussi (137 caractères), elle est transparente : le bleu reste visible sous y = 260, et 16 000 pixels changent.
- Sans l'ombre pâle (117 caractères), le bloc et les barres descendent jusqu'en bas du canevas. Là aussi, 16 000 pixels changent : toute la bande de 400 × 40px.
- Sa place dans la liste compte. En dernière position (139 caractères aussi), elle passe sous les autres, et 12 040 pixels changent.
- Le `0` avant `58vh` est le flou. Sans lui (137 caractères), `58vh` devient le flou, il n'y a plus d'étalement, et mon rendu est le même que sans l'ombre pâle.
- Sans le flou et l'étalement du bloc, avec `201q 80vw` (132 caractères), l'axe horizontal disparaît, sauf au pied des barres, et 1 210 pixels changent.
- Les -20px donnent à html 60px de large, comme les barres. Avec 0 à gauche (138 caractères), html et ses trois barres font 40px de large, et 9 920 pixels changent.
- Les 40px du bas arrêtent html et l'axe vertical à y = 260. Avec 0 (138 caractères), les deux descendent jusqu'en bas du canevas, et 2 040 pixels changent.
- Pas besoin d'espace après un `%` ni avant un signe moins : `90%40-20`. Avec `360 40-20`, la même image prend 140 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 146 caractères.
- `q`, `in`, `vw` et `vh` donnent des longueurs courtes : `2in` fait 192px, `201q` fait environ 190px. Avec toutes les ombres en `px` entiers, le code prend 153 caractères, et 680 pixels changent, tous sur les bords.
- `&` seul vise html. Avec `html{`, la même image prend 142 caractères.
- Pas d'espace avant le `#` de l'ombre pâle. Avec un espace, la même image prend 140 caractères.
- Rien n'est fermé à la fin. Avec `}</STYLE>` en plus, la même image prend 148 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 72 780 pixels diffèrent de la cible. 72 100 d'entre eux sont le fond, `#eff8ff` au lieu de `#eff8fe` : un niveau de bleu. Les 680 autres sont sur les bords qui ne tombent pas sur un pixel entier. Ces bords sont à moins de 0,5px de ceux de la cible. Avec les ombres en `px` entiers, les formes sont exactement à leur place, et seul le niveau de bleu diffère encore.

La page ne doit pas avoir de doctype. Avec un doctype, `color` sans `#` et les marges sans unité sont ignorées : les ombres deviennent noires, et 45 551 pixels changent. Ajouter le `#` et les `px` ne suffit pas : html ne fait que 8px de haut, et 27 374 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
