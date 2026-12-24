---
title: "La tuile rétrécit avec la police : quatre barres larges et six debout en 127 caractères"
ref: 2025-10-03
permalink: /fr/2025/10/03/la-tuile-retrecit-avec-la-police/
description: "Comment un seul dégradé conique, donné à html et à un body à la police minuscule, dessine les dix barres de la cible CSS Battle du 3 octobre 2025."
target: /assets/targets/2025-10-03.png
target_url: https://cssbattle.dev/play/hZkio3ODFpCZbJfiLe92
colors: ["#23384b", "#f0cd48"]
player: selenit
chars: 127
score: 719.23
match: 100
code: |
  <style>*{background:conic-gradient(at 106q 40px,#23384B 75%,#F0CD48 0)19%5ch/60%10lh;*{margin:-35 150;rotate:90deg;font:2%/6px'
---

La cible du 3 octobre montre dix barres jaunes sur un fond bleu nuit. Six sont debout, en ligne, au milieu. Quatre autres, larges, sont couchées au-dessus et en dessous, à gauche et à droite. Ilya Streltsyn les dessine toutes avec un seul dégradé, donné à html et à body. body a une police minuscule et tourne d'un quart de tour : sur lui, la même tuile est plus petite, et ses barres sont debout.

Les **Couleurs pédagogiques** permettent de distinguer ce que peint html de ce que peint body, et la **Vue large** montre body avant sa rotation.

{% include animations/2025-10-03.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, body */
  background:
    conic-gradient(
      at 106q 40px,             /* le centre, à 100px de la gauche */
      #23384B 75%,              /* trois quarts du tour */
      #F0CD48 0                 /* le dernier quart */
    )
    19% 5ch / 60% 10lh;         /* position / taille de la tuile */
  * {                           /* body */
    margin: -35 150;            /* 100 × 370px */
    rotate: 90deg;              /* 370 × 100px à l'écran */
    font: 2% / 6px'             /* ch et lh plus petits, sur body seulement */
```

## Comment ça marche

### 1. Deux boîtes, un dégradé

Le navigateur ajoute html, head et body. head et style ne sont pas affichés. Il reste donc deux boîtes, et `*` leur donne le même fond. Le `*` imbriqué vise ce qui est dans html : il ne change que body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body, avant la rotation | 150 à 250 | -35 à 335 | 100 × 370px |
| body, après la rotation | 15 à 385 | 100 à 200 | 370 × 100px |

html a un fond à lui, c'est donc celui-là qui va au canevas. Celui de body reste dans sa boîte, par-dessus.

### 2. Un quart fait un rectangle

Un dégradé conique tourne autour d'un point, dans le sens des aiguilles d'une montre, en partant du haut. Le bleu nuit va de 0 à 75 % du tour. Le jaune commence là où le bleu s'arrête : le `0` est plus petit que 75 %, le navigateur le remonte donc à 75 %.

Le dernier quart du tour est en haut à gauche du centre. Le centre est à 106q de la gauche de la tuile, soit 100,2px, et à 40px du haut. Chaque tuile a donc un seul rectangle jaune, en haut à gauche, de 100px de large au plus et de 40px de haut. Tout le reste est bleu nuit.

### 3. Sur html : quatre barres larges

La taille et la position de la tuile sont `60%10lh` et `19%5ch`. Sur html, dans mon Chrome :

- la largeur fait 60 % de 400px : 240px ;
- `10lh` fait dix fois la hauteur de ligne, 18px : 180px ;
- 19 % se compte sur la place qui reste, 400 − 240 = 160px : la tuile commence à x = 30,4px ;
- `5ch` fait cinq fois la largeur d'un 0, 8px : la tuile commence à y = 40px.

La tuile se répète tous les 240px vers la droite et tous les 180px vers le bas. Le canevas montre quatre rectangles jaunes de 100 × 40px.

### 4. Sur body : six barres

Les marges de 150px laissent 400 − 2 × 150 = 100px. La page n'a pas de doctype, elle est donc en mode quirks, et body remplit la hauteur de html moins ses marges. Ici elles sont négatives, elles s'ajoutent donc : 300 + 2 × 35 = 370px.

`font:2%/6px'` demande une police de 2 % de 16px, soit 0,32px. Mon Chrome ne descend pas si bas : il prend 6px. Un 0 fait alors 3px de large, et une ligne 6px de haut.

| | sur html | sur body |
| --- | --- | --- |
| `60%` | 240px | 60px |
| `10lh` | 180px | 60px |
| `5ch` | 40px | 15px |

Le centre du dégradé ne bouge pas : il est toujours à 100,2px de la gauche. Mais la tuile ne fait plus que 60px de large. Tout son haut est jaune, et les tuiles se touchent : le jaune va d'un côté à l'autre de body. Les 19 % ne comptent plus.

De haut en bas, il y a 15px de bleu nuit, puis une barre jaune de 40px tous les 60px. La sixième barre s'arrête à 15px du bas : 15 + 6 × 40 + 5 × 20 + 15 = 370px.

### 5. Un quart de tour

`rotate:90deg` fait tourner body autour de son centre, qui est aussi celui du canevas. Les barres faisaient 100px de large et 40px de haut. Elles font maintenant 40px de large et 100px de haut.

body peint aussi du bleu nuit, entre ses barres et aux deux bouts. Si je rends ce bleu transparent, aucun pixel ne change : il ne couvre que le bleu nuit du canevas. body va de y = 100 à y = 200, et les barres larges restent à 20px de lui.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barres larges | 30 à 130, 270 à 370 | 40 à 80, 220 à 260 | 100 × 40px |
| barres debout | 30 à 70, puis tous les 60px | 100 à 200 | 40 × 100px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul fond pour deux boîtes. Sans la police sur body (114 caractères), sa tuile fait 180px de haut, il ne reste que deux barres debout, et 24 000 pixels changent.
- `10lh` suit la police. Avec `180px` (128 caractères), body a deux barres, et 16 000 pixels changent. Avec `60%`, un caractère de moins, la tuile de body fait 222px de haut, et 19 600 pixels changent.
- `5ch` suit la police aussi. Avec `19%40px` (128 caractères), les barres debout sont décalées de 25px, et 25 000 pixels changent.
- Les 40px du centre ne doivent pas suivre la police. Avec `5ch` à cet endroit (126 caractères), les barres debout ne font que 15px de large, et 15 000 pixels changent.
- `2%` prend un caractère de moins que `6px`, qui donne la même image en 128 caractères.
- La hauteur de ligne est nécessaire. Avec `font:2%a` (123 caractères), une ligne de body fait 8px de haut, la tuile fait 80px de haut, et 15 500 pixels changent.
- `106q` prend un caractère de moins que `100px`, qui donne la même image en 128 caractères.
- `#F0CD48 0` reprend le 75 % qui précède. Avec `75%` écrit une deuxième fois, la même image prend 129 caractères.
- Sans les -35px, avec `margin:0 150` (125 caractères), body ne fait que 300px de long. Il a cinq barres, et 24 000 pixels changent.
- La deuxième règle est imbriquée. Avec `}body{`, la même image prend 130 caractères.
- Pas d'espace après la `)` ni après un `%`. Avec ces trois espaces, la même image prend 130 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 131 caractères.
- `font` a besoin d'une police après la taille. Un seul `'` ouvre une chaîne, et la fin du code la ferme. Avec `6px a`, la même image prend 128 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 138 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 320 pixels diffèrent de la cible. Ils sont tous sur les bords gauche et droit des quatre barres larges. La tuile de html commence à 30,4px, et la cible a ces bords à x = 30, 130, 270 et 370. Avec `30px 5ch` à la place de `19%5ch` (129 caractères), mon rendu est identique à la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées et body n'a pas de hauteur : les six barres debout disparaissent, et 24 000 pixels changent. Ajouter `px` ne suffit pas : body n'a toujours pas de hauteur, et j'obtiens cette même image sans les six barres. Le juge de CSS Battle donne 100 % au code officiel.
