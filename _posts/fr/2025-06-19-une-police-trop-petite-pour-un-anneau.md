---
title: "Une police trop petite pour un anneau : deux anneaux coupés et trois barres en 163 caractères"
ref: 2025-06-19
permalink: /fr/2025/06/19/une-police-trop-petite-pour-un-anneau/
description: "Comment un seul dégradé fait les anneaux sur html et rien sur body, grâce à la taille de police, sur la cible CSS Battle du 19 juin 2025."
target: /assets/targets/2025-06-19.png
target_url: https://cssbattle.dev/play/hdoPphAyR3NsSqNXGESO
colors: ["#ffffff", "#5aa4b7"]
player: selenit
chars: 163
score: 684.6
match: 100
code: |
  .<p><style>*{background:radial-gradient(1em,#fff 5vw,#5AA4B7 0 313%,#fff)5vw/40vw}&{border:solid 5vw;color:5AA4B7;padding:102 92;*{*{border-top:dashed 5vw}font:5q'
---

La cible du 19 juin montre un cadre turquoise autour d'un canevas blanc. Au centre, deux anneaux épais sont ouverts l'un vers l'autre, et trois petites barres s'alignent entre eux. Ilya Streltsyn donne le même dégradé à tous les éléments. Sur html, il dessine les anneaux. Sur body, la police est si petite que l'anneau disparaît : body devient une boîte blanche qui ouvre les anneaux.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre les motifs qui dépassent du canevas.

{% include animations/2025-06-19.html lang=page.lang %}

## Le code, aéré

```css
.                               /* une ligne de texte dans body, pour descendre p */
<p>                             /* body > p, pour les trois barres */
<style>
* {                             /* le même fond partout */
  background:
    radial-gradient(
      1em,                      /* 16px sur html, 4,72px sur body et p */
      #fff 5vw,                 /* blanc jusqu'à 20px */
      #5AA4B7 0 313%,           /* puis turquoise, jusqu'à 313 % de 1em */
      #fff                      /* puis blanc */
    )
    5vw/40vw                    /* commence à 20px, 160px de large */
}
& {                             /* html */
  border: solid 5vw;            /* 20px, de la couleur du texte */
  color: 5AA4B7;                /* sans # : le mode quirks l'accepte */
  padding: 102 92;
  * {                           /* body et p */
    * {                         /* p seulement */
      border-top: dashed 5vw    /* les trois barres */
    }
    font: 5q'                   /* 4,72px ; le guillemet n'est jamais fermé */
```

## Comment ça marche

### 1. html est le cadre

La page n'a pas de doctype, elle est donc en mode quirks, et html remplit les 400 × 300px du canevas. `5vw` fait 5 % de 400px : la bordure fait 20px d'épaisseur.

La bordure ne donne pas de couleur, elle prend donc celle du texte. `color:5AA4B7` n'a pas de `#` : le mode quirks l'accepte. La bordure du haut de p prend la même couleur, par héritage.

### 2. Un anneau dans chaque motif

Le dégradé est un cercle de rayon `1em`. Sur html, cela fait 16px, donc 100 % font aussi 16px. Les couleurs se suivent ainsi :

- blanc jusqu'à `5vw`, 20px ;
- `#5AA4B7 0 313%` : le 0 est plus petit que 20px, le navigateur le remonte donc à 20px, et le bord est net. 313 % de 16px font 50,08px ;
- le dernier blanc n'a pas de position. Il devrait être à 100 %, mais il remonte aussi, à 50,08px.

Le résultat est un anneau de 20px à 50,08px, sur du blanc.

`5vw/40vw` place l'image 20px après la bordure, à x = 40, et lui donne 160px de large. Sa hauteur est celle de l'intérieur de html, 260px. L'image se répète, les anneaux sont donc centrés à x = 120 et x = 280, à y = 150. Les deux suivants sont centrés à x = -40 et x = 440. Seuls leurs bouts sont sur le canevas, sous le cadre.

Un anneau prend 100px sur les 160px de son motif : aucun motif ne le coupe.

### 3. body coupe les anneaux

body garde sa marge par défaut de 8px. Sa taille est ce que html lui laisse :

- largeur : 400 − 2 × (20 + 92 + 8) = 160px ;
- hauteur : 300 − 2 × (20 + 102 + 8) = 40px.

Il va de x = 120 à x = 280, et de y = 130 à y = 170. Il commence et finit juste aux centres des anneaux, et il est aussi haut que leur trou. Il cache le côté intérieur de chacun.

### 4. Une police trop petite pour un anneau

body a le même dégradé que html. `font:5q` y change la valeur de `1em` : 5q font 4,72px. Maintenant, 313 % donnent 14,79px. C'est moins que les 20px où commence le turquoise, le navigateur remonte donc aussi cette valeur à 20px. Le turquoise va de 20px à 20px : il n'en reste rien, et body est tout blanc.

Avec `16px` à la place de `1em`, body peint un morceau d'un troisième anneau, centré à x = 220, et 1 623 pixels changent.

La règle est sur `*` à l'intérieur de `&{…}`, html garde donc ses 16px.

| | 1em | 313 % | turquoise |
| --- | --- | --- | --- |
| html | 16px | 50,08px | de 20 à 50,08px |
| body | 4,72px | 14,79px | aucun |

### 5. p fait les trois barres

`*{*{…}}` à l'intérieur de `&{…}` ne vise que les éléments situés au moins deux niveaux sous html. Le seul affiché est p. Il ne montre que sa bordure du haut : 160px de long et 20px d'épaisseur.

Dans une bordure en tirets, Chrome fait chaque tiret deux fois plus long qu'épais : 40px ici. Trois tirets et deux trous de 20px remplissent exactement les 160px.

### 6. Le point fait descendre p

Le point au début du code est du texte. Il crée une ligne dans body, avant p. Sans lui, p est collé en haut de body, à y = 130.

Dans mon Chrome, cette ligne fait 6px de haut. La marge de p fait `1em`, donc 4,72px. p commence à 130 + 6 + 4,72 = 140,72px. Sur la cible, les barres commencent à y = 140.

La taille de police compte trois fois : pour l'anneau, pour la ligne et pour la marge.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| anneaux, bord extérieur | 70 à 170, 230 à 330 | 100 à 200 |
| anneaux, trou | 100 à 140, 260 à 300 | 130 à 170 |
| coupe faite par body | 120 à 280 | 130 à 170 |
| barres | 120 à 160, 180 à 220, 240 à 280 | 140 à 160 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le bord extérieur de l'anneau est en %, pour suivre la police. `50px` est aussi court, mais body reçoit alors un anneau lui aussi, et 1 641 pixels changent.
- `font:5q'` ouvre un guillemet et ne le ferme jamais. La fin du code le ferme, et la police a un nom vide. Avec `font:5q a`, la même image prend 164 caractères, et avec `font-size:5q`, 167. Sans aucun nom, `font:5q` n'est pas valide : la police reste à 16px, et 16 475 pixels changent.
- La petite police ne doit pas toucher html. Avec `* *{border-top:dashed 5vw}font:5q'` (163 caractères aussi), les deux anneaux disparaissent, et 10 588 pixels changent.
- Un seul `color` sert aux deux bordures. Avec `#5AA4B7` écrit dans chaque bordure, le code prend 164 caractères. Seuls 3 pixels changent : ceux du point, devenu noir.
- Pas de `#` dans `color`. Avec un `#`, la même image prend 164 caractères.
- Sans `*{…}` autour de la bordure en tirets, body a des tirets lui aussi (161 caractères, 10 668 pixels changent).
- `5vw` et `40vw` prennent chacun un caractère de moins que `20px` et `160px`. Avec `20px/160px`, la même image prend 165 caractères.
- `0/40vw` prend 161 caractères, mais les anneaux se décalent de 20px vers la gauche, et 8 318 pixels changent. Sans taille, avec `5vw` seul (158 caractères), l'image est aussi large que l'intérieur de html : il ne reste qu'un anneau, et 13 068 pixels changent.
- Le dernier `#fff` ferme l'anneau. Sans lui (158 caractères), le turquoise continue jusqu'aux bords, et 78 467 pixels changent.
- Pas d'unité dans `padding:102 92` : le mode quirks lit des pixels. Avec `px`, la même image prend 167 caractères.
- Les règles sont imbriquées. Avec les règles de html, de p et de `* *` écrites côte à côte, la même image prend 165 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 174 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les barres sont 1px trop bas : elles vont de y = 141 à y = 161. Cela fait 240 pixels différents. Avec une marge de 4px sur p, elles sont à leur place.

Le point laisse un pixel pâle, en (120 ; 134), que la cible n'a pas. 361 autres pixels diffèrent sur les bords des anneaux, à moins de 1px des cercles. Le blanc de la cible est `#fefeff`, à un niveau de `#fff`, et je ne l'ai pas compté.

La page ne doit pas avoir de doctype. Avec un doctype, la couleur sans `#` et le padding sans unité sont ignorés : les bordures sont noires, html ne fait que 87px de haut, et 58 878 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
