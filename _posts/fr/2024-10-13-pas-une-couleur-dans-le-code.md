---
title: "Pas une couleur dans le code : un E et son reflet en 103 caractères"
ref: 2024-10-13
permalink: /fr/2024/10/13/pas-une-couleur-dans-le-code/
description: "Comment une bordure sans couleur, deux p vides empilés de bas en haut et un reflet dessinent les deux cadres de la cible CSS Battle du 13 octobre 2024."
target: /assets/targets/2024-10-13.png
target_url: https://cssbattle.dev/play/78yBdQO0hBhvCvm2J4xP
colors: ["#ffffff", "#000000"]
player: jrojko
chars: 103
score: 749.87
match: 100
code: |
  <p><p><style>&{margin:62 42 62 222;-Webkit-box-reflect:left 47q;*{border:solid 5vw;p{margin:70 30-170 0
---

La cible du 13 octobre montre deux cadres noirs côte à côte sur un fond blanc. Dans celui de gauche, le blanc qui reste dessine un E. Celui de droite est son reflet, avec un E à l'envers. Juraj Rojko n'écrit pas une seule couleur : le blanc, c'est la page vide, et le noir, c'est la couleur par défaut du texte. Le code ne construit que le cadre de droite, avec body et deux p vides. `-webkit-box-reflect` fait celui de gauche.

Les **Couleurs pédagogiques** permettent de distinguer les boîtes, et de voir le E.

{% include animations/2024-10-13.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                            /* deux p vides, l'un après l'autre */
<style>
& {                               /* html, qui ne peint rien */
  margin: 62 42 62 222;           /* 136 × 176px, à droite */
  -Webkit-box-reflect: left 47q;  /* un reflet, 44,41px plus à gauche */
  * {                             /* body et les deux p */
    border: solid 5vw;            /* 20px, de la couleur du texte */
    p {
      margin: 70 30-170 0         /* le second p passe au-dessus du premier */
```

## Comment ça marche

### 1. Quatre boîtes, dont trois peintes

Le navigateur ajoute html, head et body. Le second `<p>` ferme le premier, les deux p sont donc frères dans body. La balise `<style>` se retrouve dans le second p. head et style ne sont pas affichés. Il reste quatre boîtes : html, body et les deux p.

- `&`, en dehors de toute autre règle, vise html ;
- `*`, à l'intérieur de `&{…}`, vise tout ce qui est dans html, mais pas html lui-même ;
- `p` vise les deux p.

html n'a donc ni bordure ni fond. On ne le voit pas, mais il contient les autres.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 222 à 358 | 62 à 238 | 136 × 176px |
| body | 230 à 350 | 70 à 230 | 120 × 160px |
| premier p | 250 à 300 | 160 à 200 | 50 × 40px |
| second p | 250 à 300 | 100 à 140 | 50 × 40px |

### 2. Une bordure sans couleur

`5vw` fait 5 % des 400px du canevas : 20px. La bordure a un style et une épaisseur, mais pas de couleur. Elle prend alors la couleur du texte de sa boîte. Rien ne la change ici, elle est donc noire.

Aucun fond n'est écrit non plus. Le canevas reste blanc, comme n'importe quelle page vide.

### 3. body garde ses 8px

Le navigateur donne à body une marge de 8px, et le code la laisse en place. Le cadre doit commencer à y = 70 et s'arrêter à 50px du bord droit. html prend donc 62 et 42, soit 8px de moins que 70 et 50. À gauche, 222 vaut 230 − 8.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 62 = 176px. body remplit html de la même façon : 176 − 2 × 8 = 160px.

Entre ses bordures, il reste 80 × 120px à body.

### 4. Un p sans rien dedans

Les p n'ont pas de texte, leur contenu fait donc 0px de haut. La bordure du haut touche celle du bas : 2 × 20 = 40px de noir plein. En largeur, la marge de droite prend 30px sur les 80, et il en reste 50.

La marge de gauche est à 0, chaque bloc touche donc le côté gauche du cadre.

### 5. Le second p passe au-dessus du premier

L'intérieur de body commence à y = 90. Le premier p a 70px au-dessus de lui, il va donc de y = 160 à y = 200. C'est le bloc du bas.

Entre les deux p, la marge du bas du premier, -170px, rencontre la marge du haut du second, 70px. Elles fusionnent. Quand l'une est négative et l'autre positive, le navigateur les additionne : -170 + 70 = -100px. Le second p commence à 200 − 100 = 100.

### 6. 10px, 20px, 10px

Le blanc fait 10px de haut au-dessus des blocs, 20px entre eux et 10px en dessous. De haut en bas, une seule marge ne peut pas donner cela aux deux p. Quand deux marges positives se rencontrent, le navigateur garde la plus grande. Celle du haut doit valoir 10, celle du bas doit donc valoir 20.

Avec `margin:10 30 20 0`, les deux blocs sont à la bonne place. Mais le dernier p a lui aussi 20px sous lui, et le total fait 10 + 40 + 20 + 40 + 20 = 130px. C'est trop pour 120px : body passe à 170px, et le bas du cadre descend de 10px.

De bas en haut, la dernière marge est négative. Elle ne demande pas de place, et body garde ses 160px.

### 7. Le reflet

`-webkit-box-reflect:left 47q` peint le reflet de html à sa gauche, avec tout ce qu'il contient. L'écart se mesure depuis le bord de html, pas depuis le cadre noir. Un `q` est un quart de millimètre, `47q` font donc 44,41px. Les 8px de body sont là des deux côtés : 44,41 + 2 × 8 = 60,41px entre les deux cadres.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| cadre de gauche | 50 à 170 | 70 à 230 | 120 × 160px |
| blocs de gauche | 100 à 150 | 100 à 140, 160 à 200 | 50 × 40px chacun |
| cadre de droite | 230 à 350 | 70 à 230 | 120 × 160px |
| blocs de droite | 250 à 300 | 100 à 140, 160 à 200 | 50 × 40px chacun |

L'écart entre les cadres fait 60px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La couleur de la bordure est gratuite. Avec `5vw#000`, la même image prend 107 caractères.
- Le reflet dessine la moitié de la cible. Sans `-Webkit-box-reflect:left 47q;` (74 caractères), le cadre de gauche disparaît, et 13 880 pixels changent.
- J'ai aussi essayé avec deux vrais cadres et quatre p. Ma version la plus courte utilise deux `<dl>`, le second étant retourné avec `scale:-1`. Elle prend 146 caractères.
- Garder les 8px de body économise une déclaration. Avec `margin:0` sur `*`, html prend `70 50 70 230` et l'écart devient `63q`. Le cadre de droite ne change pas, mais le code prend 112 caractères.
- Le `*` doit être à l'intérieur de `&{…}`. Avec `}*{` à la place de `;*{` (103 caractères aussi), html reçoit la bordure lui aussi, et 28 734 pixels changent. Avec `}* *{`, puis `}p{` après lui, la même image prend 105 caractères.
- Une seule marge pour les deux p. De haut en bas, `margin:10 30 0 0` a besoin d'une seconde règle, `+*{margin-top:20`. La même image prend alors 118 caractères.
- Le -170 doit être exact. Avec `-160` (103 caractères aussi), le bloc du haut est 10px trop bas, et 2 020 pixels changent.
- Le dernier `0` est nécessaire. Sans lui (101 caractères), la marge de gauche fait aussi 30px, les blocs quittent le côté du cadre, et 8 160 pixels changent.
- Le 30 donne la colonne de blanc. Sans lui, avec `70 0-170` (100 caractères), les blocs traversent tout le cadre, et 4 880 pixels changent.
- `left` prend un caractère de moins que `right`. Avec le cadre de gauche dessiné en premier et le reflet à sa droite, le code prend 104 caractères.
- Le préfixe `-webkit-` est nécessaire. Avec `box-reflect` (95 caractères), le reflet est perdu, et 13 880 pixels changent. Le W majuscule ne change rien : `-webkit-` donne la même image, en 103 caractères.
- `5vw` prend un caractère de moins que `20px`. Avec `20px`, la même image prend 104 caractères.
- Pas d'espace avant `-170`. Avec un espace, la même image prend 104 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 118 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 114 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le cadre de droite est identique à la cible. Celui de gauche est décalé de 0,41px vers la gauche, parce que `47q` font 44,41px et pas 44. Ses bords verticaux deviennent gris, et 560 pixels diffèrent. Avec `44px` à la place de `47q` (104 caractères), aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 47 960 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, le cadre ne fait que 40px de haut, et 15 240 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
