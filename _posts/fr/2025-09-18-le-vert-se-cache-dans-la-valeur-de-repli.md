---
title: "Le vert se cache dans la valeur de repli : dix-huit carrés bleu nuit en 117 caractères"
ref: 2025-09-18
permalink: /fr/2025/09/18/le-vert-se-cache-dans-la-valeur-de-repli/
description: "Comment un dégradé conique et une variable CSS dessinent les deux bandes de carrés en quinconce de la cible CSS Battle du 18 septembre 2025."
target: /assets/targets/2025-09-18.png
target_url: https://cssbattle.dev/play/2VbWKLNikqxQBKDTX57b
colors: ["#23384b", "#00d47e"]
player: underdude
chars: 117
score: 731.15
match: 100
code: |
  <style>*{*{margin:40;--a:35vw}background:conic-gradient(at 50%5ch,#0000 75%,#23384B 0)5vw 5vw/5pc var(--a,55vw#00D47E
---

La cible du 18 septembre montre dix-huit carrés bleu nuit sur un fond vert vif. Ils forment deux bandes en quinconce, une en haut et une en bas, et chaque bande est le reflet de l'autre. Janne Ala-Äijälä donne le même dégradé répété à html et à body. Une variable change la hauteur du carreau sur body. Sa valeur de repli, utilisée seulement par html, contient aussi le vert du fond.

Les **Couleurs pédagogiques** permettent de distinguer les carrés de html de ceux de body, et la **Vue large** montre les carreaux qui dépassent du canevas.

{% include animations/2025-09-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  * {                        /* body */
    margin: 40;              /* 320 × 220px, en (40 ; 40) */
    --a: 35vw                /* hauteur du carreau : 140px, sans couleur */
  }
  background:
    conic-gradient(
      at 50% 5ch,            /* le centre : 40px, 40px */
      #0000 75%,             /* transparent sur 3/4 de tour */
      #23384B 0              /* bleu nuit sur le dernier quart */
    )
    5vw 5vw                  /* le premier carreau est décalé de 20px */
    / 5pc                    /* largeur du carreau : 80px */
    var(--a, 55vw #00D47E    /* html : carreau de 220px de haut, puis le vert */
```

## Comment ça marche

### 1. Deux boîtes

La balise `<style>` va dans head, et head n'est pas affiché. Il ne reste que html et body. Le `*` extérieur vise les deux. Le `*` imbriqué demande un élément placé dans un autre : il vise body, mais pas html.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, `40` se passe d'unité, et body remplit la hauteur que ses marges lui laissent. Je mesure :

| | x | y | taille | `--a` |
| --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px | non définie |
| body | 40 à 360 | 40 à 260 | 320 × 220px | `35vw` |

### 2. Un carré avec un dégradé conique

Un dégradé conique tourne autour de son centre, dans le sens des aiguilles d'une montre, en partant du haut. Les premiers 75 % sont transparents (`#0000`). Le bleu nuit commence à `0`, qui est plus petit que 75 %. Le navigateur le remonte donc à 75 %, et le bord est net.

Le dernier quart de tour est en haut à gauche du centre. Le carreau fait 80px de large, donc `50%` fait 40px. Dans mon Chrome, `5ch` fait 40px aussi. La partie bleu nuit est un carré de 40 × 40px, dans le coin du carreau. Tout le reste du carreau est transparent.

### 3. Une valeur de repli qui en contient deux

`var(--a,55vw#00D47E` n'a pas de parenthèse fermante : c'est la fin du fichier qui la ferme. Tout ce qui suit la virgule est la valeur de repli, `55vw#00D47E`. Ce texte prend la place de `var()`, et la fin du fond se lit ainsi :

- html n'a pas de `--a` : `5pc 55vw#00D47E`
- body a son propre `--a` : `5pc 35vw`

Dans un `background`, la hauteur du carreau vient juste après sa largeur, et la couleur peut suivre. C'est pour cela qu'une seule variable peut porter les deux. html reçoit une hauteur et une couleur. body ne reçoit qu'une hauteur : sans couleur, il est transparent, et les carrés de html restent visibles en dessous.

### 4. html dessine dix carrés

`5vw` fait 5 % des 400px du canevas : 20px. Le premier carreau part de (20 ; 20), et les autres suivent tous les 80px en largeur et tous les 220px en hauteur. Le fond de html couvre tout le canevas, vert compris.

Sur la cible, ces carrés sont à x = 20, 100, 180, 260 et 340, sur deux rangées, y = 20 et y = 240.

### 5. body dessine huit carrés

La position du carreau se compte à partir de la boîte. Pour body, cela donne 40 + 20 = 60px sur les deux axes. Les carreaux suivent toujours tous les 80px en largeur, mais tous les 140px en hauteur.

Sur la cible, ces carrés sont à x = 60, 140, 220 et 300, sur deux rangées, y = 60 et y = 200. Ils tombent entre les carrés de html, une rangée plus à l'intérieur : les coins se touchent, et les bandes sont en quinconce.

Le motif mettrait aussi des carrés à x = -20 et x = 380. Mais le fond de body s'arrête aux bords de sa boîte, x = 40 et x = 360, et ils ne sont pas peints.

### 6. Pourquoi les deux bandes se répondent

La bande du haut a d'abord html (y = 20), puis body (y = 60). Celle du bas a d'abord body (y = 200), puis html (y = 240). Ce sont les deux hauteurs de carreau qui font cela :

| | première rangée | hauteur du carreau | seconde rangée |
| --- | --- | --- | --- |
| html | 20 | 220 | 240 |
| body | 60 | 140 | 200 |

body commence 40px plus bas et son carreau est plus court de 80px. Sa seconde rangée est donc 40px plus haut.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule variable pour deux valeurs. Avec `var(--a,55vw)var(--b,#00D47E`, et `--a:35vw;--b:` sur body, la même image prend 131 caractères.
- Se passer de variable coûte plus cher. Avec `5pc 55vw` pour les deux boîtes, `background-size:5pc 35vw` sur body, et le vert dans une règle à part, `&{background-color:#00D47E`, la même image prend 146 caractères.
- La valeur de repli économise une déclaration. Avec `--a:55vw#00D47E;` dans la règle extérieure et `var(--a` à la fin, la même image prend 121 caractères.
- body ne doit pas recevoir le vert. Avec `--a:35vw#00D47E` (124 caractères), body cache les parties des carrés de html qui sont dans sa boîte, et 6 400 pixels changent.
- La règle imbriquée vient en premier. Placée après le fond, elle demande une parenthèse de plus pour fermer `var()`, et la même image prend 118 caractères.
- Le centre a besoin de sa deuxième valeur. Avec `at 50%` seul (114 caractères), il passe au milieu de chaque carreau, les carrés deviennent des rectangles plus hauts, et 26 000 pixels changent.
- `50%5ch` se passe d'espace, car `%` termine la première valeur. Avec `5ch 5ch`, la même image prend 118 caractères.
- La position a besoin de sa deuxième valeur aussi. Avec un seul `5vw` (113 caractères), les carreaux sont centrés en hauteur. Tous les carrés descendent de 20px, et 28 800 pixels changent.
- Le `0` du bleu nuit fait le bord net. Sans lui (115 caractères), la partie transparente se fond dans le bleu nuit, et 28 800 pixels changent. Avec `75%` à sa place, la même image prend 119 caractères.
- `5ch`, `5pc`, `35vw` et `55vw` prennent chacun un caractère de moins que `40px`, `80px`, `140px` et `220px`, pour la même image. Chaque `5vw` en prend un de moins que `20px`.
- Pas d'unité dans la marge. Avec `px`, la même image prend 119 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 127 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les carrés de body disparaissent, et 12 800 pixels changent. Ajouter `px` à la marge ne suffit pas : body est vide, il n'a donc pas de hauteur, et les mêmes 12 800 pixels changent. Avec `height:220px` sur body en plus, l'image est de nouveau la même que la mienne. Le juge de CSS Battle donne 100 % au code officiel.
