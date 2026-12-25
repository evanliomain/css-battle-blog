---
title: "Une bordure d'un seul point : trois personnages, dont un à l'envers, en 159 caractères"
ref: 2025-02-26
permalink: /fr/2025/02/26/une-bordure-d-un-seul-point/
description: "Comment un body vide, avec une bordure d'un seul point et trois ombres, dessine l'essentiel des trois personnages de la cible CSS Battle du 26 février 2025."
target: /assets/targets/2025-02-26.png
target_url: https://cssbattle.dev/play/mkV85GILJYRhVRZQCvWx
colors: ["#46ba67", "#fae29e", "#4c4c6b"]
player: selenit
chars: 159
score: 687.89
match: 100
code: |
  <style>&{*{margin:130 45%0;color:4C4C6B;border-top:dotted 5ch;box-shadow:-25vw 5ch,25vw 5ch,0-4cm#FAE29E}background:0/50%radial-gradient(1q,#FAE29E 5vw,#46BA67
---

La cible du 26 février montre trois personnages sur un fond vert. À gauche et à droite, une tête crème ronde est posée sur un corps violet foncé qui descend jusqu'au bord du bas. Celui du milieu est à l'envers, avec les couleurs échangées : son corps crème descend du bord du haut, et sa tête violet foncé est en dessous. Ilya Streltsyn dessine les deux têtes crème avec le fond de html. Tout le reste vient de body, une boîte vide : sa bordure du haut est un seul point rond, et ses trois ombres sont les trois rectangles.

Les **Couleurs pédagogiques** montrent ce que dessine chaque partie, et la **Vue large** montre où les ombres dépassent du canevas.

{% include animations/2025-02-26.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                              /* html */
  * {                            /* body */
    margin: 130 45% 0;           /* laisse 40 × 170px */
    color: 4C4C6B;               /* pour le point et deux ombres */
    border-top: dotted 5ch;      /* 40px d'épaisseur : un seul point */
    box-shadow:
      -25vw 5ch,                 /* 100px à gauche, 40px plus bas */
      25vw 5ch,                  /* 100px à droite, 40px plus bas */
      0 -4cm#FAE29E              /* 151,2px plus haut, en crème */
  }
  background:
    0 / 50%                      /* part de la gauche, moitié de la largeur */
    radial-gradient(
      1q,                        /* un cercle */
      #FAE29E 5vw,               /* crème jusqu'à 20px */
      #46BA67                    /* puis vert */
```

## Comment ça marche

### 1. Deux boîtes, deux règles

Il n'y a qu'une balise `<style>`. Le navigateur la met dans head, et ajoute html et body. head et style ne sont pas affichés, il reste donc deux boîtes à l'écran.

En dehors de toute autre règle, `&` vise html. À l'intérieur de `&{…}`, `*` vise tout ce qui est dans html. La règle intérieure est donc pour body, et le `background` qui la suit est pour html.

### 2. Un dégradé, deux têtes

`0/50%` donne la position, puis la taille, de l'image de fond. Elle fait 50 % de 400 = 200px de large. La hauteur n'est pas écrite, l'image prend donc toute la hauteur de html, 300px. Elle commence au bord gauche.

Le dégradé est centré dans cette image. `1q` est le rayon du cercle, un quart de millimètre, moins de 1px. La dernière couleur n'a pas de position, elle devrait donc commencer au bout de ce tout petit rayon. Mais une couleur ne peut pas commencer avant la précédente, et le crème va jusqu'à `5vw`, 20px. Le vert commence donc aussi à 20px, avec un bord net. Le résultat est un disque crème de 20px de rayon.

Un fond se répète tout seul. Deux images de 200px remplissent le canevas, il y a donc deux disques, centrés en (100 ; 150) et (300 ; 150).

### 3. Une boîte vide

`margin:130 45%0` laisse 130px en haut, 45 % de 400 = 180px de chaque côté, et rien en bas. body fait 400 − 2 × 180 = 40px de large.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de html, moins ses marges : 300 − 130 = 170px, bordure comprise. Il n'a pas de fond.

### 4. Une bordure d'un seul point

Dans mon Chrome, `5ch` fait 40px. La bordure du haut fait 40px d'épaisseur, et elle est aussi longue que body est large : 40px. Un point est aussi large que la bordure est épaisse, il y a donc la place pour un seul point. C'est un vrai cercle, de 20px de rayon, centré en (200 ; 150).

J'ai vérifié avec un body plus large. Avec 150px de chaque côté, body fait 100px de large, et il y a deux points.

### 5. Deux ombres font les corps

Une ombre a la taille de toute la boîte, bordure comprise : 40 × 170px. C'est un rectangle plein, même si la boîte est vide.

`-25vw 5ch` déplace la première de 100px vers la gauche et de 40px vers le bas. La deuxième part à droite. Elles commencent à y = 130 + 40 = 170, juste sous les têtes crème, et finissent 40px sous le canevas.

La bordure et ces deux ombres n'ont pas de couleur. Elles prennent la `color` de body.

### 6. La troisième ombre s'arrête à sa propre boîte

`0-4cm` monte l'ombre crème de 151,2px. Elle irait de y = -21,2 à y = 148,8, par-dessus le haut du point. Mais une ombre n'est jamais peinte sous sa propre boîte, même transparente. body commence à y = 130, le crème s'arrête donc là, juste au-dessus du point.

La distance exacte compte peu. Il faut au moins 130px, pour atteindre le haut du canevas, et au plus 170px, pour atteindre body.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| rectangle crème | 180 à 220 | 0 à 130 |
| disque violet foncé | 180 à 220 | 130 à 170 |
| disques crème | 80 à 120, 280 à 320 | 130 à 170 |
| rectangles violet foncé | 80 à 120, 280 à 320 | 170 à 300 |

## Notes de golf

Les nombres de pixels ci-dessous comparent chaque variante avec mon rendu du code officiel. « La même image » veut dire 0 pixel.

- Le fond vient en dernier. La parenthèse du dégradé est la dernière chose ouverte, elle n'est donc jamais fermée. Avec le fond avant la règle intérieure, il faut `);` à la place d'un `}`, et la même image prend 160 caractères.
- Il n'y a pas besoin de `;` entre la règle intérieure et `background`. Avec lui, la même image prend 160 caractères.
- Les deux règles sont imbriquées. Avec `&>*{…}&{…}` côte à côte, la même image prend 161 caractères. Avec `*{…}&{…}` (159 caractères aussi), html reçoit lui aussi les marges, la bordure et les ombres, et 28 804 pixels changent.
- `color` est écrit une fois pour trois formes. Avec la couleur sur la bordure et sur les deux ombres à la place, la même image prend 167 caractères.
- `4C4C6B` n'a pas de `#`, ce que le mode quirks accepte dans `color`. Avec le `#`, la même image prend 160 caractères.
- `dotted` arrondit la tête. Avec `solid` (158 caractères), c'est un carré, et 424 pixels changent.
- `1q,` coûte 3 caractères et fait un cercle. Sans lui, et avec un `0` après la dernière couleur pour garder un bord net (158 caractères), les têtes sont des ellipses, leur sommet est 10px plus haut, et 840 pixels changent.
- `1q` économise aussi ce `0`. Avec `circle,` et le `0`, la même image prend 165 caractères.
- `0/50%` coûte 5 caractères et fait la deuxième tête. Sans lui (154 caractères), il n'y a qu'un disque crème, au centre, derrière le point, et 2 616 pixels changent.
- Le `%` économise l'espace qui le suivrait. Avec `50vw`, la même image prend 161 caractères. Avec le dégradé d'abord et `0/50%` ensuite, elle en prend 160, car il faut fermer la parenthèse.
- `45%0` économise un espace aussi. Avec `180 0`, la même image prend 160 caractères.
- Le `0` du bas compte. Sans lui (158 caractères), body a aussi 130px de marge en bas. Il ne fait plus que 40px de haut, ses ombres aussi, et 11 680 pixels changent.
- `4cm` est une longueur courte entre 130px et 170px. Avec `130px` ou `170px`, la même image prend 161 caractères.
- `5ch` et `5vw` prennent un caractère de moins que `40px` et `20px`. Avec `dotted 40px`, ou avec `20px` dans le dégradé, la même image prend 160 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 169 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son crème est surtout `#fae19e`, et son violet foncé `#4c4d6b`. Pour comparer, je donne à chaque pixel la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), 75 pixels diffèrent alors de la cible. Ils sont tous sur les bords des trois disques, à moins de 0,6px de la courbe. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et la couleur sont ignorées, et 40 166 pixels changent. Ajouter `px` et `#` ne suffit pas : html ne fait que 170px de haut, les disques se répètent donc aussi vers le bas, body fait 40px de haut, et 16 736 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
