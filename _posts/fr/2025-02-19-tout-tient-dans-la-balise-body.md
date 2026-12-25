---
title: "Tout tient dans la balise body : une barre et trois disques en 98 caractères"
ref: 2025-02-19
permalink: /fr/2025/02/19/tout-tient-dans-la-balise-body/
description: "Comment une seule balise body, avec deux bordures et sans feuille de style, dessine la barre et les trois disques de la cible CSS Battle du 19 février 2025."
target: /assets/targets/2025-02-19.png
target_url: https://cssbattle.dev/play/BsAM4Ha9XfJ3QpuKDCB3
colors: ["#d95360", "#fdffe9"]
player: levito
chars: 98
score: 757.19
match: 100
code: |
  <body bgcolor=D9536 style=margin:40+125;border-left:solid+5em;border-right:dotted+53q text=FDFFE9>
---

La cible du 19 février montre un grand rectangle crème sur un fond rouge rosé. À sa droite, trois disques crème forment une colonne de la même hauteur. Veit Lehmann dessine le tout avec une seule balise body, vide, et sans `<style>`. Le rectangle est sa bordure gauche, et les disques sont sa bordure droite, en pointillés.

Utilisez les **Couleurs pédagogiques** pour distinguer les deux bordures.

{% include animations/2025-02-19.html lang=page.lang %}

## Le code, aéré

```css
<body
  bgcolor=D9536                 /* le fond : #D95360 */
  style=
    margin:40+125;              /* body : 150 × 220px */
    border-left:solid+5em;      /* le rectangle : 80px de large */
    border-right:dotted+53q     /* les disques : 50px de large */
  text=FDFFE9                   /* la couleur des deux bordures */
>
```

Cette version sert seulement à la lecture. Dans le vrai code, la valeur de `style` n'a ni espace ni saut de ligne.

## Comment ça marche

### 1. Une couleur à cinq chiffres

`bgcolor` est un ancien attribut HTML. Il donne à body sa couleur de fond, et il ne suit pas les règles de CSS. Le `#` est facultatif. Quand il manque des chiffres, le navigateur ajoute des zéros à la fin, jusqu'à pouvoir couper la valeur en trois parts égales.

`D9536` a cinq chiffres. Il devient `D95360`, donc D9 pour le rouge, 53 pour le vert et 60 pour le bleu. `bgcolor=D95360` donne la même image.

Le fond de la cible est `#d95362`. Les deux couleurs sont à deux niveaux l'une de l'autre, sur 255, et seulement sur le bleu.

html n'a pas de fond. Dans ce cas, le navigateur prend celui de body et en peint tout le canevas. Avec un fond blanc sur html, le rouge reste dans body.

### 2. Des plus à la place des espaces

La valeur de `style` n'a pas de guillemets. Un espace y mettrait fin. Mais les trois déclarations ont besoin d'un séparateur entre leurs deux valeurs :

| dans le code | ce que lit CSS |
| --- | --- |
| `40+125` | `40`, puis `+125` |
| `solid+5em` | `solid`, puis `+5em` |
| `dotted+53q` | `dotted`, puis `+53q` |

Un nombre peut porter son signe, et `+125` vaut 125. Un nouveau nombre commence au `+`, il n'y a donc pas besoin d'espace avant lui.

L'ordre compte. Un `+` peut commencer un nombre, pas un mot. Avec `5em+solid`, la déclaration n'est pas valide et le rectangle disparaît. Un signe moins ne marche pas ici : `solid-5em` est lu comme un seul mot, et le rectangle disparaît aussi.

### 3. La boîte

`margin:40 125` laisse 40px en haut et en bas, et 125px sur les côtés. La largeur de body est de 400 − 2 × 125 = 150px.

La page n'a pas de doctype, elle est donc en mode quirks. Cela change deux choses :

- les longueurs sans unité sont lues en pixels ;
- body remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 40 = 220px.

### 4. Deux bordures, à 20px l'une de l'autre

`5em` vaut cinq fois la taille de la police, ici 16px : 80px. Un `q` est un quart de millimètre, 53q font donc 50,08px. Chrome arrondit la largeur d'une bordure au pixel entier du dessous, et je mesure 50px.

body n'a pas de contenu. Entre les deux bordures, il reste 150 − 80 − 50 = 20px, où l'on voit le fond.

| | x | y |
| --- | --- | --- |
| body | 125 à 275 | 40 à 260 |
| bordure gauche | 125 à 205 | 40 à 260 |
| bordure droite | 225 à 275 | 40 à 260 |

Les bordures n'ont pas de couleur dans le code. Elles prennent celle du texte, et `text` est l'ancien attribut qui la fixe. Sans lui, les deux bordures sont noires.

### 5. Pourquoi trois points

Dans une bordure en pointillés, un point est aussi large que la bordure : 50px. Le premier touche le haut de body, le dernier touche le bas. Le navigateur choisit le nombre de points, et donc l'écart entre eux.

| points | écart dans 220px |
| --- | --- |
| 2 | 120px |
| 3 | 35px |
| 4 | 6,7px |

Chrome en peint trois, à y = 40, 125 et 210. J'ai essayé 15 hauteurs pour body, de 100 à 300px. À chaque fois, aucun autre nombre de points ne donne un écart plus proche de 50px, la taille d'un point. J'obtiens trois points à 184px et à 288px, mais deux à 182px et quatre à 290px.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| rectangle, en x | 125 à 205 | 125 à 205 |
| rectangle, en y | 40 à 260 | 40 à 260 |
| disques, en x | 225 à 275 | 225 à 275 |
| disques, en y | 40 à 90, 125 à 175, 210 à 260 | 40 à 90, 125 à 175, 210 à 260 |

Le rectangle est identique, au pixel près. Les disques sont à la bonne place, et font 50px de large et 50px de haut.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Pas de balise `<style>`. Avec les deux couleurs laissées sur body et le reste dans `<style>&>*{…`, la même image prend 102 caractères.
- Pas de guillemets autour de `style`. Avec des guillemets, des espaces peuvent remplacer les plus, et la même image prend 100 caractères.
- Avec des espaces et sans guillemets (98 caractères aussi), `style` s'arrête à `margin:40`. Les bordures disparaissent, il ne reste que du rouge, et 23 695 pixels changent.
- `bgcolor` est plus court qu'un fond dans `style`. Avec `;background:#D95360` à cet endroit, la même image prend 103 caractères.
- `text` est plus court que `color`. Avec `;color:#FDFFE9` dans `style`, la même image prend 100 caractères.
- Le chiffre manquant de `bgcolor` économise un caractère. Avec les six, `D95360`, la même image en prend 99.
- Les attributs n'ont pas besoin de `#`. Avec un `#` sur chaque couleur, la même image prend 100 caractères.
- `53q` prend un caractère de moins que `50px`, pour la même image. Avec `52q`, la bordure fait 49px de large et 746 pixels changent. Avec `54q`, elle fait 51px de large et 783 pixels changent.
- `5em` prend un caractère de moins que `80px`, pour la même image.
- Chaque bordure a son propre côté. Avec `border:dotted+53q;border-left:solid+5em` (92 caractères), body a aussi des points en haut et en bas. Ils entament le rectangle, et 3 269 pixels changent.
- La seconde marge rapproche les bordures. Avec `margin:40` (94 caractères), body fait 320px de large, les deux bordures sont à 190px l'une de l'autre, et 47 384 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 102 caractères.
- Le dernier `>` est nécessaire. Sans lui, la balise n'est jamais finie, et le navigateur l'ignore : la page reste blanche.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le fond est à deux niveaux de la cible sur le bleu, ce qui ne se voit pas. À part cela, 516 pixels diffèrent de plus de deux niveaux. Ils sont tous sur les bords des trois disques, à moins de 1px du cercle.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body est vide et n'a pas de hauteur, et les bordures disparaissent : 23 695 pixels changent. Ajouter `px` ne suffit pas, car body n'a toujours pas de hauteur. Avec en plus `height:220px`, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
