---
title: "8px d'écart, cinq fois : une lettre F en 128 caractères"
ref: 2024-11-25
permalink: /fr/2024/11/25/8px-d-ecart-cinq-fois/
description: "Comment le même 5em donne deux longueurs de bras sur un h3 et un h6 vides, dans la cible CSS Battle du 25 novembre 2024."
target: /assets/targets/2024-11-25.png
target_url: https://cssbattle.dev/play/Rn4n4ZI0WDtznGBqqjmi
colors: ["#e8ad6d", "#7e6293"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <h3><h6><style>*{background:#E8AD6D;*{border:32q solid#7E6293;border-radius:32q;margin:30 55%30 120;*{margin:-30-24 60;width:5em
---

La cible du 25 novembre montre une grande lettre F violette sur un fond orange clair. Tous ses traits font 60px d'épaisseur, et leurs bouts sont arrondis. Ilya Streltsyn fait la tige avec body, le grand bras avec un h3 vide et le petit bras avec un h6 vide. Les deux titres ont la même largeur, `5em`. Mais le texte du h3 fait 8px de plus que celui du h6, et cinq fois 8px, c'est exactement la différence entre les deux bras.

Les **Couleurs pédagogiques** montrent où commence et où finit chaque boîte : les bouts gauches des bras sont cachés dans la tige.

{% include animations/2024-11-25.html lang=page.lang %}

## Le code, aéré

```css
<h3>                            /* le grand bras, vide */
<h6>                            /* le petit bras, vide */
<style>
* {                             /* tous les éléments */
  background: #E8AD6D;          /* le canevas */
  * {                           /* body, h3 et h6 */
    border: 32q solid#7E6293;   /* 30px de chaque côté */
    border-radius: 32q;         /* des bouts ronds */
    margin: 30 55%30 120;       /* body : 60 × 240px */
    * {                         /* h3 et h6 */
      margin: -30-24 60;        /* les deux commencent à x = 126 */
      width: 5em                /* 93,6px sur le h3, 53,6px sur le h6 */
```

## Comment ça marche

### 1. Quatre boîtes, trois règles imbriquées

Le navigateur ajoute html, head et body. Un titre ne peut pas contenir un autre titre, `<h6>` ferme donc le h3. Les deux titres se suivent dans body. La balise `<style>` se retrouve dans le h6. head et style ne sont pas affichés. Il reste quatre boîtes : html, body, h3 et h6.

Chaque `*` imbriqué descend d'un niveau. Le premier vise tout, le deuxième laisse html de côté, et le troisième laisse aussi body de côté. Dans mon Chrome, je mesure :

| | marges | bordure | texte | x | y |
| --- | --- | --- | --- | --- | --- |
| html | 0 | aucune | 16px | 0 à 400 | 0 à 300 |
| body | 30px 220px 30px 120px | 30px | 16px | 120 à 180 | 30 à 270 |
| h3 | -30px -24px 60px | 30px | 18,72px | 126 à 279,6 | 30 à 90 |
| h6 | -30px -24px 60px | 30px | 10,72px | 126 à 239,6 | 120 à 180 |

Tous les éléments ont le fond orange. Celui de html va à tout le canevas. Les trois autres sont cachés par leurs bordures : avec un fond rouge sur body, h3 et h6, aucun pixel ne change.

### 2. body, ce sont deux bordures côte à côte

`55%` est une part des 400px du canevas : 220px. Avec 120px à gauche, il reste 400 − 120 − 220 = 60px pour body.

1q est un quart de millimètre, soit 0,945px. `32q` font 30,24px, et Chrome arrondit une bordure au pixel inférieur : 30px. La bordure de gauche et celle de droite prennent les 60px. L'intérieur de body fait 0px de large, et la boîte est une barre pleine.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, et body remplit la hauteur de la fenêtre, moins ses marges : 300 − 30 − 30 = 240px.

Le rayon fait lui aussi 30,24px. Deux rayons ne tiennent pas dans 60px, le navigateur les ramène donc à 30px. Les deux bouts de la barre sont des demi-disques.

### 3. Les titres aussi ne sont que des bordures

Le h3 et le h6 reçoivent la même bordure et le même rayon. Ils sont vides, leur contenu fait donc 0px de haut. La bordure du haut et celle du bas font 30 + 30 = 60px, l'épaisseur des bras.

La troisième règle remplace la marge de la deuxième. L'intérieur de body commence à y = 60, sous sa bordure du haut :

| | hauteur | y |
| --- | --- | --- |
| marge du haut du h3 | -30px | 60 à 30 |
| h3 | 60px | 30 à 90 |
| entre les deux | 60 − 30 = 30px | 90 à 120 |
| h6 | 60px | 120 à 180 |
| marge du bas du h6 | 60px | 180 à 240 |

Deux marges qui se touchent fusionnent. Quand l'une des deux est négative, elle se soustrait à l'autre : il reste 30px entre les bras.

### 4. Le même 5em, deux longueurs

Un `em` est la taille du texte. Par défaut, le texte d'un h3 fait 1,17 fois celui de body, et le texte d'un h6 0,67 fois. Avec 16px, cela donne 18,72px et 10,72px.

La largeur ne compte pas les bordures, j'ajoute donc 60px :

| | 5em | avec les bordures | sur la cible |
| --- | --- | --- | --- |
| h3 | 5 × 18,72 = 93,6px | 153,6px | finit à x = 280 |
| h6 | 5 × 10,72 = 53,6px | 113,6px | finit à x = 240 |

1,17 − 0,67 = 0,5, les deux textes ont donc 16 / 2 = 8px d'écart. Cinq fois 8px font 40px. C'est la différence de longueur entre les deux bras de la cible.

Les titres n'ont pas de texte. Ils ne sont là que pour sa taille.

### 5. Pourquoi -24px

L'intérieur de body commence à x = 150, après sa bordure de gauche. Avec -24px, les titres commencent à x = 126. Le h3 finit à 126 + 153,6 = 279,6 et le h6 à 126 + 113,6 = 239,6. Chrome peint ces bords sur des pixels entiers : 280 et 240, comme sur la cible.

Le bout gauche de chaque bras est rond lui aussi, mais il ne se voit pas. Il va de x = 126 à x = 156, et la tige va de x = 120 à x = 180, dans le même violet.

En haut, le coin arrondi de body s'arrête à x = 150, et le bord rectiligne du h3 ne commence qu'à x = 156. Entre les deux, le haut de la lettre se creuse de 0,15px. Dans mon rendu, quelques pixels y sont plus clairs, de 6 niveaux sur 255 au maximum.

### 6. Par rapport à la cible

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| tige | 120 à 180 | 30 à 270 |
| grand bras | jusqu'à 280 | 30 à 90 |
| petit bras | jusqu'à 240 | 120 à 180 |

Je lis les mêmes nombres sur mon rendu.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les deux titres apportent deux tailles de texte. Avec deux `<p>` et une largeur pour chacun, `width:94;+*{width:54`, la même image prend 137 caractères.
- Avec deux `<p>` et le même `5em` (126 caractères), les deux bras font 140px de long, et 2 648 pixels changent. `width:80` avec le h3 et le h6 (127 caractères) donne aussi ces deux bras de 140px.
- Il faut bien un h6. Avec `<h5>` (128 caractères), le petit bras finit à x = 252,4, et 826 pixels changent. Avec `<h4>` (128 caractères), il finit à x = 266, et 1 696 pixels changent.
- `<h6>` ferme le h3 tout seul. Avec `<p>` (127 caractères), rien ne ferme le h3 : le p va dedans, le h3 fait 150px de haut, et 6 912 pixels changent.
- L'ordre compte. Avec `<h6><h3>` (128 caractères), le petit bras est en haut, et 5 080 pixels changent.
- Les -24px sont un choix précis. Avec `-23` ou `-25` (128 caractères à chaque fois), les bras bougent de 1px, et 551 ou 557 pixels changent. Avec `-30` (128 caractères), ils commencent juste au bord de la tige mais finissent 6px trop tôt, et 1 219 pixels changent.
- Les 60px font l'espace entre les bras. Sans eux, avec `margin:-30-24` (125 caractères), le h6 monte de 60px, par-dessus le h3, et 5 054 pixels changent.
- Sans la largeur (118 caractères), les deux bras sont des disques de 60px, et 8 872 pixels changent. Sans le rayon (110 caractères), tous les coins sont carrés, et 1 698 pixels changent.
- `32q` prend un caractère de moins que `30px`, et il est là deux fois. Avec `30px`, la même image prend 130 caractères.
- `55%30` se passe d'espace après le `%`. Avec `220 30`, la même image prend 129 caractères.
- `-30-24` se passe d'espace : le signe moins commence un nouveau nombre. Pas d'espace non plus avant le `#` de la bordure. Chacun de ces espaces donnerait 129 caractères.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `* * *{`, la même image prend 134 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 141 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 139 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel dessine la même lettre que la cible, au même endroit. L'image de la cible est un JPEG, et ses couleurs varient un peu autour de la lettre. 1 649 pixels en diffèrent de plus de 8 sur un canal, tous à moins de 9,7px d'un bord. Les 43 qui diffèrent de plus de 40 sont tous à moins de 0,5px des bords.

Les bras suivent la taille du texte par défaut. Avec `html{font-size:20px}`, ils finissent à x = 303 et x = 253, et 2 366 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 55 222 pixels changent. Avec `px` en plus, aucun pixel ne change : les titres et leurs marges donnent déjà 240px de haut à body. Le juge de CSS Battle donne 100 % au code officiel.
