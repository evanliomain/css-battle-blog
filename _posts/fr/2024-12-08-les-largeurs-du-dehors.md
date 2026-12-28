---
title: "Les largeurs du dehors, les hauteurs du dedans : deux rectangles emboîtés en 94 caractères"
ref: 2024-12-08
permalink: /fr/2024/12/08/les-largeurs-du-dehors/
description: "Comment un padding, une marge sur les côtés et deux demi-tours dimensionnent et peignent les deux rectangles emboîtés de la cible CSS Battle du 8 décembre 2024."
target: /assets/targets/2024-12-08.png
target_url: https://cssbattle.dev/play/BRVIAi3fJZ14hIYnU7GL
colors: ["#6255aa", "#dbd7f6"]
player: jrojko
chars: 94
score: 763.29
match: 100
code: |
  <p><style>*{*{margin:0 25;scale:-1}padding:50;background:linear-gradient(#6255AA 50%,#DBD7F6 0
---

La cible du 8 décembre est coupée en deux moitiés, violet en haut et lavande en bas. Au centre, un rectangle échange les deux couleurs, et un carré dans ce rectangle les échange encore. Juraj Rojko n'écrit aucune largeur ni aucune hauteur. Les largeurs viennent du dehors : chaque boîte prend ce que son parent lui laisse. Les hauteurs viennent du dedans : un p vide fait 100px de haut grâce à son padding, body ajoute le même padding et arrive à 200px, html l'ajoute encore et arrive à 300px. Deux demi-tours échangent ensuite les couleurs.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2024-12-08.html lang=page.lang %}

## Le code, aéré

```css
<p>                         /* body > p, vide : le petit carré */
<style>
* {                         /* html, body et p */
  * {                       /* body et p, pas html */
    margin: 0 25;           /* seulement sur les côtés */
    scale: -1               /* un demi-tour */
  }
  padding: 50;              /* la seule source de hauteur */
  background: linear-gradient(
    #6255AA 50%,            /* violet, la moitié du haut */
    #DBD7F6 0               /* lavande, la moitié du bas */
```

## Comment ça marche

### 1. Ce que demande la cible

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| canevas | 0 à 400 | 0 à 300 | 400 × 300px |
| rectangle | 75 à 325 | 50 à 250 | 250 × 200px |
| carré | 150 à 250 | 100 à 200 | 100 × 100px |

D'une forme à la suivante, il y a 75px sur les côtés, mais seulement 50px en haut et en bas. Toutes les trois changent de couleur sur la même ligne, y = 150.

### 2. Trois boîtes, deux règles

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

`*` les vise toutes. Le `*` imbriqué ne vise que ce qui est dans un autre élément : body et p, mais pas html. Les trois boîtes reçoivent le padding et le dégradé. Seuls body et p reçoivent la marge et le `scale`.

### 3. Les largeurs, du dehors

Sans largeur dans le code, une boîte prend la place que son parent lui laisse. De chaque côté, body perd les 50px de padding de html et ses propres 25px de marge. p perd la même chose dans body.

| | largeur | bord gauche |
| --- | --- | --- |
| html | 400px | 0 |
| body | 400 − 2 × 75 = 250px | 75 |
| p | 250 − 2 × 75 = 100px | 150 |

Les 100px de p sont exactement ses deux paddings. Il ne reste rien entre les deux : la largeur de son contenu est de 0.

### 4. Les hauteurs, du dedans

p est vide, son contenu n'a donc pas de hauteur non plus. Son padding suffit à faire 50 + 50 = 100px. body contient p et ajoute son propre padding, puis html fait pareil :

| | contenu | avec le padding | bord haut |
| --- | --- | --- | --- |
| p | 0px | 100px | 100 |
| body | 100px | 200px | 50 |
| html | 200px | 300px | 0 |

La dernière somme est la hauteur du canevas. La marge n'ajoute rien ici : elle vaut 0 en haut et en bas.

La page n'a pas de doctype, elle est donc en mode quirks, où html et body s'étirent aussi pour remplir la fenêtre. Ici, il n'y a rien à étirer, car la somme fait déjà 300px. Seul p dépend vraiment du padding pour sa hauteur : avec `p{padding:0}` en plus, body fait toujours 200px de haut, mais p n'a plus de hauteur et le carré disparaît.

### 5. Une coupure pour trois boîtes

Un dégradé linéaire va de haut en bas par défaut. `#6255AA 50%` garde le violet jusqu'au milieu de la boîte. Le `0` du lavande demande une position avant 50 %. Un arrêt de couleur ne peut pas revenir en arrière, le navigateur le place donc à 50 %. Les deux couleurs se touchent sans fondu : mon rendu n'a pas de troisième couleur.

Les trois boîtes ont le même centre, (200 ; 150), les trois coupures sont donc sur la même ligne. Sans le `scale`, body et p ne se voient pas : l'image n'a que deux moitiés.

### 6. Un demi-tour, puis deux

`scale:-1` retourne une boîte dans les deux sens, autour de son centre. C'est la même chose qu'un demi-tour. Tout ce qui est dedans tourne aussi :

- body tourne une fois : son lavande passe en haut ;
- p tourne avec body, puis une fois de plus tout seul : son violet revient en haut.

Dans body, p a autant de place à gauche qu'à droite, et en haut qu'en bas : ils ont le même centre. C'est pour cela que p reste en place quand body tourne.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé est peint trois fois. Sans le `scale`, il faut réécrire le dégradé pour body avec les couleurs échangées, `}&>*{background:linear-gradient(#DBD7F6 50%,#6255AA 0`. La même image prend alors 139 caractères.
- Les 25px doivent être une marge. Avec `margin:0` et `padding:50 75` (94 caractères aussi), p a 150px de padding pour 100px de place. Il fait 150px de large, il dépasse de l'intérieur de body, et 5 000 pixels changent.
- Avec `margin:0` seul (91 caractères), body fait 300px de large et p 200px, et 20 000 pixels changent.
- Le `0` de la marge compte aussi. Il retire les marges par défaut de body et de p en haut et en bas. Avec `margin-inline:25px` (101 caractères), celles de body reviennent, tout descend de 8px, et 8 800 pixels changent.
- Avec `margin:25` (92 caractères), la page fait 400px de haut, et 48 750 pixels changent.
- html doit rester en dehors de la règle imbriquée. Avec tout dans un seul `*{…}` (92 caractères), html prend aussi la marge et le demi-tour. body tourne deux fois et ne se voit plus, p n'est plus centré, et 45 000 pixels changent.
- `scale:-1` prend un caractère de moins que `scale:1-1`, qui ne retourne que de haut en bas. La gauche et la droite de chaque boîte sont pareilles, cela donne donc la même image, en 95 caractères. Avec `rotate:180deg`, la même image prend 99 caractères.
- `0` pour le lavande prend deux caractères de moins que `50%` : avec `50%`, la même image prend 96 caractères. Sans aucune position (92 caractères), le lavande arrive peu à peu, et 59 576 pixels changent.
- `<p>` prend trois caractères. Sans lui (91 caractères), le carré manque, et 10 000 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, `* *{margin:0 25;scale:-1}*{padding:50;…`, la même image prend 96 caractères.
- Le dégradé vient en dernier, sa parenthèse peut donc rester ouverte. Avec la règle imbriquée à la fin, la même image prend 95 caractères.
- La marge et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 98 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 104 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible.

La fenêtre doit faire 300px de haut. Dans une fenêtre de 340px, html et body s'étirent de 40px, mais p garde ses 100px de haut. Il n'est plus au centre de body : son propre centre se retrouve 20px plus bas.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et le padding sans unité sont ignorés. Les boîtes sont presque plates, le dégradé se répète tous les 16px, et 59 400 pixels changent. Avec un doctype et `px`, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
