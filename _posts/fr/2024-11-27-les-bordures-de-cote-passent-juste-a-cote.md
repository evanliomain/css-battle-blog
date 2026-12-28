---
title: "Les bordures de côté passent juste à côté : un triangle coupé en deux en 93 caractères"
ref: 2024-11-27
permalink: /fr/2024/11/27/les-bordures-de-cote-passent-juste-a-cote/
description: "Comment les bordures épaisses de body, leur petit trou et un clip-path à trois points dessinent le triangle coupé de la cible CSS Battle du 27 novembre 2024."
target: /assets/targets/2024-11-27.png
target_url: https://cssbattle.dev/play/D30iY2RXIaNJxX8Jsuec
colors: ["#c0d6e8", "#d95362"]
player: selenit
chars: 93
score: 764.86
match: 100
code: |
  <style>* *{border:solid 130q#D95362;background:#16A4;clip-path:polygon(50%29q,80%272q,20%272q
---

La cible du 27 novembre montre un grand triangle rouge rosé sur un fond bleu-gris pâle, auquel il manque une bande horizontale. Il reste un petit triangle en haut et un trapèze en bas. Ilya Streltsyn dessine le tout avec body seul. Ses bordures sont si épaisses qu'elles le remplissent presque : il ne reste qu'un petit trou au milieu. Un clip-path y découpe ensuite un triangle. Le trou fait la bande qui manque. Il est juste un peu plus large que le triangle, et les bordures de côté ne se voient donc jamais.

Les **Couleurs pédagogiques** permettent de distinguer les bordures de côté de celles du haut et du bas.

{% include animations/2024-11-27.html lang=page.lang %}

## Le code, aéré

```css
<style>
* * {                         /* body */
  border: solid 130q#D95362;  /* 122px dans mon Chrome, sur les quatre côtés */
  background: #16A4;          /* un bleu translucide, sur tout le canevas */
  clip-path: polygon(
    50% 29q,                  /* la pointe : (200 ; 35,4) */
    80% 272q,                 /* en bas à droite : (315,2 ; 265) */
    20% 272q                  /* en bas à gauche : (84,8 ; 265) */
```

## Comment ça marche

### 1. Une seule boîte à l'écran

`* *` vise tout élément placé dans un autre : head, `<style>` et body, mais pas html. head et `<style>` ne sont pas affichés, il ne reste donc que body.

body garde sa marge par défaut, 8px dans Chrome. La page n'a pas de doctype, elle est donc en mode quirks, où body remplit la hauteur de la fenêtre, moins ses marges. Il va de x = 8 à x = 392, et de y = 8 à y = 292 : 384 × 284px.

### 2. Quatre bordures et un petit trou

Un `q` est un quart de millimètre, environ 0,945px. `130q` font 122,8px, et mon Chrome peint 122px.

Deux bordures prennent 244px. Voici ce qu'elles laissent au milieu :

- en largeur, 384 − 244 = 140px, de x = 130 à x = 270 ;
- en hauteur, 284 − 244 = 40px, de y = 130 à y = 170.

Sans le clip-path, l'image est un grand rectangle rouge rosé, avec un trou de 140 × 40px.

### 3. Trois points

Le clip-path ne garde que l'intérieur d'un triangle. Par défaut, ses points se comptent depuis le coin de la boîte, bordures comprises. Ici, c'est (8 ; 8).

| | dans la boîte | sur le canevas |
| --- | --- | --- |
| pointe | 192 ; 27,4 | (200 ; 35,4) |
| en bas à droite | 307,2 ; 257 | (315,2 ; 265) |
| en bas à gauche | 76,8 ; 257 | (84,8 ; 265) |

Le bas du triangle est le bord plat du trapèze, à y = 265. body continue jusqu'à y = 292, mais le clip-path enlève le reste.

### 4. Les bordures de côté restent dehors

Le triangle s'élargit en descendant. Il fait 95px de large en haut du trou, et 135px en bas. Le trou fait 140px de large. La bande est donc vide d'un bord incliné à l'autre, avec 2,5px de marge de chaque côté à y = 170.

Sous le trou, les bordures de côté ne se rapprochent pas. Dans le coin d'une boîte, deux bordures se partagent la place le long d'une ligne inclinée. Ici, cette ligne s'écarte de 1px pour chaque pixel vers le bas, et le bord du triangle de 0,5px seulement. La distance augmente donc.

J'ai vérifié avec des bordures de côté vertes : aucun pixel de l'image ne change. Le petit triangle est un morceau de la bordure du haut, et le trapèze un morceau de celle du bas.

Il reste peu de place. Avec des bordures de côté de 124px, l'image est encore la même. À 125px, 2 pixels changent, dans les deux coins du haut du trapèze.

### 5. Un fond qui n'est pas coupé

html n'a pas de fond. Dans ce cas, le navigateur donne celui de body à tout le canevas. Le clip-path de body ne le coupe pas : le bleu va jusqu'aux bords.

Le trou n'a pas de couleur à lui, il laisse voir le canevas. Quand je donne un fond blanc à html, body garde son bleu pour lui. Le canevas est blanc, et seule la bande qui manque reste bleue.

`#16A4` est la forme courte de `#1166AA44`. Le dernier chiffre est l'opacité, environ 27 %. Sur le blanc de la page, mon Chrome peint `#c0d6e8`.

Sur la cible, je mesure :

| | y | x en haut | x en bas |
| --- | --- | --- | --- |
| petit triangle | 35 à 130 | 200 | 152 à 247 |
| trapèze | 170 à 265 | 132 à 268 | 85 à 315 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `border` suffit, car la découpe enlève les bordures de côté. Avec `border-block`, qui ne fait que celles du haut et du bas, la même image prend 99 caractères.
- `#16A4` est une façon courte d'écrire une couleur pâle. Avec `#C0D6E8`, opaque, la même image prend 95 caractères.
- `* *` prend un caractère de moins que `body`, qui donne la même image en 94 caractères. Un seul `*` ne suffit pas (91 caractères) : html reçoit aussi la bordure et le clip-path, et 106 067 pixels changent.
- La marge par défaut de body fait une partie du travail. Avec `margin:0;` en plus (102 caractères), le trou fait 56px de haut, et 6 322 pixels changent.
- `130q` prend un caractère de moins que `122px`, qui donne la même image en 94 caractères. Avec `140q` (93 caractères aussi), la bordure fait 132px d'épaisseur, la bande ne fait plus que 20px de haut, et 2 338 pixels changent.
- `272q` prend un caractère de moins que `257px`. Avec deux fois `257px`, la même image prend 95 caractères.
- Un pourcentage n'a pas besoin d'espace après lui. Avec `307.2px 272q,76.8px 272q` pour les deux points du bas, la même image prend 102 caractères. Avec un espace après chaque `%`, elle en prend 96.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 94 caractères.
- Rien n'est fermé à la fin, pas même la parenthèse de `polygon`. Avec `)}</style>` en plus, la même image prend 103 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le fond est `#c0d6e8`, et celui de la cible est `#c0d6e7` : un seul niveau de bleu d'écart. En dehors de cela, 513 pixels diffèrent. Ils sont tous sur les bords inclinés, à moins de 1px de la ligne. La cible lisse ces bords avec une seule couleur, `#d37483`, un pixel par rangée. Les bords horizontaux sont identiques.

La hauteur du trou dépend de la fenêtre. Dans une fenêtre de 320px de haut au lieu de 300, la bande fait 60px de haut.

La page ne doit pas avoir de doctype. Avec un doctype, body ne remplit plus la hauteur. Il ne fait que 244px de haut, ses deux bordures se touchent, et la bande disparaît : 7 572 pixels changent. Avec `height:40px` en plus dans la règle, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
