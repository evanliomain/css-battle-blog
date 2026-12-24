---
title: "Les deux mêmes ombres, huit fois plus petites : deux blocs et leurs rayures en 121 caractères"
ref: 2026-01-11
permalink: /fr/2026/01/11/les-deux-memes-ombres-huit-fois-plus-petites/
description: "Comment deux ombres écrites une seule fois en ch, sur html et sur body, dessinent la cible CSS Battle du 11 janvier 2026."
target: /assets/targets/2026-01-11.png
target_url: https://cssbattle.dev/play/9hxdHn3366ofYtrDhBUX
colors: ["#5aa4b7", "#4c455b", "#f9eaf1"]
player: emohdaziz
chars: 121
score: 726.24
match: 100
code: |
  <style>*{background:#5aa4b7;margin:125 180;box-shadow:-5ch 5ch 0 5ch#4c455b,5ch -5ch 0 5ch#f9eaf1;*{margin:20 0;font:2px"
---

La cible du 11 janvier montre deux blocs qui se croisent sur un fond bleu-vert : un rose très pâle en haut à droite, et un violet foncé en bas à gauche. Là où ils se croisent, il y a cinq fines rayures horizontales. Mohamed Ali dessine les deux blocs avec deux ombres de html. Les deux mêmes ombres, sur body, dessinent les rayures. Elles sont écrites une seule fois, en `ch`, et le texte de body est huit fois plus petit.

Les **Couleurs pédagogiques** séparent les ombres de html de celles de body. Une loupe montre les rayures dans les dernières étapes.

{% include animations/2026-01-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                           /* html et body */
  background: #5aa4b7;        /* bleu-vert */
  margin: 125 180;            /* html : 40 × 50px, au centre */
  box-shadow:
    -5ch 5ch 0 5ch #4c455b,   /* violet foncé, en bas à gauche */
    5ch -5ch 0 5ch #f9eaf1;   /* rose pâle, en haut à droite */
  * {                         /* body */
    margin: 20 0;             /* 40 × 10px, au milieu de html */
    font: 2px "               /* 1ch passe de 8px à 1px */
```

## Comment ça marche

### 1. Deux boîtes au centre

`*` désigne tous les éléments. Seuls html et body sont affichés : head et style ne le sont pas. Le `*` imbriqué désigne les éléments placés dans un autre, donc body, mais pas html. Il vient plus tard, et c'est sa marge qui gagne sur body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et html remplit la hauteur de la fenêtre moins ses marges. body remplit html de la même façon. Je mesure :

| | x | y | largeur | hauteur |
| --- | --- | --- | --- | --- |
| html | 180 | 125 | 40px | 50px |
| body | 180 | 145 | 40px | 10px |

Le fond de html couvre tout le canevas. C'est lui qui donne le bleu-vert.

### 2. Deux ombres pour deux blocs

`ch` est la largeur du caractère 0. html a la taille de texte par défaut, 16px, et je mesure 1ch = 8px. `5ch` valent donc 40px.

Chaque ombre a un étalement de `5ch` : elle dépasse la boîte de 40px de chaque côté. Elle fait donc 120 × 130px. Le décalage la déplace ensuite de 40px sur les deux axes :

- la violette va à gauche et vers le bas. Elle commence en (100 ; 125) ;
- la rose pâle va à droite et vers le haut. Elle commence en (180 ; 45).

### 3. Elles se croisent juste sur html

Le décalage est égal à l'étalement. La première ombre garde donc le bord droit et le bord haut de html, et la seconde garde le bord gauche et le bord bas. La zone où elles se croisent est la boîte de html elle-même : de x = 180 à 220, et de y = 125 à 175.

Une ombre n'est jamais peinte sous sa propre boîte. Et le fond de html est parti sur le canevas. Cette zone reste donc bleu-vert. Sans body, j'y vois un rectangle uni de 40 × 50px.

### 4. Les mêmes ombres, huit fois plus petites

Le premier `*` désigne aussi body, qui a donc les deux mêmes ombres. Mais `5ch` n'est pas calculé une fois pour toutes : chaque élément utilise sa propre police. La règle imbriquée donne à body un texte de 2px. J'y mesure 1ch = 1px, et `5ch` valent donc 5px.

La boîte de body fait 40 × 10px. Chacune de ses ombres fait 50 × 20px, et se déplace de 5px. Le décalage est toujours égal à l'étalement, donc ces deux ombres se croisent juste sur la boîte de body.

### 5. Cinq rayures

body est peint par-dessus html. De haut en bas, entre x = 180 et 220 :

| y | ce qu'on voit | couleur |
| --- | --- | --- |
| 125 à 135 | le canevas | bleu-vert |
| 135 à 145 | la seconde ombre de body | rose pâle |
| 145 à 155 | le fond de body | bleu-vert |
| 155 à 165 | la première ombre de body | violet foncé |
| 165 à 175 | le canevas | bleu-vert |

Les ombres de body sont plus larges que html. La violette le dépasse de 10px à gauche, et la rose de 10px à droite. Chacune tombe sur le bloc de sa couleur, elle ne se voit donc pas.

### 6. Un guillemet qui s'ouvre sans se fermer

`font` a besoin d'une taille et d'une police. Ici, la police se réduit à `"`, le début d'une chaîne de texte. La fin du fichier ferme cette chaîne. Le nom de la police est donc une chaîne vide, et Chrome l'accepte : il lit la déclaration comme `font: 2px ""`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres pour deux tailles. Avec les ombres de body réécrites en px, et sans `font`, la même image prend 166 caractères.
- `5ch` est court, et donne des pixels entiers aux deux tailles. Avec `2.5em`, la même image prend 133 caractères.
- Le `"` final est nécessaire. Sans lui (120 caractères), la déclaration `font` est ignorée et body garde un texte de 16px. Ses ombres recouvrent alors html, il ne reste que la rayure du milieu, et 800 pixels changent.
- `"` est la police la plus courte à écrire. Avec `font:2px a`, la même image prend 122 caractères. Avec `font-size:2px`, elle en prend 125.
- `2q` ferait gagner un caractère de plus, mais ne vaut que 1,89px. Les ombres de body ne s'arrêtent plus sur des pixels entiers, et 136 pixels changent.
- `*` imbriqué dans `*` désigne body. Avec `body` à la place, imbriqué ou non, la même image prend 124 caractères.
- Le `0` de `margin:20 0` est nécessaire. Avec `margin:20` (119 caractères), body n'a plus de largeur. Ses ombres ne font que 10px de large, et 800 pixels changent.
- Le `0` des ombres est le flou. Sans lui (117 caractères), le dernier `5ch` devient un flou, les ombres ne s'agrandissent plus, et 30 536 pixels changent.
- Pas d'unité dans les marges. Avec `125px 180px` et `20px 0`, la même image prend 127 caractères.
- Pas d'espace avant le `#` des deux couleurs d'ombre. Avec un espace avant chacun, la même image prend 123 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>` en plus, la même image prend 132 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible, au pixel près.

La page ne doit pas avoir de doctype. Avec un doctype, et avec des unités dans les marges, html ne fait que 20px de haut et body n'a plus de hauteur. Les blocs font 100px de haut au lieu de 130, et 6 800 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
