---
title: "Le trou se referme sur body : une arche en 135 caractères"
ref: 2025-08-16
permalink: /fr/2025/08/16/le-trou-se-referme-sur-body/
description: "Comment un seul dégradé rond et troué dessine l'arc et le rectangle plein de la cible CSS Battle du 16 août 2025, grâce à une police de taille 0."
target: /assets/targets/2025-08-16.png
target_url: https://cssbattle.dev/play/YBxqvS1odgHQqqZLULTu
colors: ["#d96c7b", "#4c455b", "#f3ead2"]
player: selenit
chars: 135
score: 710.47
match: 100
code: |
  <style>*{padding:0 30 30;background:radial-gradient(1q,#0000 3.9lh,#D96C7B 0 25vw,#4C455B)content-box,#F3EAD2;*{margin:135 70 5;font:0'
---

La cible du 16 août montre une arche sur un fond gris-violet. En haut, un arc rose entoure un demi-disque crème. En bas, un rectangle rose est bordé de crème à gauche, à droite et en bas. Ilya Streltsyn donne à html et à body le même dégradé rond, avec un trou au milieu. La taille du trou dépend de la police. Sur body, la police est à 0 : le trou se referme, et le dégradé devient un simple rectangle rose.

Les **Couleurs pédagogiques** permettent de distinguer le dégradé et la couleur de chaque boîte, et la **Vue large** montre les copies du dégradé autour du canevas.

{% include animations/2025-08-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html et body */
  padding: 0 30 30;            /* rien en haut, 30px ailleurs */
  background:
    radial-gradient(1q,        /* un cercle, mesuré en px et pas en % */
      #0000 3.9lh,             /* le trou : 70,2px sur html, 0 sur body */
      #D96C7B 0 25vw,          /* rose jusqu'à 100px, sur les deux boîtes */
      #4C455B)content-box,     /* puis gris-violet ; que dans le contenu */
    #F3EAD2;                   /* crème, sous le dégradé */
  * {                          /* body */
    margin: 135 70 5;          /* 200 × 130px, sur la moitié basse */
    font: 0'                   /* police à 0, donc lh à 0 aussi */
```

## Comment ça marche

### 1. Un fond pour deux boîtes

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, qui n'est pas affiché. Il reste deux boîtes : html et body.

Le premier `*` vise les deux. Le second est imbriqué, il veut donc dire `* *` : un élément dans un autre. html n'est pas concerné, et seul body reçoit les marges et la police.

Le fond a deux couches : une couleur crème, et un dégradé rond par-dessus. En partant du centre, le dégradé est :

- transparent jusqu'à `3.9lh` : on voit la couleur crème ;
- rose jusqu'à `25vw`, un quart des 400px du canevas : 100px ;
- gris-violet ensuite.

Le rose commence à `0`. Un arrêt de couleur ne peut pas venir avant le précédent, le navigateur le déplace donc à `3.9lh`. Le bord est net.

### 2. L'anneau de html

`lh` est la hauteur de ligne de la boîte. Sur html, je mesure 18px dans mon Chrome, `3.9lh` fait donc 70,2px. L'anneau va de 70,2px à 100px.

`content-box` place le dégradé dans le contenu de la boîte, à l'intérieur du padding. La page n'a pas de doctype, html remplit donc les 400 × 300px de la fenêtre. Le padding prend 30px à gauche, à droite et en bas : le contenu fait 340 × 270px. Son centre est en (200 ; 135). Sans padding, il serait à y = 150.

### 3. Des copies dans les bandes

`content-box` coupe aussi le dégradé au bord du contenu. Sur html, cela laisserait trois bandes crème de 30px. Mais le fond de html est peint sur tout le canevas, et un dégradé se répète par défaut. Des copies remplissent les bandes.

La copie suivante commence à y = 270. Son anneau commence 35px plus bas, à y = 305, hors du canevas. On ne voit que du gris-violet dans les bandes. Avec `no-repeat`, elles deviennent crème : 28 200 pixels changent.

### 4. body couvre la moitié basse

body est dans le contenu de html, avec ses propres marges :

- largeur : 340 − 2 × 70 = 200px, la largeur de l'anneau ;
- hauteur : 270 − 135 − 5 = 130px, car body remplit html quand il n'y a pas de doctype ;
- haut : y = 135, juste au centre de l'anneau.

body cache donc la moitié basse de l'anneau. La moitié haute reste : c'est l'arc et le demi-disque crème.

body a le même padding que html. Son contenu fait 140 × 100px. Le dégradé reste à l'intérieur, et la couleur crème se voit dans le padding : c'est la bordure sur trois côtés.

### 5. Le trou se referme

Si body gardait la police de html, son dégradé aurait le même trou de 70,2px. Dans un contenu de 140 × 100px, presque tout serait crème, avec un peu de rose dans les coins.

`font:0'` met la taille de police de body à 0. Je mesure alors `1lh` = 0px sur body. `3.9lh` fait 0 aussi, et le trou disparaît.

`25vw` ne dépend pas de la police. Le rose va toujours jusqu'à 100px du centre. Les coins du contenu sont à √(70² + 50²) = 86,02px. Tout le contenu est donc rose, et le gris-violet ne se voit jamais sur body.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| arc, extérieur | 100 à 300 | 35 à 135 | 200 × 100px |
| demi-disque | 130 à 270 | 65 à 135 | 140 × 70px |
| bordure crème, extérieur | 100 à 300 | 135 à 265 | 200 × 130px |
| rectangle rose | 130 à 270 | 135 à 235 | 140 × 100px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `;font:0'` coûte 8 caractères et évite un second fond pour body. Sans cette déclaration (127 caractères), body garde le trou, et 12 740 pixels changent.
- Le trou doit être dans une unité qui suit la police. `70px` prend un caractère de moins que `3.9lh`, mais reste à 70px sur body : 12 738 pixels changent.
- `font` a besoin d'une taille et d'une famille. Le `'` ouvre un nom vide, et la fin du fichier le ferme. `font:0` tout seul n'est pas valide, et le trou reste : 12 740 pixels changent. Avec une lettre, `font:0 a`, la même image prend 136 caractères. Avec `font-size:0`, elle en prend 139.
- `#0000` laisse voir la couleur crème de la seconde couche. Avec `#F3EAD2` écrit aussi dans le dégradé, la même image prend 137 caractères.
- `#D96C7B 0 25vw` donne les deux bouts du rose d'un coup, et le `0` évite de réécrire `3.9lh`. Avec `3.9lh` à cet endroit, la même image prend 139 caractères. Sans le `0` (133 caractères), les bords deviennent flous, et 21 945 pixels changent.
- `1q` fait du dégradé un cercle, de moins de 1px de rayon. La dernière couleur n'a pas de position, elle finirait donc là, avant la fin du rose : le navigateur la déplace à 100px, et le bord est net. Sans `1q,` (132 caractères), le rose s'efface peu à peu, et 82 992 pixels changent.
- `25vw` prend un caractère de moins que `100px`. Avec `100px`, la même image prend 136 caractères.
- Sans `content-box` (124 caractères), le dégradé couvre aussi le padding. La bordure crème disparaît, le centre de html descend à y = 150, et 17 080 pixels changent.
- Le `*` imbriqué suffit pour viser body. Avec `body`, la même image prend 138 caractères.
- Les marges et le padding n'ont pas d'unité : sans doctype, le navigateur les lit en pixels. Avec `px`, la même image prend 145 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 146 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 267 pixels diffèrent de la cible. Ils sont tous sur les deux courbes de l'arc, celle de l'intérieur et celle de l'extérieur. Les bords rectilignes sont identiques. Les courbes de mon rendu n'ont que les trois couleurs du code, alors que la cible a aussi des couleurs intermédiaires le long de ces courbes.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 45 102 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 30px de haut, et 36 712 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
