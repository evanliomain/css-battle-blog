---
title: "Des boîtes jumelles, à un quart de tour : huit barres et un carré en 139 caractères"
ref: 2025-04-08
permalink: /fr/2025/04/08/des-boites-jumelles-a-un-quart-de-tour/
description: "Comment cinq boîtes imbriquées, chacune tournée de 90 degrés, dessinent le carré et les huit barres de la cible CSS Battle du 8 avril 2025."
target: /assets/targets/2025-04-08.png
target_url: https://cssbattle.dev/play/at5854DTrmGtT1PzkaoC
colors: ["#14576b", "#599d49"]
player: h_blierzt
chars: 139
score: 706.34
match: 100
code: |
  <dl><dt><p><stylE>dl,p{margin:14-20}*{background:#14576B;border-block:solid 2.5ch#AE27;rotate:90deg;margin:3%170;*{margin:-20 0;p{font:7ch'
---

La cible du 8 avril montre un grand carré vert au centre d'un fond bleu sarcelle foncé. Deux barres vertes longent chacun de ses quatre côtés, et celle de l'extérieur est plus courte. H_Bliertz imbrique cinq boîtes, et leur donne à toutes la même règle : une bordure en haut et en bas, et un quart de tour. Les quatre premières boîtes vont par paires de même taille. À un quart de tour l'une de l'autre, les deux boîtes d'une paire placent leurs barres sur les quatre côtés.

Les **Couleurs pédagogiques** permettent de distinguer les cinq boîtes : certaines ont exactement la même taille.

{% include animations/2025-04-08.html lang=page.lang %}

## Le code, aéré

```css
<dl><dt><p>
<stylE>
dl, p { margin: 14-20 }           /* 14px et -20px, gagne sur les règles * */
* {
  background: #14576B;
  border-block: solid 2.5ch#AE27; /* haut et bas seulement : 20px, 70px sur p */
  rotate: 90deg;                  /* pour chaque boîte, dans une boîte tournée */
  margin: 3%170;                  /* html : 60 × 276px */
  * {
    margin: -20 0;                /* body et dt : sur les barres du parent */
    p {
      /* une police de 56px, et un nom jamais fermé */
      font: 7ch'
```

## Comment ça marche

### 1. Cinq boîtes imbriquées

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p, et elle n'est pas affichée. head non plus. Il reste cinq boîtes, l'une dans l'autre : html, body, dl, dt et p.

Chaque boîte correspond à `*`, et reçoit donc le fond, la bordure et la rotation. Seules les marges et la police changent :

- html ne correspond qu'au premier `*` : `3%170`.
- body et dt correspondent aussi au `*` imbriqué. Il est aussi spécifique que le premier et vient après, c'est donc lui qui gagne : `-20 0`.
- dl et p correspondent à `dl,p`. Cette règle vient en premier dans le code, mais un nom de balise est plus spécifique que n'importe quel nombre de `*` : `14-20`.

Dans mon Chrome, je mesure, avant toute rotation :

| | marges | taille | bordures | rotation totale |
| --- | --- | --- | --- | --- |
| html | 12px 170px | 60 × 276px | 20px | 90° |
| body | -20px 0 | 60 × 276px | 20px | 180° |
| dl | 14px -20px | 100 × 208px | 20px | 270° |
| dt | -20px 0 | 100 × 208px | 20px | 360° |
| p | 14px -20px | 140 × 140px | 70px | 450° |

### 2. Des boîtes par paires

html perd 170px de chaque côté : 400 − 2 × 170 = 60px. `3%` fait 3 % de la largeur, même en haut : 12px.

body devrait tenir entre les deux bordures de html. Ses marges de -20px le ramènent par-dessus, d'exactement leur épaisseur. Il a donc la même taille et la même place que html. dt fait la même chose avec dl.

Entre les deux paires, dl s'élargit de 20px de chaque côté : 60 + 2 × 20 = 100px. En haut et en bas, il reste à 14px des bordures de body. p fait la même chose dans dt : 100 + 2 × 20 = 140px de large, à 14px des bordures.

Sans les rotations, body cacherait html, et dt cacherait dl.

### 3. Un carré fait de deux bordures

`2.5ch` fait deux fois et demie la largeur d'un 0. Cette longueur dépend de la police de chaque boîte. Les quatre premières ont la police par défaut de 16px, où un 0 fait 8px de large : la bordure fait 20px.

Pour p, `font:7ch'` change la taille. Ici, `ch` se mesure encore sur le parent : 7 × 8 = 56px. Dans cette police, un 0 fait 28px de large, et `2.5ch` fait 70px. p est vide, ses deux bordures se touchent donc : 2 × 70 = 140px de haut, pour 140px de large. C'est le carré.

`font` a aussi besoin d'un nom de police. Le guillemet en commence un, et la fin du code le ferme. Le nom est un texte vide, et cela suffit pour que la déclaration compte.

### 4. Les hauteurs viennent de p

p fait 140px de haut. Les autres hauteurs en découlent :

- dt et dl : 140 + 2 × 14 + 2 × 20 = 208px ;
- body et html : 208 + 2 × 14 + 2 × 20 = 276px.

Avec sa marge de 12px en haut, il reste aussi 300 − 12 − 276 = 12px sous html. Il est au milieu du canevas, et toutes les autres boîtes aussi : les cinq centres sont en (200 ; 150).

### 5. Les quarts de tour

Une boîte tourne autour de son centre, et elle emporte ses enfants. Comme tous les centres sont au même point, rien ne s'éloigne. Les rotations s'ajoutent : 90° pour html, puis 180°, 270°, 360° et 450°.

Chaque boîte est donc à un quart de tour de son parent. Les barres de html sont à gauche et à droite, celles de body en haut et en bas. De même pour dl et dt. p a aussi ses deux bordures à gauche et à droite, mais un carré garde la même allure dans les deux sens.

Sur la cible, je mesure :

| | boîte | x | y |
| --- | --- | --- | --- |
| barres extérieures, à gauche et à droite | html | 62 à 82, 318 à 338 | 120 à 180 |
| barres extérieures, en haut et en bas | body | 170 à 230 | 12 à 32, 268 à 288 |
| barres intérieures, à gauche et à droite | dl | 96 à 116, 284 à 304 | 100 à 200 |
| barres intérieures, en haut et en bas | dt | 150 à 250 | 46 à 66, 234 à 254 |
| carré | p | 130 à 270 | 80 à 220 |

### 6. Un vert fait de deux couleurs

`#AE27` a quatre chiffres. Le dernier est l'opacité : `7` vaut `77`, soit 119 sur 255, donc 47 %. Le vert vif `#AE2` se mélange au bleu sarcelle qui est dessous, et je vois `#599d49`.

Aucune barre n'en recouvre une autre, le vert est donc le même partout. Je l'ai vérifié avec `background:none` sur toutes les boîtes sauf html : aucun pixel ne change.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle dessine les neuf formes. Sans `rotate:90deg` (126 caractères), body et dt cachent les barres de html et de dl : les quatre barres de gauche et de droite disparaissent, et 6 400 pixels changent.
- `2.5ch` donne deux épaisseurs avec une seule bordure. Avec `5vw` pour toutes les boîtes et `border-width:75q` sur p à la place de la police, la même image prend 144 caractères.
- Le guillemet est le nom de police le plus court. Avec une lettre, `font:7ch a`, la même image prend 140 caractères. Avec `font-size:7ch`, elle en prend 143.
- Sans le guillemet (138 caractères), la déclaration n'est pas valide. Les bordures de p restent à 20px, dl et dt perdent 100px de haut et ne sont plus centrés, et 21 600 pixels changent.
- `7ch` prend un caractère de moins que `56px`. Avec `6ch`, les bordures de p font 60px d'épaisseur, et 12 400 pixels changent.
- `dl,p{margin:14-20}` règle deux boîtes à la fois. Sans cette règle (121 caractères), dl, dt et p ne font que 60px de large, et 23 040 pixels changent.
- Sans le `*` imbriqué et sa marge (124 caractères), body et dt prennent aussi les 170px. Il ne leur reste aucune largeur, et 29 540 pixels changent.
- `border-block` laisse les côtés vides. Avec `border` (133 caractères), chaque boîte a quatre côtés, et 18 320 pixels changent. Avec `border` suivi de `border-inline:0`, la même image prend 149 caractères.
- L'opacité raccourcit la couleur : `#AE27` prend 5 caractères, et `#5A9F48`, le vert de la cible, en prend 7. Le code en prendrait 141.
- `14-20`, `3%170` et `2.5ch#AE27` se passent d'espace. Avec un espace, chacun donne la même image en 140 caractères.
- Les règles sont imbriquées. Avec `* *{` et `p{` écrits après la première règle, la même image prend 141 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 148 caractères.
- Le E majuscule de `<stylE>` ne change rien : le HTML ignore la casse des noms de balises. Avec `<style>`, l'image et la longueur sont les mêmes.
- Rien n'est fermé à la fin. Avec `'}}}</style>` en plus, la même image prend 151 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords sont identiques à ceux de la cible. Le vert n'est pas tout à fait le même : j'obtiens `#599d49`, et la cible a `#5a9f48`. Cela fait 2 sur 255 au plus, sur 32 400 pixels, c'est-à-dire tout le vert. Avec `#5A9F48` dans le code, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 29 760 pixels changent. Avec un doctype et `px` sur les marges, je retrouve la même image : les hauteurs viennent de p, pas du mode quirks. Le juge de CSS Battle donne 100 % au code officiel.
