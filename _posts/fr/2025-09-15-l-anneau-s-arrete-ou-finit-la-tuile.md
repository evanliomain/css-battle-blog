---
title: "L'anneau s'arrête où finit la tuile : un demi-anneau entre deux barres en 123 caractères"
ref: 2025-09-15
permalink: /fr/2025/09/15/l-anneau-s-arrete-ou-finit-la-tuile/
description: "Comment un dégradé radial centré sur le bord de sa tuile, et les deux bordures latérales de body, dessinent la cible CSS Battle du 15 septembre 2025."
target: /assets/targets/2025-09-15.png
target_url: https://cssbattle.dev/play/kyF75pkUNfm7tkADFdKO
colors: ["#fff0f1", "#84b9c7", "#f1a4ab"]
player: h_blierzt
chars: 123
score: 723.86
match: 100
code: |
  <stylE>&>*{background:radial-gradient(1q at 100%,#F231,5ch,#84B9C7 0 5lh,#F231)245px;border-inline:solid 53q#D346;margin:60
---

La cible du 15 septembre montre un demi-anneau bleu-gris, ouvert vers la droite, entre deux barres verticales rose saumon. Le fond est rose très pâle. H_Bliertz dessine tout avec une seule règle sur body. Les barres sont ses bordures gauche et droite. Le demi-anneau est un dégradé radial dont le centre est sur le bord de sa tuile : elle n'a de la place que pour une moitié.

Les **Couleurs pédagogiques** permettent de distinguer les parties du dégradé, et la **Vue large** montre les tuiles qui dépassent du canevas.

{% include animations/2025-09-15.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
& > * {                         /* body */
  background:
    radial-gradient(
      1q at 100%,               /* centre sur le bord droit de la tuile */
      #F231,                    /* rose très pâle, transparent */
      5ch,                      /* une indication de couleur, 40px dans mon Chrome */
      #84B9C7 0 5lh,            /* bleu-gris, jusqu'à 90px dans mon Chrome */
      #F231                     /* le même rose, jusqu'aux bords */
    ) 245px;                    /* la tuile va vers la droite */
  border-inline: solid 53q#D346;  /* les deux barres, 50px de large */
  margin: 60                    /* body : 280 × 180px */
```

## Comment ça marche

### 1. Une boîte, deux bordures

En dehors de toute autre règle, `&` vise html, donc `&>*` vise ses enfants : head et body. head n'est pas affiché, seul body compte.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, `60` est lu comme 60px, et body remplit la hauteur de la fenêtre. Avec 60px de chaque côté, il fait 400 − 2 × 60 = 280px de large et 300 − 2 × 60 = 180px de haut.

`border-inline` ne règle que les bordures gauche et droite. `53q` fait 50,08px, et Chrome arrondit une bordure au pixel inférieur : 50px. Les barres vont de x = 60 à 110 et de x = 290 à 340.

### 2. Le fond quitte body

html n'a pas de fond. Dans ce cas, le canevas prend celui de body, et body lui-même n'en peint aucun. La tuile fait alors la taille de html, 400 × 300px, et elle se répète sur tout le canevas.

Je l'ai vérifié en donnant un fond blanc à html : le dégradé reste dans body, et sa tuile rétrécit.

### 3. Un demi-anneau par tuile

`at 100%` place le centre du dégradé sur le bord droit de la tuile, à mi-hauteur. La moitié droite de l'anneau serait après ce bord, elle n'est donc pas peinte. La tuile contient un demi-anneau, coupé net par son propre bord.

Ensuite, `245px` décale la tuile vers la droite. Elle va maintenant de x = 245 à x = 645. La tuile d'avant va de x = -155 à x = 245, et son demi-anneau finit exactement là. C'est celui que je vois. Le demi-anneau de la tuile suivante est hors du canevas.

La partie gauche du canevas ne vient que de cette répétition. Avec `no-repeat`, tout ce qui est à gauche de x = 245 perd son fond : 245 × 300 = 73 500 pixels changent.

### 4. Deux bords nets

`5ch`, seul entre deux couleurs, est une indication de couleur (*color hint*). Elle dit où placer le milieu du mélange. Le bleu demande la position `0`, mais une position ne peut pas venir avant la précédente : il passe donc à `5ch` aussi. L'indication et le bleu sont au même endroit, il n'y a pas de place pour un mélange, et le rose reste uni jusqu'à 40px.

Sans ce `0`, le bleu ne commence qu'à 90px, et le mélange se voit : à 40px du centre, je mesure une couleur à mi-chemin entre le rose et le bleu.

`1q` est le rayon du dégradé, 0,945px. La dernière couleur n'a pas de position, elle devrait donc être au bout de ce rayon. Elle ne peut pas venir avant `5lh`, elle passe donc à 90px. L'anneau a deux bords nets, et le rose remplit le reste.

### 5. Deux couleurs transparentes

Le quatrième chiffre de `#F231` est son opacité : 1/15, soit 6,7 % d'un rouge vif. Sur le blanc de la page, cela donne le rose très pâle. `#D346` a une opacité de 6/15, soit 40 %. Cette couleur est posée sur le rose pâle, et les deux ensemble donnent le rose saumon. Sur du blanc seul, dans le rendu avec `no-repeat`, la barre est un peu plus claire : `#f1adb4` au lieu de `#f1a4ab`.

Les barres et l'anneau ne se superposent jamais : 45px les séparent de chaque côté.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre gauche | 60 à 110 | 60 à 240 |
| demi-anneau | 155 à 245 | 60 à 240 |
| trou de l'anneau | 205 à 245 | 110 à 190 |
| barre droite | 290 à 340 | 60 à 240 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Je compte un pixel comme changé quand un canal bouge de plus de 2 niveaux sur 255.

- `&>*` prend un caractère de moins que `body`, qui donne la même image en 124 caractères. `*` ou `&` seul (121 caractères) vise aussi html, dont les marges déplacent les tuiles : 47 820 pixels changent avec `*`, 44 368 avec `&`.
- Le bord de la tuile coupe l'anneau sans rien coûter. Avec un centre `at 245px` et sans décalage (119 caractères), l'anneau est entier, et sa moitié droite change 10 212 pixels, dont certains sous la barre droite.
- `border-inline` fait les deux barres d'un coup. Avec `border` et `border-block:0`, la même image prend 131 caractères.
- Les deux couleurs transparentes s'écrivent en 4 chiffres. Avec deux fois `#FFF0F1` à la place de `#F231`, le code prend 127 caractères. Avec `#F2A3AB` à la place de `#D346`, il en prend 125. Dans les deux cas, aucun canal ne bouge de plus de 1 niveau.
- Le `0` du bleu prend deux caractères, avec son espace. Sans lui (121 caractères), le bleu se mélange au rose, et 12 144 pixels changent.
- L'indication de couleur ne coûte rien : `#F231 5ch` donne la même image, en 123 caractères aussi. Sans aucun `5ch` (119 caractères), le trou de l'anneau se remplit de bleu, et 2 512 pixels changent.
- Sans le dernier `#F231` (117 caractères), le bleu continue jusqu'aux bords de la tuile : 107 276 pixels changent.
- `1q` fait du dégradé un cercle, et un cercle minuscule. Sans lui (120 caractères), le dégradé devient une ellipse avec un long mélange après le bleu, et 115 815 pixels changent.
- `1q`, `5ch`, `5lh` et `53q` prennent chacun un caractère de moins que `1px`, `40px`, `90px` et `50px`. Avec les quatre valeurs en pixels, la même image prend 127 caractères.
- `100%` prend un caractère de moins que `right`, qui donne la même image en 124.
- La marge n'a pas d'unité : avec `px`, la même image prend 125 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 124 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 132 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 210 pixels diffèrent de la cible de plus de 2 niveaux. Ils sont tous sur les deux courbes de l'anneau, à moins de 1px d'elles. Les bords rectilignes sont au même endroit. Les deux roses sont à 1 niveau au plus de ceux de la cible. Dans mon rendu, ils ne sont pas tout à fait unis : Chrome mêle des nuances très proches, comme `#fff0f1` et `#fff1f2`.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée et body n'a pas de hauteur : les barres disparaissent, et 31 676 pixels changent. Ajouter `px` ne suffit pas : body n'a toujours pas de hauteur, html ne fait que 60px de haut, la tuile aussi, et 31 216 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
