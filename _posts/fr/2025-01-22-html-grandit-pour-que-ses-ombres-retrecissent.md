---
title: "html grandit pour que ses ombres rétrécissent : une tour et sa porte en 118 caractères"
ref: 2025-01-22
permalink: /fr/2025/01/22/html-grandit-pour-que-ses-ombres-retrecissent/
description: "Comment trois ombres d'une très haute boîte, dont deux rétrécies, dessinent la tour jaune de la cible CSS Battle du 22 janvier 2025."
target: /assets/targets/2025-01-22.png
target_url: https://cssbattle.dev/play/GJ2Gdi3V9G0qIFQEkKhG
colors: ["#de6b67", "#eddf5a"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 118
score: 729.91
match: 100
code: |
  <style>*{background:#DE6B67;box-shadow:0-28q,0-17lh 0-40vw,0-431q 0-198q;color:EDDF5A;margin:60%0-400;*{margin:-90 186
---

La cible du 22 janvier montre une tour jaune sur un fond rouge corail. Elle a une barre fine au sommet et une porte rouge en bas, et une bande jaune traverse tout le canevas à son pied. James Whitehead dessine tout le jaune avec trois ombres de html : une copie de la boîte, et deux copies rétrécies des quatre côtés. Pour cela, html a besoin de beaucoup de hauteur, et descend donc 400px plus bas que le canevas. body est la porte.

La **Vue large** montre jusqu'où descendent html et body, et les **Couleurs pédagogiques** permettent de distinguer les trois ombres.

{% include animations/2025-01-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body aussi */
  background: #DE6B67;          /* le canevas, et la porte */
  box-shadow:
    0-28q,                      /* 1. la bande, 26,46px plus haut */
    0-17lh 0-40vw,              /* 2. le bloc, 160px de moins par côté */
    0-431q 0-198q;              /* 3. la barre, 187,09px de moins par côté */
  color: EDDF5A;                /* le jaune des trois ombres */
  margin: 60%0-400;             /* html : 400 × 460px, dès y = 240 */
  * {                           /* body */
    margin: -90 186             /* 28 × 640px, dès y = 150 */
```

## Comment ça marche

### 1. Deux boîtes, deux marges

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes.

Le premier `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, donc body. Il vient après, body garde donc sa propre marge, `-90 186`. Il a le même fond, la même couleur de texte et les mêmes ombres que html.

### 2. html fait 460px de haut

`margin:60%0-400` a trois valeurs : le haut, les côtés, le bas.

- En haut : un pourcentage dans une marge se compte sur la largeur. 60 % de 400px font 240px.
- Sur les côtés : 0. html est aussi large que le canevas.
- En bas : la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 240 + 400 = 460px.

html va de y = 240 à y = 700. Son fond remplit aussi le canevas : on ne voit donc pas la boîte de html.

### 3. La bande est ce qui dépasse

Aucune des trois ombres n'a de flou : ce sont des copies nettes de html. La première ne fait que monter, de `28q`. Un `q` est un quart de millimètre, soit 0,945px. Cela fait 26,46px.

Une ombre n'est jamais peinte sous sa propre boîte. À partir de y = 240, il y a html, donc pas de jaune. Il ne reste que la bande qui dépasse en haut, de y = 213,54 à y = 240, sur toute la largeur.

### 4. Le bloc et la barre sont des copies rétrécies

Dans une ombre, la troisième longueur est le flou, 0 ici, et la quatrième est l'étalement. Quand il est négatif, la copie perd cette longueur de chaque côté. Elle la perd donc deux fois en largeur, et deux fois en hauteur.

| ombre | étalement | taille | monte de | x | y |
| --- | --- | --- | --- | --- | --- |
| 1, bande | aucun | 400 × 460px | `28q` = 26,46px | 0 à 400 | 213,54 à 673,54 |
| 2, bloc | `-40vw` = -160px | 80 × 140px | `17lh` = 306px | 160 à 240 | 94 à 234 |
| 3, barre | `-198q` = -187,09px | 25,83 × 85,83px | `431q` = 407,24px | 187,09 à 212,91 | 19,84 à 105,67 |

L'étalement déplace aussi le bord du haut. Pour le bloc : 240 − 306 + 160 = 94.

`vw` vaut 1 % de la largeur du canevas, donc 4px. `lh` est la hauteur d'une ligne de texte, 18px ici.

Le bloc s'arrête à y = 234, dans la bande. La barre descend 11,67px plus bas que le haut du bloc. Les trois copies se chevauchent, et elles ont le même jaune : on ne voit qu'une seule forme.

### 5. Pourquoi -400

Le bloc perd 320px de hauteur, et la barre 374,17px. Avec `margin:60%0 0`, html ne fait que 60px de haut. Il ne reste rien de ces deux ombres, et on ne voit que la bande.

La barre doit atteindre le bloc, à y = 94. Avec `-389`, html fait 449px de haut, et aucun pixel ne change. Avec `-388`, une ligne de 26 pixels apparaît entre la barre et le bloc. Plus bas, ce n'est pas un problème : avec `-999`, aucun pixel ne change non plus.

### 6. body est la porte

body est dans html. Sa marge du haut le fait monter de 90px : 240 − 90 = 150. Les côtés laissent 400 − 2 × 186 = 28px. La marge du bas vaut aussi -90px, body fait donc 460 + 2 × 90 = 640px de haut.

html a donné son fond au canevas, body garde donc le sien. Il est peint après les ombres de html, et il découpe une porte rouge dans le bloc et dans la bande. Plus bas que y = 240, tout est du même rouge, et on ne voit plus body.

body a aussi les trois ombres, mais elles ne se voient pas. La première est une bande de 28px de large au-dessus de la porte, jaune sur le jaune du bloc. Les deux autres perdent au moins 320px de largeur, et body ne fait que 28px de large : il n'en reste rien.

### 7. Face à la cible

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre | 187 à 213 | 20 à 94 |
| bloc | 160 à 240 | 94 à 214 |
| bande | 0 à 400 | 214 à 240 |
| porte | 186 à 214 | 150 à 240 |

Le bloc, la porte et le bas de la bande sont exactement à leur place. La bande commence 0,46px trop haut, et la barre 0,16px trop haut. Il manque 0,09px à la barre de chaque côté.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le jaune n'est écrit qu'une fois, dans `color` : une ombre sans couleur prend celle du texte. Écrit dans les trois ombres, la même image prend 126 caractères.
- `EDDF5A` n'a pas de `#` : le mode quirks l'accepte dans `color`. Avec lui, la même image prend 119 caractères.
- `background` et `box-shadow` n'ont pas cette tolérance. Sans le `#` du fond (117 caractères), la déclaration est ignorée, le canevas est blanc, et 100 744 pixels changent. Avec `EDDF5A` sans `#` dans les trois ombres, il n'y a plus d'ombre du tout.
- `28q` prend un caractère de moins que `26px`. Avec `26px` (119 caractères), la bande commence juste à y = 214, et 400 pixels changent. Avec `27q` (118 caractères aussi), elle commence à y = 214,49, et 800 pixels changent.
- `17lh` prend un caractère de moins que `306px`, et `40vw` un de moins que `160px`. Chacun de ces deux changements donne la même image en 119 caractères.
- `431q` et `198q` prennent chacun un caractère de moins que `407px` et `187px`. Avec ces deux-là (120 caractères), la barre tombe sur des pixels entiers, et 174 pixels changent.
- Le flou doit être écrit, même à 0. Avec `0-17lh-40vw` (116 caractères), `-40vw` est lu comme le flou, qui ne peut pas être négatif. Toute la liste est ignorée, et les 19 750 pixels où il y a du jaune deviennent rouges.
- `60%` est aussi long que `240`, mais le 0 peut toucher le `%`. Avec `240 0-400`, la même image prend 119 caractères.
- Sans le -400, `margin:60%0` (114 caractères), la marge du bas fait 240px aussi, et html n'a plus de hauteur. 19 022 pixels changent.
- `*` donne aussi le fond à body. Avec `&{` à sa place (118 caractères aussi), seul html a le fond, et il n'y a pas de porte : 2 548 pixels changent. Le compte est le même avec `margin:186` sur body (114 caractères), sans le -90 : body commence à y = 240, sous la bande.
- La deuxième règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 120 caractères.
- Les signes moins n'ont pas besoin d'espace devant eux. Avec un espace devant six d'entre eux et un après le `%`, la même image prend 125 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 124 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 128 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son rouge est surtout `#de6b68`, et non `#de6b67`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère alors de la cible. Le haut de la bande tombe entre deux pixels : dans la rangée y = 213, 320 pixels sont un mélange de rouge et de jaune.

`17lh` dépend de la police. Dans mon Chrome, une ligne fait 18px de haut avec Times, la police par défaut, et aussi avec Arial ou Helvetica. Avec Georgia ou Verdana, elle en fait 19 : le bloc commence à y = 77, 17px trop haut.

body se termine à y = 790, la page peut donc défiler vers le bas. Mon rendu cache les barres de défilement. Dans une fenêtre de 385px de large, comme avec une barre de 15px, html commence à y = 231, et 11 254 pixels changent sur ces 385 colonnes.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et il ne reste pas de jaune : 19 750 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne remplit plus la hauteur, il fait 0px de haut, et il n'y a toujours pas de jaune. Avec en plus `height:460px` sur html et `height:640px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.
