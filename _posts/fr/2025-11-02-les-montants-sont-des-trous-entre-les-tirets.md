---
title: "Les montants sont des trous entre les tirets : deux traverses et trois montants en 126 caractères"
ref: 2025-11-02
permalink: /fr/2025/11/02/les-montants-sont-des-trous-entre-les-tirets/
description: "Comment une seule bordure en tirets, sur trois boîtes imbriquées à trois échelles, dessine les deux traverses et les trois montants de la cible CSS Battle du 2 novembre 2025."
target: /assets/targets/2025-11-02.png
target_url: https://cssbattle.dev/play/oYsAGOqde8BHhH0tJA1E
colors: ["#243d83", "#f0cd48"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  <p><style>*{border:dashed 106q#243D83;scale:1.6 2;*{margin:-99-410;scale:.263.2;background:#F0CD48;*{margin:-51-146;scale:.9.5
---

La cible du 2 novembre montre deux traverses jaunes horizontales sur un fond bleu marine. Trois montants les relient, et chacun est un peu plus large au milieu. Ilya Streltsyn part d'un canevas jaune et le couvre de bleu marine. Une seule bordure en tirets fait tout, sur html, body et p. Sur html, elle est pleine. Sur body et p, elle a des trous : ces trous sont les montants et leurs renflements.

Les **Couleurs pédagogiques** permettent de distinguer les trois bordures, et la **Vue large** montre jusqu'où elles dépassent du canevas.

{% include animations/2025-11-02.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide */
<style>
* {                             /* html, body et p */
  border: dashed 106q#243D83;   /* 100px, bleu marine */
  scale: 1.6 2;                 /* au final, pour html seulement */
  * {                           /* body et p */
    margin: -99-410;            /* body : 1020 × 298px */
    scale: .263.2;              /* .263 en largeur, .2 en hauteur */
    background: #F0CD48;        /* celui de body va au canevas */
    * {                         /* p */
      margin: -51-146;          /* 1112 × 200px */
      scale: .9.5               /* .9 en largeur, .5 en hauteur */
```

## Comment ça marche

### 1. Une étoile de plus, un niveau plus bas

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

- Le premier `*` vise tout : les trois boîtes ont la bordure.
- Le `*` imbriqué dedans vise ce qui est à l'intérieur d'un autre élément : body et p.
- Le troisième demande deux niveaux au-dessus de lui : il ne reste que p.

À chaque niveau, les nouveaux `margin` et `scale` remplacent les précédents. La bordure n'est écrite qu'une fois et reste la même : `106q` donne 100px dans mon Chrome.

### 2. Les échelles se multiplient

Une boîte mise à l'échelle entraîne aussi son contenu. body a donc sa propre échelle et celle de html, et p a les trois.

| | avant | échelle totale | à l'écran |
| --- | --- | --- | --- |
| html | 400 × 300px | 1,6 et 2 | 640 × 600px |
| body | 1020 × 298px | 0,4208 et 0,4 | 429,2 × 119,2px |
| p | 1112 × 200px | 0,37872 et 0,2 | 421,1 × 40px |

`.263.2` donne deux nombres : un nombre ne peut pas avoir deux points, le second point en commence donc un nouveau. C'est pareil pour `.9.5`.

Les trois boîtes ont le même centre, (200 ; 150), et chacune est mise à l'échelle depuis son centre. Elles restent donc centrées.

### 3. Un canevas jaune, un html bleu marine

html n'a pas de fond. Dans ce cas, le fond de body va à tout le canevas, et body ne le peint plus lui-même. Avec une bordure transparente, tout le canevas est jaune.

La bordure de html le couvre ensuite. Dans mon Chrome, les tirets d'une bordure de 100px font 200px de long. Ici, sur les côtés de html, ils se touchent et la bordure est pleine. Elle laisse une fenêtre de 200 × 100px. Avec l'échelle, cette fenêtre passe à 320 × 200px, de (40 ; 50) à (360 ; 250) : c'est le contour des deux traverses. La bordure dépasse du canevas de tous les côtés, tout le reste est donc bleu marine.

### 4. Les trous de body font les montants

Il reste 200 × 100px à l'intérieur des bordures de html. Les marges de -410px et de -99px s'ajoutent des deux côtés : 200 + 820 = 1020px et 100 + 198 = 298px.

Sur 1020px, il y a quatre tirets de 200px. Les 220px qui restent font trois trous de 73,3px. Une fois à l'échelle, un trou fait 73,3 × 0,4208 = 30,9px de large. Le jaune du canevas se voit à travers : ce sont les trois montants.

En hauteur, les bordures du haut et du bas font 100 × 0,4 = 40px chacune. Elles donnent deux rangées de tirets bleu marine, de y = 90,4 à y = 130,4 et de y = 169,6 à y = 209,6. Au-dessus et en dessous, la fenêtre de html reste jaune : ce sont les traverses.

### 5. Les trous de p font les renflements

Sans p, le milieu de body serait une bande jaune. p vient la couper.

p est vide : sa hauteur se limite à ses deux bordures, 200px, soit 40px à l'écran. Il va de y = 130 à y = 170. En largeur, 820 + 2 × 146 = 1112px. Il y a toujours quatre tirets de 200px, mais il reste 312px pour les trois trous : 104px chacun. Une fois à l'échelle, cela fait 104 × 0,37872 = 39,4px. Ces trous sont plus larges que ceux de body : ce sont les renflements.

Ici, le jaune vient de p lui-même. Son fond passe sous sa bordure et se voit dans les trous.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| traverses | 40 à 360 | 50 à 90, 210 à 250 | 320 × 40px chacune |
| montants | 70 à 100, 185 à 215, 300 à 330 | 90 à 210 | 30 × 120px chacun |
| renflements | 65 à 105, 180 à 220, 295 à 335 | 130 à 170 | 40 × 40px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Ce sont les trous qui font les montants. Avec `solid` à la place de `dashed` (125 caractères), il ne reste que les deux traverses, et 13 324 pixels changent.
- Les règles sont imbriquées. Avec `* *{` et `p{` écrits après la première règle, la même image prend 128 caractères.
- `106q` prend un caractère de moins que `100px`, qui donne la même image en 127 caractères.
- Les échelles n'ont ni espace ni zéro au début. Avec `.263 .2` et `.9 .5`, la même image prend 128 caractères.
- `-99` prend un caractère de moins que `-100`. Avec `-100` pour body et `-50` pour p (127 caractères), body va exactement de y = 90 à y = 210. Avec `-99`, il lui manque 0,4px en haut et en bas.
- Le `-51` va avec le `-99` : p prend alors 200 − 102 = 98px, exactement la place à l'intérieur de body. Avec `-50` seul (126 caractères aussi), body et html gagnent 2px avant la mise à l'échelle, et 2 196 pixels changent.
- Le troisième chiffre de `.263` compte. Avec `.26` (125 caractères), le montant de gauche commence à x = 71,04 au lieu de 69,55, pour un bord de la cible à 70. 1 754 pixels changent.
- La règle de p prend 28 caractères. Sans elle (98 caractères), p garde les marges et l'échelle de la règle précédente, il est bien plus petit, le milieu de body reste jaune autour de lui, et 8 658 pixels changent.
- Les signes moins séparent les marges, et il n'y a pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut aussi des espaces, et la même image prend 136 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 127 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 137 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 564 pixels diffèrent de la cible. Pour 396 d'entre eux, l'écart est de 2 niveaux sur 255 au maximum. Ils sont tous sur les bords des bordures de body et de p. Là où ces bords se voient, ils sont à moins d'un demi-pixel de ceux de la cible. Le contour des traverses est identique.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 60 532 pixels changent. Avec `px`, l'image est la même avec ou sans doctype. Le juge de CSS Battle donne 100 % au code officiel.
