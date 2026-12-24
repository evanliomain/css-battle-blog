---
title: "Un bleu monte, l'autre descend : trois pilules et une barre en 130 caractères"
ref: 2025-12-10
permalink: /fr/2025/12/10/un-bleu-monte-l-autre-descend/
description: "Comment une seule liste d'ombres, partagée par html et par un body retourné, dessine les trois pilules et la barre de la cible CSS Battle du 10 décembre 2025."
target: /assets/targets/2025-12-10.png
target_url: https://cssbattle.dev/play/DZCzx65JgpeIz2LltTvg
colors: ["#202f8e", "#ffffff", "#7982bb"]
player: h_blierzt
chars: 130
score: 715.87
match: 100
code: |
  <stylE>*{margin:185 70%95 20;box-shadow:-138q 0#FFF6,-65vw 0#FFF6,0 401q 0 4in#202F8E;*{margin:-60 0 30;border-radius:1in;scale:-1
---

La cible du 10 décembre montre trois pilules en rangée sur un fond bleu foncé. La première est blanche, avec une barre blanche en dessous. Les deux autres sont bleu pâle. H_Bliertz donne les trois mêmes ombres à html et à body, et retourne body. Le bleu de html part alors vers le bas, et celui de body vers le haut. Les formes blanches ne sont pas peintes : ce sont deux trous dans le bleu.

Les **Couleurs pédagogiques** permettent de distinguer les deux bleus, et la **Vue large** montre les deux ombres qui finissent hors du canevas.

{% include animations/2025-12-10.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                          /* html, et body pour les ombres */
  margin: 185 70%95 20;      /* html : 100 × 20px */
  box-shadow:
    -138q 0#FFF6,            /* pâle, 130,4px vers la gauche */
    -65vw 0#FFF6,            /* pâle, 260px vers la gauche */
    0 401q 0 4in#202F8E;     /* bleu, 378,9px vers le bas, 384px de plus de chaque côté */
  * {                        /* body */
    margin: -60 0 30;        /* 100 × 50px, juste au-dessus de html */
    border-radius: 1in;      /* une pilule */
    scale: -1                /* un demi-tour, ombres comprises */
```

## Comment ça marche

### 1. Deux boîtes et aucun fond

La page ne contient que html, head, body et `<style>`. Le navigateur range la balise style dans head, et aucun des deux n'est affiché. Il reste deux boîtes : html et body.

`*` vise les deux. Le `*` placé dans la règle vise ce qui est dans html, donc body. body garde les ombres de la première règle, mais prend sa propre marge, un arrondi et un demi-tour.

Aucune des deux boîtes n'a de fond. Là où rien n'est peint, la page est blanche.

### 2. La taille des boîtes

Dans une marge, les pourcentages se calculent sur la largeur : 70 % de 400 font 280px. html fait 400 − 20 − 280 = 100px de large.

Il n'y a pas de doctype, la page est donc en mode quirks. html remplit la hauteur de la fenêtre, moins ses marges : 300 − 185 − 95 = 20px. body remplit html de la même façon, et sa marge négative l'agrandit : 20 + 60 − 30 = 50px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 20 à 120 | 185 à 205 | 100 × 20px |
| body | 20 à 120 | 125 à 175 | 100 × 50px |

Ce sont les places de la barre blanche et de la pilule blanche.

`1in` fait 96px. C'est trop pour une boîte de 50px de haut, le navigateur réduit donc le rayon à 25px, la moitié de la hauteur. body a des bouts ronds.

### 3. Des formes blanches qui sont des trous

La troisième ombre s'étale de `4in`, soit 384px de chaque côté. Elle est bien plus grande que sa boîte. Mais une ombre n'est jamais peinte sous sa propre boîte. Elle laisse un trou de la même forme, et on y voit la page blanche.

J'ai vérifié en donnant un fond vert à html. Il va à tout le canevas, et seules la pilule et la barre deviennent vertes.

### 4. Pourquoi le bleu doit bouger

Sans décalage vertical, chaque bleu couvre le canevas, et avec lui le trou de l'autre boîte. body est peint après html : son bleu cache la barre. Et dans le trou de body, on voit le bleu de html. Il ne reste que les deux pilules pâles.

Chaque bleu doit donc éviter l'autre boîte. `401q` fait 378,9px, presque autant que l'étalement. Le bord haut du bleu de html descend à 185 + 378,9 − 384 = 179,9. Ce bleu couvre le canevas de là jusqu'en bas, sans toucher à body.

### 5. Le demi-tour envoie l'autre bleu vers le haut

body a la même ombre, son bleu descend donc aussi. Sans le demi-tour, il commence à 125 + 378,9 − 384 = 119,9. Le haut du canevas reste blanc, et la barre est cachée.

`scale:-1` retourne body dans les deux sens, ce qui revient à un demi-tour. La boîte garde le même aspect et la même place. Ses ombres tournent avec elle : 378,9px vers le bas deviennent 378,9px vers le haut. Le bord bas de son bleu est maintenant à 175 − 378,9 + 384 = 180,1.

Il y a 10px entre la pilule et la barre, de y = 175 à y = 185. Les deux bleus se rejoignent dans cet écart, et se chevauchent de 0,2px.

### 6. Les pilules pâles

`#FFF6` est un blanc avec une opacité de 40 %. Les deux premières ombres ont un décalage mais pas d'étalement : ce sont des copies de la boîte.

Les deux décalages vont vers la gauche, de 130,4px et de 260px. Pour html, les copies vont de x = -110,4 à -10,4, et de x = -240 à -140. Elles sont hors du canevas.

Pour body, le demi-tour les envoie vers la droite : de x = 150,4 à 250,4, et de x = 280 à 380. Dans une liste d'ombres, la première est au-dessus, elles sont donc peintes par-dessus le bleu. Du blanc à 40 % sur `#202f8e` donne `#7982bb`.

### 7. Sur la cible

| Forme | x | y | Couleur | Faite avec |
| --- | --- | --- | --- | --- |
| première pilule | 20 à 120 | 125 à 175 | `#ffffff` | le trou de body |
| deuxième pilule | 150 à 250 | 125 à 175 | `#7982bb` | la première ombre de body |
| troisième pilule | 280 à 380 | 125 à 175 | `#7982bb` | la deuxième ombre de body |
| barre | 20 à 120 | 185 à 205 | `#ffffff` | le trou de html |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les ombres sont écrites une fois pour deux boîtes. Si body n'a pas d'ombres, avec `box-shadow:none` à la place de `scale:-1` (137 caractères), les pilules disparaissent et tout ce qui est au-dessus de y = 179 est blanc : 67 629 pixels changent.
- `scale:-1` coûte 9 caractères avec son point-virgule. Sans lui (121 caractères), 59 172 pixels changent. `rotate:180deg` donne la même image en 135 caractères.
- Le décalage du bleu coûte 3 caractères de plus qu'un `0`. Avec `0` (127 caractères), la pilule blanche et la barre disparaissent, et 6 585 pixels changent.
- `4in` est un décalage plus court que `401q`, mais il est égal à l'étalement. Chaque bleu s'arrête alors au bord de sa propre boîte, et une bande blanche de 10px de haut traverse le canevas entre la pilule et la barre. Cela prend 129 caractères, et 4 044 pixels changent.
- L'ordre des ombres compte. Avec la bleue en premier (130 caractères aussi), elle couvre les pilules pâles, et 9 063 pixels changent.
- `-138q` prend un caractère de moins que `-130px`. Avec `-130px` (131 caractères), la deuxième pilule bouge de 0,39px, et 216 pixels changent.
- `-65vw` fait exactement 260px. Avec `-260px`, la même image prend 131 caractères. C'est pareil pour `70%` : avec `280`, qui demande un espace après lui, la même image prend 131 caractères.
- `1in` est la façon courte d'écrire un rayon assez grand. Avec `25px`, la même image prend 131 caractères. Un rayon a besoin de son unité, même en mode quirks : `25` (129 caractères) est ignoré, les pilules ont des coins carrés, et 2 450 pixels changent.
- La dernière valeur de `margin:-60 0 30` fixe le bas de body. Avec `-60 0` (127 caractères), body fait 140px de haut, et 20 310 pixels changent.
- Les règles sont imbriquées. Avec la seconde écrite après la première, `}*>*{`, la même image prend 132 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 140 caractères.
- Pas d'espace avant les trois `#`. Avec ces espaces, la même image prend 133 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 140 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 622 pixels diffèrent de la cible. La barre est identique. Parmi ces pixels, 569 sont sur les bords des trois pilules. La deuxième pilule est 0,39px trop à droite.

Les 53 autres sont au bord droit du canevas, de y = 176 à y = 179. L'ombre bleue de body a des coins arrondis, comme body. L'un d'eux arrive jusqu'au canevas à cet endroit, et laisse une fine pointe blanche. Sans le `border-radius`, la pointe disparaît, mais les pilules ont des coins carrés.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 16 047 pixels changent. Ajouter `px` ne suffit pas : html et body font 0px de haut, et 19 125 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
