---
title: "Les murs se rejoignent 300 millions de pixels plus bas : une maison en 204 caractères"
ref: 2025-03-23
permalink: /fr/2025/03/23/les-murs-se-rejoignent-300-millions-de-pixels-plus-bas/
description: "Comment un seul dégradé radial lu avec deux tailles de police, et un polygone avec un point très lointain, dessinent la maison de la cible CSS Battle du 23 mars 2025."
target: /assets/targets/2025-03-23.png
target_url: https://cssbattle.dev/play/edD6zjatmfADIzKbSTW4
colors: ["#ffffff", "#1a353c", "#e0b673"]
player: selenit
chars: 204
score: 657.23
match: 100
code: |
  <style>*{*{margin:53 45%136;font:8.5%a}background:radial-gradient(1q at bottom,#fff 53q,#1A353C 0 30em,#E0B673)0 10.25em/100%16.3lh}&{clip-path:polygon(45%41q,55%41q,80%173q,75%174q,0 1e8%,25%174q,20%173q
---

La cible du 23 mars montre une maison vert foncé sur un fond blanc. Son toit est un trapèze, plus large que les murs, et les murs descendent jusqu'en bas du canevas. Il y a un demi-disque blanc sous le toit et, au-dessus, une bande verticale étroite, blanche en haut, puis sable. Ilya Streltsyn écrit un seul dégradé pour html et body, mais donne à body une police minuscule : les mêmes valeurs dessinent la maison sur l'un, et la bande sur l'autre. Un polygone découpe ensuite le contour, et les deux murs y vont vers un seul point, 300 millions de pixels plus bas.

Les **Couleurs pédagogiques** permettent de distinguer le blanc de html de celui de body, et la **Vue large** montre les cases du fond.

{% include animations/2025-03-23.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, body, et les éléments cachés */
  * {                           /* body : tout ce qui est dans html */
    margin: 53 45%136;          /* 40 × 111px */
    font: 8.5%a                 /* 1em = 1,36px ; aucune police ne s'appelle « a » */
  }
  background:                   /* le même texte pour html et body */
    radial-gradient(
      1q at bottom,             /* centre : milieu du bord du bas */
      #fff 53q,                 /* blanc jusqu'à 50,08px */
      #1A353C 0 30em,           /* vert jusqu'à 480px, ou 40,8px */
      #E0B673                   /* puis sable */
    )
    0 10.25em                   /* les cases partent de 164px, ou 13,94px */
    / 100%16.3lh                /* la hauteur d'une case */
}
& {                             /* html */
  clip-path: polygon(
    45%41q, 55%41q,             /* haut du toit */
    80%173q, 75%174q,           /* bord droit du toit */
    0 1e8%,                     /* le bas des deux murs */
    25%174q, 20%173q            /* bord gauche du toit */
```

## Comment ça marche

### 1. Deux boîtes, un seul fond

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise tous les éléments. Le second, imbriqué dans le premier, vise tout ce qui est dans html, donc body. `background` est écrit après cette règle imbriquée, mais il appartient toujours au premier `*` : html et body l'ont tous les deux.

La page n'a pas de doctype, elle est donc en mode quirks. Les marges sans unité sont lues en pixels, et les deux boîtes remplissent la hauteur, moins leurs marges.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 180 à 220 | 53 à 164 | 40 × 111px |

Pour body, `45%` de 400px font 180px de chaque côté, et 300 − 53 − 136 = 111px.

### 2. Les mêmes valeurs, deux tailles

`font:8.5%a` rend la police de body bien plus petite. Un `q` ne bouge jamais : `53q` fait 50,08px partout. Mais `em` et `lh` suivent la police de chaque boîte. Voici ce que je mesure :

| | html | body |
| --- | --- | --- |
| `1em` | 16px | 1,36px |
| `30em`, la fin du vert | 480px | 40,8px |
| `10.25em`, le départ des cases | 164px | 13,94px |
| `1lh`, la hauteur d'une ligne | 18px | 6px avec Arial |
| `16.3lh`, la hauteur d'une case | 293,4px | 97,8px avec Arial |

Pour les deux dernières lignes, je prends Arial pour body. Le code demande une police nommée `a`, qui n'existe pas : le navigateur prend donc celle par défaut. Dans mon Chrome, elle donne une ligne de 8px, et l'image n'est pas la bonne (voir la fin de l'article).

### 3. Sur html, un demi-disque et beaucoup de vert

Le centre du dégradé est au milieu du bord du bas de la case. Seule la moitié haute du disque blanc tient dans la case.

Le fond se répète. Une case commence à y = 164, celle du dessus finit donc là, avec son demi-disque : centre (200 ; 164), rayon 50,08px. La case du dessous va de 164 à 457. Sur le canevas, on ne voit que le haut de cette case, tout vert.

Le sable commence à 480px du centre. Sur le canevas, le point le plus éloigné d'une case est à 355px de son centre : html ne montre donc jamais de sable.

Le fond de html va à tout le canevas, 400 × 300px.

### 4. Sur body, une bande

Sur body, le vert devrait finir à 40,8px. Mais le blanc ne finit qu'à 50,08px. Un arrêt de couleur ne peut pas venir avant le précédent, il ne reste donc plus de place pour le vert. Le blanc est directement suivi du sable.

Une case finit 13,94px sous le haut de body, à y = 66,94. Ses 13,94 derniers pixels sont proches de son centre : ils sont tout blancs. La case suivante commence par du sable. Elle fait 97,8px de haut, son centre est donc à y = 164,7. C'est 0,7px plus bas que celui de html. Le haut du disque blanc apparaît en bas de la bande, et se prolonge des deux côtés par le demi-disque de html.

### 5. Une hauteur en `lh`

De html à body, `em` est divisé par presque 12, mais `lh` seulement par 3. Les cases en ont besoin : sur html, elles doivent être assez hautes pour que le demi-disque suivant reste loin du canevas, mais pas au point de laisser entrer le sable.

- Avec `97px`, les cases vont bien à body, mais sont trop basses pour html. Un second demi-disque apparaît dans les murs.
- Avec `71.4em`, elles vont aussi à body, mais font 1 142px de haut sur html. Le centre de la case du dessous est si loin que les murs deviennent sable.

### 6. Un polygone avec un point très lointain

`clip-path` découpe html, et body avec lui. Dans mon rendu, il découpe aussi le fond du canevas. En dehors du polygone, rien n'est peint, et on voit le blanc de la page.

Le haut du toit va de x = 180 à x = 220. Les bords en pente descendent jusqu'à x = 80 et x = 320, puis un bord presque plat revient vers les murs, à x = 300 et x = 100.

Il faudrait deux points de plus pour le bas des murs. Ici, il n'y en a qu'un : `0 1e8%`. `1e8` vaut 100 000 000, ce point est donc 300 000 000px plus bas, sur le bord gauche. Les deux murs vont vers lui. Il est si loin qu'ils penchent de moins de 0,001px sur le canevas : ils ont l'air verticaux, à x = 100 et x = 300.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| haut du toit | 180 à 220 | 39 |
| bas du toit | 80 à 320 | 164 |
| murs | 100 à 300 | 164 à 300 |
| demi-disque | 150 à 250 | 114 à 164 |
| bande, blanc | 180 à 220 | 53 à 67 |
| bande, sable | 180 à 220 | 67 jusqu'au demi-disque |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé est écrit une seule fois pour deux boîtes. La version la plus courte que j'ai écrite avec un dégradé pour html et un autre pour body prend 239 caractères.
- `0 1e8%` remplace les deux points du bas des murs. Avec `75%100%,25%100%`, la même image prend 213 caractères.
- `1e8%` prend quatre caractères, comme `100%`. Avec `100%`, les deux murs vont vraiment vers l'angle en bas à gauche du canevas, et 22 850 pixels changent. Avec `1e4%`, les murs penchent encore un peu, et 292 pixels changent. Écrit en entier, `100000000%` donne la même image en 210 caractères.
- `1q` est le rayon du dégradé, mais tous les arrêts sont plus loin. La dernière couleur, sans position, commence donc juste après la précédente. Avec `circle` (208 caractères), elle est repoussée à l'angle le plus éloigné. La bande devient un fondu du vert au sable, et 3 319 pixels changent. Il faut `circle` et un `0` après la dernière couleur, soit 210 caractères, pour avoir la même image.
- Le `0` avant `30em` fait commencer le vert juste après le blanc. Sans lui (202 caractères), le blanc passe lentement au vert, et 38 610 pixels changent.
- Sans `30em` (199 caractères), rien ne retient le sable : toute la maison devient sable, et 38 610 pixels changent.
- Sans la police (193 caractères), body a les mêmes valeurs que html. La bande est toute verte, et 4 440 pixels changent.
- `font:8.5%a` a besoin d'un nom de police, mais n'importe lequel convient. Avec `font-size:8.5%`, la même image prend 208 caractères.
- `clip-path` a sa propre règle `&`. Placé dans le premier `*` (202 caractères), il découpe aussi body avec un tout petit polygone, et 3 416 pixels changent.
- La troisième marge fixe le bas de la bande. Sans `136` (201 caractères), la bande descend dans les murs, et 3 320 pixels changent.
- Les règles sont imbriquées. Avec `*{` et `* *{` écrits côte à côte, la même image prend 206 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 208 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 214 caractères.

## Si vous l'essayez chez vous

La hauteur d'une ligne dépend de la police, ce code n'a donc pas la même allure partout. Dans mon Chrome (version 159, sur macOS, au moment d'écrire), la police par défaut donne à body une ligne de 8px. Les cases de body font 130,4px de haut au lieu de 97,8px. Le sable descend sur le demi-disque, jusqu'à y = 147 au lieu de y = 114, et 1 899 pixels diffèrent de la cible.

Avec `font:8.5%arial`, la ligne fait 6px de haut. Il reste alors 583 pixels différents, tous sur les bords des formes : les bords rectilignes, droits ou en pente, sont à moins de 0,6px de la cible. Dans un Chrome 134 sans interface, de mars 2025, le code officiel a une ligne de 6px sur le même ordinateur, et les mêmes 583 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées et body n'a plus de hauteur : la bande disparaît, et 3 844 pixels changent. Ajouter `px` donne le même résultat. Le juge de CSS Battle donne 100 % au code officiel.
