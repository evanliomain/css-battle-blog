---
title: "Trop grand sur html, juste bien sur body : un sablier entre deux barres en 128 caractères"
ref: 2025-04-20
permalink: /fr/2025/04/20/trop-grand-sur-html-juste-bien-sur-body/
description: "Comment un seul dégradé rond et un seul contour, mesurés en em sur html et body, dessinent le sablier et les deux barres de la cible CSS Battle du 20 avril 2025."
target: /assets/targets/2025-04-20.png
target_url: https://cssbattle.dev/play/WNUoMqFYYJGsQsFHKEUg
colors: ["#de9473", "#2b2a4a"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <style>*{margin:40 120;background:radial-gradient(9em,#DE9473 235%,#2B2A4A)0 42q;outline:solid 8em#2B2A4A;*{margin:70 0;font:4q'
---

La cible du 20 avril montre trois formes saumon sur un fond bleu nuit, l'une sous l'autre. Les trois ont la même largeur : une barre, un sablier aux côtés courbes, et une autre barre. Ilya Streltsyn donne à html et à body le même dégradé rond et le même contour, tous deux mesurés en em. body a une police minuscule. Sur html, le disque est si grand qu'il remplit tout. Sur body, il est assez petit pour creuser le sablier.

Les **Couleurs pédagogiques** permettent de distinguer les fonds et les contours, et la **Vue large** montre jusqu'où va le contour de html.

{% include animations/2025-04-20.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 40 120;               /* html : 160 × 220px */
  background:
    radial-gradient(
      9em,                      /* 144px sur html, 34px sur body */
      #DE9473 235%,             /* saumon jusqu'à 338px, ou 80px */
      #2B2A4A                   /* puis sombre, d'un coup */
    )
    0 42q;                      /* la tuile, 39,7px plus bas */
  outline: solid 8em#2B2A4A;    /* 128px sur html, 30px sur body */
  * {                           /* body */
    margin: 70 0;               /* 160 × 80px */
    /* une police de 3,78px, et un nom qui ne finit jamais */
    font: 4q'
```

## Comment ça marche

### 1. Deux boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, et aucun des deux n'est affiché. Il reste deux boîtes : html et body.

- Le premier `*` vise tous les éléments.
- Le second, à l'intérieur, vise les éléments qui sont dans un autre élément. Il vise body, mais pas html.

body reçoit les deux règles. Celle de l'intérieur vient en dernier, c'est donc sa marge qui gagne. Le fond et le contour restent les mêmes.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est en pixels. html remplit la hauteur de la fenêtre, moins ses marges, et body remplit html de la même façon.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 120 à 280 | 40 à 260 | 160 × 220px |
| body | 120 à 280 | 110 à 190 | 160 × 80px |

### 2. Une police pour tout rétrécir

`font` demande une taille et un nom de police. Ici, le nom est un guillemet simple qui n'est jamais fermé. À la fin du code, le navigateur le ferme tout seul, et le nom est un texte vide. Cela suffit pour que la déclaration compte.

1q fait un quart de millimètre, soit 0,945px. La police de body fait donc 3,78px. html garde la taille par défaut, 16px. Un em vaut la taille de police de l'élément, les mêmes valeurs donnent donc deux séries de longueurs :

| | html | body |
| --- | --- | --- |
| 1em | 16px | 3,78px |
| `9em`, rayon du dégradé | 144px | 34px |
| `235%` de ce rayon | 338,4px | 79,9px |
| `8em`, contour | 128px | 30px |

8 × 3,78 donne 30,2px, mais Chrome garde un nombre entier de pixels pour l'épaisseur du contour : 30px.

### 3. Un disque au bord net

Le saumon a sa position à 235 % du rayon. La couleur sombre n'en a pas : comme elle est la dernière, elle est à 100 %. C'est avant 235 %, et une couleur ne peut pas passer avant la précédente. La couleur sombre recule donc à 235 % elle aussi. Les deux couleurs changent au même endroit, et le bord est net.

- Sur html, le disque a un rayon de 338,4px. La tuile fait 160 × 220px, et ses coins ne sont qu'à 136px de son centre. La couleur sombre n'apparaît jamais, et html est tout saumon.
- Sur body, le disque a un rayon de 79,9px, presque la moitié de la largeur de la boîte. Il touche les côtés gauche et droit, et il est trop haut pour les 80px de la boîte.

### 4. Une demi-tuile plus bas

Un dégradé sans taille remplit la boîte, la tuile de body fait donc 160 × 80px. `0 42q` la descend de 39,7px, soit la moitié de sa hauteur. Le fond se répète, une copie de la tuile remplit donc la place libre en haut.

| | partie visible, y | centre du disque |
| --- | --- | --- |
| copie | 110 à 149,7 | (200 ; 109,7) |
| tuile | 149,7 à 190 | (200 ; 189,7) |

En haut, on voit la moitié basse d'un disque. Elle fait 160px de large à y = 110, et se resserre vers le bas. En bas, on voit la moitié haute d'un autre disque, qui s'élargit à nouveau. Elles se rejoignent au milieu de body, à 40px des deux centres. À cet endroit, la forme fait environ 138px de large : les deux pointes sont près de x = 131 et de x = 269.

La tuile de html descend des mêmes 39,7px. Elle est unie, donc rien ne change.

### 5. Deux contours, deux rôles

Le fond de html va à tout le canevas. Sans contour, tout serait saumon autour du sablier.

- Le contour de html fait 128px d'épaisseur. Il va de x = -8 à x = 408, et de y = -88 à y = 388. Il couvre le canevas tout autour de html.
- Le contour de body fait 30px d'épaisseur. Il couvre html de y = 80 à y = 110, et de y = 190 à y = 220. Ce sont les deux bandes sombres. Sur les côtés, il tombe sur le contour de html, de la même couleur.

De html, il reste deux barres : de y = 40 à y = 80, et de y = 220 à y = 260. Le sablier est le fond de body.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barre du haut | 120 à 280 | 40 à 80 | 160 × 40px |
| sablier | 120 à 280 | 110 à 190 | 160 × 80px |
| barre du bas | 120 à 280 | 220 à 260 | 160 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le guillemet simple est le nom de police le plus court. Avec une lettre à la place, `font:4q a`, la même image prend 129 caractères. Avec `font-size:4q`, elle en prend 132.
- Sans le guillemet (127 caractères), la déclaration n'est pas valide, et body reste à 16px. Son contour fait 128px et couvre les deux barres, son disque couvre toute la boîte, et 13 386 pixels changent. Il ne reste qu'un rectangle.
- Un seul contour joue deux rôles, grâce aux em. Avec `128px` à la place de `8em` (130 caractères), les deux barres disparaissent, et 12 800 pixels changent. Avec `30px` (129 caractères), il reste un cadre saumon autour de l'image, et 58 400 pixels changent.
- Il faut aussi le contour sur html. Déplacé dans la règle intérieure (128 caractères aussi), il laisse le canevas saumon, et 76 400 pixels changent.
- `9em` et `235%` donnent une longueur de 21,15em. Écrite ainsi, `1q,#DE9473 21.15em`, la même image prend 130 caractères.
- Le disque a besoin des em lui aussi. Avec `1q,#DE9473 5pc` (126 caractères), son rayon fait 80px sur les deux boîtes. Les barres sont alors coupées par des courbes, et 7 600 pixels changent.
- La dernière couleur n'a pas de position. Avec un `0` derrière, la même image prend 130 caractères. Sans position sur le saumon non plus (123 caractères), le disque est flou, et 25 058 pixels changent.
- `42q` prend un caractère de moins que `40px`. Avec `0 40px` (129 caractères), 44 pixels changent, tous sur les courbes.
- Sans `0 42q` (123 caractères), un seul disque est au milieu de body. La forme est large au milieu et étroite aux deux bouts, comme un tonneau, et 876 pixels changent.
- Les deux règles sont imbriquées. Côte à côte, avec `* *{`, la même image prend 130 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 134 caractères.
- Pas d'espace après la `)` du dégradé, ni avant le `#` du contour. Avec l'un des deux, la même image prend 129 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 139 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son saumon est surtout `#de9373`, et pas `#de9473`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 38 pixels diffèrent alors de la cible. Ils sont tous sur les courbes du sablier, à moins de 1px des deux cercles. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 61 544 pixels changent. Ajouter `px` ne suffit pas : body est vide, il ne remplit plus la hauteur, et 36 418 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
