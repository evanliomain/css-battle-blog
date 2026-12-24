---
title: "Même le canevas est une ombre : trois cartes en 191 caractères"
ref: 2025-06-11
permalink: /fr/2025/06/11/meme-le-canevas-est-une-ombre/
description: "Comment une seule liste de trois ombres, partagée par cinq boîtes, dessine le fond, les cartes, les disques et les barres de la cible CSS Battle du 11 juin 2025."
target: /assets/targets/2025-06-11.png
target_url: https://cssbattle.dev/play/o5XdEViDmsXrAE0T80BY
colors: ["#eed9d9", "#66284a"]
player: evanliomain
chars: 191
score: 664.78
match: 100
code: |
   <p><p><p><style>&,p{color:EED9D9}*{box-shadow:inset 0 4in,-29mm 0,29mm 0;*{margin:80 160;color:66284A;border-radius:.6em;*{margin:-3 15 30;height:50;font:900%a;+*{margin:10;height:10;font:0"
---

La cible du 11 juin montre trois cartes verticales prune sur un fond rose pâle. Leurs coins sont arrondis. Chaque carte contient un disque et, dessous, deux barres fines, le tout de la couleur du fond. Je dessine tout avec une seule liste de trois ombres, partagée par toutes les boîtes. La première ombre remplit la boîte de l'intérieur, les deux autres la copient à gauche et à droite. Même le rose du canevas est une ombre.

Les **Couleurs pédagogiques** montrent quelle boîte dessine quoi, et la **Vue large** montre les copies qui tombent hors du canevas.

{% include animations/2025-06-11.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                          /* une ligne de texte dans body, invisible */
<p><p><p>                       /* un disque et deux barres */
<style>
&, p { color: EED9D9 }          /* html et les trois p : rose */
* {                             /* toutes les boîtes */
  box-shadow:
    inset 0 4in,                /* remplit la boîte */
    -29mm 0,                    /* une copie à gauche */
    29mm 0;                     /* une copie à droite */
  * {                           /* body et les p */
    margin: 80 160;             /* body : 80 × 140px */
    color: 66284A;              /* prune, pour body seulement */
    border-radius: .6em;        /* 9,6px sur body */
    * {                         /* les trois p */
      margin: -3 15 30;
      height: 50;               /* le premier p : 50 × 50px */
      font: 900%a;              /* 144px, pour l'arrondi */
      + * {                     /* le deuxième et le troisième p */
        margin: 10;
        height: 10;             /* 60 × 10px */
        font: 0"                /* pas d'arrondi */
```

## Comment ça marche

### 1. Cinq boîtes, quatre règles imbriquées

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans le dernier p. head et style ne sont pas affichés, il reste donc cinq boîtes : html, body et trois p.

Chaque `*` placé dans un autre descend d'un niveau :

- le premier `*` vise tout, html compris ;
- le deuxième vise ce qui est dans html, donc body et les p ;
- le troisième vise ce qui est dans body, donc les trois p ;
- `+*` vise un p qui en suit un autre, donc le deuxième et le troisième.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 160 à 240 | 80 à 220 | 80 × 140px |
| premier p | 175 à 225 | 95 à 145 | 50 × 50px |
| deuxième p | 170 à 230 | 175 à 185 | 60 × 10px |
| troisième p | 170 à 230 | 195 à 205 | 60 × 10px |

### 2. Une ombre à la place d'un fond

`inset 0 4in` est une ombre intérieure, décalée de 4in vers le bas, soit 384px. Elle couvre la boîte depuis le haut, sur 384px. Aucune boîte n'est aussi haute ici : html, la plus haute, fait 300px. L'ombre les remplit toutes.

Aucune couleur n'est écrite dans les ombres. Une ombre sans couleur prend la couleur du texte de sa boîte. `color` suffit donc pour peindre :

- `&` est html : son ombre peint tout le canevas en rose ;
- body reçoit le prune de la deuxième règle ;
- cette règle vise aussi les p, mais `p`, dans la première règle, les vise également. Un nom de balise pèse plus que `*`, les p restent donc roses.

### 3. Deux copies de chaque boîte

`-29mm 0` et `29mm 0` n'ont pas de flou. Ces ombres copient la forme de la boîte, coins arrondis compris, à gauche et à droite. 29mm font 29 × 96 / 25,4, soit 109,61px.

body devient trois cartes. Le premier p devient trois disques, et chacun des deux autres devient trois barres. Les p sont peints après body, leurs copies passent donc par-dessus celles de body. Les copies de html partent des bords du canevas vers l'extérieur : on ne les voit jamais.

### 4. Une ligne de texte pour descendre le disque

Le code commence par un espace insécable. Le navigateur ne le supprime pas, contrairement à un espace normal : c'est un caractère, placé dans body avant le premier p. Il est invisible, mais il ouvre une ligne de texte. Dans mon Chrome, cette ligne fait 18px de haut.

Le disque commence sous cette ligne. Sa marge de -3px le remonte un peu : 80 + 18 − 3 = 95. C'est là que le disque commence sur la cible.

Sans l'espace insécable, il n'y a pas de ligne, et rien entre le haut de body et la marge du p. Les -3px traversent alors body : body commence à y = 77, et le disque aussi.

### 5. Un disque, puis des barres carrées

Toutes les boîtes dans html ont un arrondi de `.6em`, une taille qui suit la police :

- body a la police par défaut, 16px : 9,6px, un coin arrondi ;
- sur le premier p, `900%` donne une police de 144px, donc un arrondi de 86,4px. C'est plus que la moitié de ses 50px, et le carré devient un disque ;
- sur les deux barres, `font:0"` donne une police de 0. L'arrondi vaut 0 aussi, et les bouts sont carrés.

Aucun p ne contient de texte visible, la taille de la police ne change donc rien d'autre.

### 6. Les espacements

Les marges qui se touchent ne s'ajoutent pas : la plus grande gagne. Entre le disque et la première barre, il y a 30px d'un côté et 10px de l'autre. L'écart est de 30px, et la barre commence à 145 + 30 = 175. Entre les deux barres, 10px et 10px donnent 10px.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| cartes | 50 à 130, 160 à 240, 270 à 350 | 80 à 220 | 80 × 140px chacune |
| disques | 65 à 115, 175 à 225, 285 à 335 | 95 à 145 | 50 × 50px chacun |
| barres | 60 à 120, 170 à 230, 280 à 340 | 175 à 185, 195 à 205 | 60 × 10px chacune |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre intérieure remplace les fonds. Avec `background:currentColor` à sa place, le code prend 203 caractères, et seuls 74 pixels changent, sur les bords ronds et aux coins des barres.
- `4in` doit dépasser 300px. Avec `3in` (191 caractères aussi), l'ombre s'arrête à 288px : les 12 dernières lignes du canevas restent blanches, soit 4 800 pixels.
- `29mm` prend un caractère de moins que `110px`, et la valeur est écrite deux fois. Avec `110px`, le code prend 193 caractères, et 1 166 pixels changent, car les copies bougent de 0,39px.
- L'espace insécable est un seul caractère. Sans lui (190 caractères), 10 736 pixels changent.
- Le `-3` met le disque à la bonne hauteur. Avec `0` (190 caractères), le disque et les barres sont 3px plus bas, et 3 614 pixels changent.
- `font:0"` rend les barres carrées. Sans cette déclaration ni le `;` qui la précède (183 caractères), les bouts des barres sont ronds, et 286 pixels changent. Avec `border-radius:0` à la place, la même image prend 199 caractères.
- `font` a besoin d'un nom de police. Dans `font:0"`, un guillemet jamais fermé suffit : c'est un nom vide. Avec `font:0 a`, la même image prend 192 caractères. Après un `%`, le nom peut suivre sans espace : avec `900% a`, c'est aussi 192 caractères.
- Les règles sont imbriquées. Avec `*{`, `* *{`, `p{` et `p+p{` écrites côte à côte, la même image prend 194 caractères.
- Les couleurs n'ont pas de `#` : le mode quirks l'accepte dans `color`. Avec les deux `#`, la même image prend 193 caractères.
- Les marges et les hauteurs n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 207 caractères.
- Rien n'est fermé à la fin. Avec le guillemet, les quatre accolades et `</style>`, la même image prend 204 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 339 pixels diffèrent de la cible. Ils touchent tous le bord d'une forme. 560 sont sur les bords rectilignes, à gauche et à droite des cartes latérales et de leurs barres : les copies sont à 109,61px, et la cible les a à 110px. Avec `110px`, tous les bords rectilignes sont identiques, et 757 pixels diffèrent encore, tous sur les bords ronds.

La page ne doit pas avoir de doctype. Avec un doctype, les couleurs sans `#` et les tailles sans unité sont ignorées, et tout le canevas change. Ajouter `#` et `px` ne suffit pas : html s'arrête à y = 285, body ne fait que 125px de haut, et 9 724 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
