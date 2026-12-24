---
title: "La fente est un trou dans body : un dôme sur son socle en 149 caractères"
ref: 2025-10-10
permalink: /fr/2025/10/10/la-fente-est-un-trou-dans-body/
description: "Comment les bordures de html, de body et d'un h6 vide dessinent le dôme, la fente, le socle et le point de la cible CSS Battle du 10 octobre 2025."
target: /assets/targets/2025-10-10.png
target_url: https://cssbattle.dev/play/PzmEXsY1eugUMixsItto
colors: ["#d27644", "#000000", "#fef6e2"]
player: emohdaziz
chars: 149
score: 696.67
match: 100
code: |
  <h6><stYle>*{border:2ch solid;margin:270 110;*{border-radius:2in}+*{background:#d27644;margin:-196-1;border-width:150 15;*{color:fef6e2;margin:-90 50
---

La cible du 10 octobre montre une forme noire sur un fond orange brûlé : un dôme avec un petit disque crème, une fente orange en dessous, et un socle plus large en bas du canevas. Mohamed Ali dessine tout avec des bordures. Trois boîtes vides, html, body et h6, partent de la même bordure. body est transparent entre ses bordures, et cette ouverture fait la fente.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre jusqu'où body descend sous le canevas.

{% include animations/2025-10-10.html lang=page.lang %}

## Le code, aéré

```css
<h6>                            /* body > h6, vide */
<stYle>
* {                             /* html, body, h6 */
  border: 2ch solid;            /* 16px, mais 10px sur h6 */
  margin: 270 110;              /* html : 180 × 32px, le socle */
  * {                           /* body et h6, pas html */
    border-radius: 2in          /* 192px, réduits pour tenir */
  }
  + * {                         /* body, le voisin qui suit head */
    background: #d27644;        /* va au canevas */
    margin: -196-1;             /* 150 × 392px, dépasse de html */
    border-width: 150 15;       /* dôme haut de 150px, montants de 15px */
    * {                         /* h6 */
      color: fef6e2;            /* la couleur de sa bordure */
      margin: -90 50            /* 20px de large, remonté dans le dôme */
```

## Comment ça marche

### 1. Trois boîtes, choisies par l'imbrication

Le navigateur ajoute html, head et body. La balise `<stYle>` se retrouve dans h6. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et h6.

- Le premier `*` vise tout.
- `*` à l'intérieur veut dire « un élément dans un autre ». html n'en fait pas partie, il garde donc ses angles nets.
- `+*` veut dire « un élément juste après un autre ». body vient après head, et c'est la seule boîte affichée dans ce cas.
- Le dernier `*` est dans body : c'est h6.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 110 à 290 | 270 à 302 | 180 × 32px |
| body | 125 à 275 | 90 à 482 | 150 × 392px |
| h6 | 190 à 210 | 150 à 170 | 20 × 20px |

### 2. html est le socle

110px de chaque côté laissent 400 − 2 × 110 = 180px. Pour la hauteur, les deux marges de 270px dépassent les 300px du canevas. Il ne reste rien pour le contenu, et html n'est fait que de ses bordures : 16px en haut et 16px en bas. Elles se touchent, et elles font une dalle noire de 32px de haut. Le canevas en montre les 30 premiers pixels.

La bordure n'a pas de couleur à elle. Elle prend celle du texte, noire par défaut.

### 3. body est le dôme

L'intérieur de html fait 180 − 2 × 16 = 148px de large et 0px de haut. Les marges négatives rendent body plus grand : 148 + 2 × 1 = 150px de large, et 2 × 196 = 392px de haut. body commence à 270 + 16 − 196 = 90px.

`border-width:150 15` donne 150px aux bordures du haut et du bas, et 15px aux côtés. La bordure du haut va de y = 90 à y = 240. Celle du bas commence à y = 332, hors du canevas.

`2in` fait 192px. Deux arrondis de 192px ne tiennent pas dans une largeur de 150px, Chrome les réduit donc à 150 ÷ 2 = 75px. Le haut de body est un demi-cercle.

### 4. La fente est une ouverture

Entre les bordures de body, il y a une ouverture de 120 × 92px, de y = 240 à y = 332. body a un fond, mais html n'en a pas. Dans ce cas, le fond de body va à tout le canevas, et body ne le peint pas dans sa propre boîte. L'ouverture est transparente :

- de y = 240 à y = 270, on voit le canevas : c'est la fente ;
- à partir de y = 270, on voit les bordures de html : c'est le milieu du socle.

De chaque côté de la fente, les bordures de 15px de body relient le dôme et le socle.

### 5. h6 est le point

h6 est vide, il ne reste donc que sa bordure. Sa police est plus petite : 10,72px au lieu de 16px. Dans mon Chrome, deux zéros de cette police font 10,72px de large, et la bordure est peinte sur 10px. Sur html, `2ch` fait 16px.

L'ouverture de body fait 120px de large. Avec 50px de chaque côté, il reste 20px : juste les deux bordures. h6 est un carré de 20px, et `border-radius` en fait un disque. Sa marge de -90px le fait passer de y = 240 à y = 150, par-dessus la bordure du haut de body.

`color` donne sa couleur à la bordure. Il n'y a pas de `#` : la page n'a pas de doctype, elle est donc en mode quirks, où `color` accepte `fef6e2`.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| dôme | 125 à 275 | 90 à 240 |
| point | 190 à 210 | 150 à 170 |
| fente | 140 à 260 | 240 à 270 |
| socle | 110 à 290 | 270 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `2ch` donne deux épaisseurs, grâce à la police de h6. Avec `16px`, le point fait 32px de large, et 643 pixels changent. Avec un `<p>`, dont la police n'est pas plus petite, les mêmes 643 pixels changent.
- Avec un `<p>` et une bordure à part pour le point, `border:11q solid#fef6e2`, la même image prend 159 caractères.
- `color` suffit pour peindre le point, car la bordure prend la couleur du texte. Avec `border-color:fef6e2`, la même image prend 156 caractères. Avec `color:#fef6e2`, elle en prend 150.
- Le `#` du fond doit rester. Sans lui (148 caractères), le fond est perdu, le canevas est blanc, et 93 772 pixels changent.
- Le fond doit être sur body et pas sur html. Placé dans la première règle (149 caractères aussi), il remplit aussi l'ouverture de body, et il cache le milieu du socle : 3 600 pixels changent.
- La règle de `border-radius` laisse html de côté. Avec l'arrondi dans la première règle (147 caractères), les deux coins du haut du socle sont arrondis, et 236 pixels changent.
- `2in` prend un caractère de moins que `75px`, pour la même image. Avec `50%`, les arrondis suivent aussi les 392px de la hauteur : le dôme devient une ellipse, et 5 487 pixels changent.
- `+*` prend deux caractères de moins que `body`, pour la même image.
- `-196-1` se passe d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 150 caractères.
- Ce `-1` donne 150px de large à body. Avec `-196 0` (149 caractères aussi), body fait 148px de large, et 721 pixels changent.
- Les règles sont imbriquées. Avec quatre règles côte à côte, `*{`, `* *{`, `*+*{` et `h6{`, la même image prend 153 caractères.
- Les marges et les épaisseurs de bordure n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 166 caractères.
- Rien n'est fermé à la fin. Avec `}}}}</style>` en plus, la même image prend 161 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 342 pixels diffèrent de la cible. Ils sont tous sur les courbes, 271 sur le dôme et 71 sur le point, à moins de 1px du bord. Les bords rectilignes de la fente et du socle sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et les épaisseurs de bordure sans unité sont ignorées, et 53 750 pixels changent. Ajouter `px` et le `#` du crème ne suffit pas : body ne fait que 300px de haut, son ouverture se ferme, et la fente disparaît (3 807 pixels changent). Avec `height:92px` sur body en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
