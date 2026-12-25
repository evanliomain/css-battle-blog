---
title: "Un dégradé penché, lu sur ses deux bords : une canne bleue en 198 caractères"
ref: 2025-03-17
permalink: /fr/2025/03/17/un-degrade-penche-lu-sur-ses-bords/
description: "Comment un seul dégradé rond, utilisé sur html et sur body, et les deux bords d'un dégradé penché dessinent la canne bleue de la cible CSS Battle du 17 mars 2025."
target: /assets/targets/2025-03-17.png
target_url: https://cssbattle.dev/play/cS87KYx6GRAj3PaQNY79
colors: ["#eac049", "#000000", "#65a3c5", "#f1ddf5"]
player: selenit
chars: 198
score: 660.6
match: 100
code: |
  <style>*{*{--c:#EAC049;margin:63 40%34;border-image:linear-gradient(57grad,#0000 33%,#000 0 41.3%,#65A3C5 0).1%/0 27q}background:radial-gradient(1q,#000 5vh,var(--c,#65A3C5)0 5ch,#F1DDF5)0-89q fixed
---

La cible du 17 mars montre un U bleu à l'envers, comme une canne, sur un fond lilas pâle. La branche gauche est courte, la droite est longue, et chacune finit par un carré noir. Dans la courbe, il y a un disque noir, et dessous une forme jaune au bas arrondi. Ilya Streltsyn dessine la courbe et le disque avec un seul dégradé rond, utilisé sur html et sur body. Les deux branches sont les deux bords d'un dégradé penché, étirés par un `border-image`.

Les **Couleurs pédagogiques** permettent de distinguer html, body et l'image de bordure, et la **Vue large** montre où va l'image du dégradé rond.

{% include animations/2025-03-17.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                               /* tout */
  * {                             /* tout sauf html : body */
    --c: #EAC049;                 /* jaune, pour body seulement */
    margin: 63 40%34;             /* body : 80 × 203px */
    border-image:
      linear-gradient(57grad,
        #0000 33%,                /* transparent */
        #000 0 41.3%,             /* les carrés noirs */
        #65A3C5 0)                /* les branches bleues */
      .1%                         /* une tranche de 0,08px de chaque côté… */
      /0 27q                      /* …étirée à 25px */
  }
  background:
    radial-gradient(1q,
      #000 5vh,                   /* disque noir, 15px de rayon */
      var(--c,#65A3C5)0 5ch,      /* bleu sur html, jaune sur body, 40px */
      #F1DDF5)                    /* lilas */
    0-89q fixed                   /* 84px plus haut, placé selon la fenêtre */
```

## Comment ça marche

### 1. Une page avec seulement une balise style

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body, et met `<style>` dans head. head et style ne sont pas affichés. Il reste deux boîtes : html et body.

Le premier `*` vise tout. Le second, imbriqué dedans, vise ce qui est à l'intérieur d'un autre élément : body, pas html. Les deux boîtes ont donc le fond, et seul body a la marge, l'image de bordure et le jaune.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 329 | 400 × 329px |
| body | 160 à 240 | 63 à 266 | 80 × 203px |

Pour la largeur de body, `40%` de 400px font 160px de chaque côté. Pour sa hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, même vide, body remplit la fenêtre, moins ses marges : 300 − 63 − 34 = 203px.

### 2. Un disque dans un disque

`5vh` fait 5 % des 300px du canevas : 15px. `5ch` fait 40px dans mon Chrome. Le dégradé est noir jusqu'à 15px, coloré de 15 à 40px, puis lilas.

`1q` est la taille du cercle, moins de 1px. Les limites du noir et de la couleur sont des longueurs, elles peuvent donc aller plus loin sans problème. Cette taille sert à deux choses :

- une seule longueur donne un cercle. La forme par défaut est une ellipse ;
- le lilas n'a pas de position, il est donc au bout du cercle, à 0,94px. Mais une couleur ne peut pas venir avant la précédente : le navigateur la repousse à 40px. Le bord est net.

Sans `1q,`, le bout est très loin, la couleur se fond lentement dans le lilas, et 109 900 pixels changent.

### 3. La même place pour html et body

Avec `fixed`, l'image du dégradé a la taille de la fenêtre, 400 × 300px, quelle que soit la boîte. Son centre est en (200 ; 150). `0-89q` la remonte de 89 × 0,945 = 84,1px. Le centre arrive à y = 65,9.

L'image se répète. Le disque suivant commence à y = 326, sous le canevas.

Le fond de html va à tout le canevas. Celui de body ne se voit que dans body, mais son disque est au même endroit. Sans `fixed`, chaque image a la taille de sa boîte. Le disque va de y = 41 à y = 120, au lieu de 26 à 106, un morceau d'un second disque apparaît en bas de body, et 3 505 pixels changent.

### 4. Une couleur de secours

`var(--c,#65A3C5)` veut dire : la couleur `--c`, ou du bleu s'il n'y en a pas. html n'a pas de `--c`, son disque est donc bleu. body en a une, son disque est donc jaune.

body commence à y = 63 et il est peint par-dessus html. Il cache le bas du disque bleu. Au-dessus de y = 63, il reste l'arc de la canne. Le haut du disque noir est sur html, le reste sur body, et la jonction ne se voit pas.

### 5. Un dégradé penché

Le second dégradé remplit une image de la taille de body, 80 × 203px. Un angle droit fait 100grad, `57grad` fait donc 51,3°. Le dégradé va d'en bas à gauche vers en haut à droite : transparent, puis noir, puis bleu.

Les limites entre les couleurs sont penchées. Du bord gauche au bord droit, elles descendent de 80 × tan(51,3°) = 99,9px. Par le calcul, elles coupent les deux bords ici :

| | bord gauche | bord droit |
| --- | --- | --- |
| du bleu au noir (41,3 %) | y = 140,9 | y = 240,8 |
| du noir au transparent (33 %) | y = 166,1 | y = 265,9 |

C'est la forme de la canne : la branche droite finit 100px plus bas que la gauche, et il y a 25px de noir des deux côtés.

### 6. Les bords deviennent les branches

Un `border-image` coupe son image en tranches. `.1%` de 80px font 0,08px : une tranche très fine à gauche, et une autre à droite. Ensuite, `0 27q` donne la taille sur la page : 0 en haut et en bas, 25,5px à gauche et à droite. Mon Chrome dessine 25px.

Chaque tranche est étirée en largeur seulement. Elle est si fine que la pente disparaît : les limites sont horizontales. Avec `9%`, les tranches font 7,2px de large, les bouts des morceaux noirs sont penchés, et 492 pixels changent.

body n'a aucune bordure. L'image de bordure est peinte quand même, parce que sa largeur est une longueur écrite dans `border-image` même. Sans `fill`, le milieu de l'image n'est pas peint.

### 7. Qui cache quoi

De l'arrière vers l'avant : le fond de html, celui de body, puis l'image de bordure. Les deux bandes cachent les côtés du disque jaune. Il en reste 80 − 2 × 25 = 30px au milieu, la largeur du disque noir. Sous les carrés noirs, les bandes sont transparentes et laissent voir le lilas de body.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| courbe et branches | 160 à 240 | à partir de 26 |
| carré noir de gauche | 160 à 185 | 141 à 166 |
| carré noir de droite | 215 à 240 | 241 à 266 |
| disque noir | 185 à 215 | 51 à 81 |
| forme jaune | 185 à 215 | jusqu'à 106 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite un second dégradé rond. Avec un dégradé bleu sur les deux boîtes et un jaune réécrit pour body dans `background-image`, la même image prend 246 caractères.
- La couleur de secours dans `var()` évite un second `--c`. Avec `--c:#65A3C5` sur html aussi, la même image prend 202 caractères.
- Sans `--c` (186 caractères), le disque de body est bleu lui aussi, et 844 pixels changent.
- La taille écrite dans `border-image` évite une vraie bordure. Avec `border-inline:27q solid`, la même image prend 216 caractères.
- Sans taille et sans bordure (192 caractères), rien n'est dessiné : les branches manquent, et 7 650 pixels changent.
- Le `0` devant `27q` garde le haut et le bas vides. Sans lui (196 caractères), une barre bleue traverse la courbe et cache une partie des disques, et 1 791 pixels changent.
- Un `0` comme position veut dire « juste après la précédente ». Avec `33%` et `41.3%` réécrits dans le dégradé penché, la même image prend 209 caractères.
- L'anneau coloré donne ses deux positions d'un coup, `0 5ch`. Avec la couleur écrite une fois par position, la même image prend 214 caractères.
- `41.3%` a besoin de sa décimale. Avec `41%` (196 caractères), le noir commence 1px plus bas des deux côtés, et 50 pixels changent.
- `57grad` prend un caractère de moins que `51.3deg`, qui donne la même image en 199 caractères.
- `5vh`, `5ch` et `27q` prennent chacun un caractère de moins que `15px`, `40px` et `25px`. Chacune de ces trois valeurs donne la même image en 199 caractères.
- La troisième valeur de `margin:63 40%34` fixe la fin de la branche droite. Avec `63 40%` (196 caractères), body ne fait que 174px de haut, et 1 950 pixels changent.
- Les règles sont imbriquées. Côte à côte, avec `* *{`, la même image prend 200 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 202 caractères.
- Pas d'espace après `40%`, après `var(…)`, ni avant le `-` de `-89q`. Avec ces trois espaces, la même image prend 201 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 207 caractères.

## Si vous l'essayez chez vous

L'image de la cible est un JPEG : ses couleurs sont un peu décalées, surtout près des bords, et une comparaison exacte ne veut pas dire grand-chose. J'ai donné à chaque pixel la plus proche des quatre couleurs, sur la cible et sur le rendu de mon Chrome (version 159, sur macOS, au moment d'écrire). 54 pixels diffèrent. Ils sont tous au bord des disques, à moins de 0,5px de la courbe. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, body ne remplit plus la hauteur de la fenêtre. Il est vide, et fait donc 0px de haut. Il ne reste que le disque bleu et son centre noir, et 7 054 pixels changent, même avec `px` sur les marges. Avec `height:203px` sur body en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
