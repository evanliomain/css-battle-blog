---
title: "html mord dans sa propre ombre : deux cornes sur une barre bleu marine en 127 caractères"
ref: 2025-07-14
permalink: /fr/2025/07/14/html-mord-dans-sa-propre-ombre/
description: "Comment html et body partagent deux ombres, et comment html découpe deux cornes dans la sienne, dans la cible CSS Battle du 14 juillet 2025."
target: /assets/targets/2025-07-14.png
target_url: https://cssbattle.dev/play/mQBoj1aRRGKFdqIMHsbz
colors: ["#ceedff", "#05476c", "#2bbbf3"]
player: eguiluz
chars: 127
score: 719.23
match: 100
code: |
   <style>*{background:#ceedff;box-shadow:0-5pc#05476c,0 2in 0 26q#2bbbf3;margin:422-25-420}&{border-radius:9in;margin:-58%50 127
---

La cible du 14 juillet montre une large barre bleu marine sur un fond bleu très clair. Une corne bleu vif se dresse à chaque bout de la barre, la pointe en haut. David Eguiluz donne les deux mêmes ombres à html et à body. html est une boîte haute au bas arrondi, et il découpe les deux cornes dans sa propre ombre bleue. body fait la barre avec son ombre bleu marine, puis cache tout ce qui se trouve dessous.

La **Vue large** montre les deux boîtes, qui dépassent toutes les deux du canevas, et les **Couleurs pédagogiques** permettent de distinguer les ombres.

{% include animations/2025-07-14.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                          /* une ligne de texte dans body */
<style>
* {                             /* html et body */
  background: #ceedff;          /* le canevas, et la couleur qui cache */
  box-shadow:
    0 -5pc#05476c,              /* 80px plus haut : la barre */
    0 2in 0 26q#2bbbf3;         /* 192px plus bas, 24,57px de plus : les cornes */
  margin: 422 -25 -420          /* body : 350 × 403px, dès y = 190 */
}
& {                             /* html */
  border-radius: 9in;           /* réduit à 150px */
  margin: -58% 50 127           /* 300 × 405px, dès y = -232 */
```

## Comment ça marche

### 1. Deux boîtes qui dépassent du canevas

Il n'y a aucune balise dans body : seuls html et body sont dessinés. `*` les vise tous les deux, puis `&`, qui vise html ici, donne à html ses propres marges et ses coins arrondis.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 50 à 350 | -232 à 173 | 300 × 405px |
| body | 25 à 375 | 190 à 593 | 350 × 403px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. `-58%` fait 58 % de la largeur du canevas, soit 232px. La hauteur est donc de 300 + 232 − 127 = 405px.

body commence 422px sous le haut de html : -232 + 422 = 190. Les -25px de chaque côté le rendent plus large que html de 50px.

### 2. Un demi-cercle en bas de html

`9in` fait 9 × 96 = 864px. Deux coins de 864px ne tiennent pas sur un côté de 300px, le navigateur réduit donc le rayon à 150px. Le bas de html est un demi-cercle, de centre (200 ; 23). Il s'arrête à y = 173.

### 3. html découpe les cornes

La deuxième ombre, `0 2in 0 26q`, est 2 × 96 = 192px plus bas que sa boîte. Le `0` est le flou, et `26q` est l'étalement : 26 × 0,945 = 24,57px de plus de chaque côté.

Pour html, cela donne une forme qui va de x = 25,43 à x = 374,57, avec des coins de 174,57px. Ses coins du haut ont leur centre à y = 110, juste là où la barre commence.

Une ombre n'est jamais peinte sous sa propre boîte. La boîte de html descend dans l'ombre et y découpe un creux. Il reste deux morceaux, un de chaque côté : les cornes. Leur bord extérieur est le coin arrondi de l'ombre. Leur bord intérieur est le demi-cercle de html.

Ce creux ne vient pas du fond. J'ai retiré le fond des deux boîtes : le creux est toujours là, et il est blanc, comme la page.

### 4. body fait la barre

La première ombre, `0-5pc`, est 5 × 16 = 80px plus haut que sa boîte, sans flou ni étalement. Pour body, elle dépasse de y = 110 à y = 190, sur toute la largeur de 350px. C'est la barre bleu marine.

body vient après html, son ombre passe donc devant la bleue. Elle coupe les cornes bien droit à y = 110.

### 5. body cache le reste

L'ombre bleue de html descend jusqu'à y = 389,57. Le fond de body a la couleur du canevas, et il couvre cette ombre à partir de y = 190. body fait 350px de large et l'ombre 349,14px : rien ne dépasse sur les côtés.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre | 25 à 375 | 110 à 190 |
| corne de gauche | 25 à 78 | 20 à 110 |
| corne de droite | 322 à 375 | 20 à 110 |

### 6. Les deux ombres en trop

Chaque boîte a les deux ombres, mais une seule se voit :

- l'ombre bleu marine de html ne dépasse qu'au-dessus de y = -82, bien plus haut que le canevas ;
- l'ombre bleue de body commence à y = 357,43, sous le canevas.

### 7. L'espace insécable garde html court

Le code commence par un espace insécable (U+00A0). Il compte comme du texte, il crée donc une ligne dans body. body ne change pas avec lui : 403px de haut dans les deux cas, à partir de y = 190. html, si. Sans l'espace insécable, html passe de 405 à 827px de haut, soit 422px de plus : c'est la marge du haut de body.

Le demi-cercle descend alors hors du canevas. Dans le canevas, html a des côtés droits, et les cornes sont coupées bien droit à x = 50 et x = 350.

Ce qui compte, c'est que body ne soit pas vide. Un body vide laisse sa marge du haut et celle du bas se toucher. J'ai remplacé l'espace insécable par un padding de 1px en haut de body : html fait de nouveau 405px de haut, et aucun pixel ne change.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres pour deux boîtes. Avec l'ombre bleu marine dans `*` et la bleue dans `&`, la même image prend 138 caractères.
- L'espace insécable ne prend qu'un caractère. Sans lui (126 caractères), ou avec un espace ordinaire (127 caractères), 1 744 pixels changent. Écrit `&nbsp;`, il donne la même image en 132 caractères.
- `&` vient après `*`. Dans l'autre ordre (127 caractères aussi), les marges de `*` gagnent aussi sur html : html commence à y = 422, sous le canevas, et 32 735 pixels changent.
- `9in` doit seulement faire 150px ou plus. `2in` donne la même image, en 127 caractères aussi, et `150px` en 129. Mais `50%`, trois caractères aussi, donne des coins plus hauts que larges, et 3 633 pixels changent.
- `5pc` prend un caractère de moins que `80px`, et `2in` deux de moins que `192px`. `26q` en prend un de moins que `25px`, qui n'est pas tout à fait la même longueur : avec `25px`, 293 pixels changent.
- `-58%50` se passe d'espace après le `%`. Avec `-232 50`, la même image prend 128 caractères.
- Les -420 rendent body assez haut pour cacher le bleu. Sans eux (123 caractères), body ne fait qu'une ligne de haut, 18px, et 28 044 pixels changent.
- Le fond est sur les deux boîtes. Avec `background` dans `&` seulement (127 caractères aussi), le bleu se voit sous la barre, et 37 291 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 139 caractères.
- Pas d'espace avant les deux `#`. Avec ces espaces, la même image prend 129 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 477 pixels diffèrent de la cible. Ils sont tous sur les bords courbes des deux cornes, à moins de 1px des courbes. La barre est identique. Avec `25px` à la place de `26q`, 432 pixels diffèrent.

Si vous copiez le code, vérifiez que le premier caractère est toujours un espace insécable. La page ne doit pas non plus avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 58 215 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 20px de haut, et 27 999 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
