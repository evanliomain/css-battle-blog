---
title: "Page blanche, ombres blanches : quatre carrés penchés en 106 caractères"
ref: 2025-09-04
permalink: /fr/2025/09/04/page-blanche-ombres-blanches/
description: "Comment une seule boîte sans fond, trois ombres blanches et une ombre bleu-vert géante dessinent les quatre carrés penchés de la cible CSS Battle du 4 septembre 2025."
target: /assets/targets/2025-09-04.png
target_url: https://cssbattle.dev/play/8aTBQl5mjg6xyBSQBXtL
colors: ["#51a495", "#fff"]
player: mabster
chars: 106
score: 745.65
match: 100
code: |
  <style>&{margin:15%65%35%40;rotate:45deg;color:fff;box-shadow:7ch 7ch,15ch -4em,23ch -8em,0 0 0 9in#51A495
---

La cible du 4 septembre montre quatre carrés blancs sur un fond bleu-vert, tous penchés à 45°. Deux sont l'un sous l'autre à gauche, deux sont côte à côte à droite, et ceux d'une même paire se chevauchent. Matt Hamilton dessine tout avec html et ses ombres. Trois ombres blanches font trois carrés, et une ombre bleu-vert géante fait le fond. Le carré en haut à gauche n'est pas peint du tout : c'est la page blanche, vue à travers un trou.

Les **Couleurs pédagogiques** permettent de distinguer les ombres, et la **Vue large** montre où elles sont avant que html tourne.

{% include animations/2025-09-04.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                        /* html */
  margin: 15% 65% 35% 40;  /* 60, 260, 140 et 40px : il reste un carré de 100px */
  rotate: 45deg;           /* fait tourner html et ses ombres */
  color: fff;              /* la couleur des trois premières ombres */
  box-shadow:
    7ch 7ch,               /* 56px, 56px : le carré en bas à gauche */
    15ch -4em,             /* 120px, -64px : le troisième carré */
    23ch -8em,             /* 184px, -128px : celui de droite */
    0 0 0 9in#51A495       /* 864px de chaque côté : le fond */
```

## Comment ça marche

### 1. Les marges laissent un carré de 100px

En dehors de toute autre règle, `&` vise html. Les pourcentages des marges se calculent toujours sur la largeur, même en haut et en bas. `15%` fait donc 60px, `65%` fait 260px et `35%` fait 140px. Le `40` n'a pas d'unité : la page n'a pas de doctype, elle est donc en mode quirks, et le navigateur lit 40px.

- Largeur : 400 − 260 − 40 = 100px.
- Hauteur : en mode quirks, html remplit la hauteur de la fenêtre, moins ses marges. 300 − 60 − 140 = 100px.

Avant la rotation, html va de x = 40 à x = 140 et de y = 60 à y = 160. Son centre est en (90 ; 110). body est à l'intérieur, vide et transparent : il ne montre rien.

### 2. Trois copies du carré

Une ombre sans flou est une copie de la boîte, déplacée de deux décalages. Aucune couleur n'est écrite pour les trois premières. Dans ce cas, une ombre prend la couleur du texte, et `color:fff` la rend blanche.

Dans mon Chrome, `1ch` fait 8px et `1em` fait 16px. Tous les décalages sont des multiples de 8px.

### 3. Les décalages tournent aussi

`rotate` fait tourner html autour de son centre, et les ombres tournent avec lui. Les décalages se mesurent le long des côtés du carré penché, pas le long du canevas. Un décalage (a ; b) devient (a − b) ÷ √2 vers la droite et (a + b) ÷ √2 vers le bas.

| ombre | décalage dans le code | déplacement sur le canevas | centre |
| --- | --- | --- | --- |
| `7ch 7ch` | 56 ; 56 | 0 ; 79,2 | (90 ; 189,2) |
| `15ch -4em` | 120 ; -64 | 130,1 ; 39,6 | (220,1 ; 149,6) |
| `23ch -8em` | 184 ; -128 | 220,6 ; 39,6 | (310,6 ; 149,6) |

Deux décalages égaux donnent un déplacement droit vers le bas : c'est la paire de gauche. Pour la paire de droite, 120 − 64 et 184 − 128 font tous les deux 56. Les deux carrés sont à la même hauteur.

Sur la cible, je mesure quatre carrés de 100px. Leurs centres sont à moins de 0,3px de (90 ; 110), (90 ; 190), (220 ; 150) et (310 ; 150). Une bande bleu-vert de 20px sépare les deux paires.

### 4. Une ombre pour le fond

La dernière ombre n'a ni décalage ni flou. Sa quatrième valeur, `9in`, est l'étalement : l'ombre grandit de 9 × 96 = 864px de chaque côté. C'est aussi un carré penché, mais si grand qu'il couvre tout le canevas.

### 5. Le premier carré est un trou

html n'a pas de fond, il ne peint donc aucun carré. L'ombre géante n'en peint pas non plus : une ombre n'est jamais dessinée sous sa propre boîte, même quand la boîte est transparente. Les 100 × 100px de html restent vides, et la page blanche se voit au travers.

Je l'ai vérifié avec deux variantes. Avec `color:red`, trois carrés deviennent rouges et le premier reste blanc. Avec `background:red` en plus sur html, ce fond va à tout le canevas : seul le premier carré devient rouge.

Le trou coupe aussi l'ombre `7ch 7ch`, là où elle passe sous html. Cela ne se voit pas, car l'ombre et la page sont blanches toutes les deux.

### 6. Le bleu-vert vient en dernier

La première ombre de la liste est peinte au-dessus, et la dernière tout en dessous. Avec l'ombre bleu-vert en premier, elle couvre les trois autres. Il ne reste que le trou, et 27 340 pixels changent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le premier carré ne coûte ni ombre ni fond. Avec `background:#51A495` sur html, le trou devient bleu-vert, et il faut une ombre intérieure pour le peindre en blanc : `inset 9in 0`. Cela prend 120 caractères, et 209 pixels des bords changent très légèrement.
- `color:fff` colore trois ombres d'un coup. Avec `#fff` écrit dans chacune, la même image prend 108 caractères.
- `color` accepte `fff` sans `#` en mode quirks. Avec `#fff`, la même image prend 107 caractères. `box-shadow` ne l'accepte pas : avec `fff` dans chaque ombre, toute la déclaration est ignorée, et la page est blanche.
- `margin:15%65%35%40` se passe d'espace après un `%`. En pixels, `60 260 140 40`, la même image prend 108 caractères.
- La dernière marge est `40`, pas `10%`. Avec `10%`, la même image prend 107 caractères.
- Les ombres ont besoin d'une unité, même en mode quirks. Avec `px` pour les six décalages, la même image prend 113 caractères.
- Le mélange de `ch` et de `em` a une raison. Avec `ch` seulement, `-8em` devient `-16ch`, et la même image prend 107 caractères. Avec `em` seulement, 56, 120 et 184px demandent des décimales (`3.5em`, `7.5em`, `11.5em`), et elle en prend 113.
- `9in` est une grande longueur en trois caractères. L'étalement doit atteindre le coin en bas à droite du canevas : `304px` donne la même image en 108 caractères, et avec `303px` un pixel change.
- `rotate:45deg` est une propriété à part entière. Avec `transform:rotate(45deg)`, la même image prend 117 caractères.
- Pas d'espace avant le `#` du bleu-vert. Avec un espace, la même image prend 107 caractères. L'espace avant `-4em` doit rester : `15ch-4em` n'est pas une longueur valide, toutes les ombres sont perdues, et la page est blanche.
- `&` désigne html en un caractère. Avec `html`, la même image prend 109 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 115 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 493 pixels diffèrent de la cible. Ils sont tous sur les bords en biais des carrés, à moins de 1,3px de ces bords. Les décalages sont des multiples de 8px, les centres des ombres sont donc jusqu'à 0,8px à côté des positions rondes ci-dessus. Ce n'est pas la seule cause : avec des décalages décimaux qui mettent les trois ombres sur ces positions, 1 588 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, le `40` et le `fff` sont ignorés, et 41 107 pixels changent. Écrire `40px` et `#fff` ne suffit pas : html ne remplit plus la hauteur, et 35 997 pixels changent. Avec `height:100px` en plus, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
