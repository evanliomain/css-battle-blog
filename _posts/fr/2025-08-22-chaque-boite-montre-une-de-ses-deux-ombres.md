---
title: "Chaque boîte montre une de ses deux ombres : des bandes roses et une pilule noire en 91 caractères"
ref: 2025-08-22
permalink: /fr/2025/08/22/chaque-boite-montre-une-de-ses-deux-ombres/
description: "Comment html et body partagent deux ombres, et n'en montrent qu'une chacun, pour dessiner la cible CSS Battle du 22 août 2025."
target: /assets/targets/2025-08-22.png
target_url: https://cssbattle.dev/play/meqzxoysSSjCTt6NVx5H
colors: ["#f78888", "#000000", "#ffffff"]
player: selenit
chars: 91
score: 768.03
match: 100
code: |
  <style>*{margin:0 130;box-shadow:0 0 0 53q#e007,0-3in;*{margin:413-80-163;border-radius:1in
---

La cible du 22 août montre deux bandes verticales roses sur un fond blanc. Elles vont du haut au bas du canevas. Au milieu, une grosse pilule noire horizontale passe devant les deux. Ilya Streltsyn donne les deux mêmes ombres à html et à body, une rose et une noire. Les boîtes sont ensuite placées pour que chacune ne montre qu'une seule ombre : la rose pour html, la noire pour body.

La **Vue large** montre les deux autres ombres, au-dessus et au-dessous du canevas, et les **Couleurs pédagogiques** permettent de distinguer les quatre.

{% include animations/2025-08-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html, et body aussi */
  margin: 0 130;            /* html : une colonne de 140px au centre */
  box-shadow:
    0 0 0 53q#e007,         /* rose, 50,08px de plus de chaque côté */
    0-3in;                  /* noire, 288px plus haut */
  * {                       /* body */
    margin: 413-80-163;     /* 300 × 50px, sous le canevas */
    border-radius: 1in      /* bouts ronds */
```

## Comment ça marche

### 1. Deux boîtes qui ne se voient pas

`*` vise tous les éléments, et le `*` imbriqué vise tous ceux qui sont dans un autre. body reçoit donc les deux règles. Les ombres viennent de la première, et les marges de la seconde remplacent celles de la première. head et style sont visés aussi, mais ils ne sont pas affichés.

Aucune boîte n'a de fond. Tout ce qui se voit est une ombre.

Les marges de côté laissent à html 400 − 2 × 130 = 140px, de x = 130 à x = 270. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit au moins la hauteur de la fenêtre.

### 2. L'ombre rose fait deux bandes

Dans `0 0 0 53q`, les deux décalages et le flou sont à 0. Il ne reste que l'extension. 1q est un quart de millimètre, `53q` fait donc 50,08px. L'ombre dépasse de html d'autant de chaque côté.

Une ombre n'est pas peinte sous sa propre boîte, même quand la boîte n'a pas de fond. La colonne de html reste blanche. Le haut et le bas de l'ombre sont hors du canevas. Il reste deux bandes, une de chaque côté de html.

### 3. Un rose fait avec du rouge

`#e007` a quatre chiffres : rouge, vert, bleu et opacité. `#e00` est un rouge vif, et le dernier `7` veut dire 7/15, un peu moins de la moitié. Sur le blanc du canevas :

- rouge : 238 × 7/15 + 255 × 8/15 = 247 ;
- vert et bleu : 0 × 7/15 + 255 × 8/15 = 136.

Dans mon rendu, les bandes sont en `#f78888`. C'est exactement cette couleur.

### 4. L'ombre noire de html reste cachée

`3in` fait 3 × 96 = 288px. La seconde ombre n'a ni flou ni extension. Elle a la taille de sa boîte et se trouve 288px plus haut. Elle n'a pas non plus de couleur, elle prend donc celle du texte, noire par défaut.

Pour html, elle commence à y = -288, au-dessus du canevas. Elle est aussi large que html et juste au-dessus. La partie qui descend dans le canevas est donc sous html, et n'est pas peinte.

### 5. body descend, son ombre noire remonte

body est dans html. Avec -80px de chaque côté, il fait 140 + 2 × 80 = 300px de large, de x = 50 à x = 350. Dans mon Chrome, sa hauteur est ce que ses marges laissent des 300px de la fenêtre : 300 − 413 + 163 = 50px.

La marge du haut le place à y = 413, sous le canevas. Ses deux ombres vont à des endroits différents :

- la noire est 288px plus haut : 413 − 288 = 125. Elle arrive au milieu du canevas, de y = 125 à y = 175 ;
- la rose reste autour de body. Elle commence à 413 − 50,08 = 362,92, et le canevas s'arrête à 300. Elle ne se voit jamais.

`1in` fait 96px, bien plus que les 25px utiles pour une boîte de 50px de haut. Le navigateur réduit le rayon, et les bouts sont des demi-cercles. L'ombre a la même forme que la boîte.

### 6. Le noir sur le rose

body est peint après html, ses ombres passent donc par-dessus celles de html. La noire est opaque, et les bandes s'arrêtent au bord de la pilule.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bande de gauche | 80 à 130 | 0 à 300 | 50 × 300px |
| bande de droite | 270 à 320 | 0 à 300 | 50 × 300px |
| pilule | 50 à 350 | 125 à 175 | 300 × 50px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre noire dessine la pilule de loin, il n'y a donc pas à retirer l'ombre rose de body. Avec body au milieu du canevas, `margin:125-80`, il lui faut son propre `box-shadow:inset 0 1in`, qui le remplit de noir et remplace l'ombre rose. La même image prend alors 104 caractères.
- L'ombre noire n'a pas de couleur écrite. Avec `#000`, la même image prend 95 caractères.
- L'ombre monte au lieu de descendre. `0-3in` n'a pas besoin d'espace, car le signe moins commence une nouvelle valeur. Avec une ombre qui descend, `0 3in`, et body au-dessus du canevas, `margin:-163-80 413`, la même image prend 92 caractères.
- `3in` éloigne assez body. Avec `0-2in` et `margin:317-80-67` (90 caractères), la pilule reste en place, mais l'ombre rose de body commence à y = 266,92. Elle entre dans le canevas, et 11 484 pixels changent.
- `3in` prend deux caractères de moins que `288px` : avec `288px`, la même image prend 93 caractères.
- `#e007` prend deux caractères de moins que la couleur opaque `#f78888`. Avec elle, la même image prend 93 caractères. `#f88`, à trois chiffres (90 caractères), est un autre rose, et les 25 000 pixels des bandes changent.
- `53q` prend un caractère de moins que `50px`. Les deux valeurs ne sont pas égales : avec `50px` (92 caractères), 500 pixels changent, dans les colonnes x = 79 et x = 320.
- `1in` prend un caractère de moins que `25px`. Avec `25px`, la même image prend 92 caractères. Sans le rayon (73 caractères), la pilule a des coins carrés, et 652 pixels changent.
- La troisième marge donne sa hauteur à body. Avec `413-80` (87 caractères), body a une hauteur de 0. La pilule disparaît, et 14 532 pixels changent.
- `413-80-163` n'a pas d'espace. Avec des espaces, la même image prend 93 caractères.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 93 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut de nouveau un espace avant les signes moins, et la même image prend 101 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 101 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 25 686 pixels diffèrent de la cible :

- 25 000 sont les pixels visibles des deux bandes. Ils sont en `#f78888` dans mon rendu et en `#f88889` dans l'image de la cible, soit un niveau d'écart en rouge et en bleu ;
- 500 sont dans les colonnes x = 79 et x = 320, à côté des bandes. `53q` fait un peu plus de 50px, et ces colonnes sont d'un rose très clair, `#fff6f6`. Elles sont blanches dans la cible ;
- 186 sont sur les bords des bouts ronds de la pilule, à moins de 1px de la courbe.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 56 814 pixels changent. Ajouter `px` ne suffit pas : body a une hauteur de 0, la pilule disparaît, html s'arrête à y = 250, et 21 532 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
