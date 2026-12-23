---
title: "Un trou poussé dans le coin : une lettre t en 131 caractères"
ref: 2026-03-23
permalink: /fr/2026/03/23/un-trou-pousse-dans-le-coin/
description: "Comment une seule ombre intérieure, partagée par html et body, dessine la cible CSS Battle du 23 mars 2026, une lettre t jaune pâle sur du vert."
target: /assets/targets/2026-03-23.png
target_url: https://cssbattle.dev/play/Lzq2a3iPnY5ecRY1vnzy
colors: ["#4a9a86", "#fae29e"]
player: to1ne
chars: 131
score: 714.77
match: 100
code: |
  <style>*{box-shadow:inset 27q -27q 0 26q#fae29e;margin:85 150 165;*{margin:-50-55-130 25;border-radius:0 0 0 5in;background:#4a9a86
---

La cible du 23 mars montre une lettre t jaune pâle sur un canevas vert, avec une courbe épaisse en bas. to1ne la dessine avec une seule ombre intérieure, partagée par html et body. Dans body, le trou de l'ombre est poussé dans le coin en haut à droite, et laisse la tige et la courbe. Dans html, le trou sort de la boîte, et l'ombre remplit toute la barre.

Les **Couleurs pédagogiques** distinguent les deux ombres.

{% include animations/2026-03-23.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                         /* html, et body aussi */
  box-shadow: inset 27q -27q 0 26q#fae29e;  /* x, y, flou, étalement */
  margin: 85 150 165;                       /* html : 100 × 50px */
  * {                                       /* body */
    margin: -50-55-130 25;                  /* 130 × 230px */
    border-radius: 0 0 0 5in;               /* coin en bas à gauche */
    background: #4a9a86;                    /* va au canevas */
```

## Comment ça marche

### 1. Un petit html

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où une marge sans unité est en px.

`margin:85 150 165` donne 85 en haut, 150 de chaque côté et 165 en bas. html fait 400 − 300 = 100px de large. En mode quirks, il remplit aussi la hauteur de la page, moins ses marges : 300 − 85 − 165 = 50px. Cette boîte de 100 × 50 est la barre du t.

### 2. Un body plus grand

Le `*` imbriqué vise body, qui reçoit sa propre marge. `-50-55-130 25` contient quatre valeurs, car un signe moins commence un nouveau nombre : −50 en haut, −55 à droite, −130 en bas, 25 à gauche.

Une marge négative pousse un bord vers l'extérieur. body commence 25px à droite du bord gauche de html, et dépasse son bord droit de 55px : 100 − 25 + 55 = 130px de large. En mode quirks, il s'étire aussi en hauteur : 50 + 50 + 130 = 230px. Il va de x = 175 à 305, et de y = 35 à 265.

### 3. Un fond qui quitte sa boîte

Seule la règle imbriquée a un fond, html n'en a donc pas. Dans ce cas, le navigateur prend le fond de body pour tout le canevas, et ne le peint pas dans la boîte de body.

C'est important ici. body est devant html, et couvre la partie droite de la barre. Si le vert était peint dans sa boîte, il cacherait cette partie.

### 4. Une ombre avec un trou

Une ombre `inset` se peint dans la boîte, autour d'un trou. `26q` est l'étalement : il rétrécit le trou de 24,57px de chaque côté. `27q -27q` est le décalage : il déplace le trou de 25,51px vers la droite et de 25,51px vers le haut.

Dans body, cela donne :

- à gauche et en bas, 24,57 + 25,51 = 50,08px d'ombre ;
- à droite et en haut, 24,57 − 25,51 = −0,94px, donc rien : le trou dépasse ces deux bords.

Il reste un L épais.

### 5. La courbe

`border-radius:0 0 0 5in` n'arrondit que le coin en bas à gauche. `5in` fait 480px, trop pour une boîte de 130 × 230. Le navigateur réduit le rayon jusqu'à ce qu'il tienne : 130px, toute la largeur. La courbe extérieure est un quart de cercle, de centre (305 ; 135).

Le trou a lui aussi un coin rond. Son rayon serait de 130 − 24,57 = 105,43px, mais le trou ne fait que 80,87px de large. Réduit à cette largeur, le rayon fait 80,87px, et son centre est en (305,94 ; 134,07). C'est la courbe de la cible, à moins de 1px d'un cercle de rayon 80 autour de (305 ; 135). Les deux cercles ont presque le même centre, la courbe garde donc presque la même épaisseur sur toute sa longueur.

### 6. La barre

html reçoit la même ombre. Sa boîte fait 100 × 50, son trou fait donc 50,87px de large, mais seulement 50 − 2 × 24,57 = 0,87px de haut. Le décalage remonte cette fente à y = 84,06. Elle finit à y = 84,93, juste au-dessus de la boîte, qui commence à y = 85. L'ombre remplit donc toute la boîte, et html est une simple barre jaune.

L'ombre de body se peint par-dessus, de la même couleur. Le bout gauche de la barre est en dehors de body. Le bout droit se voit à travers le trou de body.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Un seul `box-shadow` sert à deux boîtes. Avec une règle `html` et une règle `body` qui ont chacune leur ombre, la même image prend 176 caractères. Avec l'ombre seule dans une règle `*`, puis des règles `html` et `body` pour le reste, elle en prend 139.
- Le `*` imbriqué fait 3 caractères de moins que `body`, qui prend 134 caractères pour la même image.
- Le fond doit être dans la règle imbriquée. Dans l'autre, la longueur est la même (131), mais html le reçoit aussi. Le canevas prend alors le fond de html, body peint son propre vert dans sa boîte, et le bout droit de la barre est caché : 1 230 pixels changent.
- Le décalage est un peu plus grand que l'étalement, et c'est ce qui fait sortir la fente. Avec `26q -26q`, elle reste dans html : une ligne verte sur la rangée du haut, au bout droit de la barre. Le bord de l'ombre de body bouge aussi : 385 pixels changent.
- `27q -27q` a besoin de son espace. Dans `27q-27q` (130 caractères), le navigateur lit un seul nombre avec l'unité `q-27q`, qui n'existe pas. L'ombre est ignorée, et il ne reste que le canevas vert : 16 896 pixels changent.
- Dans la marge, les nombres n'ont pas d'unité, le signe moins suffit donc. Avec `-50 -55 -130 25`, la même image prend 133 caractères. Pas besoin d'espace non plus avant le `#` : avec `26q #`, elle en prend 132.
- `27q` et `26q` font 3 caractères chacun, et donnent 50,08px ensemble. `25px -25px 0 25px` donnerait une épaisseur d'exactement 50px, mais prend 134 caractères. 187 pixels changent, tous sur le bord intérieur de l'ombre de body.
- `5in` ne demande aucune mesure : tout rayon de 130px ou plus donne la même image. `2in`, `4cm` et `9in` sont aussi courts et font pareil, `130px` prend 133 caractères. `1in` ne fait que 96px, et 3 182 pixels changent.
- `50%` est aussi court que `5in`, mais c'est la moitié de la largeur et la moitié de la hauteur, 65 × 115 : le coin devient une ellipse, et 3 860 pixels changent.
- `0 0 0 5in` est plus court que le nom complet du coin : avec `border-bottom-left-radius:5in`, la même image prend 137 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 141 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), la barre, la tige et la courbe extérieure sont là où la cible les place, mais la courbe intérieure est plus large. Le rayon du coin du trou n'est pas réduit à la largeur du trou : il reste à 105,43px, et la courbe s'écarte de celle de la cible de 11,3px au plus. 1 299 pixels diffèrent de la cible de plus de 8 sur un canal, jusqu'à 176.

Cela dépend de la version du navigateur. Dans Chrome 143 et Chrome 151, le même code donne la courbe intérieure de la cible, et 377 pixels diffèrent : 50 sont sur le bord droit de la tige, et les autres sont tous à moins de 1px des deux courbes. L'animation ci-dessus montre cette version. Les nombres de pixels des notes de golf viennent de Chrome 159. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
