---
title: "Le dernier 5em ferme l'écart : deux escaliers rouges en 129 caractères"
ref: 2025-09-07
permalink: /fr/2025/09/07/le-dernier-5em-ferme-l-ecart/
description: "Comment une même bordure de côté sur quatre boîtes imbriquées, deux points et une police plus grande dessinent les escaliers rouges de la cible CSS Battle du 7 septembre 2025."
target: /assets/targets/2025-09-07.png
target_url: https://cssbattle.dev/play/W9YmA3nTXJV1qSqb7K1o
colors: ["#2d3464", "#d95362"]
player: underdude
chars: 129
score: 716.98
match: 100
code: |
  .<dl>.<p><style>*{background:#2D3464;border-inline:5em solid#D95362;height:80;*{margin:80-40;*{scale:.5;margin:42-120;*{font:51q'
---

La cible du 7 septembre montre deux escaliers rouges sur un fond bleu nuit. Ils descendent des coins du haut vers le centre, et s'arrêtent à une fine barre rouge. Janne Ala-Äijälä donne les deux mêmes bordures de côté à quatre boîtes, l'une dans l'autre. Dans les trois premières, les bordures sont deux blocs séparés par un écart. Dans la dernière, une police plus grande les rend si épaisses qu'elles se touchent : c'est la barre.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes.

{% include animations/2025-09-07.html lang=page.lang %}

## Le code, aéré

```css
.<dl>.<p>                             /* deux points, deux boîtes */
<style>
* {                                   /* html, body, dl et p */
  background: #2D3464;
  border-inline: 5em solid#D95362;    /* 80px à gauche et à droite, 240px sur p */
  height: 80;
  * {                                 /* body : 320px de large, dès y = 80 */
    margin: 80-40;
    * {                               /* dl et p */
      scale: .5;                      /* p est réduit deux fois */
      margin: 42-120;                 /* sous la ligne du point */
      * {                             /* p */
        font: 51q'                    /* 48,19px, la chaîne n'est jamais fermée */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html et body. Le premier point et `<dl>` sont dans body. Le second point et `<p>` sont dans dl. La balise `<style>` se retrouve dans p, et elle n'est pas affichée.

Chaque `*` imbriqué commence un niveau plus bas :

- le premier vise tout, à partir de html ;
- le deuxième commence à body ;
- le troisième commence à dl ;
- le quatrième ne garde que p, et la balise `<style>`.

Une boîte prend les valeurs de la règle la plus profonde qui la vise. body a donc la marge `80-40`, et dl et p ont `42-120`.

Voici les boîtes que je mesure, avant et après `scale` :

| | taille dans la mise en page | bordure | sur le canevas : x | y |
| --- | --- | --- | --- | --- |
| html | 400 × 80px | 80px | 0 à 400 | 0 à 80 |
| body | 320 × 80px | 80px | 40 à 360 | 80 à 160 |
| dl | 400 × 80px | 80px | 100 à 300 | 160 à 200 |
| p | 480 × 80px | 240px | 140 à 260 | 200 à 220 |

### 2. html et body : les deux grandes marches

`border-inline` ne dessine que les bordures gauche et droite. Avec une police de 16px, `5em` fait 80px. html remplit la largeur du canevas, ses bordures sont donc deux carrés de 80px dans les coins du haut.

Il reste 240px à l'intérieur de html. Les marges de -40px élargissent body de 80px : il fait 320px. Ses bordures passent de 40px sous celles de html, et de 40px vers le centre. La marge de 80px le place juste sous html.

### 3. Le point donne à dl sa propre marge

Si rien ne venait avant dl dans body, sa marge haute fusionnerait avec celle de body. Seule la plus grande compterait, 80px, et dl commencerait en haut de body.

Le point est du texte, il crée donc une ligne. Dans mon Chrome, cette ligne fait 18px de haut. Les deux marges ne se touchent plus, et les 42px s'ajoutent sous la ligne : 18 + 42 = 60px. Dans la mise en page, dl va de y = 140 à y = 220.

Sur les côtés, il reste 160px à l'intérieur de body. Deux fois 120px de plus donnent un dl de 400px.

### 4. Une moitié de dl

`scale:.5` réduit dl autour de son centre, en (200 ; 180). Il passe à 200 × 40px, de y = 160 à y = 200. Les bordures suivent, de 80px à 40px. dl commence maintenant juste là où body finit.

`scale` ne change pas la mise en page : la place prise par la boîte reste la même.

### 5. p recommence, un niveau plus bas

p est dans dl, avec la même règle et son propre point. Les mêmes 60px le poussent vers le bas, mais dl réduit de moitié tout ce qu'il contient : sur le canevas, ils font 30px.

p a ensuite son propre `scale:.5`. Il est réduit deux fois, il est donc quatre fois plus petit que dans la mise en page. Ses 80px de haut deviennent 20px, et il va de y = 200 à y = 220, juste sous dl.

### 6. La police ferme la barre

Il reste 240px à l'intérieur de dl. Deux fois 120px de plus donnent un p de 480px.

Un `q` est un quart de millimètre, `51q` fait donc 48,19px. La bordure est écrite en `em`, elle suit donc la police : 5 × 48,19 = 240,94px, et Chrome dessine 240px. Les deux bordures prennent 480px, toute la largeur de p. Il n'y a plus d'écart au milieu : sur le canevas, c'est une barre pleine de 120 × 20px.

La police ne sert à rien d'autre : p n'a pas de texte à afficher.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les deux points prennent 2 caractères. Sans eux (127 caractères), dl remonte sur body, p remonte sur dl, et 9 611 pixels changent. Une marge plus grande n'y fait rien : avec `60-120` et sans points, l'image est la même qu'avec `42-120` et sans points.
- Chaque point compte. Sans le premier (128 caractères), 9 614 pixels changent. Sans le second (128 caractères), 4 803 pixels changent.
- `font` a besoin d'un nom de police. L'apostrophe ouvre une chaîne, et la fin du code la ferme. Avec `''`, la même image prend 130 caractères. Sans aucune apostrophe (128 caractères), la déclaration est ignorée, p garde des bordures de 80px, et un trou de 1 600 pixels s'ouvre dans la barre.
- `em` donne deux épaisseurs avec une seule bordure. Avec `80px` à la place de `5em` (130 caractères), le même trou s'ouvre. Avec `border-inline-width:15em` sur p à la place de la police, la même image prend 144 caractères.
- `51q` prend un caractère de moins que `48px`, qui donne la même image. Avec `50q`, les bordures font 236px, et un écart de 2px de large reste au milieu : 40 pixels changent. Avec `52q`, elles font 245px, p a 10px de trop en largeur, et 140 pixels changent.
- `scale` réduit la boîte et ses bordures, mais pas ses marges. Avec `zoom:.5` (128 caractères), les marges sont réduites de moitié aussi : dl fait 280px de large, il commence à y = 119, et 6 803 pixels changent.
- `scale:.5` prend un caractère de moins que `scale:50%`. Avec `transform:scale(.5)`, la même image prend 140 caractères.
- `border-inline` ne fait que deux côtés. Avec `border` puis `border-block:0`, la même image prend 137 caractères.
- Les règles sont imbriquées. Avec quatre règles côte à côte, `*{`, `&>*{`, `dl,p{` et `p{`, la même image prend 134 caractères.
- La hauteur et les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 141 caractères.
- Pas d'espace avant un `#`, un signe moins ou une apostrophe. Avec ces quatre espaces, la même image prend 133 caractères.
- Rien n'est fermé à la fin. Avec `</style>` en plus, la même image prend 137 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les deux points restent visibles : ils sont noirs sur bleu, juste à côté des bordures gauches de body et de dl. Avec un texte transparent, 11 pixels changent. La cible n'a pas de points à cet endroit.

La cible est une image légèrement bruitée : ses deux couleurs varient d'un pixel à l'autre, et aucun pixel n'a exactement la couleur de mon rendu. Les bords sont au même endroit, au pixel près. 49 pixels diffèrent de plus de 12 niveaux sur 255 : 7 sont sur les points, et les 42 autres aux deux bouts de la barre fine.

Rien ne doit suivre la dernière apostrophe, pas même un retour à la ligne. Avec un retour à la ligne, la police est ignorée, et le trou de 1 600 pixels s'ouvre dans la barre. La page ne doit pas non plus avoir de doctype : avec un doctype, la hauteur et les marges sans unité sont ignorées, et 26 979 pixels changent. Avec `px` en plus, l'image est la même avec ou sans doctype. Le juge de CSS Battle donne 100 % au code officiel.
