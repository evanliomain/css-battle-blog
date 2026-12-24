---
title: "Le même -5em monte, puis descend : trois colonnes et trois disques en 144 caractères"
ref: 2025-11-06
permalink: /fr/2025/11/06/le-meme-5em-monte-puis-descend/
description: "Comment une seule liste de trois ombres, partagée par html et body, et une échelle négative dessinent les trois colonnes jaunes de la cible CSS Battle du 6 novembre 2025."
target: /assets/targets/2025-11-06.png
target_url: https://cssbattle.dev/play/9HjbFREQJgvRpVEv1XJD
colors: ["#556d7f", "#ebcb58"]
player: gunnar
chars: 144
score: 701.39
match: 100
code: |
  <style>*{background:#556D7F;color:EBCB58;margin:115 97%35-88;box-shadow:8em 0,252q -5em,368q 0;*{border-radius:50%;scale:1-1.61;margin:-61 0 148
---

La cible du 6 novembre montre trois colonnes jaunes sur un fond gris-bleu. À gauche et à droite, un disque est posé au-dessus d'un rectangle. Au milieu, c'est l'inverse : le rectangle est au-dessus du disque. Gunnar Bittersmann donne les trois mêmes ombres à html et à body. Celles de html font les rectangles, celles de body font les disques. Une échelle négative retourne body : le même `-5em` monte pour html et descend pour body.

Les **Couleurs pédagogiques** permettent de distinguer html et body, et la **Vue large** montre les deux boîtes garées à gauche.

{% include animations/2025-11-06.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  background: #556D7F;          /* le canevas, et les deux boîtes */
  color: EBCB58;                /* la couleur des ombres */
  margin: 115 97%35-88;         /* html : 100 × 150px, à gauche */
  box-shadow:
    8em 0,                      /* colonne de gauche */
    252q -5em,                  /* colonne du milieu, 80px plus haut */
    368q 0;                     /* colonne de droite */
  * {                           /* body */
    border-radius: 50%;         /* les rectangles deviennent des ellipses */
    scale: 1-1.61;              /* plus haut, et à l'envers */
    margin: -61 0 148           /* 100 × 63px avant l'échelle */
```

## Comment ça marche

### 1. html est garé à gauche

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est en pixels, et html remplit la hauteur de la fenêtre, moins ses marges.

- **Largeur** : 97 % de 400px font une marge droite de 388px. La marge gauche fait -88px. Il reste 400 − 388 + 88 = 100px.
- **Hauteur** : 300 − 115 − 35 = 150px.

html va de x = -88 à x = 12. Ses 12 derniers pixels sont sur le canevas, mais ils ne se voient pas : le fond de html va à tout le canevas, html a donc la même couleur que ce qui l'entoure.

### 2. Trois ombres font les rectangles

Aucune ombre n'a de couleur, elles prennent donc toutes celle du texte : `EBCB58`, le jaune. Elles n'ont pas de flou, ce sont donc de simples copies de la boîte, de 100 × 150px.

| ombre | décalage | x | y |
| --- | --- | --- | --- |
| `8em 0` | 128px | 40 à 140 | 115 à 265 |
| `252q -5em` | 238,11px ; -80px | 150,11 à 250,11 | 35 à 185 |
| `368q 0` | 347,72px | 259,72 à 359,72 | 115 à 265 |

1em fait 16px, et 1q fait 0,945px.

### 3. body reçoit les mêmes ombres

La règle `*` vise html et body, body a donc la même liste d'ombres. La règle imbriquée lui donne seulement une forme ronde, une échelle et d'autres marges.

Les marges de body sont à 0 sur les côtés, il a donc les 100px de html. En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges : 150 + 61 − 148 = 63px. Il va de y = 54 à y = 117.

Avec `border-radius:50%`, body est une ellipse de 100 × 63px, et ses trois ombres aussi.

### 4. L'échelle fait les disques

`scale:1-1.61` se lit comme deux valeurs : 1 pour la largeur, -1,61 pour la hauteur. La hauteur devient 63 × 1,61 = 101,43px. Les formes ne sont pas des cercles parfaits : elles ont 1,43px de plus en hauteur qu'en largeur.

L'échelle part du centre de body, à y = 85,5. body va de y = 34,78 à y = 136,21.

### 5. Le signe moins fait descendre un disque

L'échelle s'applique à body avec ses ombres, elle change donc aussi leurs décalages. Pour la première et la troisième ombre, le décalage vertical est de 0, et rien ne bouge. Pour la deuxième, -80 × -1,61 = +128,8px. Elle descend au lieu de monter.

| disque | x | y |
| --- | --- | --- |
| gauche | 40 à 140 | 34,78 à 136,21 |
| milieu | 150,11 à 250,11 | 163,58 à 265,01 |
| droite | 259,72 à 359,72 | 34,78 à 136,21 |

### 6. Les disques recouvrent les rectangles

body est peint après html, les disques sont donc au-dessus. À gauche et à droite, les 21,21 derniers pixels du disque sont sur le rectangle. Au milieu, ce sont les 21,42 premiers pixels du disque. Tout a le même jaune, les formes se fondent donc en une seule.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| colonne de gauche | 40 à 140 | 35 à 265, rectangle à partir de 115 |
| colonne du milieu | 150 à 250 | 35 à 265, rectangle jusqu'à 185 |
| colonne de droite | 260 à 360 | 35 à 265, rectangle à partir de 115 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres fait six formes. Avec une deuxième liste pour body, `8em 0,252q 8em,368q 0`, et `margin:-80 0 130` à la place de l'échelle, le code prend 164 caractères, et 1 481 pixels changent.
- Le signe moins prend la place d'un espace, le retournement est donc gratuit. `scale:1 1.61` prend aussi 144 caractères, mais le disque du milieu monte et sort presque entièrement du canevas : 7 219 pixels changent.
- `1.6` ferait gagner un caractère (143), mais le disque du milieu s'arrête alors à y = 263,9. Sur la cible, le bord est à 265, et 1 177 pixels changent.
- La couleur est écrite une seule fois, dans `color`. Avec la couleur dans chaque ombre, la même image prend 152 caractères.
- En mode quirks, `color` accepte une couleur hexadécimale sans son `#`. Avec le `#`, la même image prend 145 caractères. Le raccourci `background` ne l'accepte pas : sans son `#` (143 caractères), le canevas devient blanc.
- `97%35-88` n'a besoin d'aucun espace : un `%` et un signe moins suffisent à séparer les valeurs. Avec les deux espaces, la même image prend 146 caractères. `388` est aussi long que `97%`, mais il lui faut un espace avant `35` : 145 caractères.
- `252q` et `368q` prennent chacun un caractère de moins que `238px` et `348px`. Avec ces deux valeurs en pixels, le code prend 146 caractères, et 1 355 pixels changent, car les colonnes bougent de moins de 0,3px.
- `8em` prend deux caractères de moins que `128px`, et `-5em` un de moins que `-80px`. Chacune de ces deux valeurs donne la même image, en 146 et 145 caractères.
- La règle de body est imbriquée dans la première. Avec `}* *{` à la place de `;*{`, la même image prend 146 caractères.
- Sans le `148` (140 caractères), body est beaucoup trop haut, et 18 873 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 155 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 154 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 651 pixels diffèrent de la cible. Ils sont à trois endroits :

- 652 sont sur les bords verticaux des colonnes du milieu et de droite, qui ne tombent pas sur des pixels entiers ;
- 945 sont à moins de 2px du bord d'un disque ;
- 54 sont sur le bord de body, à gauche. L'écart y est d'au plus 3 niveaux sur 255.

Avec `238px` et `348px`, 1 054 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 65 959 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne fait que 87px de haut, body n'a plus de hauteur, et 39 819 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
