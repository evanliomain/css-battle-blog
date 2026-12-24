---
title: "Une ombre inset, deux polices : un anneau dans un croissant en 121 caractères"
ref: 2025-07-16
permalink: /fr/2025/07/16/une-ombre-inset-deux-polices/
description: "Comment une seule ombre intérieure, mesurée en ch et en lh, dessine à la fois le croissant et l'anneau de la cible CSS Battle du 16 juillet 2025."
target: /assets/targets/2025-07-16.png
target_url: https://cssbattle.dev/play/LEktqIDBDMs00Xv8o10m
colors: ["#48bf7d", "#32295a"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 121
score: 726.24
match: 100
code: |
  <style>*{border-radius:9cm;margin:0 50;box-shadow:inset 0-5ch 0 2.8lh#48BF7D;*{background:#32295A;margin:100;font:5%/9px'
---

La cible du 16 juillet montre un grand disque vert sur un fond violet foncé. Un trou rond, décalé vers le haut, en fait un croissant épais, fermé en haut par une bande fine. Dans ce trou se trouve un petit disque vert, percé de la même façon. James Whitehead écrit une seule ombre intérieure pour html et body. Ses longueurs sont en `ch` et en `lh`, deux unités qui dépendent de la police. body reçoit une police plus petite, la même ombre y est donc plus fine.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres.

{% include animations/2025-07-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body aussi */
  border-radius: 9cm;           /* plus de la moitié de chaque boîte : des disques */
  margin: 0 50;                 /* html : 300 × 300px */
  box-shadow: inset 0-5ch 0 2.8lh#48BF7D;   /* le trou monte de 5ch */
  * {                           /* body */
    background: #32295A;        /* part sur tout le canevas */
    margin: 100;                /* 100 × 100px */
    font: 5%/9px'               /* un ch plus petit, un lh plus petit */
```

## Comment ça marche

### 1. Deux disques de même centre

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre et body remplit html, moins leurs marges. La première règle s'applique à html et à body. La règle imbriquée, qui revient à `* *`, ne s'applique qu'à ce qui est dans html : elle donne une nouvelle marge à body.

| | marge | x | y | taille |
| --- | --- | --- | --- | --- |
| html | `0 50` | 50 à 350 | 0 à 300 | 300 × 300px |
| body | `100` | 150 à 250 | 100 à 200 | 100 × 100px |

`9cm` fait 340,2px. C'est trop pour les deux boîtes, le navigateur réduit donc le rayon à la moitié de chaque côté : 150px pour html, 50px pour body. Ce sont deux disques, centrés en (200 ; 150).

### 2. Le fond quitte body

html n'a pas de fond. Dans ce cas, le navigateur prend celui de body et le peint sur tout le canevas. body ne peint alors plus rien pour lui-même, et il ne reste que les ombres à dessiner.

Pour vérifier, j'ai donné un fond rouge à html : le canevas devient rouge, et body retrouve son violet, à l'intérieur de son propre disque.

### 3. L'ombre de html fait le croissant

Une ombre `inset` est peinte à l'intérieur de la boîte, autour d'un trou. Ce trou a la forme de la boîte, réduite par l'étalement, puis déplacée par le décalage. Les trois premières longueurs sont le décalage vers la droite, 0, le décalage vers le bas, `-5ch`, et le flou, 0. La quatrième, `2.8lh`, est l'étalement.

html a la police par défaut, 16px. Dans mon Chrome :

- `1ch`, la largeur d'un 0, fait 8px, donc `-5ch` monte le trou de 40px ;
- `1lh`, la hauteur d'une ligne, fait 18px, donc l'étalement fait 2,8 × 18 = 50,4px.

Le trou a un rayon de 150 − 50,4 = 99,6px. Le vert fait 50,4 − 40 = 10,4px d'épaisseur en haut, et 50,4 + 40 = 90,4px en bas.

### 4. La même ombre, dans une police plus petite

Avec la police par défaut, l'ombre de body ferait aussi 50,4px d'épaisseur. Le disque de body n'a que 50px de rayon : il serait tout vert.

`font:5%/9px'` change les deux unités sur body :

| | taille de police | `1ch` | `5ch` | `1lh` | `2.8lh` |
| --- | --- | --- | --- | --- | --- |
| html | 16px | 8px | 40px | 18px | 50,4px |
| body | 6px | 3px | 15px | 9px | 25,2px |

Le trou de body a un rayon de 50 − 25,2 = 24,8px, et il monte de 15px. `ch` et `lh` ne rétrécissent pas autant l'un que l'autre : le premier suit la taille de la police, le second la hauteur de la ligne. Le code règle les deux séparément, de chaque côté de la barre oblique.

### 5. 5 % qui donnent 6px

5 % de 16px font 0,8px. Pourtant, mon Chrome donne à body une police de 6px. Avec `1%` ou `37%`, elle fait aussi 6px, et l'image est la même. Avec `50%`, elle fait 8px. Un petit pourcentage est donc remonté à 6px.

L'apostrophe seule à la fin est le nom de la police. `font` a besoin d'un nom après la taille. Ici, l'apostrophe ouvre un texte qui n'est jamais fermé, et le navigateur lit un nom vide. Cela suffit pour que la déclaration soit valide.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| grand disque | 50 à 350 | 0 à 300 | 300 × 300px |
| son trou | 100 à 300 | 10 à 210 | 200 × 200px |
| petit disque | 150 à 250 | 100 à 200 | 100 × 100px |
| son trou | 175 à 225 | 110 à 160 | 50 × 50px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre n'est écrite qu'une fois. Avec une ombre par boîte, toutes les deux dans la police par défaut, `0-5ch 0 50px` pour html et `0-5vh 0 25px` pour body, le code prend 144 caractères.
- Sans le `font` (108 caractères), body est tout vert, et 2 097 pixels changent.
- Sans l'apostrophe seulement (120 caractères), le `font` n'est plus valide. Le navigateur l'ignore, et les mêmes 2 097 pixels changent.
- L'apostrophe est plus courte qu'un nom. Avec `font:5%/9px a`, la même image prend 122 caractères.
- `font` règle la taille et la ligne d'un coup. Avec `font-size:5%;line-height:9px`, la même image prend 137 caractères.
- `5%` prend un caractère de moins que `6px`, qui donne la même image en 122 caractères.
- Une taille absolue n'est pas remontée. `1q` (121 caractères aussi) donne une police de 0,945px dans mon Chrome. Le trou de body ne monte que de 2,35px, et 1 394 pixels changent.
- `ch` suit les 6px, `em` non. `2.5em` (123 caractères) fait aussi 40px sur html, mais seulement 2px sur body, comme si la police faisait encore 0,8px. 1 428 pixels changent.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 123 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 125 caractères.
- Pas d'espace avant le signe moins, ni avant le `#`. Chacun de ces espaces ajouterait un caractère.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 132 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 457 pixels diffèrent de la cible. Ils sont tous sur les bords des quatre cercles, à moins de 1,1px de la courbe. Les deux trous sont un peu plus petits que ceux de la cible, à cause des 50,4px et des 25,2px. Avec exactement 50px et 25px, dans la version à 144 caractères, 2 322 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 48 655 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 100px de haut, body n'a plus de hauteur du tout, et 61 314 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
