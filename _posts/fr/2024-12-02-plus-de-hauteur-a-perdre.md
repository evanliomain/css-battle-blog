---
title: "Plus de hauteur à perdre : quatre escaliers roses autour d'une croix en 159 caractères"
ref: 2024-12-02
permalink: /fr/2024/12/02/plus-de-hauteur-a-perdre/
description: "Comment trois boîtes sans surface, un contour et un border-image dessinent les quatre escaliers roses et la croix sombre de la cible CSS Battle du 2 décembre 2024."
target: /assets/targets/2024-12-02.png
target_url: https://cssbattle.dev/play/MCSE5DRbV6qkXf3F09Ja
colors: ["#e0e7ff", "#d96c7b", "#0b2429"]
player: selenit
chars: 159
score: 687.89
match: 100
code: |
  <p><style>*{outline:solid.6lh#0B2429;background:#68f3;margin:130 200;border-image:conic-gradient(#D96C7B 0 0)199/64q 5vw/5.6em 32q;*{margin:20-20;*{font:78%/0'
---

La cible du 2 décembre montre quatre escaliers roses sur un fond lavande très clair, un par quart, autour d'une petite croix bleu nuit. Ilya Streltsyn donne le même contour et le même `border-image` à html, body et p, trois boîtes sans aucune surface. De html à body, le rose s'écarte et se rapproche du milieu, parce que body est plus large et moins haut. p n'a plus de hauteur à perdre. C'est donc sa police qui rétrécit.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quelle partie.

{% include animations/2024-12-02.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* une troisième boîte, dans body */
<style>
* {                             /* html, body et p */
  outline: solid .6lh #0B2429;  /* 10px, puis 0px sur p */
  background: #68f3;            /* bleu translucide, sur tout le canevas */
  margin: 130 200;              /* html : 0 × 40px */
  border-image:
    conic-gradient(
      #D96C7B 0 0               /* une seule couleur unie */
    )
    199                         /* découpe : il ne reste que les coins */
    / 64q 5vw                   /* coins de 60,47px de haut, 20px de large */
    / 5.6em 32q;                /* débord : 89,6px, puis 69,89px sur p */
  * {                           /* body et p */
    margin: 20 -20;             /* 40px de plus en largeur, et body n'a plus de hauteur */
    * {                         /* p seulement */
      font: 78% / 0 '           /* police plus petite, hauteur de ligne nulle */
```

## Comment ça marche

### 1. Trois boîtes sans surface

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Les règles sont imbriquées. `*` vise les trois boîtes, `* *` vise body et p, et `* * *` ne vise que p.

La page n'a pas de doctype, elle est donc en mode quirks : les nombres sans unité sont des pixels, et html et body remplissent la hauteur qu'on leur donne, moins leurs marges.

- html : 400 − 2 × 200 = 0px de large, 300 − 2 × 130 = 40px de haut.
- body : les -20px de chaque côté lui donnent 40px de plus en largeur. Les 20px en haut et en bas lui retirent 40px de hauteur, tout ce qu'avait html.
- p : encore 40px de plus en largeur. Il est vide, sa hauteur est donc nulle.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 200 | 130 à 170 | 0 × 40px |
| body | 180 à 220 | 150 | 40 × 0px |
| p | 160 à 240 | 150 | 80 × 0px |

Les trois boîtes ont le même centre, (200 ; 150). C'est le centre du canevas.

### 2. Deux contours font la croix

Un contour est peint autour de la boîte, même quand elle n'a pas de surface. `lh` est la hauteur d'une ligne de texte. Dans mon Chrome, avec la police par défaut, elle fait 18px. `.6lh` donne alors 10,8px, et Chrome calcule une épaisseur de 10px.

- Autour de html, 0 × 40px, cela fait 20 × 60px : la barre debout.
- Autour de body, 40 × 0px, cela fait 60 × 20px : la barre couchée.

Elles se croisent au centre, sur 20 × 20px, dans la même couleur opaque. p a la même déclaration, mais aucun contour visible. C'est le travail de la dernière règle, dans la partie 5.

### 3. Une image rose, seulement ses coins

Les boîtes n'ont pas de bordure, mais `border-image` a ses propres largeurs, en longueurs, et l'image est donc peinte quand même. Le débord, `5.6em 32q`, la fait sortir de la boîte : 89,6px en haut et en bas, 30,24px sur les côtés. Pour html, l'image couvre 60,47 × 219,2px.

Le dégradé n'a qu'une couleur, l'image est donc rose unie. La valeur 199 la découpe à 199px de chaque bord. Deux fois 199 font 398px, plus que la largeur et plus que la hauteur. Il ne reste rien pour les quatre côtés, et le milieu n'est peint qu'avec le mot `fill`. Restent les quatre coins.

Chaque coin va dans un morceau de `5vw` sur `64q`, donc 20 × 60,47px. Sur le canevas, je mesure quatre barres de 20 × 60px.

### 4. Les quatre mêmes barres, une marche plus loin

body a la même image. Mais sa boîte a 40px de plus en largeur et 40px de moins en hauteur que celle de html. De chaque côté, ses barres sont donc 20px plus à l'extérieur, et 20px plus près du milieu. C'est une marche de l'escalier.

p devrait faire la marche suivante. Il a 40px de plus en largeur, ses barres vont donc 20px plus à l'extérieur. Mais body a déjà une hauteur nulle. p ne peut pas être moins haut que ça. Avec la même police, ses barres restent à la hauteur de celles de body.

### 5. La police fait la dernière marche

`font:78%/0'` ne s'applique qu'à p. L'apostrophe ouvre une chaîne qui n'est jamais fermée. À la fin du code, le navigateur la ferme : le nom de la police est une chaîne vide. C'est un nom valide, et `font` en demande un.

Cette ligne change deux longueurs de p :

- `78%` donne une police de 0,78 × 16 = 12,48px. Le débord de `5.6em` passe de 89,6px à 69,89px. Les barres de p se rapprochent du milieu de 20px.
- `/0` donne une hauteur de ligne nulle. `.6lh` fait alors 0px, et le contour de p disparaît.

Sans cette règle, les barres de p restent 20px trop loin du milieu, et la croix fait 100px de large. 4 000 pixels changent : 3 200 pour les barres roses, et 800 pour la croix.

| | surface de l'image | barres : x | barres : y |
| --- | --- | --- | --- |
| html | 60,47 × 219,2px | 170 à 190, 210 à 230 | 40 à 100, 200 à 260 |
| body | 100,47 × 179,2px | 150 à 170, 230 à 250 | 60 à 120, 180 à 240 |
| p | 140,47 × 139,78px | 130 à 150, 250 à 270 | 80 à 140, 160 à 220 |

Cela fait douze barres de 1 200 pixels. Aucune n'en recouvre une autre : 14 400 pixels, autant que de pixels roses sur la cible. La croix sombre en a 1 200 + 1 200 − 400 = 2 000, comme sur la cible.

### 6. Un seul fond translucide

`#68f3` est un bleu opaque à 20 % : le `3` de la fin est l'opacité. Le fond de html va à tout le canevas, par-dessus du blanc, et donne `#e0e7ff`. body et p ont le même fond, mais aucune surface à peindre. Rien ne s'empile, et il n'y a qu'une seule lavande.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `font` change le débord et le contour de p. Avec `outline:0;font:78%'` à la place, la même image prend 167 caractères.
- L'apostrophe donne son nom à `font`. Sans elle (158 caractères), la déclaration est ignorée, et les mêmes 4 000 pixels changent que sans la règle. Avec un nom, ` a` à la place de l'apostrophe, la même image prend 160 caractères.
- `78%` est précis. Avec `77%` ou `79%` (159 caractères aussi), 160 pixels changent.
- `lh` est là pour le `/0`. Avec `solid 11q` (159 caractères aussi), le contour fait aussi 10px, mais p garde le sien, et 800 pixels changent. Avec `solid.6em` (159 caractères), le contour fait 9px sur html et body, p en a encore un de 7px, et 684 pixels changent.
- `.6lh` commence par un point, il n'a donc pas besoin d'espace après `solid`. Avec cet espace, la même image prend 160 caractères. Le `#` n'en a pas besoin non plus : 160 caractères avec.
- `5.6em` doit suivre la police. Avec `90px` (158 caractères), les barres de p restent à la hauteur de celles de body, et 3 200 pixels changent.
- La découpe doit faire au moins la moitié de la hauteur de l'image de html, soit 109,6px. Avec `110` ou `999` (159 caractères), j'obtiens la même image. Avec `109` (159 caractères), les côtés de html apparaissent, et 3 200 pixels changent.
- `64q` prend un caractère de moins que `60px`, `5vw` un de moins que `20px`, et `32q` un de moins que `30px`. Chacune de ces valeurs donne la même image en 160 caractères.
- Les largeurs ont besoin d'une unité : sans elle, ce sont des multiples de la bordure, qui est nulle. Avec `60` à la place de `64q` (158 caractères), tout le rose disparaît, et 14 400 pixels changent.
- La troisième boîte coûte trois caractères. Sans `<p>` (156 caractères), ses quatre barres manquent, et 4 800 pixels changent.
- `#68f3` prend deux caractères de moins que `#E0E7FF`, qui donne la même image en 161 caractères.
- `20-20` n'a pas besoin d'espace avant le signe moins. Avec un espace, la même image prend 160 caractères.
- Les règles sont imbriquées. Écrites l'une après l'autre, avec `* *{` et `p{`, la même image prend 161 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 168 caractères.
- `conic-gradient` prend un caractère de moins que `linear-gradient`, qui donne la même image en 160 caractères.
- Rien n'est fermé à la fin. Avec `'}}}</style>` en plus, la même image prend 171 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : pas un seul pixel ne diffère.

La police par défaut compte, à cause de `em` et de `lh`. Avec une police par défaut de 18px, les barres bougent et la croix s'épaissit : 5 716 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 47 280 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 20px de haut, et 2 000 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
