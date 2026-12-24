---
title: "Six carrés qui tiennent tout juste sur une ligne : une chaîne en 138 caractères"
ref: 2025-11-30
permalink: /fr/2025/11/30/six-carres-qui-tiennent-tout-juste-sur-une-ligne/
description: "Comment six images vides avec la même bordure, dont deux étirées et deux tournées, dessinent la chaîne de la cible CSS Battle du 30 novembre 2025."
target: /assets/targets/2025-11-30.png
target_url: https://cssbattle.dev/play/UCThiLXsujCIQkvlQg9P
colors: ["#e38f66", "#f7f3d7"]
player: emohdaziz
chars: 138
score: 707.36
match: 100
code: |
  <img><img x><img y><img y><img x><img><stYle>&{background:#e38f66;margin:107-18;*{*{border:38Q solid#f7f3d7}[y]{scale:1 2}[x]{rotate:45deg
---

La cible du 30 novembre montre une chaîne crème sur un fond saumon, du bord gauche au bord droit : un petit carré, un losange, un grand carré, un losange, un petit carré. Mohamed Ali la dessine avec six images vides. Elles ont toutes la même bordure, ce qui donne six carrés identiques sur une ligne. Deux sont ensuite étirées pour faire le grand carré, et deux sont tournées pour faire les losanges.

Les **Couleurs pédagogiques** permettent de distinguer les six images, et la **Vue large** montre ce qui dépasse du canevas.

{% include animations/2025-11-30.html lang=page.lang %}

## Le code, aéré

```css
<img><img x><img y><img y><img x><img>   /* six images, sans src */
<stYle>                         /* la même balise que <style> */
& {                             /* html */
  background: #e38f66;          /* tout le canevas */
  margin: 107-18;               /* 107px en haut et en bas, -18px sur les côtés */
  * {                           /* head et body */
    * {                         /* leur contenu : les images */
      border: 38Q solid#f7f3d7  /* 35px dessinés : un carré de 70px */
    }
    [y] {
      scale: 1 2                /* 70 × 140px */
    }
    [x] {
      rotate: 45deg             /* un losange */
```

## Comment ça marche

### 1. Une image vide n'est qu'une bordure

Le navigateur ajoute html, head et body. Les six images sont dans body, tout comme la balise `<style>`, qui n'est pas affichée.

En dehors de toute autre règle, `&` vise html. Le premier `*` à l'intérieur vise head et body, et le second ce qu'ils contiennent. La bordure va donc aux images, pas à body.

Les images n'ont pas de `src`. Dans mon Chrome, leur contenu fait 0 × 0px, et il ne reste que la bordure. `38Q` fait 35,9px, et le navigateur arrondit une bordure au pixel entier inférieur : 35px. Les bordures gauche et droite se rejoignent au milieu, celles du haut et du bas aussi. Le résultat est un carré plein de 70 × 70px.

### 2. Six carrés, pile une ligne

Les images se posent sur une ligne, comme les lettres d'un mot. Il n'y a aucun espace entre les balises, donc aucun vide entre les carrés. Six carrés demandent 6 × 70 = 420px, plus que la largeur du canevas.

La marge de -18px rend html plus large que le canevas : 400 + 2 × 18 = 436px. body garde sa marge par défaut de 8px, et il reste 436 − 2 × 8 = 420px. Les six carrés tiennent, sans un pixel de trop. La ligne va de x = -10 à x = 410, le canevas coupe donc 10px au premier et au dernier carré.

Pour la hauteur, les 107px de html et les 8px de body placent le haut de la ligne à y = 115. Elle finit à y = 185, et son milieu est celui du canevas, y = 150.

### 3. Deux images font le grand carré

`[y]` vise les éléments qui ont un attribut `y`. L'attribut n'a pas besoin de valeur.

`scale:1 2` garde la largeur et double la hauteur, autour du centre de l'image. Chacune passe à 70 × 140px, de y = 80 à y = 220. Elles sont côte à côte, et font donc ensemble un carré de 140 × 140px.

### 4. Deux images font les losanges

`rotate:45deg` tourne les deux images `x` autour de leur centre. La diagonale du carré devient horizontale : 70 × √2 = 99px d'une pointe à l'autre.

La rotation ne change pas la place gardée sur la ligne, qui fait toujours 70px de large. Chaque losange la dépasse donc de 14,5px de chaque côté, par-dessus les carrés voisins. Tout est de la même couleur, et ces pointes ne se voient pas. Entre deux carrés, un losange paraît coupé à gauche et à droite, et il touche chaque voisin sur 29px.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| petits carrés | 0 à 60, 340 à 400 | 115 à 185 | 60 × 70px chacun |
| losanges | 60 à 130, 270 à 340 | 100,5 à 199,5 | 70 × 99px chacun |
| grand carré | 130 à 270 | 80 à 220 | 140 × 140px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le grand carré prend deux images, mais aucune marge. Avec un seul `<img y>` et `scale:2;margin:0 35`, la même image prend 141 caractères. La marge y est nécessaire, car agrandir une image ne pousse pas ses voisines : sans elle (129 caractères), 11 064 pixels changent.
- `scale:1 2` ne doit pas toucher à la largeur. Avec `scale:2` (136 caractères), les deux images se chevauchent, le grand carré passe à 210px de large, et 5 460 pixels changent.
- `38Q` prend un caractère de moins que `35px`. Ses voisins ne marchent pas : `37Q` dessine 34px, et 4 316 pixels changent. `39Q` dessine 36px, les six carrés demandent 432px, le dernier passe à la ligne, et 11 938 pixels changent.
- Les -18px n'ont pas de marge d'erreur non plus. Avec `107-17` (138 caractères aussi), body fait 418px de large, le dernier carré passe à la ligne, et 9 342 pixels changent.
- Le second `*{` évite de donner la bordure à body. Avec un seul (136 caractères), head et body prennent aussi la bordure, et 34 329 pixels changent. `img{` à la place de `*{*{` donne la même image, en 138 caractères aussi.
- `<img>` est plus long que `<a>`, mais il est vide et il peut tourner. Avec `<a>` à la place de `<img>` (126 caractères), chaque boîte garde la hauteur d'une ligne de texte et fait 88px de haut. `scale` et `rotate` n'ont aucun effet sur ces boîtes, et 21 132 pixels changent.
- Pas d'espace entre les images. Avec un espace (143 caractères), il y a 4px entre les carrés, le dernier passe à la ligne, et 12 862 pixels changent.
- Pas d'espace dans `107-18` : le signe moins suffit à commencer la seconde valeur. Avec un espace, la même image prend 139 caractères.
- La marge n'a pas d'unité : sans doctype, le navigateur la lit en pixels. Avec `107px -18px`, la même image prend 143 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `}}}</stYle>` en plus, la même image prend 149 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 560 pixels diffèrent de la cible, 280 sur chaque losange. Ils sont tous sur ses bords inclinés, à moins d'un demi-pixel de la ligne. Les bords horizontaux et verticaux sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, et 59 410 pixels changent. Avec `107px -18px`, le doctype ne change rien.

Attention aussi aux barres de défilement. html est plus large que le canevas, la page peut donc défiler. Si les barres prennent de la place dans la fenêtre de 400 × 300px, body rétrécit, et le dernier carré passe à la ligne. Je fais mes rendus avec les barres masquées. Le juge de CSS Battle donne 100 % au code officiel.
