---
title: "Un repli pour html, une variable pour body : trois carrés emboîtés en 144 caractères"
ref: 2026-02-16
permalink: /fr/2026/02/16/un-repli-pour-html-une-variable-pour-body/
description: "Comment une seule liste de trois ombres, partagée par html et body, dessine la cible CSS Battle du 16 février 2026, trois carrés emboîtés aux couleurs échangées."
target: /assets/targets/2026-02-16.png
target_url: https://cssbattle.dev/play/2GWqU26q1RUy38JJB8aP
colors: ["#11092d", "#4a9a86", "#ffca00"]
player: emohdaziz
chars: 144
score: 701.39
match: 100
code: |
  <style>*{background:#11092d;margin:40 145 150;color:4A9A86;*{margin:30;color:FFCA00;--x:#4a9a86}box-shadow:15ex 0,-15ex 0,0 15ex var(--x,#ffca00
---

La cible du 16 février montre trois carrés en V, sur un bleu très sombre. Les deux du haut sont vert-gris avec un centre jaune. Celui du bas est jaune avec un centre vert-gris. Mohamed Ali dessine les six carrés avec six ombres, mais n'écrit qu'une seule liste de trois. html et body la partagent : html fait les grands carrés, body les petits. Une variable que seul body possède échange les deux couleurs en bas.

Les deux boîtes ont elles-mêmes la couleur du canevas. Avec les **Couleurs pédagogiques**, on les voit, et chaque ombre a un contour de la couleur de sa boîte.

{% include animations/2026-02-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                      /* html et body */
  background: #11092d;   /* bleu très sombre */
  margin: 40 145 150;    /* html fait 110 × 110, en (145 ; 40) */
  color: 4A9A86;         /* vert-gris : les ombres de côté de html */
  * {                    /* tout ce qui est dans html : body */
    margin: 30;          /* body fait 50 × 50, en (175 ; 70) */
    color: FFCA00;       /* jaune : les ombres de côté de body */
    --x: #4a9a86         /* vert-gris : l'ombre du bas de body */
  }
  box-shadow:            /* pour html et body */
    15ex 0,              /* à droite, de la couleur du texte */
    -15ex 0,             /* à gauche, de la couleur du texte */
    0 15ex var(--x, #ffca00   /* en bas, de couleur --x, ou jaune sans elle */
```

## Comment ça marche

### 1. Deux règles pour deux boîtes

`*` vise tous les éléments : html, head, style et body. Le `*` imbriqué vise tous les éléments placés dans un autre, donc tous sauf html. head et style ne sont pas affichés. Il reste deux boîtes visibles : html reçoit seulement la règle extérieure, et body reçoit les deux.

Les deux règles ont le même poids, zéro. Quand elles fixent la même propriété, la dernière dans le code gagne. Pour `margin` et `color`, c'est la règle imbriquée.

### 2. La boîte de html

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px dans `margin`. Les trois valeurs sont le haut, les deux côtés et le bas.

html fait 400 - 145 - 145 = 110px de large. En mode quirks, il remplit aussi la hauteur de la fenêtre, moins ses marges : 300 - 40 - 150 = 110px. La boîte va de (145 ; 40) à (255 ; 150).

### 3. La boîte de body

En mode quirks, body remplit html de la même façon. Avec 30px de chaque côté, il fait 110 - 30 - 30 = 50px de large et de haut. La boîte va de (175 ; 70) à (225 ; 120), au centre de html.

### 4. Deux boîtes qu'on ne voit pas

Le fond de html est peint sur tout le canevas. Le fond de body reste dans sa boîte, parce que html en a déjà un. C'est le même bleu sombre, ce carré de 50 × 50 ne se voit donc pas. J'ai vérifié avec un fond rouge sur body : un carré rouge apparaît à cet endroit, entre les deux carrés du haut.

### 5. Une ligne après le bloc imbriqué

`box-shadow` est écrit après le bloc imbriqué, mais il appartient toujours au `*` extérieur. html et body reçoivent donc tous les deux la liste.

Il garde aussi sa place dans l'ordre : après la règle imbriquée. J'ai vérifié avec un `box-shadow:none` à la fin du bloc imbriqué : rien ne change, la liste vient plus tard et gagne. Quand j'écris plutôt la liste avant le bloc imbriqué, `none` gagne et les trois petits carrés disparaissent.

### 6. Les deux ombres de côté

Une ombre est une copie de sa boîte, déplacée par les deux longueurs. `15ex 0` en envoie une à droite et `-15ex 0` une à gauche. Un ex est la hauteur d'un x minuscule dans la police de l'élément. html et body ont la même police, leurs ombres se déplacent donc de la même distance, et chaque petit carré reste au centre du grand.

Ces deux ombres n'ont pas de couleur dans la liste, elles prennent donc la couleur du texte de leur boîte. C'est vert-gris pour html et jaune pour body.

Sur la cible, les grands carrés vont de x = 35 à 145 et de 255 à 365. Les petits vont de x = 65 à 115 et de 285 à 335.

### 7. L'ombre du bas

En bas, les couleurs sont inversées. La couleur du texte ne serait pas la bonne, cette ombre a donc la sienne : `var(--x,#ffca00`. Ça veut dire : prendre la variable `--x`, ou `#ffca00` s'il n'y en a pas.

`--x` n'est fixée que dans la règle imbriquée. Une variable descend du parent à l'enfant, jamais l'inverse : html ne l'a donc pas et prend le jaune de repli. body l'a, et prend le vert-gris.

Sur la cible, le grand carré jaune va de (145 ; 150) à (255 ; 260), et le petit carré vert-gris de (175 ; 180) à (225 ; 230).

### 8. Les petits sur les grands

body est dans html, il est donc peint après, avec ses ombres. Les trois petits carrés se posent sur les trois grands.

### 9. Avec ou sans #

En mode quirks, `color` accepte une couleur sans son `#`. Ça marche pour `FFCA00`, et aussi pour `4A9A86`, qui commence par un chiffre.

`box-shadow` n'a pas cette exception. Et une variable n'est que du texte, mis en place avant la lecture de la ligne : avec `--x:4a9a86`, la liste d'ombres de body contient une couleur que `box-shadow` ne sait pas lire. Toute la liste est abandonnée, pas seulement cette ombre.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une liste pour deux boîtes. Avec un `box-shadow` complet dans chaque règle et sans variable, la même image prend 163 caractères.
- La valeur de repli économise une déclaration. Avec `--x:#ffca00` dans la règle extérieure et `var(--x` dans la liste, la même image prend 148 caractères.
- La liste vient en dernier, il n'y a donc rien à fermer : la fin du fichier ferme le `var()`, la règle et la balise `<style>`. Avec la règle imbriquée en dernier, le `)` devient nécessaire, et la même image prend 145 caractères. En fermant tout, elle en prend 154.
- `color` se passe de `#`, deux fois. Avec eux, la même image prend 146 caractères.
- Le `#` de `--x` est nécessaire. Sans lui (143 caractères), body perd ses trois ombres, et 7 650 pixels changent.
- La variable est nécessaire. Sans `--x:#4a9a86` (132 caractères), le petit carré du bas est jaune sur jaune, et 2 550 pixels changent.
- La valeur de repli l'est aussi. Avec `var(--x` seul (136 caractères), html n'a pas de couleur valable pour sa troisième ombre et perd les trois, et 28 290 pixels changent.
- Le deuxième `color` est nécessaire. Sans lui (131 caractères), les petits carrés du haut sont vert-gris sur vert-gris, et 5 100 pixels changent.
- Le sélecteur extérieur doit viser body aussi. Avec `&`, qui est html seul, la longueur est la même, mais body n'a plus aucune ombre, et 7 650 pixels changent.
- `*` suffit pour body. Avec `body` à la place, la même image prend 147 caractères.
- Trois valeurs suffisent pour les marges de html, parce que celle de gauche copie celle de droite. Avec `40 145 150 145`, la même image prend 148 caractères.
- En mode quirks, les marges se passent d'unité. Avec `px` sur les quatre nombres, la même image prend 152 caractères.
- `15ex` fait un caractère de moins que `110px`, et il est écrit trois fois.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), les carrés sont un peu trop près du centre. La police par défaut est Times en 16px, et 15ex y vaut 107,7px, mais la cible place les carrés à 110px. Les bords extérieurs des grands carrés et deux bords de chaque petit sont décalés de 2,3px, et 1 890 pixels diffèrent de la cible de plus de 8 dans un canal.

L'unité est la seule cause : avec `110px` à la place de `15ex` (147 caractères), mon rendu est identique à la cible au pixel près. Un ex dépend aussi de la police : dans le même Chrome, 15ex vaut 107,3px en Times New Roman et 124,5px en Arial. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
