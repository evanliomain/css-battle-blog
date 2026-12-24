---
title: "Un demi-anneau posé sur un anneau entier : deux arcs imbriqués en 143 caractères"
ref: 2025-06-13
permalink: /fr/2025/06/13/un-demi-anneau-pose-sur-un-anneau-entier/
description: "Comment un seul fond et un seul miroir, partagés par html, body et p, dessinent les deux arcs imbriqués de la cible CSS Battle du 13 juin 2025."
target: /assets/targets/2025-06-13.png
target_url: https://cssbattle.dev/play/l9SS8rYUPMpsxlekbWIL
colors: ["#ebf6f0", "#d95362"]
player: selenit
chars: 143
score: 702.36
match: 100
code: |
  <p>.<style>*{background:radial-gradient(1q,#EBF6F0 5pc,#0000 0 130px,#EBF6F0)0 0/65em 65em space#D95362;scale:-1 1;+*{margin:5%5;font:25%/21.7'
---

La cible du 13 juin montre un ruban rouge rosé épais sur un fond vert très pâle. Il fait deux grands arcs imbriqués : l'un s'ouvre vers le bas, l'autre vers le haut. Un rectangle rouge remplit le haut à gauche, un autre le bas à droite. Ilya Streltsyn donne le même fond à toutes les boîtes : un anneau, et une bande rouge à côté. body montre l'anneau entier. p couvre sa moitié haute avec un demi-anneau, retourné par un miroir de plus.

Les **Couleurs pédagogiques** permettent de distinguer body et p, et la **Vue large** montre où part l'anneau de html.

{% include animations/2025-06-13.html lang=page.lang %}

## Le code, aéré

```css
<p>.                            /* le point donne à p une ligne de texte */
<style>
* {                             /* html, body et p */
  background:
    radial-gradient(1q,
      #EBF6F0 5pc,              /* disque pâle, 80px de rayon */
      #0000 0 130px,            /* transparent de 80 à 130px */
      #EBF6F0)                  /* de nouveau pâle */
    0 0/65em 65em space         /* 260px sur body et p, 1 040px sur html */
    #D95362;                    /* le rouge derrière la tuile */
  scale: -1 1;                  /* échange la gauche et la droite */
  + * {                         /* body seulement */
    margin: 5%5;                /* 20px et 5px */
    font: 25%/21.7'             /* em : 4px, ligne : 130,2px dans mon Chrome */
```

## Comment ça marche

### 1. Une tuile fait un anneau

Le dégradé a deux couleurs. Il est pâle jusqu'à `5pc`, soit 80px. Il est transparent jusqu'à 130px. Puis il redevient pâle. Les changements de couleur sont nets : `#0000 0` commence juste là où finit le disque pâle, car une position ne peut pas être plus petite que la précédente.

Le rouge vient de la couleur de fond, `#D95362`, derrière le dégradé. Il ne se voit qu'à travers la partie transparente : un anneau de 50px d'épaisseur, avec un trou de 160px de large.

`1q` est le rayon du dégradé, environ 0,94px. La dernière couleur n'a pas de position, elle se place donc au bout de ce rayon. C'est avant 130px, elle est donc repoussée à 130px, et le bord reste net là aussi.

### 2. Une tuile entière, et une bande rouge

`+*` veut dire « un élément placé juste après un autre ». body vient après head, il est donc visé. p ne contient que son point et le `<style>`, et aucun élément ne le précède. Il n'est donc pas visé.

La page n'a pas de doctype, elle est donc en mode quirks, et body remplit la hauteur de la fenêtre moins ses marges. `5%` de 400px font 20px. body va de x = 5 à x = 395 et de y = 20 à y = 280 : 390 × 260px.

Sur body, `65em` fait 65 × 4 = 260px. La tuile prend toute la hauteur, mais seulement 260px sur les 390px de large. Avec `space`, seules les tuiles entières sont peintes. Il n'y a pas la place pour une deuxième, et 390 − 260 = 130px restent rouges. C'est la bande de droite.

### 3. p montre une demi-tuile

p hérite de la police de body, sa tuile fait donc aussi 260px. Sa largeur est la même, 390px. Mais il n'a que la hauteur d'une ligne de texte, 130,2px dans mon Chrome. Aucune tuile entière ne tient dans cette hauteur : une tuile est peinte quand même, et p la coupe. Il en reste la moitié haute de l'anneau, et la moitié haute de la bande.

p est en haut de body, et il est peint après lui. Il cache la moitié haute de body, jusqu'à y = 150.

### 4. Deux miroirs, puis trois

`scale:-1 1` retourne une boîte de gauche à droite. Quand une boîte est retournée, tout ce qu'elle contient l'est aussi. Les miroirs s'ajoutent :

| | miroirs | anneau | bande |
| --- | --- | --- | --- |
| body | html + body = 2 | à gauche | à droite |
| p | html + body + p = 3 | à droite | à gauche |

Deux miroirs s'annulent. body et p sont tous les deux centrés sur x = 200, rien ne se décale donc. Sans `scale`, p montrerait la même chose que le haut de body, et l'image serait un anneau entier à côté d'une bande rouge.

Sur la cible, je mesure :

| | vient de | x | y |
| --- | --- | --- | --- |
| rectangle de gauche | p | 5 à 135 | 20 à 150 |
| arc du haut | p | 135 à 395 | 20 à 150 |
| arc du bas | body | 5 à 265 | 150 à 280 |
| rectangle de droite | body | 265 à 395 | 150 à 280 |

### 5. Un em de 4px, une ligne de 6px

`font:25%/21.7'` donne une taille, une hauteur de ligne et un nom de police. Le guillemet n'est jamais fermé : la fin du fichier le ferme, et le nom est vide. Cela suffit pour que `font` soit valide.

25 % de 16px font 4px, et `65em` donne bien 260px. Mais dans mon Chrome, la taille de police utilisée pour le texte est de 6px, pas de 4px. La hauteur de ligne suit cette taille-là : 6 × 21,7 = 130,2px. Quand j'écris la taille `4px/21.7`, le texte reste bien à 4px, la ligne ne fait que 86,8px de haut, et p s'arrête trop tôt.

### 6. L'anneau de html est hors du canevas

html a le même fond, mais pas la petite police. Son em fait 16px, et sa tuile fait 65 × 16 = 1 040px de large. Le centre de l'anneau est à 520px de la gauche et du haut. Dans une fenêtre plus haute, je vois bien son bord gauche apparaître à x = 390, sous le canevas. Sur le canevas lui-même, il ne reste que la couleur pâle qui entoure l'anneau. C'est le fond de l'image.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `scale` est sur toutes les boîtes, mais seul le miroir de p se voit. Sur p seul, avec `'';p{scale:-1 1` à la fin, la même image prend 146 caractères.
- Le ` 1` de `scale:-1 1` garde le haut en haut. Avec `scale:-1` (141 caractères), p est aussi mis à l'envers de haut en bas, et 23 276 pixels changent.
- `65em` dépend de la police, et c'est ce qui éloigne l'anneau de html. `65vw` fait aussi 260px, mais sur toutes les boîtes : html montre alors un anneau sur le canevas, et 14 320 pixels changent.
- `space` laisse la bande rouge. Sans lui (137 caractères), une deuxième tuile commence dans la bande, et 17 306 pixels changent. `no-repeat` donne la même image en 147 caractères.
- Le deuxième `65em` est nécessaire. Avec un seul (138 caractères), la tuile de p a la hauteur de p, son anneau remonte, et 16 628 pixels changent.
- Même chose pour `0 0` : avec un seul `0` (141 caractères), la tuile est centrée en hauteur, et 16 618 pixels changent dans p.
- Sans `1q,` (140 caractères), la dernière couleur part bien plus loin que 130px. Le bord extérieur devient un fondu, et 33 100 pixels changent.
- `font` règle à la fois l'em et la hauteur de p. Avec `font-size:25%;line-height:21.7`, la même image prend 159 caractères.
- La décimale de `21.7` compte. Avec `22` (141 caractères), p fait 132px de haut, et 526 pixels changent. Avec `21` (141 caractères), p fait 126px de haut, et 1 048 pixels changent.
- Le point ne prend qu'un caractère. Sans lui (142 caractères), p est vide et n'a pas de hauteur : 28 604 pixels changent.
- `+*` est plus court que `body`. Avec `body{` à la place, la même image prend 145 caractères.
- `5%5` n'a pas besoin d'espace après le `%`. Avec `20 5`, la même image prend 144 caractères.
- `5pc` prend un caractère de moins que `80px`, et `#0000` six de moins que `transparent`. Chacune de ces deux valeurs donne la même image, en 144 et 149 caractères.
- Le `0` après `#0000` veut dire « juste après la couleur précédente ». Avec `5pc` écrit une deuxième fois, la même image prend 145 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 154 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 705 pixels diffèrent de la cible. 701 d'entre eux sont sur les bords des arcs, à moins de 1px de la courbe : mon rendu y fait des marches nettes, et la cible est lisse. Les 4 autres sont le point de p, une trace gris clair près du bord droit, à y = 86 et y = 87. Avec un texte transparent, ces 4 pixels disparaissent et les 701 autres restent. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, `5%5` est ignoré, car le 5 n'a pas d'unité, et 43 368 pixels changent. Écrire `5%5px` ne suffit pas : body n'a alors plus que la hauteur de p, et 33 394 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
