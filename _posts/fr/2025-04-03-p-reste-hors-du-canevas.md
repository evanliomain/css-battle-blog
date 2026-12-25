---
title: "p reste hors du canevas : un bloc, une encoche et une barre en 123 caractères"
ref: 2025-04-03
permalink: /fr/2025/04/03/p-reste-hors-du-canevas/
description: "Comment html, body et un p vide, avec la même ombre portée vers la gauche, dessinent le bloc à encoche et la barre de la cible CSS Battle du 3 avril 2025."
target: /assets/targets/2025-04-03.png
target_url: https://cssbattle.dev/play/bhYmbRSWTKErNUPeKDrb
colors: ["#f5e3b5", "#469dba"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 123
score: 723.86
match: 100
code: |
  <p><style>&{margin:90 280}*{padding:20 180;background:#F5E3B5;box-shadow:-10em 0#469DBA;+*{margin:0-220}*{border-radius:9cm
---

La cible du 3 avril montre un bloc bleu sur un fond crème, avec une bosse ronde sur le côté gauche. Sur le côté droit, une encoche ronde contient le bout d'une barre fine, qui va jusqu'au bord du canevas. James Whitehead utilise trois boîtes, html, body et p, toutes avec la même ombre, 160px à gauche. Tout ce qui est bleu est une ombre. La boîte de p est entièrement hors du canevas : on ne voit que son ombre, et c'est la barre.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres, et la **Vue large** montre où sont les boîtes.

{% include animations/2025-04-03.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide : ce sera la barre */
<style>
& { margin: 90 280 }            /* html : commence à x = 280 */
* {                             /* html, body et p */
  padding: 20 180;              /* fait la taille des boîtes */
  background: #F5E3B5;          /* le canevas, et l'anneau de l'encoche */
  box-shadow: -10em 0#469DBA;   /* une copie bleue, 160px à gauche */
  + * { margin: 0-220 }         /* body : 440px de large */
  * { border-radius: 9cm        /* body et p, pas html */
```

## Comment ça marche

### 1. Trois boîtes, une règle pour toutes

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p. `*` leur donne le même padding, le même fond et la même ombre. Le reste ne va qu'à certaines :

- `&`, en dehors de toute autre règle, vise html ;
- `+*` vise un élément qui vient juste après un autre. Ici, c'est seulement body, après head ;
- le `*` imbriqué vise ce qui est dans un autre élément : body et p, mais pas html.

### 2. Le padding fait les boîtes

Les marges de html prennent 2 × 280 = 560px, plus que les 400px du canevas. Il ne reste aucune largeur pour son contenu. Son padding, lui, reste : 2 × 180 = 360px. html fait donc 360px de large, et commence à x = 280.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 90 = 120px.

body est à l'intérieur du padding de html, à x = 280 + 180 = 460, dans un espace de 0px de large. Ses marges sont négatives, elles l'élargissent donc : 0 + 2 × 220 = 440px. Il commence à x = 460 − 220 = 240. Il remplit aussi la hauteur que html lui laisse : 120 − 2 × 20 = 80px.

p est à l'intérieur du padding de body, à x = 240 + 180 = 420, où il reste 440 − 360 = 80px. Son padding est plus large que ça, p fait donc 360px de large lui aussi. Il est vide : sa hauteur, c'est son padding, 2 × 20 = 40px. Il garde les marges par défaut d'un p, 16px en haut et en bas, mais en mode quirks elles ne prennent pas de place ici.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 280 à 640 | 90 à 210 | 360 × 120px |
| body | 240 à 680 | 110 à 190 | 440 × 80px |
| p | 420 à 780 | 130 à 170 | 360 × 40px |

Chaque boîte est plus petite que celle qui l'entoure, de 20px en haut et en bas. Le canevas s'arrête à x = 400, p est donc hors du canevas.

### 3. Une ombre, trois formes

`-10em 0` fait une copie nette de la boîte, 10 × 16 = 160px à gauche. Une ombre n'est jamais peinte sous sa propre boîte.

- html : l'ombre commence à x = 120, et s'arrête à x = 280, là où html commence. C'est le bloc, de 160 × 120px.
- body : l'ombre commence à x = 80, et s'arrête à body. Elle dépasse du bloc de 40px : c'est la bosse.
- p : l'ombre commence à x = 260, et continue jusqu'à p, après le bord du canevas. C'est la barre.

L'ombre de body couvre aussi le milieu du bloc. Avec une couleur par ombre, il ne reste de celle de html que deux bandes de 160 × 20px, en haut et en bas.

### 4. Le fond de body fait l'encoche

Le fond de html va à tout le canevas. body est peint après l'ombre de html, avec son propre fond crème. Il cache le bloc à partir de x = 240 : c'est l'encoche. Vient ensuite l'ombre de p, 20px plus à droite, et plus petite de 20px en haut et en bas. Il reste un anneau crème de 20px d'épaisseur autour du bout de la barre.

Avec un body transparent, l'encoche disparaît, et 1 985 pixels changent.

### 5. Rond pour body et p, carré pour html

`9cm` fait 340px, bien plus que ce que les boîtes peuvent prendre. Le navigateur réduit le rayon jusqu'à ce que deux coins tiennent dans la hauteur : 40px pour body, 20px pour p. Leurs bouts à gauche et à droite deviennent des demi-cercles, et les ombres suivent. html n'est dans aucun autre élément : ses coins restent carrés, et ceux du bloc aussi.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bloc | 120 à 280 | 90 à 210 |
| bosse | 80 à 120 | 110 à 190 |
| encoche | 240 à 280 | 110 à 190 |
| barre | 260 à 400 | 130 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule balise `<p>` fait la barre. Sans elle (120 caractères), la barre disparaît, et 5 459 pixels changent.
- `+*{` prend deux caractères de moins que `body{`. Avec `body{`, la même image prend 125 caractères.
- Les marges de html ont besoin de leur propre règle. Écrites dans `*` (121 caractères), elles vont aussi à p, html et body gagnent 180px de haut, et 25 459 pixels changent.
- Celles de body aussi. Avec `*{margin:0-220;border-radius:9cm` pour body et p (120 caractères), p commence à x = 200 et son ombre à x = 40 : la barre passe de l'autre côté du bloc, et 8 573 pixels changent.
- Avec `margin:0` sur body (119 caractères), body commence à x = 460 : la bosse et l'encoche s'en vont, l'ombre de body fait une barre plus épaisse à partir de x = 300, et 8 872 pixels changent.
- Les 180px du padding poussent body et p vers la droite. Avec `padding:20` (119 caractères), html ne fait que 40px de large, body commence à x = 80 et p à x = 100, et 29 387 pixels changent.
- Le fond est sur les trois boîtes. Sur html seul (123 caractères aussi), le canevas reste crème, mais body ne cache plus le bloc, et 1 985 pixels changent.
- `9cm` prend un caractère de moins que `40px`, la moitié de la hauteur de body. Avec `40px`, la même image prend 124 caractères.
- Sans le rayon (103 caractères), tous les coins sont carrés, et 1 756 pixels changent.
- `-10em` prend un caractère de moins que `-160px`. Avec `-160px`, la même image prend 124 caractères.
- Les règles sont imbriquées. Avec les deux règles intérieures écrites après la première, `*+*{` et `* *{`, la même image prend 126 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 133 caractères.
- Il n'y a pas d'espace avant le `#`, ni avant `-220`. Avec ces deux espaces, la même image prend 125 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 368 pixels diffèrent de la cible. Ils sont tous sur les bords des trois demi-cercles, à moins de 1px de la courbe. Les bords rectilignes sont identiques. Avec `40px` à la place de `9cm`, les mêmes 368 pixels diffèrent.

Les boîtes dépassent à droite de la fenêtre, la page peut donc défiler sur le côté. Mon rendu cache les barres de défilement. Avec des barres de 15px, les formes ne bougent pas : seules changent les deux bandes sous ces barres.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, il ne reste plus de bleu, et 24 799 pixels changent. Ajouter `px` ne suffit pas : les marges de p reprennent de la place, html fait 152px de haut, la barre descend de 16px, et 12 333 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
