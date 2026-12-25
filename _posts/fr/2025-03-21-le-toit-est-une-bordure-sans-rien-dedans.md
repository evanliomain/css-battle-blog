---
title: "Le toit est une bordure sans rien dedans : un temple en 142 caractères"
ref: 2025-03-21
permalink: /fr/2025/03/21/le-toit-est-une-bordure-sans-rien-dedans/
description: "Comment une seule règle de bordure à trois niveaux de zoom, sur html, body et un p vide, dessine le temple de la cible CSS Battle du 21 mars 2025."
target: /assets/targets/2025-03-21.png
target_url: https://cssbattle.dev/play/qEsgGoVQNULYpu0gGpuY
colors: ["#a9fffc", "#1a353c", "#31798f"]
player: selenit
chars: 142
score: 703.34
match: 100
code: |
  <p><style>*{border:solid 5em#A9FFFC;border-bottom:solid 4em#1A353C;background:#31798F;margin:-68%0;*{zoom:75%;margin:53;*{zoom:2.5;margin:1-69
---

La cible du 21 mars ressemble à un temple grec. Sur un fond turquoise pâle, un large triangle sombre repose sur trois colonnes bleu-vert qui descendent jusqu'en bas du canevas. Ilya Streltsyn donne les mêmes bordures à html, à body et à un p vide : trois pâles, et une sombre en bas. `zoom` change ensuite leur taille. html et body font les colonnes. p, qui n'a que des bordures, fait le toit.

Les **Couleurs pédagogiques** permettent de distinguer les boîtes : chacune a sa couleur, claire pour ses bordures pâles et foncée pour sa bordure du bas. La **Vue large** montre jusqu'où html et body dépassent du canevas.

{% include animations/2025-03-21.html lang=page.lang %}

## Le code, aéré

```css
<p>                               /* vide : le toit */
<style>
* {                               /* html, body et p */
  border: solid 5em#A9FFFC;       /* pâle, 80px avant les zooms */
  border-bottom: solid 4em#1A353C;  /* sombre, 64px avant les zooms */
  background: #31798F;            /* bleu-vert : les colonnes */
  margin: -68%0;                  /* au final, html seulement : -272px */
  * {                             /* body et p */
    zoom: 75%;                    /* au final, body seulement */
    margin: 53;                   /* 39,75px une fois zoomés */
    * {                           /* p */
      zoom: 2.5;                  /* 0,75 × 2,5 = 1,875 */
      margin: 1-69                /* 1,875px et -129,375px */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux de `*`

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Les règles sont imbriquées. Le premier `*` vise les trois. Le deuxième veut dire `* *` : un élément dans un autre, donc body et p. Le troisième veut dire `* * *`, donc p. Quand plusieurs règles fixent la même propriété, la dernière gagne. Chaque boîte finit avec sa propre marge, et les trois partagent les bordures et le fond.

### 2. Une bordure, trois tailles

`5em` font 80px et `4em` font 64px. `zoom` multiplie ensuite la taille de la boîte, avec ses bordures et ses marges. Il s'applique aussi à ce qu'elle contient : le 2,5 de p est multiplié par le 0,75 de body.

| | zoom total | bordures pâles | bordure du bas |
| --- | --- | --- | --- |
| html | 1 | 80px | 64px |
| body | 0,75 | 60px | 48px |
| p | 1,875 | 150px | 120px |

Et voici où je mesure les boîtes :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | -272 à 572 | 400 × 844px |
| body | 119,75 à 280,25 | -152,25 à 468,25 | 160,5 × 620,5px |
| p | 50,375 à 350,375 | -90,375 à 179,625 | 300 × 270px |

Dans mon Chrome, les bords sont peints sur des pixels entiers : x = 120 et 280 pour body, x = 50 et 350 et y = 180 pour p.

### 3. Deux boîtes bien plus hautes que le canevas

Une marge en pourcentage se mesure sur la largeur, même en haut et en bas : 68 % de 400 font 272px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Elles sont négatives, elles s'ajoutent donc : 300 + 2 × 272 = 844px.

body remplit html de la même façon. Entre les bordures du haut et du bas de html, il y a 844 − 80 − 64 = 700px. body en retire ses deux marges : 700 − 2 × 39,75 = 620,5px.

Les bordures sombres de html et de body sont donc sous le canevas. Celle de body commence à y = 420,25, celle de html à y = 508.

### 4. Trois colonnes

Sur le canevas, il ne reste que les côtés de html et de body. De gauche à droite :

| x | ce qu'on voit |
| --- | --- |
| 0 à 80 | bordure gauche de html |
| 80 à 120 | fond de html : première colonne |
| 120 à 180 | bordure gauche de body |
| 180 à 220 | intérieur de body : deuxième colonne |
| 220 à 280 | bordure droite de body |
| 280 à 320 | fond de html : troisième colonne |
| 320 à 400 | bordure droite de html |

Au milieu, body peint son propre fond. Il a la même couleur que celui de html, juste derrière : avec un body transparent, aucun pixel ne change.

### 5. Un toit fait de bordures

Entre les bordures de body, il reste 40,5px. La marge de p, -69, fait -129,375px une fois zoomée. Elle élargit p à 40,5 + 2 × 129,375 = 299,25px. Mais ses deux bordures de côté prennent déjà 300px. Il ne reste donc rien pour le contenu : sa largeur est de 0. p est vide, sa hauteur est donc de 0 aussi.

Là où deux bordures se rejoignent, l'angle est coupé en biais. Ici, il n'y a rien entre les bordures : les quatre lignes de coupe se rejoignent en un point, et chaque bordure devient un triangle. Celle du bas fait 300px de large et 120px de haut. C'est le toit.

Sa pointe est 150px sous le haut de p, à y = 60. Sa base est à y = 180.

### 6. Un ciel fait de bordures aussi

Les colonnes ne s'arrêtent pas au toit. Celles de html commencent à y = -192, celle de body à y = -92,25.

p est peint après html et body. Ses trois autres bordures sont pâles, comme le fond. Elles cachent les colonnes au-dessus du toit et de chaque côté. Sans le p, les trois colonnes montent jusqu'en haut du canevas.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| toit | 200 à la pointe, 50 à 350 à la base | 60 à 180 |
| colonnes | 80 à 120, 180 à 220, 280 à 320 | 180 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle donne ses bordures et son fond à trois boîtes. `zoom` change ensuite la taille de chacune. Avec deux tailles de police à la place des zooms, `font:9pt a` et `font:5ch a`, la version la plus courte que j'ai écrite prend 147 caractères pour la même image.
- `border` d'abord, `border-bottom` ensuite : la seconde ne remplace que le bas. Dans l'autre ordre (142 caractères aussi), `border` remplace tout, le toit devient pâle, et 21 840 pixels changent.
- La bordure du bas a sa propre épaisseur. Avec `border-bottom-color:#1A353C` (139 caractères), le toit fait 150px de haut au lieu de 120px, et 12 090 pixels changent.
- `5em` prend un caractère de moins que `80px`, et `4em` un de moins que `64px`. Chacune de ces deux valeurs donne la même image en 143 caractères.
- `-68%` ne prend pas plus de place que `-272`, mais `-272` a besoin d'un espace avant le `0` : la même image prend alors 143 caractères.
- Sans `margin:-68%0` (129 caractères), html commence en haut du canevas, le toit sort par le bas, et 39 456 pixels changent. Avec la marge en haut seulement, `-68%0 0` (144 caractères), les bordures sombres de html et de body reviennent sur le canevas, et 18 475 pixels changent.
- Le `0` garde html à la largeur du canevas. Sans lui (141 caractères), html s'élargit aussi de 272px de chaque côté, et 63 840 pixels changent.
- Sans `zoom:2.5` (133 caractères), p prend les 75 % de `* *`. Il est trop petit, et il se retrouve au-dessus du canevas. Les colonnes montent jusqu'en haut, et 32 064 pixels changent.
- Sans `zoom:75%` (133 caractères), body et p sont tous les deux trop grands, et 48 750 pixels changent.
- Avec une seule valeur, `margin:-69` (141 caractères), p monte de 131,25px, et 37 920 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `p{`, elles prennent 144 caractères pour la même image.
- Pas d'espace après `%`, ni avant `#` ou un signe moins. Chacun coûterait un caractère.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, `1-69` a aussi besoin d'un espace, et la même image prend 149 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 153 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159, sur macOS, au moment d'écrire), 480 pixels diffèrent de la cible. Ils sont tous sur les deux bords en pente du toit, qui sont à moins de 0,7px de la cible, mesurés le long d'une ligne. La base du toit et les colonnes sont identiques. Un Chrome 134 sans interface, de mars 2025, me donne aussi 480 pixels différents, sur les mêmes bords.

Sur un écran à haute densité, les demi-pixels se voient. En taille double, la colonne du milieu finit à x = 220,5 et la troisième commence à x = 280,5.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées et html ne remplit plus la hauteur : les trois boîtes se retrouvent au-dessus du canevas. Tout est bleu-vert, et 105 600 pixels changent. Ajouter `px` ne suffit pas : html et body sont trop courts, leurs bordures sombres se voient, et 18 475 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
