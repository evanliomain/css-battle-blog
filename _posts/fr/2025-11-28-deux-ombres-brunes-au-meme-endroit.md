---
title: "Deux ombres brunes au même endroit : un portefeuille en 143 caractères"
ref: 2025-11-28
permalink: /fr/2025/11/28/deux-ombres-brunes-au-meme-endroit/
description: "Comment une seule liste d'ombres sur html et body, et une taille de police à 0, dessinent le portefeuille crème de la cible CSS Battle du 28 novembre 2025."
target: /assets/targets/2025-11-28.png
target_url: https://cssbattle.dev/play/v96au5HfYn47RJcyOT89
colors: ["#d86f45", "#734939", "#f5d6b4"]
player: h_blierzt
chars: 143
score: 702.36
match: 100
code: |
  <stylE>*{margin:86 116;background:#D86F45;box-shadow:-5vw -5vw 0 1em#734939,inset 64q -5vw 0 60px#F5D6B4;*{margin:-16;border-radius:5vw;font:0'
---

La cible du 28 novembre montre un portefeuille crème aux coins arrondis, sur un fond orange. Une encoche orange ouvre son côté droit. Un rectangle brun aux coins carrés dépasse derrière lui, en haut et à gauche. H_Bliertz donne les deux mêmes ombres à html et à body. Une taille de police à 0 sur body fait tomber les deux ombres brunes au même endroit, et body cache tout le reste de ce que html peint dans sa boîte.

Les **Couleurs pédagogiques** permettent de distinguer les quatre ombres.

{% include animations/2025-11-28.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  margin: 86 116;               /* html : 168 × 128px */
  background: #D86F45;          /* le canevas, et l'encoche */
  box-shadow:
    -5vw -5vw 0 1em#734939,     /* brun : 20px à gauche et en haut, étendu de 1em */
    inset 64q -5vw 0 60px#F5D6B4;  /* crème, avec un trou */
  * {                           /* body */
    margin: -16;                /* 200 × 160px, dépasse de html */
    border-radius: 5vw;         /* 20px */
    font: 0'                    /* 1em = 0 sur body */
```

## Comment ça marche

### 1. Deux boîtes, à 16px l'une de l'autre

Il n'y a pas d'autre balise que `<stylE>` : un nom de balise peut mélanger majuscules et minuscules. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes.

116px de chaque côté laissent 400 − 2 × 116 = 168px à html. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la hauteur de la fenêtre moins ses marges : 300 − 2 × 86 = 128px.

Le `*` imbriqué vise ce qui est dans html. Sa marge de -16px fait dépasser body de 16px de chaque côté : 168 + 32 = 200px de large, 128 + 32 = 160px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 116 à 284 | 86 à 214 | 168 × 128px |
| body | 100 à 300 | 70 à 230 | 200 × 160px |

### 2. L'ombre brune de html

`-5vw -5vw` décale l'ombre de 20px vers la gauche et de 20px vers le haut. La troisième valeur, 0, est le flou. La quatrième est l'étendue : `1em`, la taille de la police. Sur html, cela fait 16px, l'ombre grandit donc de 16px de chaque côté.

Elle va de x = 116 − 20 − 16 = 80 à x = 280, et de y = 50 à y = 210. Cela fait 200 × 160px, la taille de body. html n'a pas de coins arrondis, son ombre a donc des coins carrés.

### 3. L'ombre brune de body, au même endroit

body reçoit la même liste d'ombres. Mais body est déjà plus grand de 16px de chaque côté, il faut donc supprimer l'étendue.

`font:0'` s'en charge. La propriété raccourcie `font` demande une taille et un nom de police. La taille est 0, et le nom est une chaîne vide : l'apostrophe l'ouvre, et la fin du fichier la ferme. Sur body, `1em` vaut maintenant 0.

L'ombre de body va donc aussi de x = 80 à x = 280, et de y = 50 à y = 210. La seule différence, ce sont ses coins arrondis, qui suivent ceux de body. Quand je la passe en bleu, 6 690 pixels changent, et il ne reste du brun que dans trois petits coins. Ces trois coins carrés viennent de html. Sans l'ombre brune de html, ils deviennent ronds, et 318 pixels changent.

### 4. body cache la boîte de html

L'ombre crème est `inset` : elle est peinte à l'intérieur de la boîte. html en a une aussi, de 168 × 128px. body est peint après html, il est plus grand, et son fond est opaque. Cette première ombre crème est donc entièrement cachée : sans elle, aucun pixel ne change.

Le fond de html va à tout le canevas, body garde donc le sien. Il est nécessaire : avec un body transparent, le crème de html se voit dans l'encoche, et 2 251 pixels changent.

### 5. Le trou de body devient l'encoche

Une ombre intérieure étendue de 60px couvre 60px le long de chaque bord. Sur body, il reste un trou au milieu : 200 − 120 = 80px de large, 160 − 120 = 40px de haut. Ses coins sont carrés, car l'étendue est plus grande que le rayon de 20px.

Le décalage déplace ensuite le trou. `64q` fait 60,47px vers la droite, et `-5vw` fait 20px vers le haut :

- x : de 160 à 240, puis de 220,47 à 300,47 ;
- y : de 130 à 170, puis de 110 à 150.

Le trou dépasse maintenant de 0,47px le bord droit de body, qui est à x = 300. L'encoche est ouverte de ce côté, et elle montre le fond orange de body.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| rectangle brun | 80 à 280 | 50 à 210 | 200 × 160px, dont 20px visibles en haut et à gauche |
| portefeuille | 100 à 300 | 70 à 230 | 200 × 160px |
| encoche | 220 à 300 | 110 à 150 | 80 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres pour deux boîtes. Avec l'ombre brune sur html seulement et l'ombre crème sur body seulement, `font:0'` ne sert plus, mais le code prend 146 caractères. Dans cette version, 105 pixels changent, d'un niveau de couleur au plus.
- `font:0'` remet la deuxième ombre brune à sa place. Sans cette déclaration (135 caractères), l'ombre de body fait 232 × 192px, et 6 605 pixels changent.
- L'apostrophe compte à elle seule. Avec `font:0` (142 caractères), la déclaration n'a pas de nom de police et elle est ignorée : les mêmes 6 605 pixels changent. Avec `font-size:0`, la même image prend 147 caractères.
- L'étendue doit être en `em`. Avec `16px` (144 caractères), elle ne suit plus la police, et les mêmes 6 605 pixels changent.
- html doit être plus petit que body. Avec `margin:70 100`, sans étendue, avec `margin:0` sur body et sans `font`, le code prend 127 caractères. Mais le rectangle crème de html se voit alors derrière trois coins arrondis de body, et 308 pixels changent.
- `64q` prend un caractère de moins que `60px`. Avec `60px`, le code prend 144 caractères, et seuls les 40 pixels du bord gauche de l'encoche changent. Avec `63q` (143 caractères), le trou s'arrête avant le bord droit de body, et 120 pixels changent.
- `5vw` prend un caractère de moins que `20px`. Avec `20px` aux quatre endroits, la même image prend 147 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 149 caractères.
- Les règles sont imbriquées. Avec `*{` et `* *{` côte à côte, la même image prend 145 caractères.
- Pas d'espace avant le `#` des deux couleurs d'ombre. Avec les deux espaces, la même image prend 145 caractères.
- Rien n'est fermé à la fin, pas même la chaîne. Avec `'}}</style>` en plus, la même image prend 154 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 287 pixels diffèrent de la cible :

- 40 sont sur le bord gauche de l'encoche, à x = 220. Dans mon rendu, il est à 220,47, cette colonne est donc un mélange de crème et d'orange. Avec `60px` à la place de `64q`, ces 40 pixels sont ceux de la cible ;
- 142 sont sur les coins arrondis du portefeuille, à moins de 1px de la courbe ;
- 105 sont dans le brun, et diffèrent d'un seul niveau de couleur.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 38 628 pixels changent. Ajouter `px` ne suffit pas : html et body n'ont plus de hauteur, et 31 190 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
