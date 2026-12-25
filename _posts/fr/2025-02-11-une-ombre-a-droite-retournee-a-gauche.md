---
title: "Une ombre à droite, retournée à gauche : un H bicolore en 107 caractères"
ref: 2025-02-11
permalink: /fr/2025/02/11/une-ombre-a-droite-retournee-a-gauche/
description: "Comment html et body partagent une seule liste de deux ombres, et comment scale:-1 retourne celles de body, pour dessiner le H vert et rouge de la cible CSS Battle du 11 février 2025."
target: /assets/targets/2025-02-11.png
target_url: https://cssbattle.dev/play/xgAQYkNCbN5bBZHz54KA
colors: ["#fbfdb7", "#46ba67", "#d95362"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 107
score: 744.26
match: 100
code: |
  <style>*{margin:0 120;box-shadow:63q 0#D95362,0 0 0 63q#46BA67;*{margin:180 0 0;scale:-1;background:#FBFDB7
---

La cible du 11 février montre un grand H sur un fond jaune pâle. Le poteau gauche est vert en haut et rouge rosé en bas. Le poteau droit fait l'inverse, et la traverse est verte. James Whitehead donne les deux mêmes ombres à html et à body, une rouge à droite et une verte tout autour. Ensuite, `scale:-1` retourne body, et son rouge passe à gauche.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html et celles de body, et la **Vue large** montre ce qui dépasse du canevas.

{% include animations/2025-02-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  margin: 0 120;             /* html : 160px de large */
  box-shadow:
    63q 0#D95362,            /* rouge, 59,53px à droite, au-dessus */
    0 0 0 63q#46BA67;        /* vert, 59,53px tout autour */
  * {                        /* body */
    margin: 180 0 0;         /* 160 × 120px, en bas */
    scale: -1;               /* le rouge passe à gauche */
    background: #FBFDB7      /* va à tout le canevas */
```

## Comment ça marche

### 1. Deux étoiles, deux boîtes

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le second est imbriqué dedans, il ne vise donc que ce qui est dans un autre élément : body ici, mais pas html. Il vient plus tard, ses marges remplacent donc `0 120` sur body. Les ombres ne sont pas remplacées : body les garde.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 120 à 280 | 0 à 480 | 160 × 480px |
| body | 120 à 280 | 180 à 300 | 160 × 120px |

La page n'a pas de doctype, elle est donc en mode quirks, et body remplit la hauteur de la fenêtre, moins sa marge : 300 − 180 = 120px. Dans mon Chrome, html fait 480px de haut : les 300px de la fenêtre plus les 180px de marge de body. Seuls les 300 premiers sont dans le canevas.

### 2. Une copie rouge sur un contour vert

Un `q` est un quart de millimètre, soit 0,945px. `63q` fait donc 59,53px.

`63q 0#D95362` est une copie de la boîte, déplacée vers la droite. `0 0 0 63q#46BA67` ne bouge pas, mais s'agrandit de 63q de tous les côtés. Dans une liste, la première ombre est au-dessus : à droite, le rouge cache le vert.

Une ombre n'est jamais peinte sous sa propre boîte. html reste donc vide au milieu, et voici ce que ses ombres donnent sur le canevas :

| html | x | y |
| --- | --- | --- |
| vert | 60,47 à 120 | 0 à 300 |
| rouge | 280 à 339,53 | 0 à 300 |

### 3. body se retourne

`scale:-1` inverse les deux axes, autour du centre de body, le point (200 ; 240). C'est la même chose qu'un demi-tour. La boîte reste en place, mais la copie rouge passe de la droite à la gauche.

Le contour vert est le même de tous les côtés, le demi-tour n'y change donc rien. Sur le canevas, body donne :

| body | x | y |
| --- | --- | --- |
| vert, au-dessus | 60,47 à 339,53 | 120,47 à 180 |
| vert, à droite | 280 à 339,53 | 180 à 300 |
| rouge, à gauche | 60,47 à 120 | 180 à 300 |

body est peint après html. Son vert fait la traverse et couvre le bas du poteau rouge. Son rouge couvre le bas du poteau vert.

### 4. Un seul fond, sur body

html n'a pas de fond, le navigateur prend donc celui de body pour tout le canevas. On le voit aussi à l'intérieur de html, au-dessus de la traverse, et à l'intérieur de body, en dessous. Aucune des deux boîtes n'a d'ombre sous elle, et les ombres de html ne vont pas là non plus.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres suffit pour les deux boîtes. Avec une seconde liste sur body, `box-shadow:-63q 0#D95362,0 0 0 63q#46BA67`, à la place de `scale:-1`, le code prend 140 caractères. Les formes sont les mêmes : 360 pixels des bords changent, de 1 sur 255 au plus.
- `scale:-1` est un demi-tour court. Avec `rotate:180deg`, la même image prend 112 caractères. Inverser seulement l'axe horizontal suffit aussi, mais `scale:-1 1` est plus long : 109 caractères.
- Sans `scale:-1` (98 caractères), le poteau droit est rouge en bas aussi, le gauche est tout vert, et 14 520 pixels changent.
- `63q` prend un caractère de moins que `60px`, pour 0,47px de moins. Avec `60px` deux fois, le code prend 109 caractères. Une ombre a besoin de son unité : avec `60` (105 caractères), les deux ombres disparaissent, et 45 600 pixels changent.
- Le rouge vient en premier dans la liste. Avec les deux ombres échangées (107 caractères aussi), le vert cache tout le rouge, et 14 639 pixels changent.
- body a besoin de ses propres marges. Sans `margin:180 0 0` (92 caractères), il prend les 120px de la première règle de chaque côté, sa largeur tombe à 0, et 44 875 pixels changent.
- Le dernier `0` de `180 0 0` compte. Avec `180 0` (105 caractères), body a aussi 180px de marge en bas, sa hauteur tombe à 0, et 20 460 pixels changent.
- Le `*` imbriqué est plus court que `body`. Avec `body` à sa place, la même image prend 110 caractères.
- L'imbrication tient html à l'écart de la seconde règle. Avec `}` à la place du `;` avant le second `*` (107 caractères aussi), html prend aussi ses marges, et 49 717 pixels changent.
- Les marges n'ont pas d'unité, grâce au mode quirks. Avec `px`, la même image prend 111 caractères.
- Pas d'espace avant le `#` des deux ombres. Avec ces espaces, la même image prend 109 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 878 pixels diffèrent de la cible. Ils sont tous dans les colonnes x = 60 et x = 339 et dans la ligne y = 120 : les bords faits par `63q` s'arrêtent 0,47px trop tôt, et Chrome les lisse. Avec `60px`, aucun pixel ne diffère. La page n'a pas de texte, et rien ne dépend de la police : avec une police monospace de 60px sur tous les éléments, j'obtiens la même image.

La page fait 480px de haut, elle défile donc. Si la barre de défilement prend de la place, 15px dans mon test, html ne fait plus que 145px de large, et 12 915 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 60 687 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il fait 0px de haut, et 20 519 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
