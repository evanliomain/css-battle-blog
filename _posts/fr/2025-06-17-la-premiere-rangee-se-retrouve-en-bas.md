---
title: "La première rangée se retrouve en bas : un mur à six fenêtres en 136 caractères"
ref: 2025-06-17
permalink: /fr/2025/06/17/la-premiere-rangee-se-retrouve-en-bas/
description: "Comment deux p vides, une marge négative et deux ombres chacun dessinent les six fenêtres de la cible CSS Battle du 17 juin 2025."
target: /assets/targets/2025-06-17.png
target_url: https://cssbattle.dev/play/j8oIHllnFNB1EED2LAYL
colors: ["#f4dcbf", "#556d7f", "#3c342a"]
player: jrojko
chars: 136
score: 709.43
match: 100
code: |
  <p><p><style>*{margin:50 45;padding:10;background:#556D7F}&,p{background:#F4DCBF;color:3C342A}p{margin:40 70-100;box-shadow:-63q 0,63q 0
---

La cible du 17 juin montre un rectangle bleu-gris sur un fond crème, comme un mur à six fenêtres. Il y a deux rangées de trois. Les fenêtres des côtés sont brun foncé, celles du milieu sont crème, comme le fond. Juraj Rojko dessine le mur avec body, et chaque rangée avec un p vide. Le p est la fenêtre du milieu, et ses deux ombres sont les fenêtres foncées. Une marge négative place ensuite le second p au-dessus du premier.

Les **Couleurs pédagogiques** permettent de distinguer les deux p et leurs ombres.

{% include animations/2025-06-17.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                          /* deux p vides, un par rangée */
<style>
* {                             /* html, body et les deux p */
  margin: 50 45;
  padding: 10;
  background: #556D7F           /* seul body le garde */
}
&, p {                          /* html et les deux p */
  background: #F4DCBF;          /* le canevas et les fenêtres du milieu */
  color: 3C342A                 /* la couleur des ombres */
}
p {
  margin: 40 70 -100;           /* 40px de large, et le second p remonte */
  box-shadow: -63q 0, 63q 0     /* une copie de chaque côté */
```

## Comment ça marche

### 1. Trois règles, quatre boîtes

Le navigateur ajoute html, head et body. Un nouveau `<p>` ferme le précédent, les deux p sont donc frères dans body. La balise `<style>` se retrouve dans le second. head et style ne sont pas affichés, il reste donc quatre boîtes : html, body et les deux p.

- `*` les vise toutes ;
- `&`, en dehors de toute autre règle, vise html ;
- `p` vise les deux p.

`p` est plus fort que `*`. Mais pas `&` : dans mon Chrome, il pèse aussi peu que `*`, et c'est la dernière règle écrite qui gagne. Ici, `&,p` vient après `*`, html et les deux p deviennent donc crème. body est le seul à rester bleu-gris.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 45 à 355 | 50 à 250 | 310 × 200px |
| body | 100 à 300 | 110 à 190 | 200 × 80px |
| premier p | 180 à 220 | 160 à 180 | 40 × 20px |
| second p | 180 à 220 | 120 à 140 | 40 × 20px |

### 2. Deux fois les mêmes marges font le mur

html et body partagent `margin:50 45` et `padding:10`. À gauche, cela fait 45 + 10 + 45 = 100px avant le début de body. En haut, 50 + 10 + 50 = 110px.

Il n'y a pas de doctype, la page est donc en mode quirks. Dans ce mode, html et body remplissent la hauteur de la fenêtre, moins leurs marges. html fait 300 − 2 × 50 = 200px de haut. Son padding laisse 180px à l'intérieur, et body prend 180 − 2 × 50 = 80px.

Le fond de html va à tout le canevas. C'est pour cela que ses bords ne se voient pas.

### 3. Une fenêtre faite de padding

Le padding de body laisse 200 − 2 × 10 = 180px de large à l'intérieur. Avec 70px de marge de chaque côté, un p fait 180 − 2 × 70 = 40px de large.

Les p n'ont pas de texte, leur hauteur vient donc seulement du padding : 2 × 10 = 20px.

### 4. Le second p passe au-dessus du premier

L'intérieur de body commence à y = 110 + 10 = 120. Le premier p a une marge de 40px en haut, il va donc de y = 160 à y = 180. C'est la rangée du bas.

Entre les deux p, la marge du bas du premier, -100px, rencontre la marge du haut du second, 40px. Elles fusionnent en une seule. Quand l'une est positive et l'autre négative, le navigateur les additionne : 40 − 100 = -60px. Le second p commence à y = 180 − 60 = 120. C'est la rangée du haut.

Le second p finit lui aussi par -100px. Au total, les deux p prennent 40 + 20 − 60 + 20 − 100 = -80px : rien ne pousse le bas de body, qui garde ses 80px de haut.

### 5. Deux ombres, deux fenêtres foncées

Chaque p a deux ombres. Elles n'ont pas de flou, chacune est donc une copie exacte de la boîte, décalée vers la gauche ou vers la droite. Un `q` est un quart de millimètre, soit 0,945px, donc `63q` fait 59,53px.

| | x dans le code | x sur la cible |
| --- | --- | --- |
| fenêtres de gauche | 120,47 à 160,47 | 120 à 160 |
| fenêtres du milieu | 180 à 220 | 180 à 220 |
| fenêtres de droite | 239,53 à 279,53 | 240 à 280 |

Les ombres n'ont pas de couleur. Dans ce cas, elles prennent celle du texte, ici `color:3C342A`. Elle n'a pas de `#` : le mode quirks l'accepte pour `color`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `margin:40 70-100` met les rangées dans l'ordre inverse, mais garde à body la bonne hauteur. Avec `margin:0 70 20` (134 caractères), le premier p est en haut et les fenêtres sont aux mêmes places. Mais les deux p prennent alors 80px, body passe à 100px, et 4 000 pixels changent.
- Sans le -100 (132 caractères), la seconde rangée commence à y = 220, body fait 180px de haut, et 21 640 pixels changent.
- Pas d'espace avant `-100` : le signe moins suffit à commencer une nouvelle valeur. Avec un espace, la même image prend 137 caractères.
- `&,p` donne le crème à html et aux p en une fois. Avec une règle pour `&` et le fond écrit une seconde fois dans la règle de `p`, la même image prend 153 caractères.
- Le `p` de `&,p` coûte deux caractères. Avec `&` seul (134 caractères), les fenêtres du milieu sont bleu-gris comme le mur, et 1 600 pixels changent.
- L'ordre des règles compte. Avec `&,p` écrit avant `*` (136 caractères aussi), html prend le bleu-gris, tout le fond avec lui, et 104 000 pixels changent.
- La couleur des ombres est écrite une seule fois, sans `#`. Avec `#3C342A` dans chaque ombre et plus de `color`, la même image prend 137 caractères. Là, le `#` est obligatoire : sans lui, tout le `box-shadow` est ignoré, et 3 280 pixels changent.
- Avec `color:#3C342A`, la même image prend 137 caractères.
- `63q` prend un caractère de moins que `60px`. Avec deux fois `60px` (138 caractères), les bords des fenêtres foncées sont nets, et 160 pixels changent.
- `padding:10` donne leur taille aux p et sépare les boîtes. Sans lui (125 caractères), les p n'ont pas de hauteur, body remonte jusqu'à y = 0, et 32 880 pixels changent.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 149 caractères. L'espace avant `-100px` devient alors obligatoire : `70px-100px` n'est pas lu comme deux valeurs.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son fond est `#f4ddbe`, pas `#f4dcbf`. Pour comparer, je donne à chaque pixel la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère alors de la cible. En valeurs exactes, 1 464 pixels s'écartent de plus de 10 niveaux sur 255, et aucun de plus de 42 niveaux.

La page ne doit pas avoir de doctype. Avec un doctype, les marges, le padding et la couleur des ombres sont ignorés, body n'a pas de hauteur, et il ne reste que le crème. Ajouter `px` et le `#` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 20px de haut, et 8 460 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
