---
title: "html a aussi un anneau, mais body le cache : un demi-anneau bicolore en 98 caractères"
ref: 2025-04-18
permalink: /fr/2025/04/18/html-a-aussi-un-anneau/
description: "Comment un seul dégradé radial, peint sur html et sur body, dessine le demi-anneau bicolore de la cible CSS Battle du 18 avril 2025."
target: /assets/targets/2025-04-18.png
target_url: https://cssbattle.dev/play/cW8fJAE6DkiTlq3Htkfi
colors: ["#2d3464", "#d9d9d9", "#646dab"]
player: 4rpbhNoSsrP1mSPLFW6nZi6fVTO2
chars: 98
score: 757.19
match: 100
code: |
  <style>*{background:radial-gradient(1q at 4in,#2D3464 5ch,#D9D9D9 0 60px,#646DAB 0+5em,#2D3464)2in
---

La cible du 18 avril montre la moitié gauche d'un anneau sur un fond bleu nuit. On dirait une lettre C. Sa bande extérieure est bleu-violet, sa bande intérieure gris clair, et une ligne verticale le coupe au centre du canevas. Maxim Voloshin le dessine avec un seul dégradé, dont le centre est sur le bord droit de body. Un décalage d'une demi-largeur amène ensuite le demi-anneau au milieu. html reçoit le même dégradé, mais son anneau tombe ailleurs, et body le cache.

Les **Couleurs pédagogiques** permettent de distinguer html de body, et la **Vue large** montre les carreaux qui dépassent du canevas.

{% include animations/2025-04-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                        /* html et body */
  background:
    radial-gradient(
      1q at 4in,           /* un cercle minuscule, centré à x = 384px */
      #2D3464 5ch,         /* bleu nuit jusqu'à 40px dans mon Chrome */
      #D9D9D9 0 60px,      /* gris clair jusqu'à 60px */
      #646DAB 0+5em,       /* bleu-violet jusqu'à 80px */
      #2D3464              /* bleu nuit partout ailleurs */
    )
    2in                    /* le carreau glisse de 192px vers la droite */
```

## Comment ça marche

### 1. Deux boîtes, le même fond

Le navigateur ajoute html, head et body. `*` les vise tous, et `<style>` aussi, mais head et style ne sont pas affichés. Il reste deux boîtes :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 8 à 392 | 8 à 292 | 384 × 284px |

body a sa marge par défaut de 8px de chaque côté. Il est vide, mais la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre.

Le fond de html va à tout le canevas. Celui de body est peint par-dessus, dans sa propre boîte. Sa dernière couleur est opaque, rien de html ne se voit donc à travers.

### 2. Des cercles nets

`1q` est la taille du dégradé. Avec une seule longueur, la forme est un cercle, ici de 0,945px de rayon. Les couleurs ne s'arrêtent pas là : leurs positions peuvent aller plus loin.

- `#2D3464 5ch` : bleu nuit du centre jusqu'à 40px. `5ch` fait cinq fois la largeur d'un 0, et un 0 fait 8px de large dans mon Chrome.
- `#D9D9D9 0 60px` : gris de 0 à 60px. Mais une position ne peut pas être plus petite que la précédente, ce 0 est donc remonté à 40px. La couleur change d'un coup, sans fondu.
- `#646DAB 0+5em` : un `+` peut commencer un nombre, le navigateur lit donc deux valeurs, `0` et `+5em`. Le 0 est remonté à 60px, et `5em` fait 80px.
- `#2D3464` n'a pas de position. La dernière couleur va à 100 %, c'est-à-dire au rayon de 0,945px. C'est moins que 80px, elle est donc remontée à 80px elle aussi.

Voilà pourquoi le cercle est si petit : le dernier bord est net sans écrire de position.

### 3. Le centre sur le bord droit de body

`4in` fait 384px. C'est exactement la largeur de body : 400 − 2 × 8. Sans deuxième valeur, le centre est au milieu de la hauteur, à 8 + 142 = 150px.

Le dégradé remplit un carreau de la taille de la boîte. Le centre est sur le bord droit du carreau, seule la moitié gauche de l'anneau est donc peinte. La moitié droite serait dehors, et le carreau la coupe.

### 4. Une demi-largeur vers la droite

Le `2in` après le dégradé est la position du fond : le carreau glisse de 192px vers la droite, la moitié de la largeur de body. Le fond se répète, une autre copie du carreau entre donc par la gauche. Dans body :

- la copie de gauche s'arrête à 8 + 192 = 200px, et le demi-anneau est à son bout ;
- le carreau suivant commence là. Son demi-anneau à lui est à x = 584, loin du canevas.

La coupe est la limite entre les deux carreaux. Elle tombe au centre du canevas grâce à la marge de body : l'anneau est à 192px du bord de body, et body commence à 8px du bord du canevas.

Sur la cible, je mesure :

| | x | y | rayon |
| --- | --- | --- | --- |
| bande bleu-violet | 120 à 200 | 70 à 230 | 60 à 80px |
| bande grise | 140 à 200 | 90 à 210 | 40 à 60px |

### 5. L'anneau que personne ne voit

html fait 400px de large, son carreau aussi. Le centre, à 384px, est à 16px du bord droit du carreau. Avec le décalage, le carreau de gauche s'arrête à x = 192, et le centre de l'anneau est à x = 176. Cet anneau va de x = 96 à x = 192 : un peu plus d'une moitié, et pas au bon endroit.

body le couvre en entier. Avec un body transparent, cet anneau apparaît, et 8 884 pixels changent. Autour de body, un cadre de 8px de html reste visible, mais il est bleu nuit, comme les bords de body.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `*` est là pour body. Avec `&` (98 caractères aussi), seul html a le fond : l'anneau va de x = 96 à x = 192, et 8 884 pixels changent.
- `body` à la place de `*` (101 caractères) donne cette même mauvaise image. html n'a plus de fond, celui de body va donc au canevas, avec la taille de html.
- La marge de body fait partie du dessin. Avec `margin:0;` en plus (107 caractères), body est aussi grand que html, et les mêmes 8 884 pixels changent.
- `4in` donne la largeur de body en trois caractères. Avec `384px` (100 caractères) ou `100%` (99 caractères), c'est la même image.
- `2in` prend deux caractères de moins que `192px`, qui donne la même image en 100 caractères.
- `50%` est aussi long que `2in`, mais ne décale rien : un carreau de la taille de sa boîte n'a plus de place pour bouger. L'anneau reste sur le bord droit de body, comme sans position (94 caractères), et 15 738 pixels changent.
- `1q` donne à la fois un cercle et un rayon minuscule. Sans lui (95 caractères), le dégradé est une grande ellipse dont la dernière couleur arrive en fondu, et 117 846 pixels changent. Avec `circle`, la dernière couleur a besoin d'un `0`, et la même image prend 104 caractères.
- `1q` prend un caractère de moins que `1px`, `5ch` un de moins que `40px`, et `5em` un de moins que `80px`. Chacune de ces trois valeurs donne la même image en 99 caractères.
- Les deux zéros évitent de répéter la position qui précède. Avec `5ch` et `60px` à leur place, la même image prend 103 caractères. Sans eux (94 caractères), les couleurs se fondent, et 7 521 pixels changent.
- Le `+` de `0+5em` prend la place d'un espace : `0 5em` donne la même image, en 98 caractères aussi. Mais il faut l'un des deux. `05em` (97 caractères) est une seule valeur, le gris passe alors en fondu au bleu-violet, et 4 384 pixels changent.
- La dernière couleur n'a pas de position. Avec `5em` écrit après elle, la même image prend 102 caractères. Sans cette couleur (90 caractères), le bleu-violet remplit le canevas, et 109 946 pixels changent.
- Pas d'espace après la parenthèse. Avec un espace avant `2in`, la même image prend 99 caractères. Avec `2in` placé avant le dégradé, l'espace est obligatoire, mais la dernière parenthèse peut partir : 98 caractères à nouveau.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 107 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son fond est surtout `#2d3363`, et pas `#2d3464`. Pour comparer, je donne à chaque pixel la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), 136 pixels diffèrent alors de la cible. Ils sont tous sur les courbes, à moins de 0,5px des trois cercles. La coupe verticale est identique.

La page ne doit pas avoir de doctype. Avec un doctype, body n'a pas de hauteur et html ne fait que 8px de haut. Son fond se répète tous les 8px et dessine deux bandes verticales, et 18 496 pixels changent. Ajouter `height:100%` ne suffit pas : body fait alors 300px de haut, le demi-anneau est 8px trop bas, et 2 880 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
