---
title: "Une valeur de secours vide : deux arches, une barre et un demi-anneau en 136 caractères"
ref: 2025-02-07
permalink: /fr/2025/02/07/une-valeur-de-secours-vide/
description: "Comment un seul background, avec une variable dont la valeur de secours est vide, peint un anneau sur html et deux arches sur body pour la cible CSS Battle du 7 février 2025."
target: /assets/targets/2025-02-07.png
target_url: https://cssbattle.dev/play/PzNPPf9qtjTYbjGrfUgh
colors: ["#ea9a52", "#96551a"]
player: selenit
chars: 136
score: 709.43
match: 100
code: |
  <style>*{*{--p:0/50%35vw;margin:-5%0 140}background:radial-gradient(1q at 50%50vh,#EA9A52 5em,#0000 0 30vw,#EA9A52)var(--p,)space#96551A
---

La cible du 7 février montre un dessin brun sur un fond orange clair. Deux arches sont posées côte à côte sur une barre qui traverse le canevas. La moitié basse d'un troisième anneau pend en dessous. Ilya Streltsyn la dessine avec html et body seulement, et un seul `background` pour les deux. La valeur contient un morceau facultatif : une variable dont la valeur de secours est vide. html n'en reçoit rien, et peint un anneau. body en reçoit une taille de tuile, et peint deux arches.

Les **Couleurs pédagogiques** distinguent html de body, et la **Vue large** montre les 20px de body au-dessus du canevas.

{% include animations/2025-02-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  * {                        /* body seulement */
    --p: 0/50%35vw;          /* position / taille : des tuiles de 200 × 140px */
    margin: -5%0 140         /* de y = -20 à y = 160 */
  }
  background:
    radial-gradient(
      1q at 50%50vh,         /* le centre, 150px sous le haut */
      #EA9A52 5em,           /* orange jusqu'à 80px */
      #0000 0 30vw,          /* transparent jusqu'à 120px */
      #EA9A52                /* orange au-delà */
    )
    var(--p,)                /* rien sur html, les tuiles sur body */
    space#96551A             /* que des tuiles entières, sur du brun */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second est imbriqué dans le premier, il lui faut donc un parent visé lui aussi : parmi les deux boîtes, seul body en a un.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et html et body remplissent la hauteur qu'on leur laisse. html remplit le canevas. body a trois marges à suivre :

- `-5%` en haut. Le pourcentage se compte sur la largeur, 400px, il fait donc −20px. body commence 20px au-dessus du canevas, et html ne bouge pas ;
- `0` sur les côtés ;
- `140` en bas.

Sa hauteur est de 300 + 20 − 140 = 180px. Voici ce que je lis dans chaque boîte :

| | html | body |
| --- | --- | --- |
| x | 0 à 400 | 0 à 400 |
| y | 0 à 300 | -20 à 160 |
| `--p` | absente | `0/50%35vw` |
| position du fond | `0% 0%` | `0px 50%` |
| taille du fond | `auto` | `50% 140px` |
| répétition | `space` | `space` |

### 2. Une valeur de secours sans rien dedans

`var(--p,)` lit `--p`. Après la virgule vient la valeur de secours, utilisée quand la variable n'existe pas. Ici, il n'y a rien après la virgule. C'est permis : la valeur de secours est vide.

Sur html, `--p` n'existe pas, `var(--p,)` est donc remplacé par rien. La position et la taille gardent leur valeur par défaut. Sur body, il est remplacé par `0/50%35vw` : une position, puis une taille. Le reste de la ligne est le même pour les deux.

La virgule compte. Avec `var(--p)`, il n'y a pas de valeur de secours, et tout le `background` de html est perdu. Je ne lis alors ni image ni couleur sur html. Le canevas prend le fond de body à la place, et deux autres arches remplacent l'anneau du bas.

### 3. Un anneau transparent sur du brun

Le dégradé a trois parties : orange jusqu'à `5em`, soit 80px, transparent jusqu'à `30vw`, soit 120px, puis orange. Le brun n'est pas dans le dégradé. C'est la couleur de fond, `#96551A`, et on la voit à travers l'anneau.

`1q` est un quart de millimètre, soit 0,945px. Une seule longueur demande un cercle. Le dernier orange n'a pas de position, il serait donc à 0,945px. Un arrêt ne peut pas être avant le précédent : le navigateur le ramène à 120px. Le bord est net. Le `0` après `#0000` fonctionne de la même façon pour le bord à 80px.

### 4. Un anneau dans html

Sur html, l'image a la taille de la boîte, 400 × 300px. `at 50%50vh` place le centre en (200 ; 150), au milieu. Il dessine un anneau entier, de y = 30 à y = 270. Avec une seule tuile de cette taille, `space` ne change rien : avec `repeat` sur html, j'obtiens la même image.

### 5. Un centre sous la tuile

Sur body, une tuile fait 50 % de 400 = 200px de large, et `35vw` = 140px de haut. Il en tient deux côte à côte, sans reste.

`50%` suit la tuile : le centre est au milieu, à 100px de ses côtés. `50vh` ne suit pas la tuile : c'est toujours la moitié de la hauteur de la fenêtre, 150px. Une tuile n'a que 140px de haut, le centre est donc 10px sous son bord bas. Chaque tuile ne montre que le haut de ses cercles, et cela fait une arche.

Les côtés sont coupés aussi. Le rayon fait 120px, et une tuile n'a que 100px de chaque côté de son centre. C'est pour cela que les deux arches se rejoignent à x = 200, et que les bords du canevas les coupent.

### 6. La barre est ce qui reste

`space` ne coupe jamais une tuile : il ne peint que des tuiles entières. body fait 180px de haut, il y a donc la place pour une rangée de 140px. Il reste 40px.

Avec une seule rangée, c'est la position qui décide. `0` seul veut dire `0 50%` : à gauche, et centré en hauteur. Il y a donc 20px au-dessus de la rangée, et 20px en dessous :

- les 20px du dessus vont de y = -20 à y = 0, hors du canevas. C'est à cela que servent les −5 % ;
- la rangée va de y = 0 à y = 140 ;
- les 20px du dessous vont de y = 140 à y = 160. Il n'y a pas de dégradé ici, seulement le brun. C'est la barre.

Les trois cercles ont leur centre à la même hauteur, y = 150, au milieu de la barre.

### 7. body cache la moitié de html

body est peint par-dessus html, et son fond couvre tout jusqu'à y = 160. La moitié haute de l'anneau de html est cachée. Si on enlève le brun de body, elle apparaît à travers les arches et la barre. Sous y = 160, il n'y a plus que html : c'est la moitié basse du troisième anneau.

### 8. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| arches, bord extérieur en haut | y = 30 | y = 30 |
| arches, bord intérieur en haut | y = 70 | y = 70 |
| barre | y = 140 à 160 | y = 140 à 160 |
| anneau du bas, bord intérieur en bas | y = 230 | y = 230 |
| anneau du bas, bord extérieur en bas | y = 270 | y = 270 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `background` suffit pour deux boîtes. Si body reçoit ses tuiles à part, avec `background-size:50%35vw` après la ligne partagée et `margin:0 0 140`, la même image prend aussi 136 caractères.
- Avec `0/50%35vw` écrit directement dans la ligne partagée (123 caractères), html reçoit les tuiles aussi. Son anneau est remplacé par deux arches, et 16 390 pixels changent. Avec `var(--p)` sans virgule (135 caractères), j'obtiens ces mêmes 16 390 pixels changés.
- `0` seul centre la rangée, et `-5%` sort du canevas les 20px du haut. Avec `0 0` et `margin:0 0 140`, la même image prend 137 caractères.
- Avec un seul `0` et `margin:0 0 140` (135 caractères), la barre est partagée en deux, 10px en haut et 10px en bas. Les arches descendent de 10px, et 14 280 pixels changent.
- `-5%0` se passe d'espace après le `%`. `-20 0` donne la même image en 137 caractères.
- Sans `space` (131 caractères), les tuiles suivantes commencent juste en dessous, à y = 140. Leurs 20 premiers pixels sont orange, et la barre disparaît : 8 000 pixels changent. `repeat-x` donne la même image en 139 caractères.
- `50vh` prend un caractère de moins que `150px`, pour la même image. Sans `at 50%50vh` (125 caractères), le centre passe au milieu de chaque tuile, et 25 384 pixels changent.
- `#0000` laisse travailler la couleur de fond. Avec `#96551A` dans l'anneau aussi, la même image prend 138 caractères. Avec `transparent`, elle en prend 142.
- `5em`, `30vw` et `35vw` prennent chacun un caractère de moins que `80px`, `120px` et `140px`, pour la même image.
- `1q` est plus court que `circle`, et il garde net le bord extérieur. Avec `circle`, il faut un `0` après la dernière couleur, et la même image prend 142 caractères.
- Sans le `0` de `0 30vw` (134 caractères), l'orange se fond dans le brun, et 32 339 pixels changent.
- `*{` est plus court que de nommer body. Avec `body{` à la place, la même image prend 139 caractères.
- `50%50vh`, `50%35vw`, `)var`, `)space` et `space#96551A` se passent tous d'espace. Chaque espace ajouterait un caractère pour la même image.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 800 pixels diffèrent de la cible. Ils sont tous sur les cercles, à moins de 1px du bord. La barre est identique. Dans mon Chrome, les bords du dégradé ne sont pas lissés : mon rendu n'a que deux couleurs. La cible a des pixels lissés sur ses courbes.

Il n'y a pas de texte, mais `5em` suit la taille de police par défaut. Avec 20px sur html au lieu de 16px, le rayon intérieur fait 100px au lieu de 80px, et 15 774 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée. body garde sa marge par défaut et fait 0px de haut, et 76 306 pixels changent. Avec `140px`, body fait toujours 0px de haut, et 71 976 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
