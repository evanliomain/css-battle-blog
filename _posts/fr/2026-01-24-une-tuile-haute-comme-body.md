---
title: "Une tuile haute comme body : six carrés sur une bande en 97 caractères"
ref: 2026-01-24
permalink: /fr/2026/01/24/une-tuile-haute-comme-body/
description: "Comment un dégradé conique et une marge dessinent six carrés sur une bande dans la cible CSS Battle du 24 janvier 2026."
target: /assets/targets/2026-01-24.png
target_url: https://cssbattle.dev/play/jcZG5eWb8eLqs2AmUCz4
colors: ["#37b4bd", "#394257", "#f9eaf1"]
player: levito
chars: 97
score: 758.69
match: 100
code: |
  <style>&{background:#37B4BD;*{margin:30%20;background:conic-gradient(#394257 25%,#F9EAF1 0)0/60px
---

La cible du 24 janvier montre une longue bande rose pâle sur un fond turquoise. Six petits carrés bleu nuit sont alignés le long de son bord supérieur. Veit Lehmann dessine la bande et les carrés avec un seul fond, sur body. C'est un dégradé conique en tuiles : un quart de chaque tuile est bleu nuit, et le reste est rose pâle.

Avec les **Couleurs pédagogiques**, les tuiles alternent entre deux couleurs : on voit où chacune commence.

{% include animations/2026-01-24.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                          /* html */
  background: #37B4BD;       /* turquoise */
  * {                        /* body */
    margin: 30% 20;          /* 120px et 20px */
    background:
      conic-gradient(
        #394257 25%,         /* bleu nuit : un quart */
        #F9EAF1 0            /* rose pâle : le reste */
      )
      0 / 60px;              /* position / largeur d'une tuile */
```

## Comment ça marche

### 1. Deux boîtes, deux fonds

La page ne contient que html, head, body et `<style>`. Head et `<style>` ne s'affichent pas : html et body sont donc les seules boîtes.

- `&`, en dehors de toute autre règle, désigne html. Il reçoit le turquoise.
- `*` est écrit dans `&` : il veut donc dire « tout ce qui est dans html ». Il ne touche pas html lui-même. body reçoit la marge et le dégradé.

Le fond de html passe sur tout le canevas. C'est aussi pour cela que le dégradé reste dans la boîte de body. Sans fond sur html, celui de body irait sur le canevas à sa place.

### 2. body, 360 × 60px

Une marge en pourcentage se calcule sur la largeur du parent, même en haut et en bas. html fait 400px de large, `30%` donne donc 120px. Les marges de gauche et de droite font 20px.

Il n'y a pas de doctype, body remplit donc la hauteur de html, moins ses marges : 300 - 2 × 120 = 60px. La largeur est de 400 - 2 × 20 = 360px. La boîte va de (20 ; 120) à (380 ; 180). C'est exactement la bande.

### 3. Une tuile carrée

`0/60px` contient la position et la taille du fond. Il n'y a qu'une valeur pour la taille : c'est la largeur. La hauteur vaut `auto`.

Une image garderait ici ses proportions. Un dégradé n'en a pas, `auto` lui donne donc toute la hauteur de la boîte : 60px. La tuile fait 60 × 60px.

J'ai vérifié avec un body plus haut. Avec `margin:20%20`, body fait 140px de haut. Les tuiles font toujours 60px de large, mais maintenant 140px de haut, et les carrés deviennent des rectangles de 30 × 70px.

### 4. Un quart de tour

Un dégradé conique tourne autour d'un point : ici, le centre de la tuile. Il part du haut et va dans le sens des aiguilles d'une montre.

- `#394257 25%` : du bleu nuit pour le premier quart du tour.
- `#F9EAF1 0` : ce 0 est plus petit que le 25 % qui précède, le navigateur le remonte donc à 25 %. Le rose commence juste où le bleu finit, avec un bord net, et remplit le reste du tour.

Le premier quart du tour va du haut vers la droite. Dans une tuile carrée, c'est le quart en haut à droite : un carré de 30 × 30px.

### 5. Six tuiles

Un fond se répète par défaut. La position `0` place la première tuile contre le bord gauche de body. La seconde valeur, pour la verticale, n'est pas écrite : elle vaut `center`. Elle n'a pas d'effet ici, parce que la tuile est aussi haute que la boîte.

360 / 60 = 6 : il y a donc six tuiles entières, et aucune n'est coupée. Dans chacune, les trois quarts roses se touchent, et touchent ceux de la tuile suivante. Ensemble, ils forment la bande.

### 6. Sur la cible

| Forme | Position | Taille |
| --- | --- | --- |
| Bande | (20 ; 120) | 360 × 60px |
| Carrés | x = 50, 110, 170, 230, 290 et 350, y = 120 | 30 × 30px |

La bande commence par 30px de rose, et le dernier carré touche son bout droit, à x = 380.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `&` désigne html en un caractère. Avec `html`, la même image prend 100 caractères.
- `*` peut remplacer body parce qu'il est imbriqué. Avec `body` à sa place, la même image prend 100 caractères. Avec les deux règles côte à côte, `*` en premier (97 caractères aussi), html prend aussi la marge, body fait 0px de haut, et la bande disparaît : 21 600 pixels changent.
- `30%` n'a pas besoin d'un espace après lui. Avec `120 20`, la même image prend 98 caractères.
- Le `0` après le rose remplace un second `25%` : avec lui, la même image prend 99 caractères. Sans aucune valeur (95 caractères), le bleu passe lentement au rose, et 16 182 pixels changent.
- La taille se glisse dans le raccourci `background`, après un `/`. Avec un `background-size:60px` à part, la même image prend 112 caractères.
- Une taille doit suivre une position, le `0` est donc nécessaire. Sans lui (96 caractères), tout le fond est ignoré : la bande disparaît, et 21 600 pixels changent.
- La taille a besoin de son unité, même sans doctype. Avec `60` (95 caractères), le fond est ignoré là aussi.
- Sans `0/60px` (91 caractères), il n'y a qu'une tuile, aussi grande que body. Les six carrés deviennent une seule barre de 180 × 30px à droite, et 5 400 pixels changent.
- La hauteur de la tuile est gratuite. Avec `60px 60px`, la même image prend 102 caractères.
- `17%` a un caractère de moins que `60px`, mais cela fait 61,2px. Les carrés se décalent un peu plus vers la droite à chaque tuile, et 1 320 pixels changent.
- La page n'a pas de doctype, le `20` peut donc se passer d'unité. Avec `20px`, la même image prend 99 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 107 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : aucun pixel ne diffère.

Avec un doctype, une marge de 20 sans unité n'est pas valide, et la bande disparaît. Même avec `20px`, body ne remplit plus la hauteur : il fait 0px de haut, et il ne reste que le turquoise. Le juge de CSS Battle donne 100 % au code officiel.
