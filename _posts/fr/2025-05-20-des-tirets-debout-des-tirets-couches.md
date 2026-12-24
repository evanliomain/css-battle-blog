---
title: "Des tirets debout, des tirets couchés : quatre L crème en 99 caractères"
ref: 2025-05-20
permalink: /fr/2025/05/20/des-tirets-debout-des-tirets-couches/
description: "Comment une bordure en tirets et un quart de tour, partagés par html et body, dessinent les quatre L crème de la cible CSS Battle du 20 mai 2025."
target: /assets/targets/2025-05-20.png
target_url: https://cssbattle.dev/play/J5omtqoNWuS9G47zqiWE
colors: ["#282828", "#f9ddc6"]
player: tsaeko
chars: 99
score: 755.69
match: 100
code: |
  <style>*{border-block:5ch dashed#F9DDC6;margin:-40 0;rotate:90deg}&{margin:70 80;background:#282828
---

La cible du 20 mai montre quatre L crème sur un fond gris foncé. Ils forment un carré, et le coin de chaque L pointe vers le centre. Tsaeko donne la même bordure en tirets et le même quart de tour à html et à body. body est dans html, il tourne donc deux fois. Les tirets de html sont debout, ceux de body sont couchés, et ensemble ils font les quatre L.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quelle partie de chaque L.

{% include animations/2025-05-20.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                  /* html et body */
  border-block: 5ch dashed#F9DDC6;   /* en haut et en bas, 40px dans mon Chrome */
  margin: -40 0;                     /* pour body : par-dessus les bordures de html */
  rotate: 90deg                      /* html : 90deg, body : 90 + 90 = 180deg */
}
& {                                  /* html */
  margin: 70 80;                     /* 240 × 160px, remplace -40 0 */
  background: #282828                /* le canevas */
```

## Comment ça marche

### 1. Deux boîtes de la même taille

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

html a des marges de 70px et 80px. Sur les côtés, il reste 400 − 2 × 80 = 240px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 70 = 160px.

Les bordures de html prennent 40px en haut et 40px en bas. Il reste 160 − 2 × 40 = 80px pour body. En mode quirks, body remplit aussi cette hauteur, moins ses propres marges. Elles sont négatives, elles s'ajoutent donc : 80 + 2 × 40 = 160px. body fait maintenant 240 × 160px, exactement par-dessus html.

### 2. Deux tirets de chaque côté

`border-block` règle les bordures du haut et du bas, pas celles de gauche et de droite. `5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px.

Chaque côté fait 240px de long. Mon Chrome y peint deux tirets de 80px, un à chaque bout, avec un trou de 80px entre les deux. Chaque boîte a donc quatre tirets de 80 × 40px. Sans aucune rotation, ceux de body couvrent exactement ceux de html.

### 3. Une rotation, ajoutée deux fois

`rotate:90deg` fait tourner chaque boîte autour de son centre. Les deux boîtes ont le même centre, (200 ; 150), qui est aussi celui du canevas.

- html fait un quart de tour. Sa boîte de 240 × 160px occupe maintenant 160 × 240px à l'écran. Sa bordure du haut passe à droite, celle du bas passe à gauche. Les quatre tirets sont debout.
- body tourne avec html, puis fait son propre quart de tour : 180° au total. Sa bordure du haut passe en bas, celle du bas passe en haut. Les quatre tirets sont couchés.

| | x | y | taille |
| --- | --- | --- | --- |
| tirets de html | 120 à 160, 240 à 280 | 30 à 110, 190 à 270 | 40 × 80px chacun |
| tirets de body | 80 à 160, 240 à 320 | 70 à 110, 190 à 230 | 80 × 40px chacun |

### 4. Une barre de chaque fait un L

Chaque barre de html rencontre une barre de body, et elles partagent un carré de 40 × 40px. Ce carré est le coin du L. Le reste de chaque barre dépasse de 40px : celle de html vers le haut ou le bas, celle de body vers la gauche ou la droite.

Un L couvre 3 200 + 3 200 − 1 600 = 4 800 pixels. Sur la cible, les quatre L sont à ces places :

| | x | y |
| --- | --- | --- |
| L de gauche | 80 à 160 | 30 à 110, 190 à 270 |
| L de droite | 240 à 320 | 30 à 110, 190 à 270 |

### 5. `&` vient en dernier

`*` vise aussi html, qui reçoit donc deux marges : `-40 0` et `70 80`. En dehors de toute autre règle, `&` vise html, mais il ne pèse pas plus que `*`. C'est l'ordre qui décide, et la dernière règle gagne. Voilà pourquoi `&{…}` est à la fin.

Avec `&{…}` en premier, le code fait aussi 99 caractères, mais html prend la marge `-40 0`. Il fait alors 400px de large et 380px de haut, et 36 960 pixels changent.

Le fond est seulement sur html, et il va à tout le canevas. body n'en a pas, les tirets de html restent donc visibles en dessous.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle dessine les deux boîtes. Avec la bordure écrite une fois pour html et une fois pour body, et la rotation sur body seulement, la même image prend 130 caractères.
- Les deux rotations sont différentes à l'écran, mais écrites une seule fois. Sans `rotate:90deg` (86 caractères), les tirets de body restent sur ceux de html. Il reste quatre barres couchées, et 6 400 pixels changent.
- `margin:-40 0` donne à body la taille de html. Sans cette marge (86 caractères), body garde la marge par défaut du navigateur, 8px dans mon Chrome, et 21 760 pixels changent. Avec `margin:0` (95 caractères), body n'a que la hauteur de ses deux bordures, et 19 200 pixels changent.
- `dashed` prend un caractère de plus que `solid`, mais il ouvre les trous. Avec `solid` (98 caractères), 12 800 pixels changent.
- `border-block` retire deux côtés en un mot. Avec `border` et `border-inline:0`, la même image prend 109 caractères. Avec `border` seul (93 caractères), 25 600 pixels changent.
- `&` prend trois caractères de moins que `html`, qui donne la même image en 102 caractères.
- `5ch` prend un caractère de moins que `40px`, qui donne la même image en 100 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 105 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 100 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 108 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont légèrement décalées : son crème est surtout `#f9ddc7` au lieu de `#f9ddc6`. Dans mon Chrome (version 159 au moment d'écrire), 21 440 pixels diffèrent, mais aucun de plus de 9 niveaux sur 255. Quand je donne à chaque pixel de la cible la plus proche des deux couleurs, aucun pixel ne diffère : tous les bords sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 35 696 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, et 31 200 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
