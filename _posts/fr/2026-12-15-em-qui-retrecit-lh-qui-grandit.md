---
title: "Un em qui rétrécit, un lh qui grandit : deux crochets en 140 caractères"
lang: fr
ref: 2026-12-15
permalink: /fr/2026/12/15/em-qui-retrecit-lh-qui-grandit/
description: "Comment une seule règle * avec font:8%/4lh fait rétrécir em et grandir lh de html au body, pour que la même marge, le même dégradé et le même border-image dessinent les bras, les colonnes et le carré percé de la cible CSS Battle du 15 décembre 2026."
target: /assets/targets/2026-12-15.png
target_url: https://cssbattle.dev/play/zzgLSR0FrFOMci3O2JyT
colors: ["#668984", "#e3d696"]
player: gabriele19
chars: 140
score: 705.33
match: 100
code: |
  <style>*{margin:87em 77;background:radial-gradient(1q,#668984 195em,#E3D696);border-image:image(#E3D696)50%/.7lh 41.2%/76q 37em;font:8%/4lh'
---

La cible du 15 décembre montre deux crochets crème dos à dos sur un fond vert-gris. Chacun a une colonne de 20 de large et deux bras de 140 × 50 tournés vers l'extérieur. Un carré de 60 × 60 relie les deux colonnes au milieu, percé d'un trou rond de rayon 20. Gabriele la dessine avec une seule règle `*` : `html` et le `body` reçoivent exactement les mêmes quatre déclarations. L'astuce, c'est `font:8%/4lh'` : d'un niveau à l'autre, `em` devient 12,5 fois plus petit et `lh` 4 fois plus grand. Le même `border-image` dessine alors les bras sur `html` et les colonnes sur le `body`.

Les **couleurs pédagogiques** montrent quel élément peint quoi : en vraies couleurs, toutes les parties crème se confondent.

{% include animations/2026-12-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                  /* html et body (et le head caché) */
  margin: 87em 77;                   /* 111,4 puis 8,9 en hauteur, 77 sur les côtés */
  background: radial-gradient(1q,
    #668984 195em,                   /* 249,6 sur html, 20 sur body */
    #E3D696);                        /* crème au-delà */
  border-image: image(#E3D696)       /* une image crème unie */
    50%                              /* découpe : seulement les 4 coins */
    / .7lh 41.2%                     /* largeurs : 50,4 puis 201,6 de haut */
    / 76q 37em;                      /* débord : 71,8 en hauteur, 47,4 puis 3,8 en largeur */
  font: 8% / 4lh '                   /* em × 0,08, lh × 4 par niveau */
```

## Comment ça marche

### 1. Une règle, deux échelles

La page n'a pas de doctype : elle tourne en mode quirks, où `77` veut dire 77 px. `*` touche tous les éléments : `html`, le `body` et le `head` caché. Les deux boîtes visibles reçoivent donc la même marge, le même fond, le même `border-image` et la même police.

`font:8%/4lh'` règle deux choses. La taille de police vaut 8 % de celle du parent : 8 % de 16 = 1,28 px sur `html`, et 8 % de 1,28 = 0,1024 px sur le `body`. La hauteur de ligne vaut `4lh`, et dans `line-height`, `lh` désigne la hauteur de ligne du parent. Elle vaut 18 px au-dessus de `html` : `html` reçoit 4 × 18 = 72 px, et le `body` 4 × 72 = 288 px. J'ai lu ces deux valeurs dans Chrome.

`em` est donc divisé par 12,5 à chaque niveau, et `lh` multiplié par 4. Le `'` final est une chaîne non fermée : c'est la famille de police, et le raccourci en exige une. Sans elle, toute la déclaration `font` est ignorée, et j'ai compté 34 360 pixels faux.

### 2. Deux boîtes, une seule marge

`margin:87em 77` vaut 87 × 1,28 = 111,4 en hauteur sur `html`, et 87 × 0,1024 = 8,9 sur le `body`. Sur les côtés, c'est 77 pour les deux. En mode quirks, `html` remplit les 300 px de haut moins ses marges, et le `body` remplit `html` moins les siennes. J'ai mesuré `html` en (77 ; 111,4), 246 × 77,3, et le `body` en (154 ; 120,3), 92 × 59,5.

### 3. Un dégradé, deux tailles

`radial-gradient(1q, …)` n'a qu'une taille : c'est un cercle. Ses arrêts sont en `em`, une distance au centre : vert jusqu'à `195em`, crème au-delà.

Sur `html`, `195em` vaut 249,6 px. Le cercle est centré dans la boîte de 246 × 77 de `html` et la couvre en entier. Le fond de `html` est celui du canevas : il répète cette boîte dans tous les sens, et chaque copie est toute verte. Tout le canevas est donc vert. Le `#668984` du code est à un cran du `#668884` de la cible sur le canal vert, et la correspondance reste à 100 %.

Sur le `body`, `195em` vaut 19,97 px : un trou vert de rayon 20 en (200 ; 150), dans une boîte crème de 92 × 59,5. Cette boîte, c'est le carré du milieu. Elle est plus large que 60, mais ce qui dépasse tombe sur les colonnes, crème elles aussi.

### 4. Les bras : les quatre coins de html

`border-image` dessine une image autour d'une boîte. Ici, l'image est `image(#E3D696)`, crème unie. La découpe `50%` la coupe en quatre quarts et ne laisse rien pour les bords : seuls les quatre coins sont dessinés. Pas besoin de `border` : les largeurs `.7lh 41.2%` sont données directement.

Le débord `76q 37em` repousse la zone : 76Q = 71,8 en hauteur, et 37em = 47,4 en largeur sur `html`. La zone fait 340,7 × 220,9, à partir de (29,6 ; 39,6). Une largeur en pourcentage est une part de cette zone : 41,2 % de 340,7 = 140,4. La hauteur vaut `.7lh` = 0,7 × 72 = 50,4. Les quatre coins font donc 140,4 × 50,4, aux quatre coins de la zone : les quatre bras, de x 30 à 170 et de 230 à 370, de y 40 à 90 et de 210 à 260.

### 5. Les colonnes : des coins écrasés

Le `body` reçoit le même `border-image`. Son débord vaut 71,8 en hauteur, mais seulement 37 × 0,1024 = 3,8 en largeur. Sa zone fait 99,6 × 203,1, à partir de (150,2 ; 48,5).

Cette fois, `.7lh` vaut 0,7 × 288 = 201,6. Les coins du haut et du bas feraient ensemble 403,2 de haut, dans une zone de 203,1. Quand les largeurs débordent ainsi, Chrome les réduit toutes les quatre du même facteur, ici 203,1 / 403,2, environ 0,5. Les coins font alors 101,5 de haut : ceux du haut et du bas se rejoignent au milieu. En largeur, 41,2 % de 99,6 = 41 est divisé par deux aussi. J'ai mesuré le résultat : deux colonnes, de x 150 à 170 et de 230 à 250, de y 48 à 252. Les bras de `html` couvrent le reste des colonnes, jusqu'à 40 en haut et 260 en bas.

Les espaces entre les colonnes, au-dessus et au-dessous du carré, restent verts : c'est le canevas.

## Notes de golf

- Une seule règle `*`, sans imbrication. Les deux éléments ne diffèrent que par leur police, et `font:8%/4lh'` leur donne deux échelles d'un coup, l'une qui descend (`em`), l'autre qui monte (`lh`).
- Chaque longueur est prise dans l'unité qui convient aux deux éléments : `87em` et `37em` sont grands sur `html` et petits sur le `body` ; `.7lh` est petit sur `html` et trop grand sur le `body`, ce qui écrase ses coins en colonnes ; `76q` et `77` ne changent pas.
- `195em` donne un canevas uni sur `html` et un petit trou sur le `body`, avec un seul dégradé.
- La découpe `50%` ne garde que les coins : `border-image` dessine quatre rectangles sans aucune `border`.
- Le code s'arrête dans la valeur de la police : pas d'accolade fermante, et le `'` non fermé sert de famille.
