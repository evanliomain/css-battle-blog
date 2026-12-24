---
title: "Épaisse sur les côtés, fine en haut : un carré fendu en 101 caractères"
ref: 2025-12-04
permalink: /fr/2025/12/04/epaisse-sur-les-cotes-fine-en-haut/
description: "Comment une seule bordure sur html et body, écrasée par un scale à deux nombres, dessine le carré fendu et les deux rectangles de la cible CSS Battle du 4 décembre 2025."
target: /assets/targets/2025-12-04.png
target_url: https://cssbattle.dev/play/V3r1C7IWR7E3tMuj1gaf
colors: ["#e8ad6d", "#de6b66", "#305b76"]
player: emohdaziz
chars: 101
score: 752.75
match: 100
code: |
  <style>&{scale:.698.336}*{background:#e8ad6d;color:#d66e;border:93Q solid;*{margin:-174-2;color:#257e
---

La cible du 4 décembre montre un carré bleu foncé sur un fond orange sable. Une fente verticale, au milieu, laisse voir l'orange. Un rectangle rose dépasse de chaque côté. Mohamed Ali donne la même bordure à html et à body, avec la même épaisseur sur les quatre côtés. Un `scale` à deux nombres écrase ensuite la page, plus en hauteur qu'en largeur : la bordure devient épaisse sur les côtés, et fine en haut et en bas.

La **Vue large** montre de combien body dépasse du canevas avant l'échelle, et les **Couleurs pédagogiques** permettent de distinguer les deux bordures.

{% include animations/2025-12-04.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                       /* html */
  scale: .698.336         /* 0,698 en largeur, 0,336 en hauteur */
}
* {                       /* html et body */
  background: #e8ad6d;    /* le canevas, et la fente */
  color: #d66e;           /* html : le rose de sa bordure */
  border: 93Q solid;      /* 87px, de la couleur du texte */
  * {                     /* body */
    margin: -174-2;       /* 230 × 474px, avant l'échelle */
    color: #257e          /* le bleu de sa bordure */
```

## Comment ça marche

### 1. Une bordure pour deux boîtes

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

`*` vise les deux. Le `*` imbriqué vise ce qui est dans un autre élément, donc body mais pas html. `border:93Q solid` ne donne pas de couleur, chaque bordure prend donc la `color` de sa boîte : rose pour html, bleu pour body.

Un `Q` est un quart de millimètre, soit 0,945px. 93Q font 87,87px, et Chrome dessine une bordure de 87px.

### 2. Les boîtes avant l'échelle

La page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur de la fenêtre. Il n'a pas de marge : il fait 400 × 300px, bordures comprises. Il reste 400 − 2 × 87 = 226px et 300 − 2 × 87 = 126px à l'intérieur.

body remplit lui aussi cet intérieur, moins ses marges. Elles sont négatives, elles l'agrandissent donc :

- en hauteur, 126 + 2 × 174 = 474px ;
- en largeur, 226 + 2 × 2 = 230px.

174 est le double de 87. body monte de deux bordures : la première l'amène au bord haut de html, la seconde place sa propre bordure au-dessus de ce bord. C'est pareil en bas. L'intérieur de body a donc exactement la hauteur de html, 300px. En largeur, il reste 230 − 2 × 87 = 56px. C'est la fente.

### 3. L'échelle écrase tout

En dehors de toute autre règle, `&` vise html. `scale:.698.336` contient deux nombres : 0,698 en largeur et 0,336 en hauteur. html est réduit autour de son centre, qui est le centre du canevas, et body suit puisqu'il est à l'intérieur.

Les 87px de bordure deviennent 87 × 0,698 = 60,7px sur les côtés, et 87 × 0,336 = 29,2px en haut et en bas. Dans mon Chrome, je mesure :

| | avant l'échelle | x | y | après l'échelle |
| --- | --- | --- | --- | --- |
| html | 400 × 300px | 60,4 à 339,6 | 99,6 à 200,4 | 279,2 × 100,8px |
| body | 230 × 474px | 119,7 à 280,3 | 70,4 à 229,6 | 160,5 × 159,3px |
| intérieur de body | 56 × 300px | 180,5 à 219,5 | 99,6 à 200,4 | 39,1 × 100,8px |

Sur la cible, tous les bords tombent sur des pixels entiers :

| | x | y | taille visible |
| --- | --- | --- | --- |
| rectangles roses | 60 à 120, 280 à 340 | 100 à 200 | 60 × 100px chacun |
| carré bleu | 120 à 280 | 70 à 230 | 160 × 160px |
| fente | 180 à 220 | 100 à 200 | 40 × 100px |

### 4. Ce que body cache

Le fond de html va à tout le canevas, et l'échelle ne le réduit pas. Celui de body reste dans sa boîte.

html a aussi une bordure rose en haut et en bas. body est peint par-dessus. Son fond les cache dans la fente, et sa bordure couvre le reste. De la bordure de html, seuls les côtés gauche et droit restent visibles. body couvre 2px de chacun avant l'échelle, 1,4px après.

### 5. Deux couleurs un peu transparentes

`#d66e` est le raccourci de `#dd6666ee`, et `#257e` celui de `#225577ee`. Le dernier chiffre est l'opacité : `ee` vaut 238 sur 255, soit 93 %. Un peu d'orange passe au travers. À l'écran, je mesure `#de6b66` pour le rose et `#305b76` pour le bleu.

La bordure de body est posée sur le fond de body, pas directement sur la bordure de html. Le bleu est donc le même partout, y compris là où les deux bordures se superposent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Trois chiffres et une opacité suffisent pour chaque couleur. Avec `#d66` et `#257`, le code prend 99 caractères, mais le rose et le bleu sont différents : 34 156 pixels changent. Les couleurs vues à l'écran, écrites `de6b66` et `305b76`, demandent 103 caractères.
- `scale` change les proportions de toutes les bordures d'un coup. Sans sa règle (84 caractères), le rose et le bleu remplissent toute la hauteur du canevas, et 87 128 pixels changent.
- Les deux nombres de l'échelle n'ont pas besoin d'espace : le second point commence un nouveau nombre. Avec un espace, la même image prend 102 caractères.
- L'échelle n'est que sur html. Placée dans `*` (99 caractères), elle s'applique une seconde fois à body, et 21 344 pixels changent. Avec `scale:1` sur body pour l'annuler, la même image prend 107 caractères.
- `*` donne le fond aux deux boîtes. Déplacé dans la règle `&` (101 caractères aussi), il manque à body : le rose se voit dans la fente et à travers le bleu, et 10 030 pixels changent.
- La bordure n'est écrite qu'une fois. Avec `border:93Q solid` et sa couleur écrits pour chaque boîte, la même image prend 104 caractères.
- `93Q` prend un caractère de moins que `87px`, qui donne la même image en 102 caractères.
- `-174-2` n'a pas besoin d'espace non plus, grâce au signe moins. Avec un espace, la même image prend 102 caractères.
- Le -2 élargit la fente de 52px à 56px, avant l'échelle. Avec `-174 0` (101 caractères aussi), 1 368 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 106 caractères.
- La règle de body est imbriquée. Écrite après la première, avec `* *{`, la même image prend 103 caractères.
- La règle `&` vient en premier. À la fin, il faudrait fermer les deux règles qui la précèdent, et la même image prend 102 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 111 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun bord n'est à plus d'un demi-pixel de la cible. Mais les bords tombent entre deux pixels, ils sont donc un peu flous : 1 356 pixels le long de ces bords sont un mélange de deux couleurs. La cible est aussi un JPEG, avec de petites variations de couleur autour des bords. En tout, 1 603 pixels en diffèrent de plus de 8 niveaux sur un canal, tous à moins de 4px d'un bord. Un dessin net des formes du tableau ci-dessus en diffère encore sur 421 pixels.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, et 28 630 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, et 42 114 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
