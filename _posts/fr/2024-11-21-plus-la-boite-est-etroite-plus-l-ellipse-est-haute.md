---
title: "Plus la boîte est étroite, plus l'ellipse est haute : un pion d'échecs en 121 caractères"
ref: 2024-11-21
permalink: /fr/2024/11/21/plus-la-boite-est-etroite-plus-l-ellipse-est-haute/
description: "Comment un seul dégradé radial, partagé par html, body et un img vide, dessine la tête, la colonne et la base de la cible CSS Battle du 21 novembre 2024."
target: /assets/targets/2024-11-21.png
target_url: https://cssbattle.dev/play/7OLsaYAEAFmhYGtQhmd6
colors: ["#f3ead2", "#63a3a0"]
player: selenit
chars: 121
score: 726.24
match: 100
code: |
  <img><style>*{background:radial-gradient(2%7q,#F3EAD2 63.6q,#63A3A0 0)0-58q;*{margin:235 35%45;*{margin:-83%10;padding:50
---

La cible du 21 novembre montre une forme crème sur un fond bleu-vert. On dirait un pion d'échecs : une ellipse pour la tête, une large colonne, et une base un peu plus large. Ilya Streltsyn donne le même dégradé radial à html, à body et à un img vide. Dans chaque boîte, il fait une ellipse de même largeur, mais sa hauteur dépend de la boîte. Sur html, on voit l'ellipse entière : c'est la tête. Dans les deux boîtes étroites, elle est si haute qu'il ne reste que du crème.

La **Vue large** montre les ellipses qui dépassent de leur boîte, et les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2024-11-21.html lang=page.lang %}

## Le code, aéré

```css
<img>                            /* pas de src : une boîte vide */
<style>
* {                              /* html, body et img */
  background:
    radial-gradient(
      2%7q,                      /* rayons ; html : 8 et 6,6px */
      #F3EAD2 63.6q,             /* crème jusqu'à 60,1px sur le côté */
      #63A3A0 0                  /* bleu-vert juste après */
    )
    0-58q;                       /* le fond monte de 54,8px */
  * {                            /* body et img */
    margin: 235 35%45;           /* body : 120 × 20px, la base */
    * {                          /* img */
      margin: -83%10;            /* 99,6px plus haut que body */
      padding: 50                /* 100 × 100px, la colonne */
```

## Comment ça marche

### 1. Trois boîtes

Le navigateur ajoute html, head et body. La balise `<img>` ouvre body, et la balise `<style>` vient après, dans body elle aussi. head et style ne sont pas affichés. Il reste trois boîtes.

Chaque `*` imbriqué descend d'un niveau. Le premier vise tout, le deuxième laisse html de côté, le troisième laisse aussi body de côté. La page n'a pas de doctype, elle est donc en mode quirks : une marge ou un padding sans unité est en pixels, et html et body remplissent la hauteur qu'on leur donne.

- html fait 400 × 300px, tout le canevas.
- body a des marges de 35 % de 400px sur les côtés, donc 140px. Il fait 400 − 2 × 140 = 120px de large, et 300 − 235 − 45 = 20px de haut.
- img n'a pas de `src`, il n'a donc pas de contenu. Son padding lui donne 100 × 100px. Avec 10px de chaque côté, il remplit exactement les 120px de body.

Une marge en % se compte sur la largeur du parent, même en haut. Pour img, 83 % de 120px font 99,6px. La marge est négative, img monte donc d'autant depuis le haut de body : 235 − 99,6 = 135,4. Il est posé sur la base.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 140 à 260 | 235 à 255 | 120 × 20px |
| img | 150 à 250 | 135,4 à 235,4 | 100 × 100px |

### 2. Une minuscule ellipse qui grandit

`2%7q` donne les deux rayons du dégradé. Le premier fait 2 % de la largeur de la boîte : 8px sur html. Le second fait `7q`. Un `q` est un quart de millimètre, soit 0,945px, ce qui donne 6,6px.

Le crème va bien plus loin, jusqu'à `63.6q`, soit 60,1px. Dans un dégradé, une longueur se compte le long du rayon horizontal. La hauteur suit, dans les mêmes proportions : sur html, l'ellipse crème a des rayons de 60,1 et 49,7px.

Le bleu-vert a une position de `0`. Un arrêt de couleur ne peut pas venir avant le précédent, le navigateur le déplace donc à 63.6q. Le bord est net.

### 3. La tête monte

Le dégradé est centré dans html, en (200 ; 150). `0-58q` fait monter le fond de 54,8px, et le centre passe à y = 95,2. L'ellipse va de y = 45,5 à y = 144,9. La colonne couvre ses 10 derniers pixels, crème sur crème.

Le fond se répète, une copie commence donc à y = 245,2. Son ellipse ne débute qu'à y = 345,5, sous le canevas. Le bas du canevas ne reçoit que du bleu-vert.

### 4. La même largeur, pas la même hauteur

La position du crème, 63.6q, est la même dans les trois boîtes. Les `7q` aussi. Mais `2%` diminue avec la largeur de la boîte, et l'ellipse devient plus haute :

| | largeur de la boîte | 2 % | ellipse crème |
| --- | --- | --- | --- |
| html | 400px | 8px | 120,2 × 99,4px |
| body | 120px | 2,4px | 120,2 × 331,2px |
| img | 100px | 2px | 120,2 × 397,5px |

body fait 120px de large, comme l'ellipse, et seulement 20px de haut. Les côtés de l'ellipse y sont presque verticaux. Dans mon rendu, il ne reste pas de bleu-vert dans body. img est plus étroit que son ellipse, et cette ellipse est presque quatre fois plus haute que la boîte : img est tout crème aussi.

Le fond monte aussi de 54,8px dans ces deux boîtes. Des copies arrivent par le bas, à partir de y = 180,6 dans img et de y = 240,2 dans body. Chaque copie est entièrement crème, les raccords ne se voient donc pas.

### 5. Sur la cible

| | x | y |
| --- | --- | --- |
| tête, partie visible | 140 à 260 | 45 à 135 |
| colonne | 150 à 250 | 135 à 235 |
| base | 140 à 260 | 235 à 255 |

La base est exactement aussi large que la tête.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé peint les trois boîtes, et le code ne dit jamais que body et img sont crème. Avec `background:#F3EAD2;` ajouté à la deuxième règle, la même image prend 140 caractères.
- Tout repose sur le `%`. Avec `8px 7q` (123 caractères), html ne change pas, mais les ellipses de body et de img ne font plus que 99,4px de haut, elles aussi. La colonne est pincée au milieu, la base a une petite encoche de chaque côté, et 1 488 pixels changent.
- `2%7q` fixe aussi la forme de la tête. Avec `3%7q` (121 caractères aussi), elle ne fait que 66px de haut et ne touche plus la colonne : 2 812 pixels changent. Avec un seul rayon, `7q` (119 caractères), c'est un cercle, et 1 868 pixels changent.
- La tête et la base tirent leur largeur du même nombre. Avec `60q` (119 caractères), l'ellipse fait 113,4px de large. body fait toujours 120px, mais le bleu-vert apparaît sur ses côtés, et 1 092 pixels changent.
- Sans `63.6q` (115 caractères), il n'y a plus de place pour le crème, et le canevas est tout bleu-vert : 21 348 pixels changent.
- Sans `0-58q` (116 caractères), la tête reste au milieu du canevas, derrière la colonne, et 7 196 pixels changent.
- Les copies servent. Avec `no-repeat` (131 caractères), la base disparaît, la colonne est coupée, le canevas est blanc à partir de y = 245, et 28 868 pixels changent.
- `-83%10` n'a pas besoin d'espace, grâce au `%`. Avec `-100 10`, la même image prend 122 caractères. Avec `10` seul (117 caractères), img reste dans body, qui passe à 120px de haut, et 16 742 pixels changent.
- `35%45` économise un espace de la même façon. Avec `140 45`, la même image prend 122 caractères.
- `<img>` est en ligne, sa marge du haut reste donc dans body. Avec `<p>` (119 caractères), la marge sort par le haut de body, qui commence alors à y = 135,4 et fait 219px de haut. 6 552 pixels changent.
- Le padding donne sa taille à img. Avec `width:100;height:100` (131 caractères), Chrome dessine aussi le cadre gris d'une image manquante, et 396 pixels changent.
- Les règles sont imbriquées. Avec `body{` et `img{` écrits l'un après l'autre à la suite de la première règle, la même image prend 126 caractères.
- `-58q` prend un caractère de moins que `-55px`, avec lequel 168 pixels changent.
- Pas d'espace après une `)` ni avant un signe moins. Avec `) 0-58q` ou `0 -58q`, la même image prend 122 caractères.
- Avec `px` sur les marges et le padding, la même image prend 129 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 132 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son bleu-vert est surtout `#63a4a0`, et son crème `#f2ebd1`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 86 pixels diffèrent alors de la cible. Ils sont tous sur le bord de la tête, à moins de 1px de l'ellipse. La colonne et la base sont identiques.

La page n'a pas de texte, et la police par défaut ne change rien : avec une police monospace de 30px sur html, j'obtiens la même image. La page ne défile pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 14 398 pixels changent. Ajouter `px` ne suffit pas : body fait 18px de haut, la colonne commence à y = 248,6, sous le haut de la base, et 14 476 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
