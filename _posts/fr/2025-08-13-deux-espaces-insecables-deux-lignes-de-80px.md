---
title: "Deux espaces insécables, deux lignes de 80px : un cadenas en 152 caractères"
ref: 2025-08-13
permalink: /fr/2025/08/13/deux-espaces-insecables-deux-lignes-de-80px/
description: "Comment html, body et p partagent une seule bordure, et comment deux espaces insécables placent l'ouverture du cadenas de la cible CSS Battle du 13 août 2025."
target: /assets/targets/2025-08-13.png
target_url: https://cssbattle.dev/play/Wb6m4MiVqnfsc2APUzE6
colors: ["#5a9f48", "#23384b"]
player: eguiluz
chars: 152
score: 693.95
match: 100
code: |
   <p> <style>*{background:#5a9f48;border:5vw solid#23384b;margin:30 30%;border-radius:94em;*{margin:60-50-20;*{border-bottom:0;margin:-40 50}font:2%/5pc"
---

La cible du 13 août montre un cadenas au contour bleu marine sur un fond vert. Il a une anse en arc en haut, un corps large aux coins arrondis, et une ouverture en bas au milieu. David Eguiluz dessine une partie avec chaque boîte de la page : l'anse avec html, le corps avec body, l'ouverture avec p. Les trois ont la même bordure. Deux espaces insécables, que personne ne voit, fixent la position et la hauteur de p.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes et les lignes de texte.

{% include animations/2025-08-13.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                        /* une ligne de texte dans body, au-dessus de p */
<p>&nbsp;                     /* une ligne de texte dans p */
<style>
* {                           /* html, body et p */
  background: #5a9f48;
  border: 5vw solid#23384b;   /* 20px */
  margin: 30 30%;             /* html : 160 × 240px */
  border-radius: 94em;        /* dépend de la police de chaque boîte */
  * {                         /* body, et p */
    margin: 60-50-20;         /* body : 220 × 160px */
    * {                       /* p */
      border-bottom: 0;       /* ouvert en bas */
      margin: -40 50          /* 80px de large, remonté de 40px */
    }
    font: 2%/5pc"             /* police minuscule, lignes de 80px */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux de `*`

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Les règles sont imbriquées de la même façon. Le premier `*` vise tous les éléments. Le deuxième vise ce qui est dans un autre élément, donc body et p. Le troisième descend encore d'un niveau : parmi les trois boîtes, il ne vise que p. Chaque niveau ne change que ce dont il a besoin. La bordure et le fond viennent du premier, pour les trois.

| | x | y | taille | rayon |
| --- | --- | --- | --- | --- |
| html | 120 à 280 | 30 à 270 | 160 × 240px | 80px |
| body | 90 à 310 | 110 à 270 | 220 × 160px | 30,08px |
| p | 160 à 240 | 170 à 270 | 80 × 100px | 0,6px |

### 2. html fait l'anse

30 % des 400px du canevas font 120px de chaque côté. Il reste 160px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 30 = 240px.

`94em` fait ici 94 × 16 = 1 504px. C'est bien trop pour la boîte, le navigateur le ramène donc à 80px, la moitié de la largeur. Le haut de html devient un demi-cercle. Le bas aussi, mais body va le cacher.

### 3. body fait le corps

Entre les bordures de html, il y a une place de 120 × 200px. Les marges de body sont de 60px en haut, -50px sur les côtés et -20px en bas :

- largeur : 120 + 2 × 50 = 220px, soit 30px de plus que html de chaque côté ;
- hauteur : 200 − 60 + 20 = 160px. En mode quirks, body remplit aussi html, et les -20px l'amènent par-dessus la bordure du bas de html. Les deux boîtes s'arrêtent à y = 270.

### 4. Un rayon, trois tailles

`font:2%/5pc"` s'applique à body et à p. La taille est un pourcentage de la police du parent, elle rétrécit donc à chaque niveau :

- html : 16px, et `94em` fait 1 504px ;
- body : 2 % de 16px, soit 0,32px, et `94em` fait 30,08px ;
- p : 2 % de 0,32px, soit 0,0064px, et `94em` fait 0,6px.

Un seul `border-radius` donne un arc, des coins arrondis, et des coins qui ont l'air carrés. Mon Chrome annonce une police de 6px sur body et p, mais les rayons qu'il calcule suivent bien les valeurs ci-dessus.

### 5. Le premier espace fait descendre p

Le code commence par un espace insécable, U+00A0. Il ressemble à un espace ordinaire, mais HTML le traite comme un caractère comme les autres. Il ouvre donc body, et y occupe une ligne de texte. `5pc` fait 5 × 16 = 80px : c'est la hauteur de la ligne, même avec une police minuscule.

L'intérieur de body commence à y = 130. La ligne descend jusqu'à y = 210, et p vient après. Sa marge de -40px le remonte à y = 170.

### 6. Le second espace donne sa hauteur à p

Un autre espace insécable suit `<p>`. Il fait une seconde ligne de 80px, cette fois dans p. Avec la bordure du haut, p fait 20 + 80 = 100px de haut, et s'arrête à y = 270, exactement comme body.

`border-bottom:0` laisse p ouvert en bas. Sur les côtés, l'intérieur de body fait 180px de large, p fait donc 180 − 2 × 50 = 80px de large.

### 7. Le vert cache le reste

Chaque boîte peint son propre fond vert par-dessus la précédente :

- celui de body cache le bas de html. Avec un body transparent, 5 087 pixels changent ;
- celui de p cache le milieu de la bordure du bas de body. Avec un p transparent, un morceau de 40 × 20px revient, soit 800 pixels, et ferme l'ouverture.

Sur la cible, je retrouve les mêmes positions : l'anse commence à y = 30, le corps va de x = 90 à x = 310 et de y = 110 à y = 270, et l'ouverture fait 40px de large, de x = 180 à x = 220.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les espaces insécables sont des caractères, pas des entités. Avec deux fois `&nbsp;`, la même image prend 162 caractères.
- Des espaces ordinaires ne conviennent pas. Avec un espace ordinaire au début (152 caractères aussi), la ligne de body disparaît, p remonte de 80px, et 8 002 pixels changent. Avec un espace ordinaire après `<p>` (152 caractères aussi), il ne reste à p que sa bordure du haut de 20px, et 3 200 pixels changent.
- Sans les deux espaces, il faut `height:80` et `margin:40 50-20` sur p. Avec `font:2%a` à la fin, la même image prend 158 caractères.
- `font` règle à la fois la taille et la hauteur de ligne. Avec `font-size:2%;line-height:5pc`, la même image prend 168 caractères.
- Le `"` de la fin ouvre une chaîne qui n'est jamais fermée. Elle tient lieu de nom de police, que `font` exige. Sans lui (151 caractères), toute la déclaration est ignorée, et 13 416 pixels changent.
- C'est pour cela que `font` vient en dernier, après la règle de p. Placé avant elle, il faut fermer la chaîne, et la même image prend 153 caractères.
- `2%` permet à `94em` de servir trois fois. `border-radius:9em` avec `21%` a la même longueur, mais les coins de p prennent un rayon de 6,35px, et 335 pixels changent.
- Sans `border-bottom:0` (136 caractères), p se ferme 20px sous le corps du cadenas, et 1 602 pixels changent.
- Sans le `-20` de body (149 caractères), html passe à 300px de haut, body ne fait que 140px, et 5 924 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, avec `p{` et `* *{` après la première, la même image prend 154 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. C'est aussi ce qui permet d'écrire `60-50-20` sans espaces. Avec `px`, il faut remettre les espaces, et la même image prend 166 caractères. Avec les deux espaces seulement, elle en prend 154.
- `5vw` prend un caractère de moins que `20px`, et `5pc` un de moins que `80px`. Chacune de ces deux valeurs donne la même image en 153 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 153 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>` en plus, la même image prend 163 caractères.

## Si vous l'essayez chez vous

Copiez le code avec ses espaces insécables : certains éditeurs les remplacent par des espaces ordinaires.

Dans mon Chrome (version 159 au moment d'écrire), 791 pixels diffèrent de la cible. 503 sont sur les bords de l'anse et 286 sur les coins arrondis du corps, tous à moins de 1px de la courbe. Les deux derniers sont les coins du haut de p, où la couleur est presque la même. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 53 862 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 220px de haut, body 140px, et 4 932 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
