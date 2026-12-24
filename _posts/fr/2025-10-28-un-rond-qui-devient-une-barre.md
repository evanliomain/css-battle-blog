---
title: "Un rond qui devient une barre : un trou coupé en deux en 128 caractères"
ref: 2025-10-28
permalink: /fr/2025/10/28/un-rond-qui-devient-une-barre/
description: "Comment un seul dégradé et deux tailles de police dessinent le disque, la bande, le trou rond et la barre de la cible CSS Battle du 28 octobre 2025."
target: /assets/targets/2025-10-28.png
target_url: https://cssbattle.dev/play/vyMd5ST49aqoom2DkjKr
colors: ["#f4da64", "#c06c88"]
player: h_blierzt
chars: 128
score: 718.1
match: 100
code: |
  <stylE>*{background:radial-gradient(4%1em,#F4DA64,14q,#0000.0.1ch,#C06C88 0 37q,#F4DA64 0 5em,#C06C88);*{margin:110 70;font:9in'
---

La cible du 28 octobre montre un disque jaune sur une large bande jaune, sur un fond rose mauve. Le disque a un trou rond, et une barre verticale coupe ce trou en deux. H_Bliertz écrit un seul dégradé pour html et body. Sur html, il dessine le disque et son trou. body a une police bien plus grande, et cela change le même dégradé en une bande et une barre.

Avec les **Couleurs pédagogiques**, chaque partie de html et de body a sa propre couleur. On voit ainsi qui peint quoi.

{% include animations/2025-10-28.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                       /* html et body */
  background: radial-gradient(
    4% 1em,               /* html : 16 × 16px, body : 10,4 × 864px */
    #F4DA64, 14q,         /* jaune jusqu'à 13,23px */
    #0000 .0 .1ch,        /* transparent : sur body seulement, jusqu'à 43,2px */
    #C06C88 0 37q,        /* rose : sur html seulement, jusqu'à 34,97px */
    #F4DA64 0 5em,        /* jaune : 80px sur html, 4 320px sur body */
    #C06C88               /* rose au-delà */
  );
  * {                     /* body */
    margin: 110 70;       /* 260 × 80px */
    font: 9in '           /* 864px, et un nom de police vide */
```

## Comment ça marche

### 1. Deux boîtes, un dégradé

La balise `<stylE>` se retrouve dans head, qui n'est pas affiché. Il reste html et body. Le premier `*` donne le fond aux deux. Le `*` intérieur vise tout élément placé dans un autre : des deux boîtes, seul body reçoit les marges et la police.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les deux boîtes remplissent la hauteur du canevas, moins leurs marges.

| | html | body |
| --- | --- | --- |
| boîte | 400 × 300px | 260 × 80px |
| centre | (200 ; 150) | (200 ; 150) |
| `4%` de la largeur | 16px | 10,4px |
| `1em` | 16px | 864px |
| `.1ch` | 0,8px | 43,2px |
| `5em` | 80px | 4 320px |

Les deux dégradés ont le même centre. Tout le reste change avec la police, sauf `14q` et `37q` : `1q` fait toujours 0,945px.

### 2. Sur html, un cercle

`4%1em` donne les deux rayons d'une ellipse : 4 % de la largeur à l'horizontale, `1em` à la verticale. Sur html, les deux font 16px : l'ellipse est un cercle.

Les positions des couleurs sont des longueurs, et elles vont bien plus loin que ces 16px. Le dégradé continue de grandir, avec la même forme :

- jaune jusqu'à 13,23px ;
- rose jusqu'à 34,97px ;
- jaune jusqu'à 80px ;
- rose partout ailleurs. La dernière couleur n'a pas de position. Elle devrait être à 16px, mais une position ne peut pas passer avant celle qui la précède : elle est donc repoussée à 80px.

Cela donne un disque jaune de 160px de large, avec un trou rond d'environ 70px, et un petit rond jaune au milieu.

### 3. Sur body, une barre

Sur body, l'ellipse a un rayon de 10,4px à l'horizontale et de 864px à la verticale : elle est 83 fois plus haute que large. Le centre jaune fait toujours 13,23px de chaque côté, mais il monte et descend de 1 099px. body n'en montre que 40px au-dessus et en dessous du centre. À cette échelle, ses côtés paraissent droits : c'est la barre, large de 26px.

`5em` fait maintenant 4 320px. Le deuxième jaune va bien au-delà des deux bouts de body : il remplit la bande.

### 4. Une fenêtre transparente

`#0000` est une couleur transparente. Deux positions la suivent, `.0` et `.1ch`, sans espace : un point ne peut pas faire partie d'une couleur, il commence donc un nombre, et un deuxième point en commence un autre.

- Sur html, `.1ch` fait 0,8px. C'est avant les 13,23px du jaune : cette partie n'a aucune largeur.
- Sur body, `.1ch` fait 43,2px. body est transparent entre 13,23px et 43,2px, des deux côtés de la barre.

Le rose de body devrait s'arrêter à 34,97px. Cette position est déjà dépassée : sur body, c'est donc le rose qui n'a aucune largeur. Le jaune commence juste à 43,2px.

À travers cette fenêtre, on voit html : son trou rond, puis le jaune de son disque. Le disque est jaune bien au-delà de la fenêtre, les bords de la fenêtre ne se voient donc pas.

### 5. Le point de milieu

`14q` est seul entre deux couleurs. Il indique où se trouve le milieu du mélange. Ici, la couleur suivante demande la position 0, qui est avant : elle est donc repoussée à 14q elle aussi. Il ne reste aucune place après ce point, et le jaune reste uni jusque-là. Dans ce code, cela donne le même bord que `#F4DA64 14q`.

### 6. Qui peint quoi

Sur la cible, je mesure :

| | x | y | peint par |
| --- | --- | --- | --- |
| bande | 70 à 330 | 110 à 190 | body |
| disque | 131 à 269, juste au-dessus de la bande | 70 à 230 | html |
| trou | 165 à 235 | 118 à 182, juste à côté de la barre | html |
| barre | 187 à 213 | toute la hauteur du trou | body |

Le petit rond jaune de html est juste derrière la barre, dans la même couleur. On ne le voit jamais.

## Notes de golf

Ci-dessous, les différences sont comptées par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- `4%1em` doit être un cercle sur html et une ellipse très haute sur body. Avec juste `1em` (126 caractères), c'est un cercle sur les deux : la barre devient un rond, et 1 232 pixels changent. Avec `4%16px` (129 caractères), le rond est seulement étiré, et 932 pixels changent.
- `4%` n'a pas besoin d'espace après lui. Avec `4% 1em`, la même image prend 129 caractères. Avec `16px 1em`, elle en prend 131.
- `#0000.0.1ch` n'a aucun espace. Avec `#0000 0 .1ch`, la même image prend 129 caractères.
- Il faut les deux positions. Avec `#0000.1ch` (126 caractères), le jaune de body s'efface peu à peu dans la fenêtre, et 3 304 pixels changent.
- Sans la couleur transparente (116 caractères), body peint son propre rose. Le trou a des côtés droits, sur toute la hauteur de la bande, et 1 448 pixels changent.
- `.1ch` suit la police. Avec `43px` à la place (129 caractères), html a aussi un anneau transparent, la page blanche apparaît, et 3 728 pixels changent.
- `5em` la suit aussi. Avec `80px` (129 caractères), la bande est coupée à 80px du centre de chaque côté, et 8 000 pixels changent.
- Le point de milieu ne coûte rien : `#F4DA64 14q` donne la même image, en 128 caractères aussi.
- Une position à `0` évite d'écrire deux fois la même valeur. Avec `#C06C88 14q 37q`, la même image prend 130 caractères. Avec `#F4DA64 37q 5em` aussi.
- `9in` est une taille énorme en trois caractères. Avec `864px`, la même image prend 130 caractères. Avec `7in` (128 caractères), `.1ch` ne fait que 33,6px : une fine ligne du rose de body revient de chaque côté, et 136 pixels changent.
- Le `'` seul est un nom de police vide. Sans lui (127 caractères), mon Chrome ignore tout le `font`, et 10 324 pixels changent. Avec une lettre, `9in a` demande un espace : la même image prend 129 caractères.
- `font` vient en dernier pour que le guillemet reste ouvert. Avec `font:9in'';margin:110 70`, la même image prend 129 caractères.
- Le `*` intérieur est plus court que body. Avec `body`, la même image prend 131 caractères.
- En mode quirks, les marges n'ont pas besoin d'unité. Avec `px`, la même image prend 132 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>`, la même image prend 139 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 261 pixels diffèrent de la cible. Ils sont tous sur les courbes du disque et du trou, à moins de 1px du bord. Sur mon rendu, la couleur y change d'un seul coup, alors que la cible a des couleurs mélangées. Les bords rectilignes de la bande et de la barre sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 33 444 pixels changent. Ajouter `px` ne suffit pas : body est vide et ne remplit plus la hauteur, il disparaît donc, et 31 162 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
