---
title: "Trop court pour deux tirets : un rectangle bleu et quatre coins sombres en 63 caractères"
ref: 2026-03-18
permalink: /fr/2026/03/18/trop-court-pour-deux-tirets/
description: "Comment une seule bordure épaisse, en tirets sur html mais pleine sur body, donne la cible CSS Battle du 18 mars 2026 : un rectangle bleu avec une fente blanche, entre quatre coins sombres."
target: /assets/targets/2026-03-18.png
target_url: https://cssbattle.dev/play/Qiex882mnWsTLV4hMUsE
colors: ["#323138", "#328fc1"]
player: jithesh
chars: 63
score: 819.42
match: 100
code: |
  <style>*{color:323138;border:75q dashed;*{color:328FC1;margin:0
---

La cible du 18 mars est un rectangle bleu avec une fente blanche au milieu, entre quatre coins sombres. Jithesh la dessine avec une seule bordure, écrite une fois et partagée par html et body. Sur html, elle est en tirets et donne les quatre coins. Sur body, les côtés sont trop courts pour deux tirets : elle est donc pleine et donne le rectangle.

Les **Couleurs pédagogiques** distinguent les côtés de html et la bordure de body.

{% include animations/2026-03-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                      /* html et body */
  color: 323138;         /* #323138, sans le # */
  border: 75q dashed;    /* 70px, de la couleur du texte */
  * {                    /* body, mais pas html */
    color: 328FC1;       /* #328FC1, sans le # */
    margin: 0            /* enlève les 8px par défaut */
```

## Comment ça marche

Quand je dis qu'un pixel change, l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

### 1. Deux boîtes, l'une dans l'autre

Il n'y a aucune balise dans le code, à part `<style>`. Le navigateur ajoute html, head et body tout seul. head et `<style>` ne s'affichent pas : il reste donc deux boîtes.

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks. Dans ce mode, html remplit la hauteur de la page, et body remplit la hauteur de html. Je les ai mesurés :

- html fait 400 × 300px, bordure comprise. Il remplit le canevas.
- body fait 260 × 160px, en (70 ; 70). C'est exactement la place qui reste à l'intérieur de la bordure de html.

### 2. 75Q font 70px

1Q est un quart de millimètre, environ 0,945px. `75q` vaut 70,87px. Chrome arrondit l'épaisseur d'une bordure au pixel entier inférieur : 70px ici.

### 3. html : deux tirets par côté

Dans mon Chrome, un tiret de cette épaisseur est deux fois plus long que la bordure est épaisse : 140px. Il y a un tiret à chaque bout d'un côté, et le trou prend ce qui reste.

- Le haut et le bas font 400px de long : un tiret de 140px, un trou de 120px, un tiret de 140px.
- La gauche et la droite font 300px de long. Deux tirets de 140px n'y laisseraient que 20px. J'y ai mesuré des tirets plus courts : 120px, un trou de 60px, 120px.

Pour comprendre, j'ai dessiné la même bordure sur des boîtes d'autres largeurs. À partir de 350px, les tirets gardent leurs 140px, et le trou fait au moins 70px, l'épaisseur de la bordure. En dessous de 350px, les tirets et le trou rétrécissent ensemble : deux cinquièmes, un cinquième, deux cinquièmes.

Dans chaque coin, un tiret horizontal et un tiret vertical partagent un carré de 70 × 70px. Ensemble, ils forment une équerre sombre.

### 4. body : aucun trou

body a la même bordure. Mais ses côtés font 260px et 160px de long, et deux tirets demandent 2 × 140 = 280px. Dans mes essais, un côté de 280px ou moins est plein, et le trou apparaît à 281px.

Les quatre côtés de body sont donc pleins. Ils forment le rectangle bleu, de (70 ; 70) à (330 ; 230).

### 5. D'où vient le blanc

Rien n'est peint en blanc. C'est le canevas, qui se voit à deux sortes d'endroits :

- Les quatre zones blanches du bord sont les trous de html : deux de 120 × 70px, deux de 70 × 60px.
- La fente n'est pas un trou entre deux tirets. C'est l'intérieur de body, qui est vide : 260 − 140 = 120px de large, et 160 − 140 = 20px de haut. Pour le vérifier, j'ai donné un fond jaune à body : seule la fente est devenue jaune.

### 6. Une bordure de la couleur du texte

La bordure n'a pas de couleur à elle, elle prend donc celle du texte. `*` donne la couleur sombre à html et à body. Le `*` imbriqué veut dire « un élément dans un autre », il ne vise donc pas html. Il donne le bleu à body, et la bordure suit.

### 7. Deux couleurs sans #

En mode quirks, `color` accepte une couleur sans son `#`. Les deux couleurs commencent par des chiffres, CSS ne les lit donc pas comme des mots :

- `323138` est un nombre.
- `328FC1` est un nombre avec une unité : 328, puis l'unité FC1. Il a la même forme que `75q`.

La règle du mode quirks accepte les deux, et lit leurs caractères comme une couleur hexadécimale. Le nombre cache un petit piège : un E entre des chiffres donne une puissance de dix. Avec `32E138` à la place de `323138`, mon Chrome ignore la couleur, et les coins sont noirs.

### 8. Une marge à enlever

Par défaut, body a une marge de 8px, et html n'en a pas. C'est pour cela que seul body a besoin de `margin:0`. Sans lui (54 caractères), body fait 244 × 144px en (78 ; 78), la fente ne fait plus que 104 × 4px, et 8 448 pixels changent.

## Notes de golf

- La bordure est écrite une seule fois. Avec une bordure entière dans chaque règle, `border:75q dashed#323138` et `border:75q dashed#328FC1`, la même image prend 69 caractères.
- Passer par `color` économise les deux `#`. Avec eux, la même image prend 65 caractères. Le raccourci `border` n'accepte pas de couleur sans `#` : avec `border:75q dashed 323138` et sans `color` dans la première règle (57 caractères), la bordure est ignorée sur les deux boîtes, et le canevas est tout blanc.
- `75q` fait un caractère de moins que `70px`, qui donne la même image en 64 caractères. C'est l'arrondi qui le permet, et 75 est le seul nombre entier de Q qui convient : `74q` donne 69px et 1 972 pixels changent, `76q` donne 71px et 1 940 pixels changent.
- L'unité est nécessaire. Avec `border:70 dashed` (62 caractères), la bordure est invalide, et le canevas est tout blanc.
- `dashed` ne sert qu'à html. Avec `solid` (62 caractères), body ne change pas, mais les quatre trous de html sont remplis : 25 200 pixels changent.
- Le bleu a besoin de sa propre règle. Sans `color:328FC1` (50 caractères), le rectangle prend la couleur sombre, et 39 200 pixels changent.
- Le `*{` imbriqué est plus court qu'une règle pour body. Avec `}body{` à la place de `;*{`, la même image prend 66 caractères.
- La fin du code ferme tout. Avec `}}</style>`, la même image prend 73 caractères.
- La page doit être en mode quirks. Avec `<!DOCTYPE html>` devant et les deux `#` (80 caractères), html ne fait que 280px de haut et body 140px : la fente disparaît, et 21 600 pixels changent.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel donne exactement la cible : aucun pixel ne diffère. Le juge de CSS Battle lui donne aussi 100 % de ressemblance.
