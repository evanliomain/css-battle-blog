---
title: "Le même anneau, 130px plus bas sur body : un anneau ouvert et un petit arc en 107 caractères"
ref: 2025-06-04
permalink: /fr/2025/06/04/le-meme-anneau-130px-plus-bas-sur-body/
description: "Comment un seul dégradé, partagé par html et body, dessine l'anneau ouvert et le petit arc de la cible CSS Battle du 4 juin 2025."
target: /assets/targets/2025-06-04.png
target_url: https://cssbattle.dev/play/Jeqm4CNTOuY14H2IsD7R
colors: ["#5a9f48", "#282828"]
player: eguiluz
chars: 107
score: 744.26
match: 100
code: |
  <style>*{margin:8%75-260;background:500vw -81mm/300%radial-gradient(1Q,#5a9f48 25vw,#282828 0 130px,#5a9f48
---

La cible du 4 juin montre un anneau noir sur un fond vert. Le haut du canevas le coupe en deux, et un vide de 100px de large l'ouvre en bas. Plus bas, il y a un petit arc noir, aussi large que ce vide. David Eguiluz dessine le tout avec un seul dégradé, donné à html et à body. L'anneau de body arrive 130px plus bas. body est étroit : il montre un morceau de son propre anneau, et il cache un morceau de l'autre.

Les **Couleurs pédagogiques** permettent de distinguer les deux anneaux, et la **Vue large** montre les deux boîtes, qui descendent loin sous le canevas.

{% include animations/2025-06-04.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 8%75-260;             /* haut, côtés, bas */
  background:
    500vw -81mm                 /* position : 2000px, -306px */
    / 300%                      /* taille : 3 fois la largeur de la boîte */
    radial-gradient(1Q,         /* un cercle, rayon de moins de 1px */
      #5a9f48 25vw,             /* vert jusqu'à 100px */
      #282828 0 130px,          /* noir de 100 à 130px */
      #5a9f48                   /* vert ensuite */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. La page n'a pas de doctype, elle est donc en mode quirks, où les marges se passent d'unité.

`margin:8%75-260` contient trois valeurs : 8 % en haut, 75px sur les côtés, -260px en bas. Un pourcentage compte sur la largeur du parent, même en haut. Il donne 8 % de 400 = 32px pour html, et 8 % de 250 = 20px pour body.

En mode quirks, les deux boîtes remplissent aussi la hauteur qu'on leur donne, moins leurs marges. Une marge négative les allonge :

- html remplit 300 − 32 + 260 = 528px. Dans mon Chrome, il fait 20px de plus. Ces 20px viennent de la marge du haut de body : avec 50px à cet endroit, html fait 578px de haut.
- body remplit ces mêmes 528px, moins ses propres marges : 528 − 20 + 260 = 768px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 75 à 325 | 32 à 580 | 250 × 548px |
| body | 150 à 250 | 52 à 820 | 100 × 768px |

### 2. Un anneau dans un dégradé

Le dégradé est vert jusqu'à `25vw`, soit 100px. Vient ensuite `#282828 0 130px`. Le `0` est plus petit que l'arrêt précédent, il est donc ramené à 100px : le noir commence juste là, sans fondu. Il se termine à 130px.

Le dernier vert n'a pas de position. Par défaut, il se place à 100 % du rayon. Ici, le rayon est `1Q`, un quart de millimètre : 0,945px. C'est moins que 130px, cet arrêt est donc ramené lui aussi, à 130px. Le bord extérieur est net également.

Avec `circle` à la place de `1Q`, le rayon va jusqu'au coin le plus éloigné. Le dernier vert y va aussi, et le noir s'étale en un long fondu.

### 3. Une tuile trois fois plus large que la boîte

`300%` est la largeur de la tuile, comptée sur la boîte. La hauteur n'est pas donnée, et un dégradé n'a pas de taille propre : la tuile est donc aussi haute que la boîte. L'anneau est au milieu.

- html : une tuile de 750 × 548px ;
- body : une tuile de 300 × 768px.

L'anneau fait 260px de large. Il tient dans les deux tuiles.

### 4. 500vw centre deux tuiles différentes

`500vw` fait 2000px, loin hors du canevas. Mais le fond se répète, donc seul compte ce qui reste après les tours complets :

- html : 2000 = 2 × 750 + 500. Une tuile arrive 500px à droite, et la précédente 250px à gauche, de x = -175 à x = 575. Son centre est à x = 200.
- body : 2000 = 6 × 300 + 200. La tuile précédente arrive 100px à gauche, de x = 50 à x = 350. Son centre est aussi à x = 200.

La répétition est nécessaire. Avec `no-repeat`, le canevas est tout blanc.

### 5. Un décalage vers le haut, deux hauteurs

`-81mm` fait -306,14px. Le centre d'un anneau est en haut de sa boîte, déplacé de ce décalage, plus la moitié de la hauteur de la boîte :

- html : 32 − 306,14 + 274 = -0,14px, le bord haut du canevas ;
- body : 52 − 306,14 + 384 = 129,86px.

Le second anneau est 130px plus bas : 20px parce que body commence plus bas, et 110px parce qu'il fait 220px de plus en hauteur.

### 6. body montre un anneau et coupe l'autre

html est la racine de la page : son fond va à tout le canevas. Son anneau n'est donc pas coupé par sa boîte, et la moitié du bas se voit de x = 70 à x = 330.

Le fond de body reste dans body. Entre x = 150 et x = 250, on ne voit que le bas de son anneau : le petit arc. Le haut de cet anneau est au-dessus de y = 52, où body commence.

body est peint par-dessus html, et son vert est opaque. Il cache le bas du grand anneau sur 100px. Voilà pourquoi les bouts de l'anneau sont verticaux : ce sont les deux côtés de body.

Sur la cible, je mesure :

| | position |
| --- | --- |
| grand anneau, en haut du canevas | x de 70 à 100, et de 300 à 330 |
| vide | x de 150 à 250 |
| petit arc, côtés | x de 150 à 250 |
| petit arc, au milieu | y de 230 à 260 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle avec `*` donne aux deux boîtes leurs marges et leur fond. Avec un body transparent, le grand anneau est fermé en bas, le petit arc disparaît, et 6 412 pixels changent.
- `8%` donne deux marges différentes, 32px et 20px. Avec `32` (108 caractères), les deux anneaux descendent de 6px et 3 220 pixels changent. Avec `20` (108 caractères aussi), les deux remontent de 6px, et 3 220 pixels changent également.
- `-260` allonge les boîtes, et fait donc descendre les anneaux. Sans cette valeur (103 caractères), 26 206 pixels changent.
- `1Q` donne un rayon minuscule, la dernière couleur se passe donc de position. Avec `circle` et un `0` après la dernière couleur, la même image prend 113 caractères. Avec `circle` et sans ce `0` (111 caractères), 80 712 pixels changent.
- `#282828 0 130px` met deux positions sur une couleur, et le `0` évite d'écrire `25vw` une deuxième fois. Avec `25vw` à cet endroit, la même image prend 110 caractères.
- `25vw` prend un caractère de moins que `100px`, et `500vw` un de moins que `2000px`. Chacune de ces deux valeurs donne la même image en 108 caractères.
- `-81mm` prend un caractère de moins que `-306px`. Les deux valeurs diffèrent de 0,14px : avec `-306px`, 460 pixels changent, tous à moins de 1px des bords des anneaux.
- `300%` garde les anneaux entiers. Sans cette taille (103 caractères), les tuiles sont aussi larges que les boîtes. Celle de html, de 250px, est trop étroite pour un anneau de 260px, des morceaux de deux autres anneaux entrent sur les côtés, et 7 358 pixels changent.
- Pas d'espace après un `%` ni avant le signe moins dans `8%75-260`, et pas d'espace dans `300%radial-gradient`. Avec ces trois espaces, la même image prend 110 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 589 pixels diffèrent de la cible. Ils sont tous sur les bords des deux anneaux, à moins de 1px des courbes. Les coupes verticales sont au bon endroit.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 22 274 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, ils font 0px de haut, et le canevas est tout blanc. Le juge de CSS Battle donne 100 % au code officiel.
