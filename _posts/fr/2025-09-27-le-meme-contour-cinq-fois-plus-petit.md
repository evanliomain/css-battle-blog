---
title: "Le même contour, cinq fois plus petit : une forme en pixels en 118 caractères"
ref: 2025-09-27
permalink: /fr/2025/09/27/le-meme-contour-cinq-fois-plus-petit/
description: "Comment un seul contour en tirets, plein autour de html et troué autour de body, laisse voir la forme en pixels de la cible CSS Battle du 27 septembre 2025."
target: /assets/targets/2025-09-27.png
target_url: https://cssbattle.dev/play/GyItQV5v1RXiLURkpd75
colors: ["#eddf5a", "#e8625f", "#333333"]
player: jrojko
chars: 118
score: 729.91
match: 100
code: |
  <style>*{margin:50 70;outline:dashed 50vw#EDDF5A;*{margin:200-50;zoom:.2;background:linear-gradient(#E8625F 50%,#333 0
---

La cible du 27 septembre montre une forme en blocs de pixels sur un fond jaune. Elle est rouge corail en haut et gris très foncé en bas. Deux blocs dépassent en haut, et deux en bas. Juraj Rojko ne dessine pas la forme elle-même : sa solution recouvre de jaune un fond à deux couleurs. html et body reçoivent le même contour en tirets, et un zoom rend le second cinq fois plus petit. Le premier laisse une fenêtre ouverte, le second laisse quatre trous.

Les **Couleurs pédagogiques** permettent de distinguer les deux contours, et la **Vue large** montre jusqu'où va celui de html.

{% include animations/2025-09-27.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et aussi body */
  margin: 50 70;                /* html : 260 × 200px */
  outline: dashed 50vw#EDDF5A;  /* 200px d'épaisseur */
  * {                           /* body */
    margin: 200-50;             /* deux valeurs : 200 et -50 */
    zoom: .2;                   /* marges et contour divisés par cinq */
    background: linear-gradient(#E8625F 50%, #333 0  /* va au canevas */
```

## Comment ça marche

### 1. Deux boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, qui n'est pas affiché. Il reste deux boîtes, html et body.

`*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans un autre élément, donc body ici. Ses marges remplacent les premières, et il garde le contour.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 70 à 330 | 50 à 250 | 260 × 200px |
| body | 60 à 340 | 90 à 210 | 280 × 120px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 50 = 200px. body remplit la hauteur de html de la même façon.

### 2. Le dégradé va au canevas

body a un fond et html n'en a pas. Dans ce cas, le navigateur peint le fond de body sur tout le canevas, et lui donne la taille de la boîte de html. Une copie du dégradé fait 260 × 200px et commence à x = 70, y = 50. La couleur change à 50 %, donc à y = 50 + 100 = 150.

Les copies se répètent tout autour. Sans les contours, le canevas montre du gris foncé de 0 à 50, du corail de 50 à 150, du gris foncé de 150 à 250 et encore du corail de 250 à 300. Le zoom de body n'y change rien : la taille vient de html.

### 3. Le contour de html est plein

`50vw` fait la moitié des 400px du canevas : 200px. Dans mon Chrome, les tirets de ce contour sont deux fois plus longs que son épaisseur, donc 400px ici. Le plus long côté du contour fait 260 + 2 × 200 = 660px, coins compris. Il n'y a pas la place pour deux tirets, et Chrome dessine le côté sans aucun trou. J'ai essayé d'autres largeurs de boîte : un côté de 800px est encore plein, un côté de 801px a un trou.

html a donc un cadre jaune plein, plus grand que le canevas. Il ne reste d'ouvert qu'une fenêtre de la taille de html, 260 × 200px.

### 4. Le zoom réduit la version de body

`zoom:.2` s'applique aux longueurs de body :

- les marges passent de 200 et -50 à 40px et -10px ;
- le contour passe de 200px à 40px.

body fait 260 + 2 × 10 = 280px de large et 200 − 2 × 40 = 120px de haut.

### 5. Le contour de body a des trous

Autour de body, le côté haut du contour fait 280 + 2 × 40 = 360px de long. Les tirets font 80px. Il y en a trois, avec deux trous de 60px : 3 × 80 + 2 × 60 = 360.

| côtés haut et bas | x |
| --- | --- |
| tiret | 20 à 100 |
| trou | 100 à 160 |
| tiret | 160 à 240 |
| trou | 240 à 300 |
| tiret | 300 à 380 |

Les côtés gauche et droit ont aussi un trou, de y = 130 à y = 170. Il ne se voit pas : ces côtés vont de x = 20 à 60 et de 340 à 380, et le contour de html est peint par-dessus.

### 6. Ce qui reste du dégradé

Le contour de body commence à y = 50, juste au bord de la fenêtre, et s'arrête à y = 90. En bas, il va de 210 à 250. Entre les deux, rien ne couvre le dégradé. Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| milieu | 70 à 330 | 90 à 210 | 260 × 120px |
| blocs du haut | 100 à 160, 240 à 300 | 50 à 90 | 60 × 40px chacun |
| blocs du bas | 100 à 160, 240 à 300 | 210 à 250 | 60 × 40px chacun |

Le milieu a la largeur de la fenêtre, pas celle de body : le cadre de html cache 10px de body de chaque côté. Quant au jaune, 68 000 de ses pixels viennent de html, et 11 200 de body.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le contour est écrit une fois pour deux tailles. Sans le zoom, avec `margin:40-10` et `outline-width:10vw` sur body, la même image prend 128 caractères.
- Avec `solid` à la place de `dashed` (117 caractères), le cadre de html ne change pas, mais les quatre blocs disparaissent : 9 600 pixels changent.
- Le contour doit être assez épais pour rester plein autour de html. Avec un contour deux fois plus fin et le même résultat pour body, `25vw`, `margin:100-25` et `zoom:.4` (118 caractères aussi), le haut et le bas du cadre ont chacun un trou, et 9 200 pixels changent.
- Le -50 règle la largeur des trous. Avec `margin:200 0` (117 caractères), body fait 260px de large, les trous ne font plus que 50px, et 1 600 pixels changent.
- Le fond est dans la dernière règle. Dans la première, il lui faut sa parenthèse fermante, et la même image prend 119 caractères.
- Les règles sont imbriquées. Avec `* *{` écrit après la première règle, la même image prend 120 caractères.
- `#333 0` donne une limite nette : un arrêt placé avant le précédent est ramené sur lui. Avec `#333 50%`, la même image prend 120 caractères.
- `50vw` prend un caractère de moins que `200px`.
- `200-50` se passe d'espace avant le signe moins, et `50vw#EDDF5A` avant le `#`. Chaque espace coûterait un caractère.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 127 caractères, car `200px -50px` a besoin de son espace.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 129 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords tombent sur le même pixel que sur la cible. Les deux couleurs de la forme sont à un niveau près : l'image de la cible a `#e8625e` et `#323232`, le code peint `#e8625f` et `#333`. Le jaune est identique.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 69 992 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 40px de haut, et 42 400 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
