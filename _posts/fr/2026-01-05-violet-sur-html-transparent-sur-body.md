---
title: "Violet sur html, transparent sur body : un peigne à deux rangées de dents en 107 caractères"
ref: 2026-01-05
permalink: /fr/2026/01/05/violet-sur-html-transparent-sur-body/
description: "Comment html et body partagent un seul dégradé conique, et comment une variable en retire le violet sur body, dans la cible CSS Battle du 5 janvier 2026."
target: /assets/targets/2026-01-05.png
target_url: https://cssbattle.dev/play/Blb7MuTMOoVdpEa6CYY3
colors: ["#8647e6", "#efeb99"]
player: saschaadams
chars: 107
score: 744.26
match: 100
code: |
  <StYle>*{background:conic-gradient(var(--b,#8647E6)75%,#EFEB99 0)4px 0/7em 85vw;*{margin:130 56 0;--b:#0000
---

La cible du 5 janvier montre un peigne jaune pâle sur un fond violet. Il a quatre larges dents vers le haut, trois vers le bas, et une bande horizontale entre les deux. Sascha Adams dessine les quatre dents du haut avec html et les trois du bas avec body, à partir du même dégradé. Une variable rend le violet de ce dégradé transparent, sur body seulement.

Les **Couleurs pédagogiques** permettent de distinguer les dents de html de celles de body, et la **Vue large** montre les tuiles qui dépassent du canevas.

{% include animations/2026-01-05.html lang=page.lang %}

## Le code, aéré

```css
<StYle>
* {                                  /* html et body */
  background:
    conic-gradient(
      var(--b, #8647E6) 75%,         /* html : violet, body : rien */
      #EFEB99 0                      /* le dernier quart : jaune */
    )
    4px 0 /                          /* première tuile, à 4px du bord gauche */
    7em 85vw;                        /* des tuiles de 112 × 340px */
  * {                                /* body */
    margin: 130 56 0;                /* une boîte de 288 × 170px */
    --b: #0000                       /* transparent */
```

## Comment ça marche

### 1. Deux boîtes, l'une dans l'autre

Seuls html et body sont affichés : head et style ne le sont pas. Le `*` extérieur vise les deux boîtes, elles ont donc le même fond. Le `*` imbriqué demande un élément placé dans un autre : il vise body, mais pas html.

Les noms de balises HTML ne tiennent pas compte des majuscules : `<StYle>` est une simple balise `<style>`.

### 2. Une tuile avec un quart jaune

Un dégradé conique tourne dans le sens des aiguilles d'une montre autour du centre de sa tuile, en partant du haut. Ici, la première couleur va jusqu'à 75%, soit trois quarts de tour. Le jaune vient ensuite, avec une position de `0`. Il ne peut pas revenir avant les 75%, il commence donc juste là, avec un bord net. Il remplit le dernier quart : celui en haut à gauche.

La tuile fait `7em` de large et `85vw` de haut. La police fait 16px et le canevas 400px de large : la tuile mesure donc 112 × 340px. Le quart jaune mesure 56 × 170px.

### 3. Les dents de html

Le fond de html passe à tout le canevas. La première tuile commence à x = 4, et les suivantes arrivent tous les 112px. Chacune apporte une barre jaune aussi large que le vide qui la suit.

Le jaune s'arrête à la moitié de la tuile, à y = 170. La rangée de tuiles suivante commencerait à y = 340, sous le canevas. Le reste est donc violet.

### 4. La boîte de body

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et body remplit la hauteur du canevas, moins ses marges. `margin:130 56 0` veut dire 130px en haut, 56px de chaque côté et 0 en bas. Je mesure une boîte de 288 × 170px, de (56 ; 130) à (344 ; 300).

### 5. Les mêmes tuiles, sans le violet

body a le même fond, mais ses tuiles partent de sa propre boîte. La première est à x = 56 + 4 = 60 et y = 130. C'est une demi-tuile à droite de celles de html : les barres jaunes de body tombent sous les vides.

`var(--b,#8647E6)` lit la variable `--b`, et prend le violet si elle n'existe pas. `--b` n'est définie que sur body, et une variable ne remonte jamais au parent. html est donc violet, et body reçoit `#0000`, qui est transparent. Trois quarts de ses tuiles laissent voir l'image de html.

body fait 170px de haut, exactement la hauteur d'un quart jaune. Ses barres descendent jusqu'en bas du canevas.

### 6. La bande du milieu

Sur la cible, les barres sont ici :

| | x | y |
| --- | --- | --- |
| html | 4 à 60, 116 à 172, 228 à 284, 340 à 396 | 0 à 170 |
| body | 60 à 116, 172 à 228, 284 à 340 | 130 à 300 |

Aucune barre ne dessine la bande. Entre y = 130 et y = 170, les deux séries sont présentes. Chaque barre de body remplit un vide de html, bord à bord : le jaune va donc de x = 4 à x = 396 sans interruption. La bande fait 40px de haut.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul fond sert deux fois. Avec le violet écrit directement et `background-image:conic-gradient(#0000 75%,#EFEB99 0)` sur body, la même image prend 142 caractères.
- La valeur de repli économise une déclaration. Avec `--b:#8647E6;` dans la règle extérieure et `var(--b)` dans le dégradé, la même image prend 111 caractères.
- Sans `--b:#0000` (97 caractères), body est violet aussi. Il recouvre les dents de html de y = 130 à y = 170, et 4 800 pixels changent.
- `#0000` fait 5 caractères. Avec `transparent`, la même image en prend 113.
- `#EFEB99 0` est plus court que `#EFEB99 75%` : avec ce dernier, la même image prend 109 caractères.
- Le jaune vient en dernier. Avec `#EFEB99 25%,var(--b,#8647E6)0`, il passe dans le quart en haut à droite. Les tuiles doivent alors commencer à `60px`, et la même image prend 108 caractères.
- `7em` prend deux caractères de moins que `112px`, et `85vw` un de moins que `340px`, pour la même image.
- La hauteur de la tuile est nécessaire. Avec `7em` seul (102 caractères), chaque tuile prend la hauteur de sa boîte. Le jaune s'arrête à y = 150 sur html et à y = 215 sur body, et 24 360 pixels changent.
- `margin:130 56 0` a trois valeurs, et le côté gauche copie le droit. Avec `margin:130 56` (105 caractères), 130px sont pris en bas aussi : body ne fait plus que 40px de haut, et 21 840 pixels changent.
- La règle est imbriquée. Avec `}*>*{` à la place de `;*{`, la même image prend 109 caractères.
- Pas d'unité dans les marges. Avec `px`, la même image prend 111 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible, tant que les barres de défilement sont masquées. html mesure 430px de haut, plus que le canevas : la page peut donc défiler. Avec une barre de défilement visible de 15px, body perd 15px de large, et sa dernière dent s'arrête à x = 329 au lieu de 340.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées et body n'a aucune hauteur : ses dents disparaissent, et 28 560 pixels changent. Avec des `px` dans les marges et `height:170px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
