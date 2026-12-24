---
title: "Une barre sans intérieur : trois marches violettes en 119 caractères"
ref: 2025-07-26
permalink: /fr/2025/07/26/une-barre-sans-interieur/
description: "Comment une seule bordure de 55px sur html, body et un p vide, et une couleur de texte par niveau, dessinent les trois barres violettes de la cible CSS Battle du 26 juillet 2025."
target: /assets/targets/2025-07-26.png
target_url: https://cssbattle.dev/play/zZdnFSfyVpjtoIL6xahW
colors: ["#5528a5", "#6855bf", "#9d8dec"]
player: jrojko
chars: 119
score: 728.67
match: 100
code: |
  <p><style>*{margin:70 100;border-radius:9q;border:solid 59q;color:5528A5;*{margin:-15-75-60;color:6855BF;*{color:9D8DEC
---

La cible du 26 juillet montre trois barres empilées sur un fond blanc. Leurs coins sont arrondis. De haut en bas, chaque barre est plus claire et plus large que celle du dessus. Juraj Rojko n'utilise aucun fond. html, body et un p vide ont la même bordure épaisse, et la bordure prend la couleur du texte. Les boîtes se chevauchent, et chacune couvre le milieu creux de celle de derrière.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre html qui dépasse en bas du canevas dans les premières étapes.

{% include animations/2025-07-26.html lang=page.lang %}

## Le code, aéré

```css
<p>                          /* body > p, vide */
<style>
* {                          /* html, body et p */
  margin: 70 100;            /* html : 200px de large, dès y = 70 */
  border-radius: 9q;         /* 8,5px */
  border: solid 59q;         /* 55px dans mon Chrome, couleur du texte */
  color: 5528A5;             /* foncé, pour html */
  * {                        /* body et p */
    margin: -15 -75 -60;     /* haut, côtés, bas */
    color: 6855BF;           /* moyen, pour body */
    * {                      /* p */
      color: 9D8DEC          /* clair, pour p */
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes : html, body et p.

`*` les vise toutes. Le `*` imbriqué dedans vise tout ce qui est à l'intérieur d'un autre élément, donc body et p, mais pas html. Le troisième vise p, deux niveaux plus bas. Chaque niveau ne change que ce qu'il faut : les marges et la couleur pour body, la couleur seule pour p.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 100 à 300 | 70 à 250 | 200 × 180px |
| body | 80 à 320 | 110 à 255 | 240 × 145px |
| p | 60 à 340 | 150 à 260 | 280 × 110px |

### 2. Une bordure de la couleur du texte

`border:solid 59q` donne un style et une épaisseur, mais pas de couleur. La bordure prend alors la couleur du texte de sa propre boîte. Changer `color` suffit donc à changer la barre, même si la page ne contient aucun texte.

1q est un quart de millimètre, 0,945px. `59q` font 55,75px, et Chrome arrondit une bordure au nombre entier de pixels du dessous : 55px.

### 3. Chaque boîte gagne 40px de large

Les -75px sur les côtés rendent chaque boîte plus large que la place qu'on lui donne :

- html : 400 − 2 × 100 = 200px. Entre ses bordures, il reste 200 − 2 × 55 = 90px ;
- body : 90 + 2 × 75 = 240px. Entre ses bordures, il reste 130px ;
- p : 130 + 2 × 75 = 280px.

À chaque niveau, les bordures prennent 110px et les marges en rendent 150. La différence est de 40px, soit 20px de chaque côté.

En haut, c'est le même principe. Chaque boîte commence 55px plus bas à cause de la bordure de son parent, et remonte de 15px. Elle commence donc 40px sous le haut de son parent, et ces 40px sont la partie visible de la barre du dessus.

### 4. p n'est qu'une bordure

p est vide, sa hauteur est donc de 0. Sa bordure du haut et sa bordure du bas se touchent : 2 × 55 = 110px. C'est exactement la hauteur de la barre claire.

### 5. Les trous sont cachés

html et body ne sont pas pleins. Ce sont des cadres, avec un milieu transparent :

| | x | y | taille |
| --- | --- | --- | --- |
| trou de html | 155 à 245 | 125 à 195 | 90 × 70px |
| trou de body | 135 à 265 | 165 à 200 | 130 × 35px |

body est peint par-dessus html, et p par-dessus body. Le trou de html commence à y = 125, sous le haut de body (110). Celui de body commence à y = 165, sous le haut de p (150). La bordure de body et p couvrent tout, et aucun trou ne se voit.

### 6. Le bas remonte derrière p

Les hauteurs se construisent depuis l'intérieur. body contient les 110px de p, moins ses marges : 110 − 15 − 60 = 35px, plus ses deux bordures, 145px. html contient les 145px de body, moins les mêmes marges : 70px, plus ses deux bordures, 180px.

html s'arrête donc à y = 250, body à y = 255 et p à y = 260. Les deux barres plus foncées finissent derrière la claire. Avec -15px en bas comme en haut, body descendrait jusqu'à y = 300 et html jusqu'à y = 340.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| barre foncée | 100 à 300 | 70 à 110 | 200 × 40px |
| barre moyenne | 80 à 320 | 110 à 150 | 240 × 40px |
| barre claire | 60 à 340 | 150 à 260 | 280 × 110px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La couleur du texte est plus courte à écrire qu'une couleur de bordure. Avec `border:solid 59q#5528A5`, puis `border-color` sur body et p, la même image prend 127 caractères.
- Les couleurs n'ont pas de `#` : le mode quirks les accepte ainsi pour `color`. Avec les trois `#`, la même image prend 122 caractères.
- La barre claire de la cible est en `#9e8dec`, et le code écrit `9D8DEC`, un niveau de rouge en dessous. `9E8DEC` commence comme un nombre en notation scientifique, 9E8. Mon Chrome le refuse comme couleur : p garde la couleur de body, et 30 762 pixels changent. `#9E8DEC` fonctionne, en 120 caractères.
- `59q` prend un caractère de moins que `55px`, qui donne la même image en 120 caractères. C'est le seul nombre entier de q qui convient : `58q` donne une bordure de 54px et 2 478 pixels changent, `60q` donne 56px et 2 462 pixels changent.
- La troisième valeur de marge coûte trois caractères. Sans le `-60` (116 caractères), body et html dépassent en bas de la barre claire, et 9 578 pixels changent. `-55` donne aussi la même image, mais avec `-54` html finit à y = 262, et 420 pixels changent.
- Pas d'espace entre les marges : un signe moins suffit à commencer une nouvelle valeur. Avec les deux espaces, la même image prend 121 caractères.
- Les règles sont imbriquées. Avec `* *{` et `* * *{` écrits après la première règle, la même image prend 125 caractères.
- `<p>` ajoute une boîte pour trois caractères. Sans lui (116 caractères), il n'y a pas de barre claire, et 30 771 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 131 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 130 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 30 822 pixels diffèrent de la cible. Pour 30 698 d'entre eux, l'écart est d'un seul niveau au plus par canal de couleur. C'est presque uniquement la barre claire, `#9d8dec` au lieu de `#9e8dec`. Les 124 autres sont sur les bords des coins arrondis. Les bords rectilignes sont à la bonne place.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et les couleurs sans `#` sont ignorées, et 114 476 pixels changent. Avec `px` sur les marges et un `#` devant les couleurs, l'image est la même avec un doctype. Le juge de CSS Battle donne 100 % au code officiel.
