---
title: "body s'arrête dans le trou : un anneau à repère orange en 118 caractères"
ref: 2024-10-19
permalink: /fr/2024/10/19/body-s-arrete-dans-le-trou/
description: "Comment un seul dégradé fixe, peint sur html et sur body, et une variable qui change une couleur, dessinent l'anneau de la cible CSS Battle du 19 octobre 2024."
target: /assets/targets/2024-10-19.png
target_url: https://cssbattle.dev/play/9uGatH9mqIIE1aCc5y3P
colors: ["#62306d", "#f7ec7d", "#e38f66"]
player: selenit
chars: 118
score: 729.91
match: 100
code: |
  <style>*{background:radial-gradient(1q,#62306D 60px,var(--c,#F7EC7D)0 25vw,#62306D)fixed;*{--c:#E38F66;margin:0 175 99
---

La cible du 19 octobre montre un anneau jaune pâle sur un fond violet. En haut, un morceau de l'anneau est orange. Ses côtés gauche et droit sont rectilignes et verticaux, et il suit l'anneau en haut et en bas. Ilya Streltsyn peint deux fois le même anneau, en jaune sur html et en orange sur body, exactement au même endroit. body n'est qu'une bande de 50px de large. Il coupe l'anneau orange des deux côtés, et il s'arrête dans le trou, là où son bord du bas ne se voit pas.

Les **Couleurs pédagogiques** permettent de distinguer le violet de html et celui de body.

{% include animations/2024-10-19.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  background:
    radial-gradient(
      1q,                       /* un cercle minuscule */
      #62306D 60px,             /* violet : le trou */
      var(--c,#F7EC7D)0 25vw,   /* l'anneau : --c, ou jaune */
      #62306D                   /* encore violet, tout autour */
    )
    fixed;                      /* placé dans la fenêtre, pas dans la boîte */
  * {                           /* body */
    --c: #E38F66;               /* orange */
    margin: 0 175 99            /* une bande de 50 × 201px */
```

## Comment ça marche

### 1. Un dégradé, des bords nets

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. `*` leur donne le même fond.

`1q` est la taille du dégradé : un cercle de 0,945px de rayon. Les couleurs vont bien plus loin :

- violet jusqu'à `60px` : c'est le trou ;
- puis la couleur de l'anneau, avec deux positions, `0` et `25vw`. `25vw` fait un quart des 400px du canevas : 100px. Une couleur ne peut pas commencer avant la fin de la précédente, le navigateur repousse donc le `0` à 60px ;
- encore du violet. Il n'a pas de position, il commencerait donc au bout du cercle, à 0,945px. Il est repoussé aussi, à 100px.

Chaque couleur s'arrête là où la suivante commence, il n'y a donc pas de fondu.

### 2. La variable change une couleur

`var(--c,#F7EC7D)` veut dire : la valeur de `--c`, ou `#F7EC7D` s'il n'y a pas de `--c`.

Le second `*` est imbriqué dans le premier, il vise donc un élément placé dans un autre. C'est le cas de body, pas de html. `--c` existe donc sur body, mais pas sur html.

| | `--c` | anneau | boîte |
| --- | --- | --- | --- |
| html | absente | jaune, `#F7EC7D` | 400 × 300px |
| body | `#E38F66` | orange | 50 × 201px |

Le reste du dégradé est le même : mêmes rayons, même violet.

### 3. body est une bande

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, et body remplit la hauteur de la fenêtre, moins ses marges.

`0 175 99` donne 0 en haut, 175px de chaque côté et 99px en bas :

- la largeur fait 400 − 2 × 175 = 50px, de x = 175 à x = 225 ;
- la hauteur fait 300 − 99 = 201px, de y = 0 à y = 201.

Les deux côtés verticaux du morceau orange sont les côtés de body. Le haut et le bas sont les deux cercles du dégradé.

### 4. Le même centre pour les deux anneaux

Sans `fixed`, chaque dégradé est centré dans sa boîte. Pour body, c'est en (200 ; 100,5). L'anneau orange monte alors de 49,5px, et ne suit plus l'anneau jaune.

Avec `fixed`, le dégradé se place dans la fenêtre. Le centre est en (200 ; 150) pour les deux boîtes, quelle que soit la taille de body. L'orange tombe exactement sur le jaune : si je retire la variable, les mêmes 2 036 pixels deviennent jaunes, et aucun autre pixel ne change.

html est aussi grand que la fenêtre, son centre est donc le même dans les deux cas. C'est body qui a besoin de `fixed` : quand lui seul l'a, aucun pixel ne change.

### 5. Le bord du bas se cache dans le trou

body est opaque. Il couvre 50 × 201 = 10 050 pixels, mais seulement 2 036 sont orange. Les 8 014 autres sont violets, peints sur le violet de html. Ils ne se voient pas.

Le trou va de y = 90 à y = 210, et body s'arrête à y = 201. Son bord du bas est violet sur violet.

Le trou est rond, il est donc un peu moins haut sur les côtés de la bande : à x = 175 et x = 225, il va de y = 95,46 à y = 204,54. La fin de body doit rester là-dedans. Dans mon Chrome, toutes les marges du bas, de 95 à 205, donnent la même image. Avec 94, body descend jusqu'à y = 206, et 4 pixels orange apparaissent sur le jaune, sous le trou.

### 6. Face à la cible

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| anneau | 100 à 300 | 50 à 250 |
| trou | 140 à 260 | 90 à 210 |
| morceau orange | 175 à 225 | 50 à 95 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé n'est écrit qu'une fois. Avec un dégradé pour html, un autre pour body et pas de variable, la même image prend 170 caractères.
- `color` peut aussi porter la couleur qui change, avec `currentColor` dans le dégradé. La même image prend alors 131 caractères.
- `--c` doit être seulement sur body. Dans la première règle (118 caractères aussi), html la reçoit aussi, tout l'anneau est orange, et 18 088 pixels changent.
- La valeur de repli dessine l'anneau jaune. Avec `var(--c)` (110 caractères), le fond de html n'est pas valide, html n'en a donc pas. Celui de body va à tout le canevas : l'anneau est tout orange, et 18 088 pixels changent aussi.
- `fixed` prend 5 caractères. Sans lui (113 caractères), 6 104 pixels changent.
- Parmi les marges du bas à deux chiffres, seules celles de 95 à 99 conviennent. Avec `0 175` (115 caractères), body descend jusqu'à y = 300, le bas de l'anneau a aussi un morceau orange, et 2 036 pixels changent.
- La marge a trois valeurs : la deuxième sert aux deux côtés. Avec les quatre valeurs, `0 175 99 175`, la même image prend 122 caractères.
- `1q` donne un cercle, si petit que le dernier violet n'a pas besoin de position. Avec `circle`, il lui faut un `0`, et la même image prend 124 caractères. Sans `1q` (115 caractères), le dégradé est une grande ellipse en fondu, et 99 037 pixels changent.
- `1q` prend un caractère de moins que `1px`, qui donne la même image en 119 caractères.
- Le `0` avant `25vw` rend net le bord du trou. Avec `60px` écrit une seconde fois à sa place, la même image prend 121 caractères. Sans lui (116 caractères), le violet se fond dans la couleur de l'anneau, et 20 051 pixels changent.
- `25vw` prend un caractère de moins que `100px`, qui donne la même image en 119 caractères.
- Pas d'espace après une parenthèse, ni avant `0` ni avant `fixed`. Chaque espace ajouterait un caractère pour la même image.
- Les règles sont imbriquées. Côte à côte, avec `* *{` pour la seconde, la même image prend 120 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 122 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 128 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 525 pixels diffèrent de la cible. Ils sont tous sur les deux cercles, à moins de 1px de la courbe. La cible adoucit ses courbes avec des couleurs intermédiaires. Mon rendu n'a que trois couleurs, sans aucune intermédiaire. Les côtés verticaux du morceau orange sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body n'a pas de hauteur, le morceau orange disparaît, et 2 036 pixels changent. Ajouter `px` ne suffit pas : body fait 50px de large, mais il n'a toujours pas de hauteur. Avec `height:201px` en plus, aucun pixel ne change. Le juge de CSS Battle donne 100 % au code officiel.
