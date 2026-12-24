---
title: "Le fond est un disque aussi : cinq disques en 130 caractères"
ref: 2025-05-29
permalink: /fr/2025/05/29/le-fond-est-un-disque-aussi/
description: "Comment un html vide et cinq ombres, dont un immense disque orange, dessinent les cinq disques de la cible CSS Battle du 29 mai 2025."
target: /assets/targets/2025-05-29.png
target_url: https://cssbattle.dev/play/8XWCV8kX9OqJVQsjbuQh
colors: ["#f58220", "#282828", "#ffffff"]
player: velmurugan
chars: 130
score: 715.87
match: 100
code: |
  <style>&{color:282828;box-shadow:0 169q,212q 85q 0-21q,423q 0,423q 169q#fff,0 0 0 4in#F58220;border-radius:50%;margin:10 85%170-60
---

La cible du 29 mai 2025 montre cinq disques sur un fond orange. Un petit disque foncé est au centre. Les quatre autres sont plus grands, et les bords gauche et droit du canevas les coupent en deux : blanc et foncé en haut, foncé et blanc en bas. Velmurugan Sivaprakasam dessine tout avec html et ses ombres. html est le disque blanc en haut à gauche, et il est vide. Quatre ombres font les autres disques. La cinquième est un immense disque orange qui sert de fond.

Les **Couleurs pédagogiques** permettent de distinguer html et ses cinq ombres, et la **Vue large** montre l'autre moitié des disques et le bord du disque orange.

{% include animations/2025-05-29.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                         /* html, la seule boîte qui dessine */
  color: 282828;            /* la couleur des ombres 1, 2 et 3 */
  box-shadow:
    0 169q,                 /* 1. en bas à gauche, foncée */
    212q 85q 0-21q,         /* 2. au centre, foncée, plus petite */
    423q 0,                 /* 3. en haut à droite, foncée */
    423q 169q#fff,          /* 4. en bas à droite, blanche */
    0 0 0 4in#F58220;       /* 5. l'orange, sous les autres */
  border-radius: 50%;       /* un disque, et ses ombres aussi */
  margin: 10 85%170-60      /* 120 × 120px, à moitié hors du canevas */
```

## Comment ça marche

### 1. Une boîte de 120px, à moitié hors du canevas

En dehors de toute autre règle, `&` vise html. Les quatre marges sont 10 en haut, 85% à droite, 170 en bas et -60 à gauche.

- 85 % des 400px du canevas font 340px. La largeur est donc de 400 − 340 + 60 = 120px.
- La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 10 − 170 = 120px.

html va de x = -60 à x = 60, et de y = 10 à y = 130. `border-radius:50%` transforme ce carré en un disque de 60px de rayon. Son centre est sur le bord gauche du canevas, en (0 ; 70).

### 2. Le premier disque est blanc parce qu'il est vide

html n'a pas de fond. Une ombre extérieure n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. Rien ne couvre donc le canevas à cet endroit, et le canevas est blanc par défaut.

Je l'ai vérifié avec un `background:#0f0` sur html. Ce fond va à tout le canevas, et le disque en haut à gauche devient vert.

### 3. Quatre copies

Une ombre a la forme de sa boîte. 1q est un quart de millimètre, environ 0,945px.

| | code | décalage | couleur |
| --- | --- | --- | --- |
| en bas à gauche | `0 169q` | 0 ; 159,7px | `#282828` |
| au centre | `212q 85q 0-21q` | 200,3px ; 80,3px | `#282828` |
| en haut à droite | `423q 0` | 399,7px ; 0 | `#282828` |
| en bas à droite | `423q 169q#fff` | 399,7px ; 159,7px | blanc |

Trois d'entre elles n'ont pas de couleur à elles. Une ombre prend alors la couleur du texte de sa boîte, et c'est `color:282828` qui la fixe. La page n'a pas de texte : cette couleur ne sert qu'aux ombres.

### 4. Une copie plus petite pour le centre

Dans `212q 85q 0-21q`, la troisième valeur est le flou, 0, et la quatrième est l'étalement. Il est négatif : l'ombre perd 21q, soit 19,8px, de chaque côté. Le disque passe de 120px à 80,3px. Sur la cible, il fait 80px de large.

### 5. Le fond est une cinquième ombre

`0 0 0 4in#F58220` ne se déplace pas et n'a pas de flou. Son étalement est de 4in, soit 384px. Le disque passe d'un rayon de 60px à un rayon de 60 + 384 = 444px, toujours autour de (0 ; 70).

La première ombre d'une liste est au-dessus, la dernière est tout en dessous. L'orange est la dernière, les quatre autres disques restent donc visibles. Elle ne couvre pas non plus le premier disque, puisque c'est html lui-même.

Cet orange est vraiment un disque, pas un fond complet. Le coin en bas à droite du canevas est à √(400² + 230²) ≈ 461px de son centre, donc 17px trop loin. Dans mon Chrome, ce coin reste blanc.

Sur la cible, je mesure :

| | centre | taille |
| --- | --- | --- |
| blanc, en haut à gauche | (0 ; 70) | 120px |
| foncé, en bas à gauche | (0 ; 230) | 120px |
| foncé, au centre | (200 ; 150) | 80px |
| foncé, en haut à droite | (400 ; 70) | 120px |
| blanc, en bas à droite | (400 ; 230) | 120px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule couleur pour trois ombres. Avec `#282828` écrit sur chacune et plus de `color`, la même image prend 138 caractères.
- `color:282828` n'a pas de `#` : le mode quirks l'accepte pour `color`. Avec le `#`, la même image prend 131 caractères.
- Cela ne marche pas dans `box-shadow`. Avec `169q fff` à la place de `169q#fff` (130 caractères aussi), toute la liste est ignorée et la page est blanche.
- Le disque vide donne son blanc gratuitement. Avec `background:#F58220` pour l'orange, ce disque devient orange lui aussi. Il lui faut alors une ombre intérieure blanche, `inset 9in 0#fff`, à la place de l'ombre orange, et le code prend 148 caractères.
- L'orange doit être la dernière ombre. Placée en premier (130 caractères aussi), elle cache les quatre autres, et 22 366 pixels changent.
- Sans l'étalement `0-21q` (124 caractères), le disque du centre fait 120px de large comme les autres, et 6 621 pixels changent.
- Sans `border-radius` (112 caractères), html et ses ombres sont des carrés, et 8 774 pixels changent.
- Les marges donnent la taille et la position en même temps. Avec `margin:10-60;width:120;height:120`, la même image prend 144 caractères.
- `85%` prend autant de caractères que `340`, mais se passe d'espace après lui. Avec `340 170`, la même image prend 131 caractères.
- `170-60` et `0-21q` n'ont pas d'espace avant le signe moins. Avec un espace dans `170 -60`, et un autre après `85%`, la même image prend 132 caractères. Avec un espace dans `0 -21q`, elle en prend 131.
- `q` prend une lettre de moins que `px`. Avec 160px, 200px, 80px, 20px et 400px dans les quatre petites ombres, le code prend 137 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `10px 85%170px -60px`, la même image prend 137 caractères. L'espace avant `-60px` est alors obligatoire.
- `50%` prend un caractère de moins que `60px`, pour la même image.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 139 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 414 pixels diffèrent de la cible :

- Le coin en bas à droite est blanc dans mon rendu et orange sur la cible. Avec `5in` à la place de `4in` (130 caractères aussi), ce coin est orange, et 1 232 pixels diffèrent encore.
- Ces 1 232 pixels sont tous le long des bords des cinq disques, à moins de 1,2px.

La page ne doit pas avoir de doctype. Avec un doctype, la couleur sans `#` et les marges sans unité sont ignorées, et 33 481 pixels changent. Ajouter le `#` et `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 8px de haut, et 27 582 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
