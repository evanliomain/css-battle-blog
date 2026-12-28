---
title: "192px de rayon dans une boîte de 70px : une ellipse et un anneau en 114 caractères"
ref: 2024-10-21
permalink: /fr/2024/10/21/192px-de-rayon-dans-une-boite-de-70px/
description: "Comment une bordure et un rayon, partagés par html et body, dessinent l'ellipse et l'anneau en forme de pilule de la cible CSS Battle du 21 octobre 2024."
target: /assets/targets/2024-10-21.png
target_url: https://cssbattle.dev/play/94Gm3U5SIbXYOLDs9EG8
colors: ["#f0f0f0", "#e05947"]
player: eguiluz
chars: 114
score: 734.95
match: 100
code: |
  <style>*{*{font:38%a;margin:-83%25}background:#f0f0f0;border:5ch solid#e05947;margin:110 100;border-radius:1in/50%
---

La cible du 21 octobre montre une forme rouge corail sur un fond gris très clair. Une ellipse est couchée, et un anneau debout, en forme de pilule, la traverse. David Eguiluz dessine les deux avec html et body seulement, et avec une seule bordure et un seul rayon. Sur html, la bordure remplit toute la boîte et le rayon fait une ellipse. Sur body, la bordure est plus fine, et le rayon est bien trop large. Le navigateur le réduit, et l'ellipse devient une pilule.

Les **Couleurs pédagogiques** permettent de distinguer les deux boîtes.

{% include animations/2024-10-21.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html et body */
  * {                          /* body seulement */
    font: 38% a;               /* 6,08px, pour une bordure plus fine */
    margin: -83% 25            /* 70 × 199,2px */
  }
  background: #f0f0f0;         /* le canevas, et le trou de l'anneau */
  border: 5ch solid#e05947;    /* 40px sur html, 15px sur body */
  margin: 110 100;             /* html : 200 × 80px */
  border-radius: 1in / 50%     /* en largeur / en hauteur */
```

## Comment ça marche

### 1. La règle imbriquée doit gagner

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, donc body.

Les deux règles donnent une marge, et elles ont le même poids. C'est donc l'ordre qui décide. Ici, `margin:110 100` est écrit après la règle imbriquée. Avant Chrome 130, le navigateur remontait ces déclarations, et la règle imbriquée gagnait. [Depuis Chrome 130](https://web.dev/blog/css-nesting-cssnesteddeclarations), elles restent à leur place, et `110 100` gagne aussi sur body. La cible n'apparaît qu'avec la première lecture, c'est donc celle que j'explique ici. Toutes mes mesures ci-dessous sont faites avec la règle imbriquée déplacée à la fin du code.

### 2. Une boîte couchée, une boîte debout

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et html et body remplissent la hauteur qu'on leur laisse.

- html reçoit `110 100`. Il fait 400 − 2 × 100 = 200px de large, et 300 − 2 × 110 = 80px de haut.
- body part de l'intérieur de html, entre ses deux bordures de 40px : 120px de large, et 0px de haut. Il perd 25px de chaque côté : 70px. Une marge en % se compte sur la largeur, même en haut : 83 % de 120px font 99,6px. Elle est négative, body dépasse donc d'autant en haut et en bas : 199,2px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 100 à 300 | 110 à 190 | 200 × 80px |
| body | 165 à 235 | 50,4 à 249,6 | 70 × 199,2px |

Les deux boîtes ont leur centre en (200 ; 150).

### 3. Une bordure, deux épaisseurs

`ch` est la largeur d'un 0, il suit donc la police.

- html garde les 16px du navigateur. Dans mon Chrome, `5ch` fait 40px. La bordure du haut et celle du bas remplissent les 80px de la boîte. html est tout rouge.
- body reçoit 38 % de 16px, soit 6,08px. `5ch` y fait 15,2px, et mon Chrome dessine 15px. Il reste 70 − 2 × 15 = 40px de vide entre les deux côtés : body est un anneau.

`font` a aussi besoin d'un nom. Ici, c'est `a`, et aucune police n'a besoin d'exister sous ce nom. Avec `Times` à la place, aucun pixel ne change dans mon Chrome.

### 4. Sur html, le rayon tient

`1in/50%` donne deux rayons à chaque angle : un en largeur, un en hauteur. `1in` fait 96px. `50%` se compte sur la hauteur de la boîte : 40px sur html.

Deux angles se partagent le bord du haut. 2 × 96 = 192px, et html fait 200px de large. Tout tient. Entre les deux angles, il reste 8px de bord plat, de x = 196 à x = 204. body est peint par-dessus cette partie, personne ne la voit.

### 5. Sur body, il ne tient pas

Sur body, `50%` fait 99,6px. Deux rayons l'un au-dessus de l'autre prennent 199,2px, exactement la hauteur de la boîte. Mais `1in` fait toujours 96px. Deux de ces rayons côte à côte demandent 192px, et body ne fait que 70px de large.

Quand les rayons ne tiennent pas, le navigateur les réduit tous dans le même rapport, en largeur et en hauteur. Ici, c'est 70 / 192, soit 0,365 :

| | demandé | dessiné |
| --- | --- | --- |
| en largeur | 96px | 35px |
| en hauteur | 99,6px | 36,3px |

Les bouts sont maintenant presque des demi-cercles, et les côtés sont droits entre les deux. body est une pilule. Pour vérifier, j'ai écrit `35px/36.3px` pour body : 15 pixels changent, de 5 niveaux sur 255 au plus.

### 6. Le trou est un fond

html est plein, son rouge continue donc à l'intérieur de l'anneau. body le cache avec son propre `#f0f0f0`, peint par-dessus html. Avec un body transparent, l'ellipse apparaît dans le trou, et 3 200 pixels changent : 40 × 80px.

Le fond de html va à tout le canevas. C'est le gris clair tout autour.

### 7. Face à la cible

| | cible | mon rendu |
| --- | --- | --- |
| ellipse, sur y = 150 | x = 100 à 300 | pareil |
| anneau, sur y = 100 | x = 165 à 235 | pareil |
| anneau, sur x = 200 | y = 50 à 250 | pareil |
| trou, sur y = 150 | x = 180 à 220 | pareil |
| trou, sur x = 200 | y = 65 à 235 | pareil |

## Notes de golf

Mon Chrome n'affiche pas le code officiel comme la cible (voir à la fin). Je compare donc avec la version où la règle imbriquée est à la fin. Elle prend 114 caractères aussi. Chaque variante est affichée de la même façon, et sa longueur est celle qu'elle a dans l'ordre du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- Une bordure et un rayon dessinent deux formes. Sans le rayon (92 caractères), il y a deux rectangles, et 5 119 pixels changent.
- Avec `50%` seul (110 caractères), body fait 70 × 199,2px avec des rayons de 35 et 99,6px, qui tiennent. L'anneau est une haute ellipse, et 3 976 pixels changent.
- Avec `1in` seul (110 caractères), les rayons sont trop grands pour la hauteur de html, et se réduisent à 40px. html devient une pilule aussi, et 2 626 pixels changent.
- `1in` ne suit pas la police. Avec `6em` à la place (114 caractères aussi), il y a 96px sur html, mais seulement 36,5px sur body. Les rayons rétrécissent à peine, l'anneau est de nouveau une haute ellipse, et 3 333 pixels changent.
- `1in` prend deux caractères de moins que `100px`, qui change 847 pixels.
- C'est `5ch` qui fait les deux épaisseurs. Avec `40px` (115 caractères), body est plein et fait 80px de large, et 8 024 pixels changent. L'image est la même sans la police (104 caractères).
- `font` a besoin d'un nom. Avec `font:38%` (113 caractères), la déclaration est ignorée, et 8 024 pixels changent aussi. Avec `font-size:38%`, la même image prend 118 caractères.
- `-83%25` se passe d'espace, grâce au `%`. Avec `-100 25` (115 caractères), body fait 200px de haut, et 267 pixels changent. Avec `-82%`, 795 pixels changent, et avec `-84%`, 587.
- Sans la marge de body (100 caractères), il prend le `110 100` de html, et 21 205 pixels changent.
- Les règles sont imbriquées. Avec `*{` et `* *{` l'une après l'autre, la même image prend 116 caractères. Avec `body{` pour la seconde, elle en prend 117.
- Pas d'espace dans `38%a`, dans `-83%25` ni avant `#e05947`. Avec un seul des trois, la même image prend 115 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 120 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 123 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel dessine une grande arche, coupée par le bas du canevas, avec un petit bloc rouge contre son côté droit. 21 038 pixels diffèrent de la cible.

Cela vient de l'ordre des déclarations. `margin:110 100` est écrit après la règle imbriquée, et gagne sur body. body ne fait alors que 30 × 30px, et ses marges étirent html jusqu'à 330px de haut. Avec la règle imbriquée déplacée à la fin, `border-radius:1in/50%;*{font:38%a;margin:-83%25`, l'ellipse et l'anneau reviennent. Avec `!important` sur la marge de body, j'obtiens la même image.

824 pixels diffèrent alors de la cible. Ils sont tous sur les courbes, et les deux contours ne s'écartent jamais de plus de 1,2px. Les côtés droits sont identiques.

L'épaisseur de l'anneau dépend de la police. Avec `Arial` à la place de `a`, un 0 est plus large, l'anneau fait 16px d'épaisseur, et 535 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, même avec la règle imbriquée à la fin, les marges sans unité sont ignorées, et 47 981 pixels changent. Ajouter `px` ne suffit pas : body ne fait que 30px de haut, et 7 413 pixels changent. Il lui faut aussi un `height` de 169,2px, et l'image est alors la même. Le juge de CSS Battle donne 100 % au code officiel.
