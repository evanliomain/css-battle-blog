---
title: "--r ne contient rien, l'arche devient un disque : deux arches emboîtées en 147 caractères"
ref: 2025-04-15
permalink: /fr/2025/04/15/r-ne-contient-rien/
description: "Comment une bordure et un rayon avec une variable vide dessinent les deux arches emboîtées et le disque de la cible CSS Battle du 15 avril 2025."
target: /assets/targets/2025-04-15.png
target_url: https://cssbattle.dev/play/ahUYfqVBpTCVoxZRQnbe
colors: ["#4c3ab3", "#d86e9d"]
player: levito
chars: 147
score: 698.53
match: 100
code: |
  <h6><style>*{background:#4C3AB3;margin:30 100;border:4.2ex solid#E79D;*{*{--r:}margin:10 10-30}+*{border-bottom:0}border-radius:9in 9in var(--r,0 0
---

La cible du 15 avril montre deux arches roses emboîtées sur un fond violet-bleu. De chaque côté, une petite bande relie leurs pieds. Un disque rose occupe l'ouverture de l'arche intérieure. Veit Lehmann la dessine avec trois boîtes emboîtées, html, body et un h6 vide, qui partagent la même bordure et le même `border-radius`. Sur h6, une variable vide enlève la fin de ce rayon, et l'arche devient un disque.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2025-04-15.html lang=page.lang %}

## Le code, aéré

```css
<h6>                        /* une boîte vide dans body */
<style>
* {                         /* html, body et h6 */
  background: #4C3AB3;
  margin: 30 100;           /* html */
  border: 4.2ex solid#E79D; /* 30px, mais 20px sur h6 */
  * {                       /* body et h6 */
    * { --r: }              /* h6 : une variable qui ne contient rien */
    margin: 10 10 -30
  }
  + * {                     /* body, qui suit head */
    border-bottom: 0
  }
  border-radius:
    9in 9in var(--r, 0 0    /* rond en haut ; h6 : rond partout */
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans h6. head et style ne sont pas affichés, il reste donc trois boîtes, et h6 est vide.

Les règles sont imbriquées, et chaque `*` dans un autre descend d'un niveau :

- `*` vise tous les éléments : fond, marge, bordure et rayon ;
- `* *` laisse html de côté : body et h6 reçoivent la marge `10 10-30`, qui remplace `30 100` ;
- `* * *` laisse aussi body de côté : seul h6 reçoit `--r:` (et style, qui n'est pas affiché) ;
- `+*` veut dire `* + *`, un élément juste après un autre. body suit head, et c'est le seul.

Tous ces sélecteurs ont le même poids, zéro. Quand deux règles donnent la même propriété, c'est la dernière qui gagne.

Dans mon Chrome, les boîtes sont ici :

| | x | y | taille | bordure |
| --- | --- | --- | --- | --- |
| html | 100 à 300 | 30 à 270 | 200 × 240px | 30px |
| body | 140 à 260 | 70 à 270 | 120 × 200px | 30px, aucune en bas |
| h6 | 180 à 220 | 110 à 150 | 40 × 40px | 20px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges, et body remplit l'intérieur de html. Cet intérieur fait 180px de haut. Avec une marge de 10px en haut et de -30px en bas, body fait 180 − 10 + 30 = 200px de haut : il descend par-dessus la bordure du bas de html.

### 2. Un seul 4.2ex pour deux largeurs

`ex` est la hauteur d'un x minuscule, il dépend donc de la police. html et body ont une police de 16px. Un h6 en a une plus petite par défaut, 10,72px ici, et elle est en gras. Dans mon Chrome, `4.2ex` fait 30,14px sur html et body, et 20,72px sur h6. Une bordure est arrondie au pixel entier inférieur : 30px et 20px.

h6 n'a pas de hauteur. En largeur, body lui laisse 60 − 2 × 10 = 40px, juste assez pour ses deux bordures de côté. h6 n'est donc que de la bordure : un carré plein de 40 × 40px.

### 3. Un rayon qui s'adapte

`9in` fait 864px. Deux coins de 864px ne tiennent pas sur un côté, le navigateur réduit donc tous les rayons de la boîte par le même facteur, jusqu'à ce qu'ils tiennent. Chacun devient la moitié de la largeur : 100px sur html, 60px sur body, 20px sur h6.

Le bord intérieur d'une bordure a le rayon du bord extérieur moins l'épaisseur : 70px sur html, 30px sur body. Tous ces cercles ont le même centre, (200 ; 130), ce qui laisse un écart régulier de 10px entre les arches, et entre l'arche intérieure et le disque.

### 4. Une variable qui ne contient rien

Le rayon finit par `var(--r,0 0`. La parenthèse n'est jamais fermée, mais la fin du code la ferme.

- Sur html et body, `--r` n'existe pas. `var()` prend sa valeur de repli, et le rayon est `9in 9in 0 0` : rond en haut, à angles droits en bas.
- Sur h6, `--r:` est une vraie variable, dont la valeur est vide. `var()` ne donne rien, et pas la valeur de repli. Le rayon est `9in 9in`. Avec deux valeurs, la première est pour les coins en haut à gauche et en bas à droite, la deuxième pour les deux autres. Les quatre sont ronds, et le carré devient un disque.

### 5. Comment l'arche intérieure s'ouvre

`border-bottom:0` vient après `border` dans le code, c'est donc lui qui gagne sur body. Les bordures de côté de body descendent alors jusqu'à y = 270, avec seulement le fond de body entre elles.

Ce fond est opaque. Il couvre la bordure du bas de html, de x = 140 à x = 260. Entre les deux arches, il ne reste de cette bordure que la partie hors de body : 10px de chaque côté, de y = 240 à y = 270. Ce sont les bandes qui relient les pieds. Si j'enlève le fond de body, la bordure du bas de html traverse l'ouverture.

### 6. Un rose translucide

`#E79D` a quatre chiffres. Le dernier est l'opacité : `DD` en entier, soit 221 sur 255, ou 86,7 %. Sur `#4C3AB3`, mon Chrome peint `#d86e9d` ou `#d86f9c`, selon l'endroit. La cible est en `#d96e9f`.

Avec une bordure translucide, deux couches superposées se verraient. Ici, cela n'arrive jamais : le fond d'une boîte passe aussi sous sa propre bordure. Les jambes de body sont posées sur la bordure du bas de html, mais le fond de body est entre les deux. Sans lui, le rose devient `#eb7699` à cet endroit.

Sur la cible, je mesure :

| | x | y | rayon, dehors et dedans |
| --- | --- | --- | --- |
| arche extérieure | 100 à 300 | 30 à 270 | 100 et 70px |
| arche intérieure | 140 à 260 | 70 à 270 | 60 et 30px |
| disque | 180 à 220 | 110 à 150 | 20px |

## Notes de golf

Ci-dessous, un pixel compte comme changé quand il diffère de plus de 8 sur un canal, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change du tout.

- `*{--r:}` fait le disque en 7 caractères. Sans lui (140 caractères), h6 reçoit aussi la valeur de repli, ses coins du bas sont à angle droit, et 201 pixels changent.
- Avec un deuxième rayon à la place de la variable, la même image prend 152 caractères : `border-radius:9in 9in 0 0` passe avant les règles imbriquées, et `border-radius:9in` va dans la plus profonde. Dans une règle pour `h6` à la fin, elle en prend 153.
- Les deux-points de `--r:` sont nécessaires. Sans eux (146 caractères), il n'y a pas de variable, et les mêmes 201 pixels changent.
- La valeur de repli a besoin de ses deux zéros. Avec `var(--r,0` (145 caractères), le zéro n'est que pour le coin en bas à droite. Celui en bas à gauche est rond sur html et body, et 3 024 pixels changent.
- `+*{border-bottom:0}` vise body sans écrire son nom. Dans une règle pour `body` à la fin, la même image prend 150 caractères. Sans cette règle (128 caractères), l'arche intérieure est fermée en bas, et 1 800 pixels changent.
- Le `-30` fait descendre body par-dessus la bordure de html. Avec `margin:10` (141 caractères), body s'arrête à y = 230 et l'arche de html est fermée : 2 400 pixels changent.
- `<h6>` est là pour sa petite police. Avec `<p>` (146 caractères), la bordure y fait 30px aussi, le disque fait 60px de large, et 1 558 pixels changent.
- `4.2ex` donne 30px et 20px d'un coup. Avec `30px`, h6 a besoin de son propre `border-width:20`, et la même image prend 162 caractères. `2em` (145 caractères) donne 32px et 21px, et 4 413 pixels changent.
- `9in` est un grand rayon en trois caractères. `1in` ne suffit pas pour html, qui a besoin de 100px : le haut de la grande arche a une partie plate, et 1 012 pixels changent. Avec deux fois `100px`, la même image prend 151 caractères.
- `#E79D` prend un caractère de plus qu'une couleur à trois chiffres, mais il arrive à 3 niveaux au plus de la cible sur chaque canal. La couleur à trois chiffres la plus proche, `#D69`, est à 8 niveaux dans le vert. La couleur exacte, `#D96E9F`, prend deux caractères de plus : 149.
- Les règles sont imbriquées. Côte à côte, `*{`, `* *{`, `* * *{` et `*+*{`, la même image prend 155 caractères.
- Le rayon est écrit en dernier, son `var(` reste donc ouvert. Avec le rayon en premier, la même image prend 148 caractères.
- Pas d'espace avant `-30`, ni avant `#E79D`. Chacun ferait passer le code à 148 caractères.
- En mode quirks, les marges n'ont pas besoin d'unité. Avec `px`, la même image prend 158 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 157 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bords droits sont identiques à la cible. Les couleurs des aplats sont à 3 niveaux au plus. Si je donne à chaque pixel la plus proche des deux couleurs, 218 pixels diffèrent. Ils sont tous sur les courbes, à moins de 0,4px d'un cercle.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 51 290 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, les arches s'arrêtent à y = 150, et 15 848 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
