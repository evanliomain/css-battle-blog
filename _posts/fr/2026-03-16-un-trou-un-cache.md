---
title: "Un trou, un cache : un bloc gris-bleu en 109 caractères"
ref: 2026-03-16
permalink: /fr/2026/03/16/un-trou-un-cache/
description: "Comment trois bordures de html, un body décalé et un scale donnent la cible CSS Battle du 16 mars 2026 : un bloc gris-bleu avec deux ouvertures vertes."
target: /assets/targets/2026-03-16.png
target_url: https://cssbattle.dev/play/KjSTQn2eUQeROOxuTl7V
colors: ["#8bfa94", "#556d7f"]
player: kieron
chars: 109
score: 741.54
match: 100
code: |
  <style>*{background:#8bfa94}&{scale:.5.9;border:solid#556d7f;border-width:78 40 0 260;*{margin:-22 220 78-220
---

La cible du 16 mars montre un grand bloc gris-bleu sur fond vert clair, avec deux ouvertures vertes. Celle de gauche est fermée de tous les côtés, celle de droite est ouverte en bas. Kieron dessine tout le bloc avec les bordures de html. L'ouverture de droite est un trou : l'intérieur de html. Celle de gauche est un cache : body, déplacé par-dessus la bordure. Un seul `scale` met ensuite le tout à la bonne taille.

Les **Couleurs pédagogiques** permettent de distinguer les trois bordures, et de distinguer body du canevas.

{% include animations/2026-03-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html et body */
  background: #8bfa94;         /* html : le canevas ; body : l'ouverture de gauche */
}
& {                            /* html seulement */
  scale: .5 .9;                /* moitié de la largeur, 90 % de la hauteur */
  border: solid #556d7f;
  border-width: 78 40 0 260;   /* haut, droite, bas, gauche */
  * {                          /* body, mais pas html */
    margin: -22 220 78 -220    /* haut, droite, bas, gauche */
```

## Comment ça marche

Les tailles sont plus faciles à suivre sans le `scale`, je l'ajoute donc à la fin. Quand je dis qu'un pixel change, l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

### 1. html remplit la page

html n'a pas de marge, il est donc aussi large que le canevas : 400px. Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks. Dans ce mode, html remplit aussi la hauteur de la page : 300px. Ces deux tailles comprennent les bordures.

### 2. Trois bordures épaisses

`border-width:78 40 0 260` tourne dans le sens des aiguilles d'une montre à partir du haut : 78 en haut, 40 à droite, 0 en bas, 260 à gauche. Les nombres n'ont pas d'unité. Le mode quirks les lit en pixels.

- En largeur, il reste 400 − 260 − 40 = 100px à l'intérieur.
- En hauteur, il reste 300 − 78 = 222px, car il n'y a pas de bordure en bas.

L'intérieur de html est donc un vide de 100 × 222px, de (260 ; 78) à (360 ; 300). Il touche le bas de html. C'est pour cela que l'ouverture de droite descend jusqu'au bout du bloc.

### 3. Quatre marges pour déplacer body

Sans marge, body remplit exactement ce vide : en mode quirks, il prend aussi la hauteur de html. `margin:-22 220 78-220` contient quatre valeurs, dans le même ordre que les bordures. Un signe moins peut suivre un nombre sans espace : `78-220`, c'est donc 78, puis −220.

- À gauche, −220 : body commence à x = 260 − 220 = 40.
- À droite, 220 : cette marge compense celle de gauche. La largeur reste de 100px.
- En haut, −22 : body commence à y = 78 − 22 = 56.
- En bas, 78 : body s'arrête 78px avant le bas de html, à y = 222. Il fait 166px de haut.

body est maintenant sur la bordure gauche de html. Un élément est peint après la bordure de son parent : body en cache donc un morceau.

### 4. scale:.5.9

Un nombre ne peut pas avoir deux points. Le second point commence un nouveau nombre, `.5.9` se lit donc `.5` et `.9` : la moitié de la largeur, 90 % de la hauteur.

`scale` agit autour du centre de la boîte. Pour html, c'est (200 ; 150), le centre du canevas.

| | Avant | Après |
| --- | --- | --- |
| html | 400 × 300 en (0 ; 0) | 200 × 270 en (100 ; 15) |
| Bordure du haut | 78px | 70,2px |
| Bordure de droite | 40px | 20px |
| Bordure de gauche | 260px | 130px |
| Intérieur de html | 100 × 222 en (260 ; 78) | 50 × 199,8 en (230 ; 85,2) |
| body | 100 × 166 en (40 ; 56) | 50 × 149,4 en (120 ; 65,4) |

body est dans html, il rétrécit donc avec lui.

### 5. Un vert qui ne rétrécit pas

Le canevas reste vert jusqu'aux bords, alors que html ne fait plus que 200 × 270px. Le fond de html n'est pas peint dans sa boîte : il va sur tout le canevas. Pour le vérifier, je l'ai remplacé par des rayures de 20px. Dans mon Chrome, elles remplissent le canevas, et elles font toujours 20px de haut avec le `scale`.

### 6. Un trou, un cache

Les deux ouvertures ont le même vert, mais il ne vient pas du même endroit :

- À droite, rien n'est peint à l'intérieur de html. On voit le canevas à travers.
- À gauche, body peint son propre fond par-dessus la bordure.

Avec un fond rouge sur body et un fond jaune sur html, l'ouverture de gauche est rouge, et celle de droite est jaune comme le canevas.

## Notes de golf

- `background` est dans la règle `*`, html et body l'ont donc tous les deux. Écrit seulement dans la règle `&` (107 caractères), il laisse body transparent : l'ouverture de gauche disparaît, et 7 500 pixels changent. Écrit seulement dans la règle imbriquée (107 caractères aussi), il passe de body au canevas, et les mêmes 7 500 pixels changent.
- `scale` règle la largeur, la hauteur et la position du bloc en 10 caractères. Avec `margin:15 100` sur html à la place, et les bordures et les marges de body adaptées (`70 20 0 130` et `-20 110 70-110`), le code prend 112 caractères.
- `.5.9` n'a pas besoin d'espace. Une seule valeur ne suffit pas : avec `scale:.5` (107 caractères), le bloc ne fait que 150px de haut, et 24 850 pixels changent.
- `border:solid#556d7f` donne le style et la couleur, et `border-width` donne les quatre tailles. `border` n'accepte qu'une épaisseur : avec `border:78 40 0 260 solid#556d7f` (96 caractères), la déclaration est ignorée, il n'y a plus de bloc, et 36 650 pixels changent.
- L'ordre compte. Avec `border-width` avant `border` (109 caractères aussi), `border` remet les épaisseurs à la valeur par défaut, 3px, et 35 942 pixels changent.
- Les bordures n'ont pas d'unité, grâce au mode quirks. Avec `78px 40px 0 260px`, la même image prend 115 caractères.
- La marge droite de 220 est nécessaire. Avec `-22 0 78-220` (107 caractères), body fait 320px de large avant le scale : il réunit les deux ouvertures, et 10 050 pixels changent.
- `&` fait trois caractères de moins que `html`, et `*` trois de moins que `body` : 112 caractères avec l'un ou l'autre de ces noms.
- `scale` et les bordures ne peuvent pas aller dans la règle `*`. Cela prend 107 caractères, mais body les reçoit aussi, et 8 074 pixels changent.
- La fin du code ferme tout. Avec `}}</style>`, la même image prend 119 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 150 pixels ne sont pas identiques à la cible. Ce sont trois lignes de 50 pixels : le haut de chaque ouverture (y = 65 et y = 85) et la dernière ligne de celle de gauche (y = 214). Avec le `scale`, ces bords tombent entre deux pixels, à 65,4, 85,2 et 214,8, et Chrome y mélange les deux couleurs. La variante de 112 caractères avec `margin:15 100` les place sur des pixels entiers, à 65, 85 et 215, et aucun pixel n'y est différent. Le juge de CSS Battle donne au code 100 % de ressemblance.
