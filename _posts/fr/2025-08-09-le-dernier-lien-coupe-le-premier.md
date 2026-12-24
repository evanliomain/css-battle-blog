---
title: "Le dernier lien coupe le premier : un m épais aux pieds foncés en 167 caractères"
ref: 2025-08-09
permalink: /fr/2025/08/09/le-dernier-lien-coupe-le-premier/
description: "Comment trois liens vides, avec les cinq mêmes ombres, dessinent le m épais de la cible CSS Battle du 9 août 2025, et pourquoi le dernier lien peint par-dessus le premier."
target: /assets/targets/2025-08-09.png
target_url: https://cssbattle.dev/play/yuLGghavS4svI2C2XqmE
colors: ["#fade8b", "#31938c", "#135853"]
player: selenit
chars: 167
score: 681.43
match: 100
code: |
  <a><a><a><style>&,a{color:FADE8B;box-shadow:0 1in,0 0 0 5ch#31938C,5ch 74q#135853,-4in 0 0 163q,inset 0 5in;*{padding:65q 30;border-radius:1in 1in 0 0;margin:65 45 0-5
---

La cible du 9 août montre un m turquoise épais sur un fond jaune pâle. Il a deux arches entières, une troisième coupée net à gauche, et trois jambes aux pieds plus foncés. Ilya Streltsyn met trois liens vides côte à côte et donne à chacun les cinq mêmes ombres. Deux ombres dessinent le m. Les trois autres ont la couleur du fond : elles remplissent les arches, les ouvrent en bas, et coupent la première.

Les **Couleurs pédagogiques** montrent les ombres pâles, et la **Vue large** montre où va la plus grande.

{% include animations/2025-08-09.html lang=page.lang %}

## Le code, aéré

```css
<a><a><a>                     /* trois liens vides, côte à côte */
<style>
&, a {                        /* html et les trois liens */
  color: FADE8B;              /* la couleur des ombres pâles */
  box-shadow:                 /* la première est peinte au-dessus */
    0 1in,                    /* copie pâle, 96px plus bas */
    0 0 0 5ch#31938C,         /* anneau turquoise, 40px d'épaisseur dans mon Chrome */
    5ch 74q#135853,           /* copie foncée : 40px à droite, 69,92px plus bas */
    -4in 0 0 163q,            /* copie pâle : 384px à gauche, agrandie de 154,02px */
    inset 0 5in;              /* remplit la boîte elle-même */
  * {                         /* body et les liens */
    padding: 65q 30;          /* 61,42px et 30px */
    border-radius: 1in 1in 0 0;  /* 30px sur les liens */
    margin: 65 45 0-5         /* 65px, 45px, 0 et -5px */
```

## Comment ça marche

### 1. Trois liens côte à côte

Un lien ne peut pas contenir un autre lien. Quand le navigateur rencontre un nouveau `<a>`, il ferme le précédent. Les trois liens ne sont donc pas l'un dans l'autre : ils sont voisins, dans body. La balise `<style>` se retrouve dans le dernier, et elle n'est pas affichée.

Les liens sont vides et restent en ligne. Une boîte en ligne ignore les marges du haut et du bas, mais son padding est peint. Sur les côtés, le padding leur donne 30 + 30 = 60px de large. Les marges laissent 45 − 5 = 40px entre deux liens.

`*` vise aussi body, avec les mêmes valeurs :

- à gauche, le premier lien commence à −5 + 30 − 5 = 20px ;
- en haut, la marge de body donne 65px. Son padding fait descendre la ligne de 61,42px, et le padding des liens remonte de la même longueur. Les liens commencent à y = 65.

| | x | y |
| --- | --- | --- |
| lien 1 | 20 à 80 | 65 à 205,81 |
| lien 2 | 120 à 180 | 65 à 205,81 |
| lien 3 | 220 à 280 | 65 à 205,81 |

J'ai mesuré ces boîtes dans mon Chrome. La hauteur est de deux fois 61,42px, plus 18px pour le texte vide.

### 2. Une ombre intérieure en guise de fond

Il n'y a pas de `background` dans le code. `inset 0 5in` est une ombre intérieure descendue de 480px. Les boîtes sont moins hautes que ça : l'ombre les remplit donc en entier. Elle n'a pas de couleur à elle, elle prend celle du texte, `FADE8B`.

`&` vise html, qui a les mêmes ombres. html fait 400 × 300px, tout le canevas, et son ombre intérieure peint le fond. body n'a pas d'ombre.

### 3. Un anneau qui fait les arches

`0 0 0 5ch` ne bouge pas, mais grandit de 40px de chaque côté. Cette ombre fait un anneau turquoise autour de chaque lien, de 60 + 2 × 40 = 140px de large.

L'écart entre deux liens fait 40px, autant que l'épaisseur de l'anneau. Le côté droit d'un anneau et le côté gauche du suivant sont donc au même endroit : deux arches, une seule jambe.

`1in` est trop grand pour les coins. Deux rayons de 96px demandent 192px, et la boîte n'en fait que 60 de large. Le navigateur les réduit à 30px chacun, et le haut de la boîte devient un demi-cercle. L'anneau suit cette forme. Les coins du bas ne sont pas arrondis.

### 4. Les pieds foncés

`5ch 74q` est une copie foncée de la boîte, 40px plus à droite et 69,92px plus bas. Elle est aussi large que la boîte, 60px, et couvre la jambe de droite et 20px de l'ouverture de l'arche.

Elle vient après l'anneau dans la liste, elle est donc dessous. L'anneau s'arrête 40px sous la boîte, la copie foncée 69,92px dessous. Ce qui dépasse fait 29,92px de haut.

### 5. La première ombre ouvre les arches

L'anneau a aussi un côté en bas, qui ferme l'arche. `0 1in` est une copie de la boîte de la couleur du fond, 96px plus bas. C'est la première de la liste, elle est donc peinte par-dessus l'anneau et la copie foncée. Elle cache le bas de l'anneau, et les 20px de la copie foncée qui sont dans l'ouverture. Les pieds ont exactement la largeur des jambes.

### 6. Le dernier lien coupe le premier

`-4in 0 0 163q` est une copie pâle qui part de 384px à gauche et grandit de 154,02px de chaque côté. Son bord droit est à 384 − 154,02 = 229,98px à gauche du bord droit de son lien :

- pour le lien 1, elle s'arrête à x = -149,98 ;
- pour le lien 2, à x = -49,98 ;
- pour le lien 3, à x = 50,02.

Les deux premières restent hors du canevas. La troisième couvre toute la gauche du canevas, de haut en bas. Les liens sont peints dans l'ordre du code : cette ombre du lien 3 passe donc par-dessus le lien 1 et son anneau. Elle cache tout ce qui est à gauche de x = 50, et la première arche perd sa jambe gauche.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| jambes | 80 à 120, 180 à 220, 280 à 320 | jusqu'à 245 |
| pieds | les mêmes | 245 à 275 |
| ouvertures | 120 à 180, 220 à 280 | à partir de 65 |
| haut des arches | | 25 |
| coupe à gauche | 50 | 25 à 65 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres suffit pour les trois liens et html. Avec seulement deux liens (164 caractères), il manque une arche et un pied, et 18 265 pixels changent.
- Les liens se ferment l'un l'autre. Avec `<b>` à la place de `<a>`, et `b` dans le sélecteur (167 caractères aussi), les boîtes sont l'une dans l'autre : la plus grande fait 260px de large, et 45 404 pixels changent.
- `&` a deux rôles. Il donne l'ombre intérieure à html, et il permet au `*` placé dans la règle de viser body et les liens. Avec `a{` seul (165 caractères), les 120 000 pixels changent.
- `color:FADE8B` sert à trois ombres. Avec `#FADE8B` écrit dans chacune, la même image prend 175 caractères.
- `FADE8B` économise le `#`. Avec lui, la même image prend 168 caractères.
- `inset 0 5in` est plus court qu'un fond. Avec `background:#FADE8B` à la place, le code prend 174 caractères, et 59 pixels changent sur les bords des arches.
- `4in` donne la même image que `5in` dans l'ombre intérieure. `3in` ne fait que 288px : une partie des 12 derniers pixels du canevas reste blanche, soit 2 400 pixels.
- L'ordre de la liste compte. Avec l'anneau avant `0 1in` (167 caractères aussi), les arches restent fermées en bas, et 6 000 pixels changent. Avec la copie foncée avant l'anneau (167 caractères aussi), elle couvre une partie de la dernière jambe, et 4 264 pixels changent.
- Sans `0 1in` (161 caractères), 7 800 pixels changent. Sans la copie foncée (152 caractères), les 3 600 pixels des pieds disparaissent. Sans `-4in 0 0 163q` (153 caractères), la jambe gauche revient, et 5 841 pixels changent.
- `1in` est plus court que `30px`. Avec `30px 30px 0 0`, la même image prend 169 caractères. Avec `border-radius:1in` (159 caractères), les coins du bas sont arrondis aussi, et 3 382 pixels changent.
- `45` et `-5` comptent pour les liens et pour body. Avec `40` et `0` (167 caractères aussi), les liens sont toujours espacés de 40px, mais le m est 10px trop à droite, et 15 470 pixels changent.
- `5ch`, `1in` et `74q` prennent chacun un caractère de moins que `40px`, `96px` et `70px`, et `-4in` deux de moins que `-384px`. Chacune de ces valeurs donne la même image. `5ch` sert deux fois.
- Les marges et le padding des côtés n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 175 caractères.
- Pas d'espace avant un `#`, ni avant le signe moins de `0-5`. Chaque espace ajouterait un caractère, pour la même image.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 169 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 177 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 259 pixels diffèrent de la cible :

- 242 sont sur deux lignes, y = 245 et y = 275 : les pieds vont de 246 à 276 dans mon rendu, et de 245 à 275 dans la cible ;
- 285 sont le long de la coupe à x = 50, avec 3 niveaux d'écart au plus. Le bord est à 50,02 ;
- 732 sont autour des arches, au-dessus de y = 100 : 518 sur leurs bords, et 214 autres avec 3 niveaux d'écart au plus.

Pour les pieds, c'est la hauteur du texte vide qui fait la différence. Avec `padding:65q 30 64q`, les liens font 0,94px de moins en hauteur, les pieds vont de 245 à 275, et 1 023 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, la couleur, le padding et les marges sont ignorés, et 116 035 pixels changent. Avec `#FADE8B` et les `px` écrits, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
