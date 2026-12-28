---
title: "Chaque moitié cède 20px : une pilule entre deux blocs en 120 caractères"
ref: 2024-10-20
permalink: /fr/2024/10/20/chaque-moitie-cede-20px/
description: "Comment border-image écarte les deux moitiés d'une ellipse trop large, et en fait la pilule de la cible CSS Battle du 20 octobre 2024."
target: /assets/targets/2024-10-20.png
target_url: https://cssbattle.dev/play/CoraZAsMprWIokapgb8m
colors: ["#998235", "#f3ac3c", "#0b2429"]
player: selenit
chars: 120
score: 727.45
match: 100
code: |
  <style>&{*{border-block:solid 90q#998235;margin:0 155}border-image:49.99%/61%55%radial-gradient(5%6%,#F3AC3C,53q,#0B2429
---

La cible du 20 octobre montre une pilule jaune orangé couchée au centre, sur un fond bleu-vert très sombre. Un bloc olive descend du bord du haut, un autre monte du bord du bas. Ilya Streltsyn part d'une ellipse un peu trop large. Le `border-image` de html la coupe au milieu et écarte les deux moitiés. Le canevas ne s'élargit pas, chaque moitié doit donc céder 20px. C'est ce qui la rend ronde.

Les **Couleurs pédagogiques** permettent de distinguer les coins de l'image et la bande qui les relie.

{% include animations/2024-10-20.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                              /* html, 400 × 300px, sans bordure */
  * {                            /* body */
    border-block:
      solid 90q#998235;          /* deux blocs, 85px de haut */
    margin: 0 155                /* 90px de large */
  }
  border-image:
    49.99% /                     /* découpes : presque au milieu */
    61% 55%                      /* largeurs : trop grandes, exprès */
    radial-gradient(
      5% 6%,                     /* une ellipse : rayons de 20 et 18px */
      #F3AC3C,                   /* jaune depuis le centre… */
      53q,                       /* …jusqu'à 50,1px */
      #0B2429                    /* sombre juste après */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. En dehors de toute autre règle, `&` vise html. Le `*` à l'intérieur vise tout ce que html contient, donc body.

La page n'a pas de doctype, elle est donc en mode quirks, où html et body remplissent la hauteur de la fenêtre. Une marge peut aussi se passer d'unité.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 155 à 245 | 0 à 300 | 90 × 300px |

html n'a pas de bordure : dans mon Chrome, son style de bordure est `none` et sa largeur de bordure est 0. L'image de bordure est peinte quand même, car le code lui donne ses propres largeurs, après le `/`.

### 2. Une ellipse trop large

Le dégradé a la taille de html. `5%6%` donne les deux rayons d'une ellipse : 5 % de 400 font 20px, et 6 % de 300 font 18px. Seule la proportion compte ici, 10 pour 9.

La taille vient de `53q`, seul entre les deux couleurs. Une longueur sans couleur dit où se trouve la moitié du fondu. Un `q` est un quart de millimètre, `53q` fait donc 50,1px, bien au-delà de l'ellipse. La couleur sombre n'a pas de position. Elle serait au bout de l'ellipse, à 20px, mais elle ne peut pas arriver avant `53q` : le navigateur l'y déplace aussi. Il ne reste pas de place pour un fondu, et le bord est net.

Ces 50,1px se comptent en largeur. En hauteur, l'ellipse est plus petite : 50,1 × 18 ÷ 20 = 45,1px. C'est la bonne hauteur pour la pilule, mais l'ellipse a 5px de trop de chaque côté.

### 3. Coupée presque au milieu

`49.99%` coupe l'image à 49,99 % de chaque bord. Chaque coin en prend presque un quart : 199,96 × 149,97px. Entre les coins de gauche et ceux de droite, il reste 0,02 % de la largeur. C'est une bande de 0,08px.

### 4. Des places trop grandes

`61%55%` donne la taille des coins sur la page : 61 % de la hauteur font 183px, et 55 % de la largeur font 220px. Deux fois 183 font 366px, et html ne fait que 300px de haut. Deux fois 220 font 440px, et html ne fait que 400px de large.

Quand les largeurs ne tiennent pas, le navigateur les réduit toutes du même rapport. C'est le sens où il manque le plus de place qui le fixe. Ici, c'est la hauteur : 300 ÷ 366 = 0,82.

| | écrit | en px | réduit |
| --- | --- | --- | --- |
| hauteur d'un coin | 61 % | 183px | 150px |
| largeur d'un coin | 55 % | 220px | 180,3px |

La hauteur est pleine. En largeur, il reste 400 − 2 × 180,3 = 39,3px au milieu. Mon Chrome arrondit les morceaux au pixel entier : les coins sont peints sur 180px de large, et le vide fait 40px.

### 5. Chaque moitié cède 20px

Chaque coin contient 200px de l'image, et il a 180px sur la page. Il est donc resserré à 0,9 fois sa largeur. Sa hauteur ne change pas.

| | dans l'image | sur la page |
| --- | --- | --- |
| en largeur | 50,1px | 50,1 × 0,9 = 45,1px |
| en hauteur | 45,1px | 45,1px |

Les deux rayons sont maintenant les mêmes. Les deux moitiés de l'ellipse sont devenues deux demi-disques, à 40px l'un de l'autre. L'ellipse faisait 10 de large pour 9 de haut, et elle est resserrée de 9 pour 10 : les deux se compensent.

### 6. La bande remplit le vide

En haut et en bas, il reste un morceau entre les coins. Son image est la bande de 0,08px, étirée sur 40px, donc 500 fois.

La bande passe par le centre de l'ellipse. De haut en bas, elle est sombre, puis jaune sur 90px, puis sombre. Sur un morceau aussi court, la courbe n'a pas le temps de descendre. Une fois étirée, c'est une bande plate, et elle relie les deux demi-disques.

Avec `50%` à la place de `49.99%`, il n'y a pas de bande. Le vide reste vide : entre les deux blocs, je vois une colonne blanche de 40 × 130px, la couleur de la page.

Les quatre coins et la bande couvrent tout le canevas. C'est de là que vient le fond sombre : il n'y a pas de `background` dans le code.

### 7. Deux bordures sur body

`border-block` ne pose que les bordures du haut et du bas. `90q` font 85,04px, et 85px dans mon Chrome. Ce sont les deux blocs olive. Les marges leur laissent 400 − 2 × 155 = 90px de large.

body est peint par-dessus html, et il couvre la pilule entre x = 155 et x = 245. Mais il n'a pas de fond, on voit donc la pilule à travers. Pour le vérifier, j'ai donné un fond à html, puis un autre à body : le milieu de la pilule disparaît, derrière un rectangle de 90 × 130px.

### 8. Face à la cible

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| pilule | 135 à 265 | 105 à 195 | 130 × 90px |
| bloc du haut | 155 à 245 | 0 à 85 | 90 × 85px |
| bloc du bas | 155 à 245 | 215 à 300 | 90 × 85px |

Dans un rendu huit fois plus grand, la pilule du code officiel va de x = 135,1 à x = 264,9, et de y = 105 à y = 195.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La couleur sombre du dégradé sert aussi de fond. Un seul `border-image` peint la pilule et tout le canevas.
- `49.99%` laisse la bande qui relie les deux moitiés. Avec `50%` (117 caractères), la colonne blanche apparaît, et 5 208 pixels changent.
- La bande doit être fine. Avec `49%` (117 caractères), elle fait 8px de large, et les coins s'arrêtent 4px avant le centre de l'ellipse. La pilule ne fait plus que 124 × 86px, et 1 076 pixels changent.
- Il faut deux largeurs pour ouvrir le vide. Avec `61%` ou `50%` seul (117 caractères chacun), les coins se rejoignent au milieu, rien n'est resserré, et je vois l'ellipse, de 100px de large. 2 884 pixels changent.
- C'est le rapport entre les deux largeurs qui compte. Avec `50%45%`, qui tient sans aucune réduction, j'obtiens la même image, en 120 caractères aussi.
- `5%6%` fait l'ellipse. Avec `1q`, qui donne un cercle (118 caractères), la pilule fait 100px de haut, et 1 116 pixels changent.
- `53q` seul place le bord à 50,1px. Sans lui (116 caractères), le jaune se fond dans le sombre à l'intérieur de la petite ellipse, et 9 976 pixels changent.
- `90q` prend un caractère de moins que `85px`. Avec `85px`, la même image prend 121 caractères.
- `border-block` laisse les côtés de body sans bordure. Avec `border` (114 caractères), body a quatre bordures et passe à 170px de large, tout en olive. 35 700 pixels changent.
- Le premier sélecteur est `&`, body n'a donc pas d'image de bordure. Avec `*` à sa place (120 caractères aussi), body reçoit aussi l'image, à la place de ses bordures olive, et 19 136 pixels changent.
- La règle de body est imbriquée. Avec `&>*{…}&{…}`, l'une après l'autre, la même image prend 122 caractères.
- La règle de body vient en premier, la parenthèse du dégradé peut donc rester ouverte à la fin. Avec le `border-image` en premier, il faut la fermer avec `);`, et la même image prend 121 caractères.
- Pas d'espace après un `%`. Avec des espaces dans `61% 55% radial-gradient` et dans `5% 6%`, la même image prend 123 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 121 caractères.
- La marge n'a pas d'unité : le mode quirks la lit en pixels. Avec `0 155px`, la même image prend 122 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 130 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 140 pixels diffèrent de la cible. Ils sont tous sur le bord des deux bouts ronds de la pilule, à moins de 1px de la courbe. Les parties plates et les deux blocs sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, html ne fait que 186px de haut, et 105 494 pixels changent. Avec `px` en plus, html et body font 170px de haut, les deux blocs se touchent, et 62 644 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
