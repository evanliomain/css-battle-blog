---
title: "L'anneau qui n'a plus de place : un disque à deux yeux en 108 caractères"
ref: 2025-12-20
permalink: /fr/2025/12/20/l-anneau-qui-n-a-plus-de-place/
description: "Comment un seul dégradé radial dessine un disque cerclé sur html, puis deux barres verticales sur body avec une autre police, pour la cible CSS Battle du 20 décembre 2025."
target: /assets/targets/2025-12-20.png
target_url: https://cssbattle.dev/play/1qDvtL9IDM2z2zW5Jtx2
colors: ["#fef7f5", "#e7772f", "#1c204e"]
player: kieron
chars: 108
score: 742.9
match: 100
code: |
  <style>*{background:radial-gradient(1lh 6%,#fef7f5 9.5ex,#e7772f 0 25vw,#1c204e);*{scale:.26.21;font:7mm/1Q"
---

La cible du 20 décembre montre un disque blanc dans un épais anneau orange, sur un fond bleu nuit. Deux barres verticales bleu nuit sont posées dans le disque blanc, comme des yeux. Kieron dessine tout avec un seul dégradé radial, partagé par html et body. Sur html, il donne le disque et l'anneau. Sur body, une autre police transforme le même dégradé en deux barres.

Les **Couleurs pédagogiques** permettent de distinguer ce que peint body de ce que peint html.

{% include animations/2025-12-20.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                       /* html et body */
  background: radial-gradient(
    1lh 6%,               /* les deux rayons de l'ellipse */
    #fef7f5 9.5ex,        /* blanc, jusqu'à 9.5ex */
    #e7772f 0 25vw,       /* orange, de là jusqu'à 100px */
    #1c204e               /* bleu nuit, partout ailleurs */
  );
  * {                     /* body */
    scale: .26.21;        /* deux nombres : .26 et .21 */
    font: 7mm/1Q"         /* change ex et lh */
```

## Comment ça marche

### 1. Deux boîtes, un dégradé

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, qui n'est pas affiché. Il reste deux boîtes : html, 400 × 300px, et body, 384 × 284px à cause de sa marge par défaut de 8px.

Le premier `*` leur donne le même dégradé. Le `*` imbriqué demande un parent : il ne touche pas à html et ne change que body.

html couvre le canevas. body est peint par-dessus, avec sa propre copie du dégradé.

### 2. Une toute petite ellipse sur html

`1lh 6%` donne les deux rayons de l'ellipse : une hauteur de ligne en largeur, et 6 % de la hauteur de la boîte en hauteur. Dans mon Chrome, une ligne de html fait 18px de haut, et 6 % de 300 font aussi 18px. Les deux rayons sont égaux : c'est un cercle.

Ce cercle est bien plus petit que les formes, et ce n'est pas grave. Les couleurs ont des positions en vraies longueurs, et elles peuvent dépasser le bout de l'ellipse. La taille ne fixe que les proportions.

- Le blanc va jusqu'à `9.5ex`. Un `ex` est la hauteur d'un petit x : 7,18px ici, donc 68,2px.
- L'orange a deux positions. `0` est avant la fin du blanc, le navigateur la ramène donc à cette fin : le bord est net. L'orange va ensuite jusqu'à `25vw`, un quart de la largeur : 100px.
- Le bleu nuit n'a pas de position. La dernière couleur va à 100 %, le bord de l'ellipse, qui n'est qu'à 18px. Le navigateur la repousse à 100px : encore un bord net.

### 3. Sur body, l'orange n'a plus de place

body reçoit une police de `7mm`, soit 26,46px. Son `ex` est plus grand, 11,87px, et `9.5ex` fait maintenant 112,8px. Mais `25vw` ne dépend pas de la police : c'est toujours 100px.

L'orange commence à 112,8px et devrait finir à 100px. Une position ne peut pas revenir en arrière : sa fin passe donc aussi à 112,8px. L'orange n'a plus de largeur, et le blanc touche le bleu nuit.

J'ai vérifié avec d'autres couleurs sur body seulement : celle qui remplace l'orange n'apparaît sur aucun pixel.

### 4. Sur body, l'ellipse est 18 fois plus haute que large

`1Q` est la hauteur de ligne : 0,945px. `1lh` passe donc de 18px à 0,945px. L'autre rayon fait toujours 6 % de la hauteur : 17,04px pour body.

17,04 / 0,945 = 18. Les positions des couleurs se mesurent en largeur, et tout est 18 fois plus grand de haut en bas. L'ellipse blanche fait 112,8px de son centre à son côté, et 2 033px de son centre à son sommet.

body n'en montre que 142px au-dessus du centre et 142px en dessous. Sur une partie aussi courte, les côtés sont presque droits : ils s'écartent de 0,28px, et de 0,07px une fois body réduit.

### 5. La boîte rétrécit vers le milieu

`scale:.26.21` veut dire 0,26 en largeur et 0,21 en hauteur. body rétrécit autour de son centre, qui est aussi celui du canevas :

- 384 × 0,26 = 99,84px de large ;
- 284 × 0,21 = 59,64px de haut.

De gauche à droite, body est bleu nuit, blanc, bleu nuit. Sa partie blanche est posée sur le disque blanc et ne se voit pas. Il ne reste que les deux bandes bleu nuit : les yeux.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| anneau orange | 100 à 300 | 50 à 250 | 200 × 200px, 30px d'épaisseur |
| disque blanc | 130 à 270 | 80 à 220 | 140 × 140px |
| barre de gauche | 150 à 170 | 120 à 180 | 20 × 60px |
| barre de droite | 230 à 250 | 120 à 180 | 20 × 60px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `9.5ex` suit la police, une seule valeur suffit donc aux deux boîtes. Avec `70px` (107 caractères), le blanc s'arrête à 70px sur body aussi : des bandes orange apparaissent à côté des barres, et 2 092 pixels changent.
- `7mm` est assez grand pour chasser l'orange. Avec `6mm`, tout aussi court, `9.5ex` fait moins de 100px sur body : de fines bandes orange apparaissent, et 480 pixels changent.
- `6%` rend le deuxième rayon indépendant de la police. Avec `1lh` seul (105 caractères), le dégradé est un cercle sur body aussi : une fois réduit, le blanc n'est plus qu'un ovale dans une boîte bleu nuit, et 1 296 pixels changent.
- `6%` est aussi plus court que `18px`, qui donne la même image en 110 caractères.
- `7mm`, `1Q` et `25vw` économisent chacun un caractère : avec `26px`, `1px` ou `100px` à la place, la même image prend 109 caractères.
- Le `"` tout seul est le nom de la police. `font` en demande un, et la fin du fichier ferme le guillemet. Sans lui (107 caractères), toute la ligne `font` est ignorée et 2 720 pixels changent. Avec un nom d'une lettre, `1Q a`, la même image prend 109 caractères.
- Le `0` de l'orange rend net le bord du blanc. Sans lui (106 caractères), le blanc se fond dans l'orange, et 16 766 pixels changent. Écrire l'orange deux fois, `#e7772f 0,#e7772f 25vw`, donne la même image en 116 caractères.
- Le bleu nuit n'a pas besoin de position. Avec `#1c204e 0`, la même image prend 110 caractères.
- `.26.21` n'a pas besoin d'espace : le deuxième point commence un nouveau nombre. Avec un espace, la même image prend 109 caractères. Avec `.26` seul (105 caractères), les barres font 73,84px de haut, et 672 pixels changent.
- La deuxième règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 110 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>` en plus, la même image prend 119 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 548 pixels diffèrent de la cible, tous sur les bords des formes : 897 autour du disque blanc, 335 autour de l'anneau orange et 316 sur les barres. Le rayon du disque blanc fait 68,2px au lieu de 70px, et le bord intérieur des barres est un pixel plus près du centre.

Les deux viennent de `9.5ex`, qui dépend de la police. Avec `9.75ex`, le rayon fait 70px, le bord intérieur des barres est au bon endroit, et 764 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut et body n'a pas de hauteur : le dégradé se répète en fines bandes de haut en bas, les barres disparaissent, et 34 048 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
