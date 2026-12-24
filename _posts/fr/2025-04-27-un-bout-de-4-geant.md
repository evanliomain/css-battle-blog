---
title: "Un bout de 4 géant, coupé par un cercle : un champignon bleu en 89 caractères"
ref: 2025-04-27
permalink: /fr/2025/04/27/un-bout-de-4-geant/
description: "Comment un seul caractère de texte, de 1432px et coupé par un cercle, dessine le champignon bleu de la cible CSS Battle du 27 avril 2025."
target: /assets/targets/2025-04-27.png
target_url: https://cssbattle.dev/play/NEox2to6GLSfP1DKBJpm
colors: ["#c9ebe4", "#5aa4b7"]
player: jrojko
chars: 89
score: 771.26
match: 100
code: |
  4<style>&{background:#7CB6;*{margin:-950-306;color:#1799;font:8950%a;clip-path:Circle(95q
---

La cible du 27 avril montre un champignon bleu sur un fond vert pâle. Le chapeau est la moitié haute d'un disque. Le pied est plus étroit, et son bas suit le même cercle. Juraj Rojko le dessine avec un seul caractère de texte : un 4 géant. L'endroit où sa barre croise son pied a les bons bords droits, et un `clip-path` découpe le cercle.

La **Vue large** montre le 4 en entier, et **Canevas seul** montre la découpe de près.

{% include animations/2025-04-27.html lang=page.lang %}

## Le code, aéré

```css
4                               /* le texte : c'est lui, le dessin */
<style>
& {                             /* html */
  background: #7CB6;            /* vert d'eau, opaque à 40 % */
  * {                           /* body */
    margin: -950-306;           /* 1012 × 2200px, même centre que le canevas */
    color: #1799;               /* bleu, opaque à 60 % */
    font: 8950%a;               /* 1432px */
    clip-path: Circle(95q       /* rayon de 89,76px, centré sur body */
```

## Comment ça marche

### 1. La forme à dessiner

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| chapeau | 110 à 290 | 60 à 150 |
| pied | 140 à 260 | 150 à 240 |

Tous les bords ronds sont sur un même cercle, de 90px de rayon, centré en (200 ; 150). Le champignon est donc un disque auquel il manque deux morceaux en bas, un de chaque côté du pied. Dans le cercle, il faut un bord horizontal à y = 150 et deux bords verticaux. Un 4 les a : le dessous de sa barre et les deux côtés de son pied.

### 2. Il ne reste que body

Le `4` vient en premier, le navigateur ouvre donc body pour le contenir. La balise `<style>` vient après du texte, elle reste donc aussi dans body, mais elle n'est pas affichée. head non plus.

`&` vise html. Le `*` imbriqué vise tout ce qui est dans html : head, body et style. Seul body se voit, la deuxième règle est donc pour body.

### 3. Les marges font deux choses

La page n'a pas de doctype, elle est donc en mode quirks : les nombres sans unité sont lus en pixels, et body remplit la hauteur de html. Avec des marges négatives, il s'agrandit :

- largeur : 400 + 2 × 306 = 1012px ;
- hauteur : 300 + 2 × 950 = 2200px.

D'abord, elles placent le 4. Le texte commence dans le coin en haut à gauche de body, maintenant en (-306 ; -950).

Ensuite, elles gardent le centre. Les marges sont les mêmes sur les côtés opposés, le centre de body reste donc en (200 ; 150), le centre du canevas. Si je remplace -306 par -300, le 4 se déplace de 6px vers la droite, et le cercle ne bouge pas.

### 4. Le 4 géant

La taille du texte est un pourcentage de celle du parent. html a la taille par défaut, 16px, donc 8950 % font 89,5 × 16 = 1432px.

`a` est le nom de la police. `font` en exige un, et aucune police ne s'appelle `a` sur mon ordinateur. Le navigateur en prend alors une autre, et le dessin en dépend. Mon Chrome prend Times, et son 4 n'est pas au bon endroit. Avec Liberation Serif, une police libre, j'obtiens la forme de la cible. C'est ce 4 que je dessine dans l'animation. Je mesure :

| | 4 en Liberation Serif | cible |
| --- | --- | --- |
| côté gauche du pied | x = 140,1 | x = 140 |
| côté droit du pied | x = 260,4 | x = 260 |
| dessous de la barre | y = 149,75 | y = 150 |

Le 4 entier fait 666px de large et 943px de haut. Il est presque tout hors du canevas. Sa barre est assez épaisse pour remplir le chapeau : elle commence à y = 50, au-dessus du cercle.

### 5. Le cercle

`95q` fait 95 quarts de millimètre, soit 89,76px. Quand un `circle()` n'a pas de position, son centre est le milieu de la boîte. C'est pour cela que le centre de body devait rester en place.

Le clip est sur body, il coupe donc le 4 et pas le fond. Sur html, il couperait aussi le fond : autour du cercle, le canevas serait blanc.

`Circle` a une majuscule. CSS ne fait pas la différence dans les noms de fonctions, et `circle` donne la même image avec la même longueur.

### 6. Deux couleurs transparentes

`#7CB6` et `#1799` ont quatre chiffres : rouge, vert, bleu, puis opacité. Chaque chiffre est doublé.

| | couleur | opacité | posée sur | visible |
| --- | --- | --- | --- | --- |
| `#7CB6` | `#77ccbb` | 40 % | le blanc de la page | `#c9ebe4` |
| `#1799` | `#117799` | 60 % | le vert pâle | `#5aa4b7` |

Le blanc est le canevas lui-même, sous le fond de html. Sur la cible, je lis `#caebe4` et `#59a4b7`, à 1 près au plus sur chaque canal. La cible est une image JPEG, ses couleurs ne sont donc pas exactes.

## Notes de golf

Sauf mention contraire, j'ai fait ces rendus en donnant le nom `a` à Liberation Serif, puisque cette police met le 4 au bon endroit. « La même image » veut dire qu'aucun pixel ne change.

- `font:8950%a` fixe la taille en peu de caractères. `1432px` demande un espace avant le `a` : la même image prend 91 caractères. Après un `%`, l'espace est inutile. Avec un espace, la même image prend 90 caractères.
- `font-size:8950%` n'a pas besoin de nom, mais c'est plus long : 93 caractères. Le 4 garde alors la police par défaut. C'est Times dans mon Chrome, comme avec `a`, et l'image est la même que celle du code officiel.
- Les couleurs à quatre chiffres sont courtes. Avec les couleurs opaques de la cible, `#CAEBE4` et `#59A4B7`, le code prend 93 caractères. Aucun canal ne bouge de plus de 2.
- `*` prend trois caractères de moins que `body`, qui donne la même image en 92 caractères.
- `-950-306` se passe d'espace, car le signe moins commence un nouveau nombre. Avec un espace, la même image prend 90 caractères. Avec `px`, l'espace est nécessaire, et la même image prend 94 caractères.
- `95q` prend un caractère de moins que `90px`. Le cercle est aussi un peu plus petit : avec `90px` (90 caractères), 584 pixels changent, tous sur le bord.
- Le cercle prend le centre de la boîte. Avec `at 50%` écrit en plus, la même image prend 96 caractères.
- Sans les marges (73 caractères), body fait 1647px de haut. Son centre, et le cercle avec lui, passent sous le canevas. Tout le bleu disparaît, et 22 853 pixels changent.
- Sans le `clip-path` (68 caractères), rien ne coupe la barre et le pied, et 41 049 pixels changent.
- Le `4` est placé avant le style. Après, il faut la balise `</style>`, et la même image prend 97 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 100 caractères.

## Si vous l'essayez chez vous

L'image dépend de la police que votre navigateur prend à la place de `a`. Dans mon Chrome (version 159 au moment d'écrire), sur un Mac, c'est Times : avec `Times` à la place de `a`, aucun pixel ne change. Le dessous de la barre est alors à y = 100, et le pied va de x = 113 à x = 224. Cela ne ressemble plus à un champignon.

La cible est une image JPEG, je ne compte donc un pixel comme différent que si un canal s'écarte de plus de 20. Avec Times, 7 590 pixels diffèrent. Avec Liberation Serif, 431 pixels diffèrent : 427 sont à moins de 2px des bords de la forme, et les 4 autres à moins de 4px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et le bleu disparaît. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur de la page, son centre passe au-dessus du canevas, et le cercle aussi. Le juge de CSS Battle donne 100 % au code officiel.
