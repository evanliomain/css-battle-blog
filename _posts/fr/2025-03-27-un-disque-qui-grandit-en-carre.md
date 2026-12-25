---
title: "Un disque qui grandit en carré : une tête de poule en 221 caractères"
ref: 2025-03-27
permalink: /fr/2025/03/27/un-disque-qui-grandit-en-carre/
description: "Comment quatre ombres d'un disque de 10px et un dégradé conique dessinent la tête de poule de la cible CSS Battle du 27 mars 2025."
target: /assets/targets/2025-03-27.png
target_url: https://cssbattle.dev/play/o6LXD89QZyqyC0KRrJUl
colors: ["#282828", "#ffffff", "#f2a73b", "#ea3323"]
player: selenit
chars: 221
score: 648.67
match: 100
code: |
   <style>*{border-radius:50%;background:conic-gradient(from 225deg at 48q,#F2A73B 25%,#282828 0)7cm fixed;margin:77-45-97 40}&{color:EA3323;margin:33 195 257;box-shadow:0 7pc 0 69q#fff,-37q 44q,-11q 44q 0 5q,25px 44q 0 10q
---

La cible du 27 mars montre une tête de poule sur un fond gris très foncé : un carré blanc aux coins arrondis, un petit œil ovale sombre, un triangle orange pour le bec, et trois bosses rouges de plus en plus grandes pour la crête. Ilya Streltsyn part de html, un disque de 10px seulement. Ses quatre ombres font la tête et la crête. L'ombre blanche grandit tellement que le disque devient un carré.

Les **Couleurs pédagogiques** permettent de distinguer les formes, et la **Vue large** montre la tuile du fond, recopiée à gauche du canevas.

{% include animations/2025-03-27.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                            /* une ligne de texte dans body */
<style>
* {                               /* html et body */
  border-radius: 50%;             /* un disque, et un ovale */
  background:
    conic-gradient(
      from 225deg at 48q,         /* part d'en bas à gauche, pointe à 45,4px */
      #F2A73B 25%,                /* un quart de tour orange */
      #282828 0                   /* gris foncé pour le reste */
    )
    7cm fixed;                    /* tuile de 400 × 300px, décalée de 264,6px */
  margin: 77-45-97 40             /* body : 15 × 30px */
}
& {                               /* html */
  color: EA3323;                  /* #ea3323, pour les trois dernières ombres */
  margin: 33 195 257;             /* 10 × 10px */
  box-shadow:
    0 7pc 0 69q#fff,              /* la tête */
    -37q 44q,                     /* bosse de gauche, 10px */
    -11q 44q 0 5q,                /* bosse du milieu, 19,4px */
    25px 44q 0 10q                /* bosse de droite, 28,9px */
```

## Comment ça marche

### 1. Deux petites boîtes

Le code commence par un espace insécable (U+00A0). Il compte comme du texte : il ouvre donc body, et la balise `<style>` se retrouve dans body. head et style ne sont pas affichés. Il reste deux boîtes : html, et body à l'intérieur.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est en pixels, et html et body remplissent la hauteur disponible, moins leurs marges.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 195 à 205 | 33 à 43 | 10 × 10px |
| body | 235 à 250 | 110 à 140 | 15 × 30px |

Les deux règles donnent une marge à html : celle de `*`, puis celle de `&`. En dehors de toute autre règle, `&` vise html, et il ne pèse pas plus que `*`. La dernière écrite gagne, html reçoit donc `33 195 257`. Il garde l'arrondi et le fond de `*`.

Le disque de html lui-même ne se voit pas : il a la même couleur que le canevas autour.

### 2. Le disque devient un carré

`0 7pc 0 69q#fff` est la première ombre. Elle descend de 7pc, soit 112px, et n'a pas de flou. Son étalement, `69q`, l'agrandit de 65,2px de chaque côté : 1q est un quart de millimètre, 0,945px. L'ombre fait donc 10 + 2 × 65,2 = 140,4px de large, autour de (200 ; 150).

Pour rester un disque, il lui faudrait un rayon de 70,2px. Mais quand l'étalement est plus grand que le rayon de la boîte, le navigateur ne l'ajoute pas en entier au rayon. L'idée est de garder presque pointus des coins presque pointus. Dans Chrome 134, de mars 2025, le résultat suit cette formule, où 5 est le rayon de html et 65,2 l'étalement :

5 + 65,2 × (1 − (1 − 5 / 65,2)³) = 18,9px

J'ai mesuré la surface de l'ombre sur un rendu 4 fois plus grand, et elle donne un rayon de 19px. L'ombre est un carré aux coins arrondis. Sur la cible, les coins ont un rayon de 20px.

Les versions plus récentes de Chrome font une exception pour les disques, et l'ombre reste ronde. J'en parle dans la dernière partie.

### 3. Trois ombres rouges

Les trois autres ombres n'ont pas de couleur à elles, elles prennent donc la `color` de html. Elle est écrite une seule fois, et sans son `#` : le mode quirks l'accepte.

Toutes les trois descendent de `44q`, soit 41,6px. Leurs centres sont à y = 79,6, juste au-dessus du haut du carré blanc.

| | centre x | étalement | taille |
| --- | --- | --- | --- |
| gauche | 165 | 0 | 10px |
| milieu | 189,6 | 4,7px | 19,4px |
| droite | 225 | 9,4px | 28,9px |

La première ombre d'une liste est peinte au-dessus. La blanche est la première, elle cache donc la moitié basse des trois bosses.

Pour la bosse du milieu, l'étalement est plus petit que le rayon, et l'ombre est un disque complet. Pour celle de droite, il est plus grand : dans Chrome 134, le rayon fait 13,5px au lieu de 14,4px, et la bosse est un peu aplatie.

### 4. body est l'œil

body est dans html, mais ses marges l'en font sortir. Sur les côtés, 10 − 40 + 45 = 15px. En hauteur, 10 − 77 + 97 = 30px. `50%` fait de cette boîte un ovale.

body est peint après html et ses ombres, l'œil est donc par-dessus le blanc. Sa couleur vient du fond partagé, qui est entièrement gris foncé à cet endroit.

L'espace insécable donne une ligne de texte à body. Sans lui, body est vide, et html fait 87px de haut au lieu de 10. L'œil ne bouge pas, mais les quatre ombres de html s'étirent aussi, et 12 035 pixels changent.

### 5. Le bec est coupé par le bord d'une tuile

Le dégradé tourne autour d'un point placé à 48q du bord gauche, soit 45,4px, au milieu de la hauteur. Il part à 225deg, vers le bas à gauche. Les premiers 25 % sont orange : un quart de tour, jusqu'en haut à gauche. L'orange s'ouvre vers la gauche, avec sa pointe à droite.

Avec `fixed`, le fond est placé par rapport à la fenêtre et non par rapport aux boîtes. Une tuile fait 400 × 300px. Son bord gauche coupe l'orange, à 45,4px de la pointe. Il reste un triangle de 90,7px de haut.

`7cm` décale la tuile de 264,6px :

- le triangle commence à x = 264,6, sous le carré blanc, qui finit à x = 270,2 ;
- sa pointe est à 264,57 + 45,35 = 309,92 ;
- à gauche, le fond se répète, et une copie de la tuile remplit le canevas de gris foncé. Le triangle de la copie va de x = -135,4 à x = -90,1 : on ne le voit jamais.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| carré blanc | 130 à 270 | 80 à 220 | 140 × 140px |
| bec | 270 à 310 | 110 à 190 | 40 × 80px |
| œil | 235 à 250 | 110 à 140 | 15 × 30px |
| bosse de gauche | 160 à 170 | 75 à 80 | 10 × 5px |
| bosse du milieu | 180 à 200 | 70 à 80 | 20 × 10px |
| bosse de droite | 210 à 240 | 65 à 80 | 30 × 15px |

## Notes de golf

Les nombres de pixels ci-dessous comparent deux rendus dans Chrome 134, la version qui dessine le carré. « La même image » veut dire qu'aucun pixel ne change, par rapport au code officiel.

- Un seul arrondi et un seul fond servent aux deux boîtes. Avec le dégradé pour html seulement, et un simple `#282828` dans la règle `*` pour l'œil, le code prend 240 caractères, et 27 pixels changent sur le bord de l'œil.
- La marge de body est dans la règle `*`, et html la remplace par la sienne. Avec une règle `body` à part, la même image prend 226 caractères. Avec la marge de body dans un `*` imbriqué, elle en prend 223.
- L'ordre des deux règles compte. Avec `&` en premier (221 caractères aussi), html reçoit les marges de body, et 23 966 pixels changent.
- `&` est plus court que `html`, qui prend 224 caractères pour la même image.
- Le rouge est écrit une seule fois. Avec `#EA3323` dans chacune des trois ombres et sans `color`, la même image prend 229 caractères. Le `#` absent en gagne encore un : avec lui, 222.
- L'ombre blanche doit être la première. Placée à la fin (221 caractères aussi), elle passe sous les disques rouges, et 610 pixels changent.
- `7cm` met le bord de la tuile sous la tête. Sans lui, avec la pointe placée directement par `at 310px`, le code prend 219 caractères, mais l'orange continue jusqu'au bord gauche du canevas et remplit aussi l'œil : 50 464 pixels changent.
- La répétition de la tuile est utile. Avec `no-repeat` (231 caractères), tout ce qui est à gauche de la tuile devient blanc, et 60 800 pixels changent.
- Le `0` après `#282828` donne un bord net. Sans lui (219 caractères), l'orange passe peu à peu au gris sur le reste du tour, et 99 059 pixels changent.
- Des unités courtes : `112px` à la place de `7pc` donne la même image en 223 caractères, et `45px` à la place de `48q` en 222. Avec `265px` à la place de `7cm` (223 caractères), 80 pixels changent, sur les bords du bec.
- Dans `77-45-97 40`, un signe moins suffit à commencer un nouveau nombre. Avec des espaces, la même image prend 223 caractères. Avec `px` sur les sept valeurs de marge, elle en prend 237.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 230 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), la tête n'est pas un carré : l'ombre blanche reste un disque complet, de 140,4px de large. La crête et le bec dépassent davantage autour, et 4 402 pixels diffèrent de la cible. J'obtiens le même nombre dans Chrome 143, 151 et 160.

Dans Chrome 134, de mars 2025, le même code dessine le carré arrondi de la cible. L'animation ci-dessus montre cette version. 836 pixels diffèrent, tous sur les bords des formes, à moins de 1,4px. 392 d'entre eux sont le long des quatre côtés du carré : l'ombre dépasse la cible de 0,2px de chaque côté.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées : dans Chrome 134, 51 228 pixels changent. Ajouter `px` et le `#` ne suffit pas : html n'a plus de hauteur, la tête perd 10px de haut et ses coins sont pointus, et 2 380 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
