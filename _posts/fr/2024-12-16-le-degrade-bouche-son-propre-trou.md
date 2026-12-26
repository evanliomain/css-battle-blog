---
title: "Le dégradé bouche son propre trou : un disque au-dessus de deux cornes en 128 caractères"
ref: 2024-12-16
permalink: /fr/2024/12/16/le-degrade-bouche-son-propre-trou/
description: "Comment un seul dégradé radial, dix fois plus grand sur body, dessine la barre, le disque et les cornes de la cible CSS Battle du 16 décembre 2024, et cache le trou qu'il a laissé dans la barre."
target: /assets/targets/2024-12-16.png
target_url: https://cssbattle.dev/play/xxS37Kl0HaolgqQoUbMB
colors: ["#fade8c", "#222222"]
player: jrojko
chars: 128
score: 718.1
match: 100
code: |
  <style>*{margin:55%75 50;background:radial-gradient(1q at 50%5q,#222 4px,#0000 0 7px,#222)space#FADE8C;*{margin:-47%30%0;zoom:10
---

La cible du 16 décembre est presque noire sur jaune clair. Un disque flotte au-dessus d'une large barre. Le milieu de la barre remonte vers le disque en deux cornes, de chaque côté d'un creux rond. Juraj Rojko dessine la barre sur html, le disque et les cornes sur body, avec un seul dégradé pour les deux. Sur html, ce dégradé laisse un petit trou dans la barre. Sur body, il est dix fois plus grand, et sa partie noire tombe sur ce trou et le bouche.

Les **Couleurs pédagogiques** distinguent html de body : dans les vraies couleurs, on ne voit pas où l'un s'arrête et où l'autre commence.

{% include animations/2024-12-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  margin: 55% 75 50;         /* html : 250 × 30px, la barre */
  background:
    radial-gradient(
      1q at 50% 5q,          /* un cercle, centré près du haut */
      #222 4px,              /* noir jusqu'à 4px, ou 40 sur body */
      #0000 0 7px,           /* transparent jusqu'à 7px, ou 70 sur body */
      #222                   /* noir au-delà */
    )
    space                    /* une seule tuile */
    #FADE8C;                 /* du jaune sous le tout */
  * {                        /* body seulement */
    margin: -47% 30% 0;      /* il monte 117,5px plus haut que html */
    zoom: 10                 /* le dégradé × 10 */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux, et celui qui est imbriqué ne vise que body.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et html et body remplissent la hauteur qu'on leur laisse.

| | marges à l'écran | x | y | taille |
| --- | --- | --- | --- | --- |
| html | 220px, 75px, 50px | 75 à 325 | 220 à 250 | 250 × 30px |
| body | -117,5px ; 75px ; 0 | 150 à 250 | 102,5 à 250 | 100 × 147,5px |

Une marge en % est une part de la largeur du parent, même en haut. Pour html, 55 % de 400px font 220px. Pour body, le parent est html : 47 % de 250px font 117,5px, et 30 % font 75px.

### 2. Une barre avec un défaut

Un `q` est un quart de millimètre, 0,945px. Le centre du dégradé est au milieu de la largeur de la boîte, et `5q`, soit 4,7px, sous son bord haut. À partir de là, il est noir jusqu'à 4px, transparent jusqu'à 7px, puis de nouveau noir.

`1q` est le rayon du dégradé. Une seule longueur demande un cercle. Le dernier `#222` n'a pas de position, il serait donc au bout du rayon, à 0,945px. Il ne peut pas être avant la couleur précédente, le navigateur le ramène donc à 7px, sans fondu.

html est donc tout noir, sauf un petit anneau près de son bord haut. Cela fait la barre, avec un défaut dedans. Si je retire le fond de body, l'anneau apparaît en jaune, de y = 220 à y = 232.

### 3. Une seule tuile

Le fond de html passe à tout le canevas, mais ses tuiles gardent la taille de html : 250 × 30px. Par défaut, elles se répètent. Sans `space`, le canevas est noir presque partout, avec une colonne de petits anneaux.

`space` ne garde que les tuiles qui tiennent entières dans la boîte, et il les répartit. Ici, il en tient exactement une. Le dégradé n'est donc peint qu'une fois, sur la barre, et le reste du canevas est jaune.

### 4. Dix fois plus grand sur body

`zoom:10` multiplie les longueurs du dégradé, mais pas les marges en % :

| | écrit | sur html | sur body |
| --- | --- | --- | --- |
| centre, sous le bord haut | 5q | 4,7px | 47,2px |
| disque | 4px | 4px | 40px |
| bord de l'anneau | 7px | 7px | 70px |

Le centre est à 102,5 + 47,2 = 149,7. Le point noir est devenu le disque de la cible.

### 5. Seul le bas de body est noir

Le noir reprend à 70px du centre. Les deux angles du haut de body en sont à 68,8px : ils sont encore dans l'anneau, à 1,2px près. Avec `6.8px` à la place de `7px`, un pixel noir apparaît dans chacun d'eux.

Les deux angles du bas sont à 112px. Le noir n'est donc qu'en bas, sous un arc de cercle. Sur les côtés de body, cet arc est plus haut qu'au milieu : 198,7 contre 219,7. Voilà les deux cornes.

### 6. Le trou est bouché

L'arc finit à y = 219,7, et la barre commence à y = 220. À partir de là, body est noir sur toute sa largeur. Il recouvre le milieu de la barre, et le petit anneau de html est justement là.

Le jaune de body ne recouvre que le jaune du canevas. Avec une couleur transparente à sa place, aucun pixel ne change. C'est bien le noir qui cache le défaut.

### 7. Sur la cible

| | x | y |
| --- | --- | --- |
| disque | 160 à 240 | 110 à 190 |
| cornes | 150 à 250 | à partir de 199 |
| barre | 75 à 325 | 220 à 250 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé fait tout. Avec une couleur unie pour la barre, `conic-gradient(#222)`, et un second dégradé à sa vraie taille pour body, la même image prend 156 caractères.
- `space` prend quatre caractères de moins que `no-repeat`, pour la même image. Sans lui (123 caractères), 100 322 pixels changent. `round` est aussi court, mais il répète la tuile : les mêmes 100 322 pixels changent.
- Sans le zoom (120 caractères), body est un bloc noir avec un minuscule anneau en haut, et 6 020 pixels changent. Avec `zoom:9` (127 caractères), le disque et le creux sont trop petits, et 2 270 pixels changent.
- Les marges de body sont en %, le zoom n'y touche donc pas, et un `%` peut coller à ce qui suit. Avec `-11.75 7.5 0`, la même image prend 132 caractères.
- `-47%` est le bon pourcentage : avec `-46%`, 520 pixels changent, et avec `-48%`, 780.
- `55%` prend un caractère de moins que `220 ` avec son espace, pour la même image.
- Le `0` à la fin des marges de body est nécessaire. Sans lui (127 caractères), la marge du bas vaut aussi -47 % : body dépasse du bas du canevas, et 5 000 pixels changent.
- `5q` prend un caractère de moins que `5px`, qui descend le disque et change 716 pixels.
- `1q` est plus court que `circle`, et le dernier `#222` se passe de position. Avec `circle` (132 caractères), le noir revient peu à peu, et 8 126 pixels changent. Il faut un `0` après ce `#222`, et la même image prend alors 134 caractères.
- Le `0` devant `7px` remplace un second `4px`, qui prend 130 caractères pour la même image. Sans rien (126 caractères), le disque s'efface peu à peu jusqu'au bord de l'anneau, et 6 029 pixels changent.
- `#0000` prend deux caractères de moins que `#FADE8C`, pour la même image.
- La règle imbriquée vient en dernier, il n'y a donc rien à fermer. Elle ne pourrait pas venir en premier : les marges de la règle du dehors passeraient après elle, et gagneraient aussi sur body. body commence alors à x = 825, et 18 252 pixels changent.
- Les règles sont imbriquées. Avec deux règles séparées, `*` puis `body`, la même image prend 131 caractères.
- Avec `px` sur les marges de html, la même image prend 132 caractères. Avec `}}</style>` ajouté à la fin, elle en prend 138.

## Si vous l'essayez chez vous

Le jaune du code est `#fade8c`, et celui du fichier de la cible `#fade8b` : un seul niveau de bleu d'écart, qui ne se voit pas. À part cela, dans mon Chrome (version 159 au moment d'écrire), 226 pixels diffèrent de la cible : 147 au bord du disque et 79 le long du creux. Dans mon rendu, ces bords ne sont pas lissés, et ceux de la cible le sont. Sur les bords droits, aucun pixel ne diffère.

La page ne défile pas, et la police par défaut ne change rien.

Elle ne doit pas avoir de doctype. Avec un doctype, les marges de html sont ignorées, car `75` et `50` n'ont pas d'unité, et le canevas est tout jaune : 13 162 pixels changent. Ajouter `px` ne suffit pas : html et body n'ont plus de hauteur, et le canevas reste jaune. Avec `height:14.75px` sur body en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.
