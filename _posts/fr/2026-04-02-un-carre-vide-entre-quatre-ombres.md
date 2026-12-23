---
title: "Un carré vide entre quatre ombres : une croix verte en 145 caractères"
ref: 2026-04-02
permalink: /fr/2026/04/02/un-carre-vide-entre-quatre-ombres/
description: "Comment quatre ombres de html et une bordure en pointillés sur body dessinent une croix et trois disques, dans la cible CSS Battle du 2 avril 2026."
target: /assets/targets/2026-04-02.png
target_url: https://cssbattle.dev/play/caVkKjk5lOmqZCqr57cR
colors: ["#f1eba7", "#73ab7c", "#ee7766"]
player: emohdaziz
chars: 145
score: 700.43
match: 100
code: |
  <style>&{background:#dc26;color:73AB7C;margin:110 160;box-shadow:5pc 0,-5pc 0,0 5pc,0-5pc;*{border-top:64Q dotted#e76;margin:10-103;rotate:-45deg
---

La cible du 2 avril est une croix de quatre carrés verts autour d'un carré vide, sur un canevas jaune pâle, avec trois disques corail en diagonale. Mohamed Ali n'ajoute aucune balise. html est le carré vide, et ses quatre ombres sont les carrés verts. body porte une bordure en pointillés d'exactement trois points, et tourne de 45 degrés.

Avec **Couleurs pédagogiques**, html, ses ombres, body et sa bordure prennent chacun leur couleur : on voit ainsi les deux boîtes qui ne laissent aucune trace dans le résultat.

{% include animations/2026-04-02.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                                /* html */
  background: #dc26;               /* le canevas : un jaune à 40 % */
  color: 73AB7C;                   /* la couleur des ombres */
  margin: 110 160;                 /* html : 80 × 80, au centre */
  box-shadow:
    5pc 0,                         /* à droite */
    -5pc 0,                        /* à gauche */
    0 5pc,                         /* en bas */
    0 -5pc;                        /* en haut */
  * {                              /* body */
    border-top: 64Q dotted #e76;   /* trois points */
    margin: 10 -103;               /* 286 × 60 */
    rotate: -45deg
    /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. Un jaune translucide

`#dc26` a quatre chiffres : trois pour la couleur, `#dc2`, et un pour l'opacité. `6` veut dire `66`, et 102 / 255 = 40 %.

Le fond de html s'étend à tout le canevas. Derrière, il n'y a que du blanc : le jaune vif devient un jaune pâle, `#f1eba7` dans mon Chrome.

### 2. html est un carré vide

En dehors de toute autre règle, `&` désigne la racine de la page : html.

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px dans `margin`. Les marges `110 160` laissent à html 400 − 2 × 160 = 80px de large. En mode quirks, html remplit aussi la hauteur de la page : 300 − 2 × 110 = 80px.

Son fond est parti sur le canevas : html ne peint donc rien de plus dans son carré. On n'y voit que le canevas.

### 3. Quatre ombres font la croix

Une ombre a la taille de sa boîte. `5pc` vaut 5 × 16 = 80px, exactement le côté de html. Chacune des quatre ombres se décale d'un carré entier : à droite, à gauche, en bas, en haut. Elles touchent html sans le couvrir, et le milieu reste vide.

### 4. Une couleur sans #

Les ombres n'ont pas de couleur à elles : elles prennent celle du texte. `color` est écrit une seule fois pour les quatre.

`73AB7C` n'a pas de `#`. En mode quirks, certaines propriétés acceptent une couleur écrite ainsi, et `color` en fait partie.

### 5. body est plus large que son parent

`*`, imbriqué dans la règle de html, vise tout ce que html contient. Seul body s'affiche : `<head>` et `<style>` ne s'affichent pas.

body reçoit les marges `10 -103`. Une marge négative l'élargit : 80 + 2 × 103 = 286px. En mode quirks, body remplit la hauteur de html : 80 − 2 × 10 = 60px. Il va de x = 57 à 343 et de y = 120 à 180.

### 6. Une bordure, trois points

1Q, c'est un quart de millimètre, environ 0,945px. `64Q` vaut 60,47px, et Chrome dessine une bordure de 60px en haut. Elle prend toute la hauteur de body.

Une bordure en pointillés dessine des points aussi larges qu'elle est épaisse. Chrome en met un à chaque bout, et répartit les autres à égale distance. Ici, il y a la place pour trois points de 60px, avec 53px entre eux. Leurs centres sont à (286 − 60) / 2 = 113px l'un de l'autre.

### 7. Un huitième de tour

`rotate: -45deg` fait tourner body autour de son centre, qui est aussi celui du canevas. Le point du milieu ne bouge pas. Les deux autres vont en bas à gauche et en haut à droite.

En diagonale, 113px font 113 / √2 = 79,9px dans chaque sens. Les carrés sont espacés de 80px : chaque disque tombe donc au milieu de sa case, à 0,1px près. C'est de là que vient le 103.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- `color` économise le plus. Avec `#73AB7C` écrit dans chacune des quatre ombres, le code fait 160 caractères et l'image est la même.
- Le `#` absent économise un caractère. Avec `#73AB7C`, le code fait 146 caractères et l'image est la même. Cela ne marche pas partout : avec `background:F1EBA7` (146 caractères), le fond est invalide, le canevas devient blanc, et 86 203 pixels changent.
- L'opacité économise deux caractères. `#f1eba7`, la couleur que l'on voit, donne la même image en 147 caractères. Avec `#dc2` (144 caractères), le canevas est jaune vif, et 86 223 pixels changent.
- `&` fait trois caractères de moins que `html`, et `*` trois de moins que `body`. Chaque écriture longue donne 148 caractères et la même image.
- L'imbrication laisse html en dehors de la deuxième règle. Avec `}*{` au lieu de `;*{` (145 caractères), html reçoit aussi la bordure, les nouvelles marges et la rotation, et 65 224 pixels changent. Avec `}body{`, le code fait 148 caractères et l'image est la même.
- `5pc` fait un caractère de moins que `80px`, quatre fois : avec `80px`, le code fait 149 caractères et l'image est la même. L'unité est nécessaire : avec un simple `80` (141 caractères), les ombres disparaissent, et 25 600 pixels changent. C'est la surface des quatre carrés.
- `64Q` fait un caractère de moins que `60px`, qui donne la même image en 146 caractères. Avec un simple `60` (144 caractères), la bordure est invalide : il n'y a plus de disques, et 8 645 pixels changent.
- `-103` règle la distance entre les points. Avec `-99` (144 caractères), body fait 278px de large, les points sont à 109px l'un de l'autre, et 1 272 pixels changent. Sans lui (`margin:10`, 141 caractères), body fait 60px de large, il n'y a qu'un seul point, et 5 758 pixels changent.
- Le `10` centre les points. Avec `0-103` (144 caractères), body fait 80px de haut, mais la bordure en prend toujours les 60 premiers. Les points ne sont plus sur le centre de la rotation : tous les trois se décalent de 7px à gauche et de 7px en haut, et 4 033 pixels changent.
- `-top` est nécessaire. Avec `border` (141 caractères), body a des points sur ses quatre côtés et fait 120px de haut, html s'étire à 140px, et 27 909 pixels changent.
- Le signe moins de `-45deg` choisit la diagonale. Avec `45deg` (144 caractères), les disques vont en haut à gauche et en bas à droite, et 11 515 pixels changent.
- Le signe moins et le `#` séparent les valeurs. Avec une espace dans `0 -5pc`, `dotted #e76` et `10 -103`, le code fait 148 caractères et l'image est la même.
- La fin du code ferme tout. Avec `}}</style>` (155 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible, aux mêmes endroits. L'image cible est un JPEG, dont les couleurs varient un peu autour des formes. 3 332 pixels en diffèrent de plus de 8 sur un canal, tous à 8,2px d'un bord au plus. Les 234 qui diffèrent de plus de 32 sont tous sur le bord des disques, à moins de 1px des cercles. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.
