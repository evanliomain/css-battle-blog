---
title: "Le clip coupe le canevas, la boîte coupe l'ombre : une coche en 108 caractères"
ref: 2025-04-30
permalink: /fr/2025/04/30/le-clip-coupe-le-canevas-la-boite-coupe-l-ombre/
description: "Comment un fond découpé et l'ombre d'un body transparent dessinent le disque vert et la coche blanche de la cible CSS Battle du 30 avril 2025."
target: /assets/targets/2025-04-30.png
target_url: https://cssbattle.dev/play/vqihWVrY7dPLskjd99mf
colors: ["#5a9f48", "#ffffff"]
player: koda_pig
chars: 108
score: 742.9
match: 100
code: |
  <style>&{background:#5A9F48;clip-path:circle(34%);*{rotate:45deg;box-shadow:5ch 5ch#fff;margin:51q 35%28%190
---

La cible du 30 avril montre un grand disque vert au milieu d'un fond blanc. À l'intérieur, un peu à droite et en dessous du centre, il y a une coche blanche épaisse. koda_pig peint tout le canevas en vert, puis n'en garde qu'un disque. La coche est l'ombre de body : body est transparent, mais il retire quand même un coin à sa propre ombre. Il reste un L, et un huitième de tour en fait une coche.

Les **Couleurs pédagogiques** permettent de voir body et son ombre, qui est blanche dans les vraies couleurs.

{% include animations/2025-04-30.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  background: #5A9F48;          /* va à tout le canevas */
  clip-path: circle(34%);       /* garde un disque, rayon 120,21px */
  * {                           /* body (et head et style, pas affichés) */
    rotate: 45deg;              /* autour du centre de body */
    box-shadow: 5ch 5ch#fff;    /* 40px et 40px dans mon Chrome */
    margin: 51q 35%28%190       /* 70 × 139,81px, sans fond */
```

## Comment ça marche

### 1. Deux boîtes à l'écran

Le code n'a aucun élément HTML à lui, seulement une balise `<style>`. Le navigateur ajoute html, head et body. En dehors de toute autre règle, `&` vise html. Le `*` imbriqué vise tout ce qui est dans html : head, style et body. head et style ne sont pas affichés, l'effet ne se voit donc que sur body.

### 2. Un clip sur tout le canevas

Le fond vert de html va à tout le canevas, 400 × 300px. Le `clip-path` de html coupe aussi ce vert.

Dans `circle(34%)`, le % est une part de la diagonale de la boîte divisée par √2. La diagonale fait 500px, donc 500 ÷ √2 = 353,55px, et 34 % de cette longueur font 120,21px. Aucune position n'est donnée, le centre est donc celui de html : (200 ; 150).

Autour du disque, rien n'est peint. J'ai mis la solution dans un cadre sur une page rouge : l'extérieur du disque est devenu rouge. Le blanc autour du disque est celui de la page, derrière.

### 3. Quatre marges placent body

Les quatre valeurs se lisent dans l'ordre haut, droite, bas, gauche :

| | valeur | en px |
| --- | --- | --- |
| haut | `51q` | 48,19px |
| droite | `35%` | 140px |
| bas | `28%` | 112px |
| gauche | `190` | 190px |

Un `q` est un quart de millimètre, 0,945px. Dans une marge, un % est toujours une part de la largeur, même pour le bas : 28 % de 400px font 112px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, moins ses marges. Il fait 400 − 190 − 140 = 70px de large et 300 − 48,19 − 112 = 139,81px de haut. Avant la rotation, il va de x = 190 à x = 260, et de y = 48,19 à y = 188.

### 4. Une ombre à qui il manque un coin

`5ch` fait cinq fois la largeur d'un 0 : 40px dans mon Chrome. L'ombre a la taille de body. Elle est poussée de 40px vers la droite et de 40px vers le bas, sans flou.

Une ombre de boîte n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. body n'a pas de fond, et je n'y vois pourtant que du vert. La partie de l'ombre que body recouvre manque donc : 70 − 40 = 30px de large et 139,81 − 40 = 99,81px de haut. Il reste un L à deux branches, toutes les deux de 40px d'épaisseur :

- la grande est à droite, haute de 139,81px comme body ;
- la petite est en bas, large de 70px comme body.

### 5. Un huitième de tour

`rotate:45deg` fait tourner body autour de son propre centre, (225 ; 118,09). L'ombre tourne avec lui, et son décalage aussi. Il allait vers la droite et vers le bas. Il va maintenant droit vers le bas, de 40 × √2 = 56,57px.

Dans mon Chrome, les coins arrivent ici :

| | body | son ombre |
| --- | --- | --- |
| haut | (249,68 ; 43,91) | caché par body |
| droite | (299,18 ; 93,41) | (299,18 ; 149,98) |
| bas | (200,32 ; 192,27) | (200,32 ; 248,84) |
| gauche | (150,82 ; 142,78) | (150,82 ; 199,34) |

Le coin du bas de body est aussi le creux de la coche. Tous ces points sont dans le disque, le clip ne coupe donc pas la coche.

Sur la cible, le disque va de x = 80 à x = 320 et de y = 30 à y = 270. Les deux branches de la coche font 140px et 70px de long, et 40px d'épaisseur.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La règle de body est imbriquée dans celle de html. Côte à côte, avec `& *` comme second sélecteur, la même image prend 110 caractères. Un simple `*` à cet endroit donne aussi 108 caractères, mais il vise aussi html : le disque rétrécit et se déplace, et 35 014 pixels changent.
- `34%` prend un caractère de moins que `30vw`. Avec `30vw` (109 caractères), le rayon fait 120px au lieu de 120,21px, et 1 045 pixels changent, tous sur le bord du disque.
- Après un `%`, pas besoin d'espace. Avec `140 112` à la place de `35%28%`, la même image prend 110 caractères.
- La quatrième marge est nécessaire. Sans elle (105 caractères), la marge de gauche copie celle de droite, 140px. body fait alors 120px de large, la petite branche devient trop longue, et 6 300 pixels changent.
- `5ch` prend un caractère de moins que `40px`. Avec `40px` deux fois, la même image prend 110 caractères.
- `rotate` est une propriété à part entière. Avec `transform:rotate(45deg)`, la même image prend 119 caractères. Sans aucune rotation (95 caractères), le L n'est pas incliné, et 9 883 pixels changent.
- L'ombre fait toute la coche. Sans elle (85 caractères), le disque est uni, et 6 926 pixels changent.
- Le clip fait tout le disque. Sans lui (86 caractères), le canevas reste vert jusqu'aux bords, et 75 090 pixels changent.
- La marge de gauche n'a pas d'unité : le mode quirks la lit en pixels. Avec `190px`, la même image prend 110 caractères.
- Pas d'espace avant le `#` de l'ombre. Avec un espace, la même image prend 109 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 118 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 259 pixels diffèrent de la cible. 905 sont sur le bord du disque, à moins de 1px du cercle. Les 354 autres sont sur les bords de la coche, à moins de 1px aussi. Le reste est identique.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité n'est pas valide et la coche disparaît : 39 231 pixels changent. Ajouter `px` ne suffit pas : body fait alors 0px de haut, il n'y a toujours pas de coche, et 30 197 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
