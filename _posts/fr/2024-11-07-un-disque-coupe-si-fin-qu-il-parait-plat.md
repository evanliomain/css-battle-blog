---
title: "Un disque coupé si fin qu'il paraît plat : une bande et deux demi-disques en 121 caractères"
ref: 2024-11-07
permalink: /fr/2024/11/07/un-disque-coupe-si-fin-qu-il-parait-plat/
description: "Comment un seul dégradé radial, lu avec deux polices, dessine la bande et les deux demi-disques de la cible CSS Battle du 7 novembre 2024."
target: /assets/targets/2024-11-07.png
target_url: https://cssbattle.dev/play/mhhEJfJJMqghCk3GXvR2
colors: ["#243d83", "#6592cf"]
player: eguiluz
chars: 121
score: 726.24
match: 100
code: |
  <style>*{background:radial-gradient(1Q at bottom,#243d83 8.13em,#6592cf)0 215px/.7lh 15em;margin:0 65 42;*{font:54%/50vw"
---

La cible du 7 novembre montre une bande bleu marine en travers d'un fond bleu clair. Un demi-disque bleu marine est posé sur la bande. Juste en dessous, une fenêtre claire s'ouvre dans la bande, avec un second demi-disque en bas. David Eguiluz dessine tout avec un seul dégradé, un disque, donné à html et à body. Sur html, le disque est grand et son carreau ne fait que 12,6px de large. Une tranche aussi fine paraît plate, et ses copies font la bande. Sur body, une autre police rétrécit le disque et élargit le carreau, et les demi-disques apparaissent.

Les **Couleurs pédagogiques** distinguent ce que peint html de ce que peint body, et la **Vue large** montre les carreaux qui dépassent du canevas.

{% include animations/2024-11-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  background:
    radial-gradient(
      1Q at bottom,          /* un cercle, centré en bas du carreau */
      #243d83 8.13em,        /* bleu marine jusqu'à 130,08px, ou 70,24 sur body */
      #6592cf                /* bleu clair au-delà */
    )
    0 215px /                /* un carreau commence à y = 215, un autre y finit donc */
    .7lh 15em;               /* carreau : 12,6 × 240px, ou 140 × 129,6 sur body */
  margin: 0 65 42;           /* sur html, puis encore sur body */
  * {                        /* body seulement */
    font: 54%/50vw"          /* 8,64px, avec des lignes de 200px de haut */
```

## Comment ça marche

### 1. Deux boîtes, les mêmes marges

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux : chacune reçoit le fond et les marges. Le second `*` est imbriqué dedans. Parmi les deux boîtes, il ne vise que body.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et html et body remplissent la hauteur, moins leurs marges. Voici ce que je lis :

| | x | y | taille | taille de police |
| --- | --- | --- | --- | --- |
| html | 65 à 335 | 0 à 258 | 270 × 258px | 16px |
| body | 130 à 270 | 0 à 216 | 140 × 216px | 8,64px |

Les deux marges de 65px s'ajoutent : body commence à x = 130.

Le fond de html ne s'arrête pas à sa boîte. Il couvre tout le canevas.

### 2. Un disque qui dépend de la police

Le disque est centré en bas de son carreau, on n'en voit donc que la moitié du haut. Toutes ses tailles suivent la police :

| | html | body |
| --- | --- | --- |
| taille de police, `1em` | 16px | 8,64px |
| hauteur de ligne, `1lh` | 18px | 200px |
| rayon, `8.13em` | 130,08px | 70,24px |
| largeur du carreau, `.7lh` | 12,6px | 140px |
| hauteur du carreau, `15em` | 240px | 129,6px |

Les 18px sont la hauteur de ligne par défaut dans mon Chrome.

`1Q` est un quart de millimètre, 0,945px. Une seule longueur demande un cercle, et pas une ellipse. Le bleu clair n'a pas de position, il serait donc au bout de ce rayon minuscule. Il ne peut pas être avant le bleu marine, le navigateur le ramène donc à `8.13em`. Le bleu marine s'arrête là et le bleu clair y commence, sans fondu.

### 3. Sur html, une tranche du disque

Le disque fait 260,16px de diamètre, et le carreau seulement 12,6px de large. Il ne garde que le milieu du disque. Du centre du carreau à son côté, il y a 6,3px. Sur cette distance, le bord d'un cercle de 130,08px de rayon descend de 0,15px. Il paraît plat.

Les carreaux se répètent côte à côte sur le canevas, et les tranches font une bande droite. La position met le bas des carreaux à y = 215. Le haut de la bande est à 215 − 130,08 = 84,92. Sur mon rendu, la bande va exactement de y = 85 à y = 215.

Comme toutes les tranches sont pareilles, l'endroit où elles commencent ne compte pas. Avec les carreaux de html décalés de 6px vers la droite, aucun pixel ne change.

Avec des carreaux aussi larges que html, `100% 15em`, il n'y a plus de bande : de grands demi-disques prennent sa place.

### 4. Sur body, un demi-disque entier

`font:54%/50vw"` change les deux unités d'un coup. 54 % de 16 font 8,64px, et `50vw` est la moitié des 400px du canevas : 200px. Le disque rétrécit, et le carreau devient onze fois plus large.

Un carreau fait maintenant 140px de large, exactement comme body, et le disque 140,48px de diamètre. Le demi-disque tient en entier, à 0,24px près de chaque côté.

Sans la règle de police, body a toujours son fond, mais il peint la même bande que html, au même endroit. Il ne reste que la bande sur le canevas.

### 5. Deux demi-disques, à 129,6px l'un de l'autre

Les carreaux de body font 129,6px de haut. L'un d'eux finit à y = 215. Celui du dessus finit à 215 − 129,6 = 85,4. C'est là qu'est posé le premier demi-disque, juste en haut de la bande.

Le bleu clair de ces carreaux cache la bande de html, de x = 130 à x = 270. C'est la fenêtre.

Le carreau encore au-dessus finit à y = -44,2, hors du canevas.

### 6. La marge du bas cache un troisième demi-disque

Une nouvelle rangée de carreaux commence à y = 215. Sur body, son demi-disque commence à 215 + 129,6 − 70,24 = 274,4. Les deux marges de 42px arrêtent body à 300 − 2 × 42 = 216, bien avant. Avec `margin:0 65`, body descend jusqu'à y = 300, et le haut d'un troisième demi-disque apparaît en bas du canevas.

Il y a de la marge. Dans mon Chrome, tout nombre entier de 13 à 47 donne la même image que `42`.

### 7. Sur la cible

| | x | y | taille |
| --- | --- | --- | --- |
| bande | 0 à 400 | 85 à 215 | 400 × 130px |
| fenêtre | 130 à 270 | 85 à 215 | 140 × 130px |
| demi-disque sur la bande | 130 à 270 | 15 à 85 | 140 × 70px |
| demi-disque dans la fenêtre | 130 à 270 | 145 à 215 | 140 × 70px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- C'est la police qui économise un second dégradé. Avec un dégradé pour html et un pour body, aux tailles `130px` et `5%15em`, puis `70.24px` et `100%60%`, la même image prend 182 caractères.
- Avec les mêmes valeurs dans deux variables, `var(--r,130px)` et `var(--s,5%15em)`, redéfinies sur body, elle en prend 144.
- Sans la règle de police (104 caractères), il ne reste que la bande, et 18 340 pixels changent.
- La police ne doit aller que sur body. Sur les deux boîtes (119 caractères), html a des demi-disques à la place de la bande, et 53 657 pixels changent.
- C'est la hauteur de ligne qui élargit le carreau. Sans `/50vw` (116 caractères), body a lui aussi des carreaux étroits : il peint des bandes plates, et 4 300 pixels changent. `9px` à la place de `.7lh` (120 caractères) donne ce même nombre.
- Le carreau doit être aussi large que body. Avec `1lh` (120 caractères), il fait 200px de large, les demi-disques sont décentrés et coupés à droite, et 6 164 pixels changent.
- La hauteur du carreau amène le demi-disque du haut. Sans `15em` (116 caractères), les carreaux sont aussi hauts que leur boîte, ce demi-disque disparaît, et 8 046 pixels changent.
- Le guillemet ouvre un nom de police vide. `font` a besoin d'un nom, et `"` suffit en un caractère, sans espace avant et sans guillemet fermant. Avec ` a`, la même image prend 122 caractères. Sans rien (120 caractères), tout le `font` est ignoré, et 18 340 pixels changent.
- `50vw` prend un caractère de moins que `200px`, qui donne la même image en 122 caractères. `54%` est plus court que `8.64px`, qui la donne en 124.
- Les marges s'appliquent deux fois, `65` suffit donc pour 130px. Sur body seulement, `margin:0 130 42` donne la même image en 122 caractères.
- La troisième marge est nécessaire. Sans `42` (118 caractères), le troisième demi-disque apparaît, et 2 018 pixels changent. Avec `9` (120 caractères), il se voit encore, et 374 pixels changent.
- La marge du haut est `0`, html et body commencent donc à la même hauteur, et un seul `215px` convient aux deux. Lui a besoin de son unité : avec `0 215` (119 caractères), le fond est ignoré, et la page est blanche.
- `1Q` est plus court que `circle`, et le bleu clair se passe de position. Avec `circle`, il faut un `0` après le bleu clair, et la même image prend 127 caractères. Sans ce `0` (125 caractères), le bleu marine s'efface peu à peu, et 70 822 pixels changent.
- `)0 215px` se passe d'espace après la parenthèse. Avec un espace, la même image prend 122 caractères.
- Les règles sont imbriquées. Avec `}* *{` pour la seconde, la même image prend 124 caractères. Avec un `body{` imbriqué, elle en prend 124 aussi.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 125 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>` en plus, la même image prend 132 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs varient donc un peu autour de celles du code. Pour comparer, je donne à chacun de ses pixels, et à chaque pixel de mon rendu, la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 165 pixels diffèrent alors, tous sur les courbes des deux demi-disques. Sur les bords droits, aucun pixel ne diffère.

Dans mon rendu, la première ligne de la fenêtre, à y = 85, est un mélange des deux couleurs, parce que le demi-disque du haut s'arrête à y = 85,4.

La bande suit la taille de police par défaut. Avec `monospace` sur html, mon Chrome y utilise 13px : la bande commence trop bas, et 11 440 pixels changent. Avec Arial ou Verdana, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sont ignorées parce que `65` et `42` n'ont pas d'unité. body n'a pas de hauteur, il ne reste que la bande, et 18 340 pixels changent. Ajouter `px` ne suffit pas : body n'a toujours pas de hauteur, et le compte est le même. Avec `height:216px` sur body en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
