---
title: "Une ombre rogne l'autre : deux disques entre deux barres en 140 caractères"
ref: 2026-03-17
permalink: /fr/2026/03/17/une-ombre-rogne-l-autre/
description: "Comment deux ombres de html et une bordure en pointillés sur body donnent la cible CSS Battle du 17 mars 2026 : deux disques lavande entre deux barres à petits bras."
target: /assets/targets/2026-03-17.png
target_url: https://cssbattle.dev/play/Eid1Hea08EZHyQ7oVzlU
colors: ["#3a2568", "#9d92c8"]
player: h_blierzt
chars: 140
score: 705.33
match: 100
code: |
  <style>&{box-shadow:0-45vw#3A2568,0-5lh 0 5vw}*{background:#3A2568;color:9D92C8;margin:40%110-20;*{border-block:dotted 25vw;margin:-64%40 65
---

La cible du 17 mars montre deux disques lavande, l'un au-dessus de l'autre, sur un fond violet foncé. De chaque côté, une barre verticale tend un petit bras vers eux. H_Bliertz dessine les barres avec une grande ombre de html, et la rogne avec une autre ombre, de la couleur du canevas. Les disques sont les deux points d'une bordure en pointillés sur body.

Les **Couleurs pédagogiques** montrent l'ombre violette, qui se confond avec le canevas, et la **Vue large** montre où les boîtes sortent du canevas.

{% include animations/2026-03-17.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                            /* html seulement */
  box-shadow:
    0 -45vw #3A2568,           /* devant : 180px plus haut, violette */
    0 -5lh 0 5vw               /* derrière : 90px plus haut, sans flou, élargie de 20px */
}
* {                            /* html et body */
  background: #3A2568;         /* html : le canevas ; body : un cache */
  color: 9D92C8;               /* #9D92C8, sans le # */
  margin: 40% 110 -20;         /* haut, côtés, bas */
  * {                          /* body, mais pas html */
    border-block: dotted 25vw; /* 100px en haut et en bas */
    margin: -64% 40 65
```

## Comment ça marche

Quand je dis qu'un pixel change, l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

### 1. La boîte de html

`margin:40%110-20` contient trois valeurs : `40%`, `110` et `-20`. Elles vont en haut, sur les deux côtés et en bas.

- Les 40 % se comptent sur la largeur du canevas : 160px. Un pourcentage dans une marge utilise toujours une largeur, même en haut.
- `110` et `-20` n'ont pas d'unité. Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où ces longueurs sont lues en pixels.

html fait donc 400 − 2 × 110 = 180px de large. En mode quirks, il remplit aussi la hauteur de la page, marges comprises : 300 − 160 + 20 = 160px. Je l'ai mesuré de (110 ; 160) à (290 ; 320). Ses 20 derniers pixels sont sous le canevas.

Son fond n'est pas peint dans cette boîte. Le fond de html va sur tout le canevas : au départ, tout est donc violet.

### 2. Deux ombres

Le `&` n'est dans aucune règle. À cet endroit, il désigne la racine de la page, donc html. Les deux ombres sont :

- `0-45vw#3A2568` : 0 en largeur, 45vw = 180px vers le haut. Ni flou, ni étalement, et sa propre couleur. Elle va de (110 ; −20) à (290 ; 140).
- `0-5lh 0 5vw` : 0 en largeur, 5lh vers le haut, un flou de 0, un étalement de 5vw = 20px. Dans mon Chrome, une ligne fait 18px de haut, donc 5lh font 90px. Elle va de (90 ; 50) à (310 ; 250).

La seconde n'a pas de couleur, elle prend donc celle du texte : `9D92C8`.

### 3. Ce qui reste de l'ombre lavande

La grande ombre lavande perd deux morceaux :

- La première ombre d'une liste est peinte devant. La violette la couvre de x = 110 à 290, jusqu'à y = 140.
- Une ombre n'est jamais peinte sous sa propre boîte. À partir de (110 ; 160), à l'intérieur de html, on voit le canevas.

Il reste deux barres de 20 × 200px, sur les côtés où l'ombre lavande est plus large. Entre elles, il reste aussi une bande, de y = 140 à y = 160 : l'ombre violette s'arrête 20px au-dessus de la boîte de html.

### 4. La boîte de body

`margin:-64%40 65` contient aussi trois valeurs. Cette fois, le pourcentage se compte sur la largeur de html, 180px : −64 % font −115,2px. body commence à 160 − 115,2 = 44,8, et Chrome le peint à partir de y = 45. Il fait 180 − 2 × 40 = 100px de large, de x = 150 à x = 250.

En mode quirks, body remplit la hauteur de html, marges comprises : 160 + 115,2 − 65 = 210,2px. Il finit à y = 255.

### 5. Les bras

body est peint après les ombres de html. Son fond violet couvre ce qui est derrière lui : un morceau de l'ombre violette, ce qui ne change rien, et le milieu de la bande. La bande va de x = 110 à x = 290, et body cache de 150 à 250. Il reste donc un bras de 40 × 20px de chaque côté.

Sans fond sur body, la bande continue entre les deux disques : 1 748 pixels changent.

### 6. Un point par bordure

`border-block` ne met une bordure qu'en haut et en bas. `25vw` font 100px, exactement la largeur de body. Un point est aussi large que la bordure est épaisse, chaque bordure n'a donc la place que pour un point : un disque de 100px. Dans mes essais, une bordure de cette épaisseur n'a encore qu'un seul point quand la boîte fait 199px de large.

Les deux bordures prennent 200px sur les 210,2px : il reste 10px entre les disques. Autour des points, on voit le fond de body, car il passe aussi sous la bordure.

La bordure n'a pas de couleur non plus. Elle prend celle du texte, comme l'ombre lavande.

## Notes de golf

- `color` est écrit une fois et sert à la seconde ombre et à la bordure. Avec `#9D92C8` écrit aux deux endroits et sans `color`, la même image prend 141 caractères.
- `color` accepte `9D92C8` sans son `#` en mode quirks. Avec le `#`, la même image prend 141 caractères. `box-shadow` ne l'accepte pas : avec `0-45vw 3A2568` (140 caractères aussi), les deux ombres sont ignorées, et 9 600 pixels changent. `background` non plus : avec `background:3A2568` (139 caractères), le canevas est blanc.
- `background` est dans la règle `*`, html et body l'ont donc tous les deux. Écrit seulement dans la règle imbriquée (140 caractères aussi), il passe de body au canevas, et body ne couvre plus rien : la bande se voit entre les disques, et 1 748 pixels changent.
- `&` fait trois caractères de moins que `html` : 143 caractères avec le nom complet. Les ombres ne peuvent pas aller dans la règle `*` : cela prend 138 caractères, mais body les reçoit aussi, et 6 600 pixels changent.
- L'ordre des ombres compte. Avec la lavande en premier (140 caractères aussi), rien ne la rogne, et 7 200 pixels changent.
- Un signe moins et un `#` peuvent suivre une valeur sans espace, et une valeur peut suivre un `%` sans espace. C'est pour cela que `40%110-20` n'a aucune espace. Avec `160 110-20`, la même image prend 141 caractères. Avec `-115 40 65` sur body, elle prend aussi 141 caractères.
- `45vw`, `5lh`, `5vw` et `25vw` font chacun un caractère de moins que `180px`, `90px`, `20px` et `100px`. Une ombre a besoin d'une unité : avec `0-180` (139 caractères), les deux ombres sont ignorées.
- Le `0` entre `5lh` et `5vw` est le flou. Sans lui (138 caractères), 5vw devient le flou : l'ombre est floue et n'est plus élargie, et 8 600 pixels changent.
- `border-block` est plus long que `border`, mais `border` (134 caractères) ajoute un côté gauche et un côté droit. body passe à 200px de large, chaque disque devient une pilule, et 16 951 pixels changent.
- Le `-20` est nécessaire. Sans lui (137 caractères), html ne fait que 149,8px de haut : les disques se touchent, les bras font 30px d'épaisseur, et 3 460 pixels changent.
- La fin du code ferme tout. Avec `}}</style>`, la même image prend 150 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), les barres, les bras et le canevas sont exactement ceux de la cible. Les seules différences sont sur le bord des disques : 748 pixels ne sont pas identiques, dont 514 de plus de 8, et tous sont à moins de 2px du bord d'un disque. J'obtiens exactement la même image que le code officiel avec deux simples cercles en `border-radius:50%` de 100px, à y = 45 et y = 155. Les disques sont donc au bon endroit : seul le lissage de leur bord diffère. Le juge de CSS Battle donne au code 100 % de ressemblance.
