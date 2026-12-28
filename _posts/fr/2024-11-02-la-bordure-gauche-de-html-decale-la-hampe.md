---
title: "La bordure gauche de html décale la hampe : une lettre f en 126 caractères"
ref: 2024-11-02
permalink: /fr/2024/11/02/la-bordure-gauche-de-html-decale-la-hampe/
description: "Comment une seule bordure à deux côtés, sur html et body, dessine la barre, la hampe et la courbe de la lettre f de la cible CSS Battle du 2 novembre 2024."
target: /assets/targets/2024-11-02.png
target_url: https://cssbattle.dev/play/1TXlzJBIT9G9zjA7sMMR
colors: ["#9d92c8", "#f9ddc6"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  <style>*{margin:175 35%;border:solid#F9DDC6;border-width:40 0 0 40;*{background:#9D92C8;margin:-163 0-43;border-radius:1in 0 0
---

La cible du 2 novembre montre une grande lettre f couleur pêche pâle sur un fond lavande. Tous ses traits font 40px d'épaisseur. Le haut de la hampe tourne vers la droite, et la barre dépasse de 40px de chaque côté. Ilya Streltsyn la dessine avec html et body, et une seule bordure qui n'a que deux côtés : le haut et la gauche. Sur html, le haut fait la barre. La gauche n'a plus de hauteur pour se montrer, mais elle pousse quand même body de 40px vers la droite. C'est là que se place la hampe.

Les **Couleurs pédagogiques** permettent de distinguer les deux bordures de html, et de voir où body les couvre.

{% include animations/2024-11-02.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 175 35%;              /* html : 120px de large, intérieur de 0px */
  border: solid#F9DDC6;
  border-width: 40 0 0 40;      /* seulement le haut et la gauche */
  * {                           /* body */
    background: #9D92C8;        /* va au canevas */
    margin: -163 0-43;          /* 206px de haut, de y = 52 à y = 258 */
    border-radius: 1in 0 0      /* la courbe : 96px, réduits à 80px */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux, et leur donne la même bordure. `40 0 0 40`, c'est le haut, la droite, le bas et la gauche. Le `*` imbriqué vise ce qui est dans un autre élément. Des deux boîtes, c'est seulement body.

| | x | y | taille avec les bordures | intérieur |
| --- | --- | --- | --- | --- |
| html | 140 à 260 | 175 à 215 | 120 × 40px | 80 × 0px |
| body | 180 à 260 | 52 à 258 | 80 × 206px | 40 × 166px |

### 2. html : seulement une bordure en haut

35 % des 400px du canevas font 140px. Des deux côtés, cela laisse 400 − 2 × 140 = 120px.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Mais 2 × 175 = 350px, c'est plus que les 300px de la fenêtre. L'intérieur de html fait 0px de haut, et il ne reste que sa bordure du haut : 40px, de y = 175 à y = 215. C'est la barre du f.

### 3. Une bordure gauche réduite à son coin

Une bordure gauche longe l'intérieur de la boîte, et ici l'intérieur n'a pas de hauteur. Il n'en reste que le coin partagé avec la bordure du haut. J'ai coloré les deux côtés pour les voir : ils coupent ce carré de 40 × 40px selon sa diagonale, et la bordure gauche prend le triangle du bas, soit 800 pixels.

Elle a la même couleur que celle du haut, elle ne se voit donc pas. Mais elle prend 40px de la largeur de html. body est placé à sa droite : il commence à x = 140 + 40 = 180, et il lui reste 120 − 40 = 80px.

C'est pour cela que la barre dépasse de 40px à gauche de la hampe. Sans bordure gauche sur html, body commencerait à x = 140, comme la barre.

### 4. body : une hauteur faite de marges

`-163 0-43`, ce sont trois valeurs : -163px en haut, 0 sur les côtés, -43px en bas.

En mode quirks, body remplit l'intérieur de html, moins ses propres marges. Il y a 0px à remplir, mais les marges sont négatives, elles s'ajoutent donc : 0 + 163 + 43 = 206px. body va de 215 − 163 = 52 à 215 + 43 = 258.

html ne grandit pas. Les marges de body retirent 206px, exactement autant que sa hauteur.

Sur body, la bordure gauche a de la place : 206px. Elle fait la hampe, de x = 180 à x = 220. La bordure du haut va de x = 180 à x = 260.

### 5. La courbe

`1in 0 0` donne un seul coin arrondi, en haut à gauche. Un pouce fait 96px, mais body ne fait que 80px de large. Le navigateur réduit le rayon à 80px, et la courbe prend donc toute la largeur de body.

Le bord intérieur de la bordure a son propre rayon : 80 − 40 = 40px. Les deux quarts de cercle ont le même centre, (260 ; 132), la courbe garde donc la même épaisseur partout. Il n'y a pas de bordure à droite : elle s'arrête net à x = 260.

### 6. Un fond qui ne doit pas rester dans body

body couvre le bout de la barre, à droite, de x = 220 à x = 260. Si body y peignait son fond, ces 40 × 40 = 1 600 pixels seraient cachés.

Mais html n'a pas de fond. Dans ce cas, celui de body va à tout le canevas, et body ne peint rien entre ses bordures. Le bout de la barre reste visible.

La hampe croise aussi la barre, de x = 180 à x = 220. À cet endroit, body est peint par-dessus html, de la même couleur.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre | 140 à 260 | 175 à 215 |
| hampe, sous la courbe | 180 à 220 | 132 à 258 |
| bout plat de la courbe | finit à 260 | 52 à 92 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est partagée avec son côté gauche, même si ce côté n'ajoute rien de visible sur html. Avec seulement `border-top` sur html, il faut à body son propre `border-left` et une marge gauche de 40px, et la même image prend 145 caractères.
- `border-width` règle les deux côtés d'un coup. Avec `border-top` et `border-left` écrits en entier, la même image prend 142 caractères.
- Avec `border-width:40` (119 caractères), la bordure fait le tour des deux boîtes, et 6 370 pixels changent.
- Le fond doit être dans la règle imbriquée. Dans la première, la longueur est la même (126), mais html le reçoit aussi. body peint alors le sien, cache le bout de la barre, à droite, et 1 600 pixels changent.
- Sans le `-43`, `margin:-163 0 0` (125 caractères) arrête la hampe au bas de la barre. Il manque 1 720 pixels.
- Avec `margin:-163 0` (123 caractères), la marge du bas fait aussi -163px. La hampe descend jusqu'au bord du canevas, et 1 680 pixels changent.
- `1in` est plus grand que nécessaire, mais il prend un caractère de moins que `80px`, qui donne la même image en 127 caractères.
- Les deux zéros après `1in` gardent les autres coins carrés. Avec `1in 0` (124 caractères), le coin en bas à droite est arrondi aussi. Il entame le pied de la hampe, et 163 pixels changent. Avec `1in` seul (122 caractères), les quatre coins se partagent la largeur, la courbe rétrécit, et 2 194 pixels changent.
- La règle imbriquée ne contient que ce qui change. Avec `}* *{` après la première, la même image prend 128 caractères. Avec `}body{`, elle en prend 129.
- `0-43` n'a pas besoin d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 127 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 127 caractères.
- Les marges et la bordure n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 136 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont légèrement décalées : son fond est surtout `#9c92c7` au lieu de `#9d92c8`, et sa couleur pêche surtout `#f9ddc7` au lieu de `#f9ddc6`. Dans mon Chrome (version 159 au moment d'écrire), tous les pixels du canevas diffèrent de la cible, avec un écart qui va jusqu'à 69 niveaux sur 255 près des bords. Quand je donne à chaque pixel de la cible et de mon rendu la plus proche des deux couleurs, 74 pixels diffèrent. Ils sont tous sur le bord d'un des deux quarts de cercle. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et les épaisseurs de bordure sans unité sont ignorées, et 16 905 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 40px de haut, et 6 278 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
