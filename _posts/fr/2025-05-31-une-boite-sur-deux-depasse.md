---
title: "Une boîte sur deux dépasse : huit rayons de soleil en 123 caractères"
ref: 2025-05-31
permalink: /fr/2025/05/31/une-boite-sur-deux-depasse/
description: "Comment quatre boîtes imbriquées, une bordure sur les côtés et une rotation qui s'additionne dessinent les huit barres de la cible CSS Battle du 31 mai 2025."
target: /assets/targets/2025-05-31.png
target_url: https://cssbattle.dev/play/qYahKhYlWzf3SQ8cUIrB
colors: ["#f3ac3d", "#282828"]
player: jrojko
chars: 123
score: 723.86
match: 100
code: |
  <dl><p><style>*{border-inline:5ch solid#282828;height:20}&{background:#F3AC3D;margin:35%30%;*{rotate:45deg}>*,p{margin:0-80
---

La cible du 31 mai montre huit petites barres sombres sur un fond orange. Elles sont en rond autour d'un centre vide, comme les rayons d'un soleil. Les quatre barres penchées sont plus loin du centre que les quatre autres. Juraj Rojko les dessine avec quatre boîtes, l'une dans l'autre. Chaque boîte a une bordure à gauche et une à droite, elle fait donc deux barres. Chaque boîte est aussi tournée de 45° de plus que son parent, et une boîte sur deux est plus longue.

Les **Couleurs pédagogiques** montrent quelle boîte fait quelle paire de barres.

{% include animations/2025-05-31.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                               /* html > body > dl > p */
<style>
* {                                   /* les quatre boîtes */
  border-inline: 5ch solid#282828;    /* 40px à gauche et à droite */
  height: 20                          /* 20px */
}
& {                                   /* html */
  background: #F3AC3D;                /* va à tout le canevas */
  margin: 35%30%;                     /* 140px et 120px : il reste 160px */
  * {                                 /* body, dl et p, pas html */
    rotate: 45deg                     /* en plus de la rotation du parent */
  }
  > *, p {                            /* body et p, pas dl */
    margin: 0-80                      /* 0 et -80px : 240px au lieu de 80 */
```

## Comment ça marche

### 1. Quatre boîtes, deux barres chacune

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc quatre boîtes, l'une dans l'autre : html, body, dl et p.

`*` leur donne à toutes la même règle. `border-inline` désigne la bordure de gauche et celle de droite. `5ch` fait cinq fois la largeur d'un 0 : 40px dans mon Chrome. La hauteur est de 20px. Chaque boîte peint donc une barre de 40 × 20px à chaque bout, et rien entre les deux.

### 2. Les marges centrent html

Les marges en % se calculent sur la largeur, même en haut. `35%` de 400px font 140px, et `30%` font 120px. html fait 400 − 2 × 120 = 160px de large, bordures comprises, et va de y = 140 à y = 160. Son centre est celui du canevas, (200 ; 150).

Ses deux bordures laissent 160 − 2 × 40 = 80px entre elles.

### 3. Une boîte sur deux est plus longue

À l'intérieur de `&{…}`, `>*` vise l'enfant de html, c'est-à-dire body. `p` vise p. Les deux ont une marge de -80px de chaque côté, ils font donc 160px de plus que la place qu'ils ont. dl n'est pas dans la liste : il prend la place qu'il a.

| | place dans le parent | marges de côté | largeur |
| --- | --- | --- | --- |
| html | 400px | 120px | 160px |
| body | 80px | -80px | 240px |
| dl | 160px | 0 | 160px |
| p | 80px | -80px | 240px |

Les marges sont les mêmes des deux côtés, chaque boîte reste donc centrée sur son parent. Les quatre ont le même centre.

Le navigateur donne à dl une marge de 16px en haut et en bas. Ici, elle ne déplace pas dl : la page n'a pas de doctype, elle est donc en mode quirks. J'ai vérifié avec `margin:0` sur dl, et aucun pixel ne change.

### 4. Les rotations s'additionnent

`*{rotate:45deg}` est à l'intérieur de `&{…}`, il vise donc seulement ce qui est dans html. html ne tourne pas. Les trois autres tournent de 45° autour de leur centre, et chaque boîte emporte son contenu :

| | sa rotation | total | barres |
| --- | --- | --- | --- |
| html | 0 | 0° | à gauche et à droite |
| body | 45° | 45° | en haut à gauche et en bas à droite |
| dl | 45° | 90° | en haut et en bas |
| p | 45° | 135° | en haut à droite et en bas à gauche |

J'ai vérifié chaque paire en donnant une couleur de bordure différente à chaque boîte.

### 5. Deux distances au centre

Les longueurs et les angles alternent ensemble. Les boîtes de 160px sont l'horizontale et la verticale. Leurs barres vont de 40px à 80px du centre. Les boîtes de 240px sont les deux penchées. Leurs barres vont de 80px à 120px.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre de gauche | 120 à 160 | 140 à 160 |
| barre de droite | 240 à 280 | 140 à 160 |
| barre du haut | 190 à 210 | 70 à 110 |
| barre du bas | 190 à 210 | 190 à 230 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `<dl><p>` ajoute deux boîtes en 7 caractères. html et body sont déjà là, et font les quatre autres barres.
- `*{rotate:45deg}` est une règle à part, à l'intérieur de `&`. Avec `rotate:45deg` dans la première règle `*` (121 caractères), html tourne aussi. Les boîtes longues deviennent l'horizontale et la verticale, et 13 464 pixels changent.
- `>*,p` saute dl. Avec les -80px sur toutes les boîtes de html, `*{rotate:45deg;margin:0-80` (118 caractères), dl fait 320px de long et p 400px. 6 376 pixels changent.
- Sans p dans la liste (121 caractères), p ne fait que 80px de long : ses deux bordures se touchent, et font une barre qui passe par le centre. 3 571 pixels changent.
- `>*,p` prend deux caractères de moins que `body,p`. Avec `body,p`, la même image prend 125 caractères.
- Les règles sont imbriquées. Avec `& *{` et `&>*,p{` écrits après la règle de html, la même image prend 126 caractères.
- `&` vise html. Avec `html{`, la même image prend 126 caractères.
- `border-inline` règle deux côtés en une déclaration. Avec `border:solid#282828;border-width:0 40`, la même image prend 130 caractères.
- `5ch` prend un caractère de moins que `40px`. Avec `40px`, la même image prend 124 caractères. Sans unité, `40` n'est pas valide dans `border-inline` : il n'y a plus de bordure, et le canevas est vide.
- `35%30%` n'a pas besoin d'espace après le `%`. Avec `140 120`, ou avec un espace après le premier `%`, la même image prend 124 caractères.
- `0-80` contient deux valeurs : le signe moins commence la deuxième. Avec un espace, la même image prend 124 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 124 caractères.
- La hauteur et le -80 n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 127 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le fond est `#f3ac3d`, comme dans le code. Sur la cible, il est `#f3ac3c` : un niveau de bleu de moins. Avec `#F3AC3C` dans le code, 663 pixels diffèrent encore de la cible. Ils sont tous sur les bords des barres penchées, à moins de 1px du bord idéal. Les quatre barres droites sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, la hauteur et le -80 sans unité sont ignorés : il ne reste que les deux barres de html, hautes de 16px, et 5 496 pixels changent. Ajouter `px` ne suffit pas : la marge de dl fait alors descendre body, dl et p de 16px, et 6 352 pixels changent. Avec `margin:0` sur dl en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
