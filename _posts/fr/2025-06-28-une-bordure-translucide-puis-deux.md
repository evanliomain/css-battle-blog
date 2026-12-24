---
title: "Une bordure translucide, puis deux : trois teintes de bleu-vert en 137 caractères"
ref: 2025-06-28
permalink: /fr/2025/06/28/une-bordure-translucide-puis-deux/
description: "Comment trois boîtes imbriquées qui n'ont que des bordures, et deux couleurs dans le code, dessinent les trois teintes de la cible CSS Battle du 28 juin 2025."
target: /assets/targets/2025-06-28.png
target_url: https://cssbattle.dev/play/b1PeaEWCOZkzMahgYXYA
colors: ["#9cbbc2", "#749faa", "#5a8d9a"]
player: gunnar
chars: 137
score: 708.39
match: 100
code: |
  <p><style>*{margin:80 30;border:48q solid;color:#5A8D9A99;*{margin:-125 45;border-width:125 0;p{height:50;color:5A8D9A;margin-inline:50%0
---

La cible du 28 juin montre des bandes bleu-vert sur un fond blanc. Un cadre clair, plus large que haut, est traversé par deux bandes verticales qui se touchent : une claire à gauche, une foncée à droite. Là où la bande claire passe sur le cadre, la teinte est plus sombre. Un rectangle blanc coupe le tout au milieu. Gunnar Bittersmann dessine tout avec les bordures de html, body et p. Celles de html et de body sont translucides, elles foncent donc là où elles se superposent.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2025-06-28.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide */
<style>
* {                             /* html, body et p */
  margin: 80 30;                /* seul html la garde : 340 × 140px */
  border: 48q solid;            /* 45px dans mon Chrome, couleur du texte */
  color: #5A8D9A99;             /* translucide : 60 % */
  * {                           /* body et p */
    margin: -125 45;            /* body : 160 × 300px */
    border-width: 125 0;        /* deux blocs de 125px, pas de côtés */
    p {
      height: 50;               /* le vide entre les deux blocs */
      color: 5A8D9A;            /* la même couleur, mais opaque */
      margin-inline: 50% 0      /* la moitié droite de body */
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes : html, body et p.

Le premier `*` les vise toutes. Le second est imbriqué dans le premier, il lui faut donc un parent : il vise body et p, mais pas html. Aucune boîte n'a de fond. Tout ce qu'on voit est une bordure.

| | x | y | taille | bordures |
| --- | --- | --- | --- | --- |
| html | 30 à 370 | 80 à 220 | 340 × 140px | 45px tout autour |
| body | 120 à 280 | 0 à 300 | 160 × 300px | 125px en haut et en bas |
| p | 200 à 280 | 0 à 300 | 80 × 300px | 125px en haut et en bas |

### 2. html fait le cadre

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, et html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 80 = 140px. Pour la largeur, 400 − 2 × 30 = 340px.

`1q` est un quart de millimètre, environ 0,945px, donc `48q` fait 45,35px. Mon Chrome dessine une bordure de 45px. L'intérieur du cadre fait 340 − 90 = 250px de large et 140 − 90 = 50px de haut. C'est le rectangle blanc.

### 3. body fait deux blocs

Sur les côtés, 250 − 2 × 45 = 160px. Les marges verticales sont négatives, elles s'ajoutent donc : 50 + 2 × 125 = 300px. body va du haut au bas du canevas.

`border-width:125 0` retire les bordures des côtés. Il reste 125px de bordure en haut, 125px en bas, et 300 − 250 = 50px de vide entre les deux. Ce vide est à la même hauteur que l'intérieur de html, de y = 125 à y = 175 : le rectangle blanc reste donc blanc.

### 4. p prend la moitié droite

p suit la même règle que body, à l'intérieur de body. Il remonte lui aussi de 125px, et il a les deux mêmes blocs. Avec `height:50`, son vide tombe sur celui de body.

`margin-inline` ne remplace que les marges gauche et droite. `50%` est la moitié de la largeur de body : 80px à gauche, et 0 à droite. p va de x = 200 à x = 280.

### 5. Deux couleurs dans le code, trois teintes à l'écran

`border:48q solid` ne donne pas de couleur, chaque bordure prend donc la couleur du texte de sa boîte.

Dans `#5A8D9A99`, les deux derniers chiffres sont l'opacité : 99 en hexadécimal vaut 153, et 153 / 255 = 60 %. Le reste laisse voir ce qui est dessous. Pour le rouge, qui vaut 90 dans cette couleur :

- une bordure sur le blanc : 60 % × 90 + 40 % × 255 = 156, soit `9c` ;
- une deuxième par-dessus : 60 % × 90 + 40 % × 156 = 116,4, et `74` vaut 116.

p a `5A8D9A`, sans le `99`. Il est opaque et peint en dernier : il cache les bordures de html et de body, et sa teinte est la même partout.

Sur la cible, je mesure :

| teinte | où | pixels |
| --- | --- | --- |
| `#9cbbc2` | html seul, ou body seul | 33 500 |
| `#749faa` | body sur html | 7 200 |
| `#5a8d9a` | p | 20 000 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les deux caractères de `99` font deux des trois teintes. Sans eux (135 caractères), tout a la couleur de p, et 40 700 pixels changent.
- `5A8D9A` n'a pas de `#` : le mode quirks l'accepte pour `color`. Avec le `#`, la même image prend 138 caractères. L'autre couleur garde son `#`, car elle a huit chiffres. Sans lui (136 caractères), la déclaration est ignorée, les bordures de html et de body deviennent noires, et 40 700 pixels changent.
- La couleur est dans `color`, pas dans `border`. Avec `border:48q solid#5A8D9A99` (130 caractères), le `color` de p ne change plus sa bordure : p est translucide, et 20 000 pixels changent. Avec `border-color:5A8D9A` sur p à la place de `color`, la même image revient à 137 caractères.
- `margin-inline` garde les -125px de la règle partagée. Avec `margin:-125 0-125 50%`, la même image prend 140 caractères.
- `50%` sert aussi pour son unité. Avec `80 0` (137 caractères aussi), mon Chrome ignore la déclaration : un nombre sans unité marche dans `margin`, pas dans `margin-inline`. p revient au milieu de body, et 20 000 pixels changent. Avec `5pc 0`, soit 80px, la même image prend 138 caractères.
- Pas d'espace après le `%`. Avec `50% 0`, la même image prend 138 caractères.
- Avec `margin-left:50%` (134 caractères), p garde sa marge droite de 45px. Il ne fait plus que 35px de large, et 11 250 pixels changent.
- Sans `height:50` (127 caractères), les deux blocs de p se touchent : il fait 250px de haut, et 8 000 pixels changent.
- `48q` prend un caractère de moins que `45px`, pour la même image.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `p{` écrits côte à côte, la même image prend 139 caractères.
- Les marges, les bordures épaisses et la hauteur n'ont pas d'unité. Avec `px`, la même image prend 149 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 148 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), toutes les formes sont à leur place, et deux des trois teintes sont identiques à la cible. La troisième est à un cran près : là où body passe sur html, j'obtiens `#74a0aa` au lieu de `#749faa`. Le vert vaut 160 au lieu de 159, sur ces 7 200 pixels.

La page ne doit pas avoir de doctype. Avec un doctype, les nombres sans unité et la couleur sans `#` sont ignorés, et 83 656 pixels changent. Avec un doctype, `px` partout et le `#` manquant, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.
