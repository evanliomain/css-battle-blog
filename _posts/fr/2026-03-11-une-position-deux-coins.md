---
title: "Une position, deux coins : deux quarts de disque en 111 caractères"
ref: 2026-03-11
permalink: /fr/2026/03/11/une-position-deux-coins/
description: "Comment html et body partagent un seul dégradé, à la même position, pour donner la cible CSS Battle du 11 mars 2026 : deux quarts de disque gris qui se recouvrent sur du rouge."
target: /assets/targets/2026-03-11.png
target_url: https://cssbattle.dev/play/TG2Oy2ijJBeyxjpFOfVy
colors: ["#d9d9d9", "#d95362"]
player: dapsy_dev
chars: 111
score: 738.87
match: 100
code: |
  <style>*{background:radial-gradient(1q at 0 0,#D9D9D9 130px,#D95362)90q 45vh/4in;*{margin:30 0 135 188;scale:-1
---

La cible du 11 mars montre deux grands quarts de disque gris sur un fond rouge corail. L'un est en bas à gauche, l'autre en haut à droite, et ils se recouvrent au milieu. DAPSY-dev écrit un seul dégradé, avec une seule position, et le donne à html et à body. Dans html, la position place le premier quart de disque. Dans body, une boîte plus petite, la même position met le disque dans un coin, et un demi-tour fait le reste.

La **Vue large** montre les tuiles répétées hors du canevas, et les **Couleurs pédagogiques** distinguent le fond de html de celui de body.

{% include animations/2026-03-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html, puis body */
  background:
    radial-gradient(
      1q at 0 0,                 /* un cercle minuscule, dans le coin de la tuile */
      #D9D9D9 130px,             /* gris jusqu'à 130px */
      #D95362                    /* puis rouge d'un coup */
    )
    90q 45vh                     /* 85px vers la droite, 135px vers le bas */
    / 4in;                       /* des tuiles de 384px de large, hautes comme la boîte */
  * {                            /* tout ce qui est dans html : body */
    margin: 30 0 135 188;        /* une boîte de 212 × 135px */
    scale: -1                    /* un demi-tour */
```

## Comment ça marche

### 1. Un disque au bord net

`radial-gradient(1q at 0 0,…)` dessine un cercle autour du coin en haut à gauche de la tuile. `1q` est un quart de millimètre, soit 0,945px. C'est le rayon du dégradé, donc l'endroit où tombe 100 %.

Le gris va jusqu'à `130px`, une longueur qui ne dépend pas de ce rayon. Le rouge n'a pas de position : il devrait être à 100 %, à 0,945px. Mais une couleur ne peut pas venir avant la précédente : il est repoussé à 130px, lui aussi. Les deux couleurs se touchent au même endroit, et le gris s'arrête d'un coup. Avec `#D95362 130px`, écrit en entier, pas un seul pixel ne change.

Le centre est dans le coin de la tuile : on ne voit donc qu'un quart du disque.

### 2. La tuile de html

html remplit le canevas, 400 × 300px. `90q 45vh/4in` donne la position de la tuile, puis sa taille :

| | Valeur | En px |
| --- | --- | --- |
| Vers la droite | `90q` | 85,04 |
| Vers le bas | `45vh` | 135 |
| Largeur | `4in` | 384 |
| Hauteur | pas écrite | 300, la hauteur de html |

Le centre du disque est donc en (85,04 ; 135). C'est le quart de disque en bas à gauche.

La tuile se répète dans toutes les directions. Celle de gauche a son centre à x = −299, et son disque s'arrête à x = −169. Celle du dessus a son centre à y = −165, et son disque s'arrête à y = −35. Les deux sont hors du canevas. Dedans, ces copies n'apportent que du rouge. Sans elles (j'ai essayé `no-repeat` sur html), le canevas reste blanc à gauche de la première tuile et au-dessus.

### 3. La même position dans une boîte plus petite

Le premier `*` vise aussi body, qui reçoit donc le même fond. Le second `*`, à l'intérieur du premier, ne vaut que pour ce qui est dans html. Il donne ses marges à body : 30px en haut, 0 à droite, 135px en bas, 188px à gauche.

- Largeur : 400 − 188 = 212px.
- Hauteur : 300 − 30 − 135 = 135px. Les pages de CSS Battle n'ont pas de doctype, et body s'étire alors pour remplir la hauteur.

La tuile fait toujours 384px de large, mais elle a maintenant la hauteur de body, 135px. `45vh` vaut aussi 135px. La tuile descend donc d'exactement sa propre hauteur, et sort de la boîte. Celle du dessus prend sa place. En hauteur, c'est comme si la position était 0.

Le centre du disque est maintenant sur le bord haut de body, à 85,04px de son côté gauche, en (273,04 ; 30).

### 4. Un demi-tour

`scale:-1` retourne body horizontalement et verticalement. Cela revient à un demi-tour autour de son centre, (294 ; 97,5), et le fond tourne avec la boîte. Le centre du disque passe de (273,04 ; 30) à (314,96 ; 165). Le quart de disque s'ouvre maintenant vers la gauche et vers le haut : c'est celui d'en haut à droite.

html ne tourne pas, parce que la règle est dans le second `*`.

### 5. Là où les deux boîtes se rejoignent

body est peint par-dessus html, avec son propre rouge. Les deux quarts de disque partagent une bande de 30px de haut, de y = 135 à y = 165.

Le disque de body devrait commencer à 314,96 − 130 = 184,96, mais sa boîte commence à 188. Il manque donc 3px. Cela ne se voit pas : à cet endroit, sous y = 135, html est déjà gris. Au-dessus de y = 135, le disque de body ne commence qu'à x = 188,5, dans la boîte.

Le `188` est un compromis entre deux défauts :

- Avec `185`, la boîte montre un peu de son rouge, à gauche de son disque, sur le gris de html. 34 pixels changent.
- Avec `190`, le disque de body est coupé au-dessus de y = 135, là où html est rouge. 11 pixels changent.

## Notes de golf

- `*{…*{` donne le fond à html et à body, et les marges à body seulement. Avec `}body{` à la place de `;*{`, la même image prend 114 caractères.
- `1q` fait du dégradé un cercle, et permet d'écrire le rouge sans position. Avec `circle at 0 0` et `#D95362 0`, la même image prend 117 caractères. Sans `1q` ni `circle`, le dégradé est une ellipse : avec `at 0 0` et `#D95362 0` (110 caractères), 11 653 pixels changent.
- `45vh` vaut 135px, avec un caractère de moins. Il sert deux fois : il place le disque dans html, et il équivaut à 0 dans body.
- `90q` est proche de `85px`, avec un caractère de moins aussi.
- `/4in` est nécessaire pour body. Sans lui (107 caractères), la tuile a la largeur de body, 212px. La tuile voisine commence alors 127px à gauche de la boîte, et son disque de 130px y entre de 3px. Après le demi-tour, il apparaît sur le bord droit du canevas : 86 pixels changent. Avec `/3in`, soit 288px, le disque voisin entre dans html, à droite : 2 678 pixels changent.
- `scale:-1` est l'écriture courte d'un demi-tour. Avec `rotate:180deg` ou `rotate:.5turn`, la même image prend 116 caractères.
- Le `188` tient le rouge de body à l'écart du premier quart de disque. Avec `margin:30 0 135` (107 caractères), body fait 400px de large et en recouvre une partie : 3 034 pixels changent.
- Les marges n'ont pas d'unité, parce que les pages de CSS Battle n'ont pas de doctype. Avec `<!DOCTYPE html>` devant le code, 36 682 pixels changent.
- La fin du code ferme tout. Avec `}}</style>`, la même image prend 121 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 584 pixels ne sont pas identiques à la cible, dont 379 de seulement 4 niveaux sur 255. Ils sont tous sur les bords des deux quarts de disque. Une partie vient de `90q`, qui vaut 85,04px et non 85 : avec `85px`, il en reste 205, tous sur les courbes. Là, la cible a des bords adoucis, alors que le dégradé s'arrête d'un coup. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
