---
title: "Taillé en quatre points : un crayon en 152 caractères"
ref: 2025-03-07
permalink: /fr/2025/03/07/taille-en-quatre-points/
description: "Comment un dégradé, une couleur de fond et un polygone avec un point à 4,2 milliards de pixels dessinent le crayon de la cible CSS Battle du 7 mars 2025."
target: /assets/targets/2025-03-07.png
target_url: https://cssbattle.dev/play/S0BdP4dlG89KiDNuab7h
colors: ["#ffeff7", "#000000", "#deb467", "#226aa9"]
player: selenit
chars: 152
score: 693.95
match: 100
code: |
  <style>&{background:#f181;*{margin:-10;background:radial-gradient(1q,#000 54q,#DEB467)164q/53%space#226AA9;clip-path:polygon(-1e9%0,37%25%,63%50%,37%75%
---

La cible du 7 mars montre un crayon couché sur un fond rose très pâle, pointe à droite. Son corps bleu entre par le bord gauche, sa pointe est beige, et l'arrière de sa mine noire est arrondi. Ilya Streltsyn peint le tout dans le fond de body : un disque noir sur du beige, avec du bleu autour. Un polygone de quatre points seulement taille ensuite le crayon.

Les **Couleurs pédagogiques** font ressortir le rose pâle de html, et la **Vue large** montre les parties de body qui dépassent du canevas.

{% include animations/2025-03-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  background: #f181;            /* rose, opaque à 1/15 */
  * {                           /* body */
    margin: -10;                /* 420 × 320px */
    background:
      radial-gradient(
        1q,                     /* la taille : un cercle minuscule */
        #000 54q,               /* noir jusqu'à 51px */
        #DEB467)                /* puis beige, aussitôt */
      164q                      /* à 155px de la gauche de body */
      / 53%                     /* 222,6px de large, 320px de haut */
      space                     /* images entières : ici, une seule */
      #226AA9;                  /* bleu partout ailleurs */
    clip-path: polygon(
      -1e9% 0,                  /* 4,2 milliards de pixels à gauche */
      37% 25%,                  /* coin du haut */
      63% 50%,                  /* pointe */
      37% 75%                   /* coin du bas */
```

## Comment ça marche

### 1. Deux boîtes

Le code se résume à une balise `<style>`. Le navigateur ajoute html, head et body, et range la balise dans head. head et style ne sont pas affichés, il reste donc deux boîtes : html et body.

`&` est en dehors de toute autre règle, il vise donc html. Le `*` imbriqué dedans vise tout ce que html contient. De tout cela, seul body se voit.

### 2. Un rose presque absent

`#f181` a quatre chiffres, et le dernier est l'opacité : 1/15. Le rose `#ff1188` est posé en couche très fine sur le blanc de la page, et cela donne `#ffeff7`, la couleur de la cible.

Ce fond est sur html, il va donc à tout le canevas.

### 3. Un body trop grand de 10px

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, `-10` sans unité est lu comme -10px, et body remplit html moins ses marges. Les marges sont négatives, elles s'ajoutent donc : 400 + 20 = 420px de large, 300 + 20 = 320px de haut. body dépasse du canevas de 10px de chaque côté.

Cette taille donne des pourcentages ronds. 25 % et 75 % de 320 font 80 et 240. En retirant les 10px, on obtient y = 70 et y = 230, les deux côtés du crayon.

### 4. Un disque fait par une couleur qui arrive trop tard

Dans le dégradé, `1q` vient en premier, sans couleur. Ce n'est pas une étape du dégradé, c'est sa taille : un cercle de 0,945px de rayon.

La dernière couleur, le beige, n'a pas de position. Elle devrait arriver au bord de ce cercle, à `1q`. Mais le noir va jusqu'à `54q`, et une position ne peut pas être plus petite que la précédente. Le beige est donc repoussé à `54q` lui aussi. Le noir s'arrête là et le beige commence aussitôt : c'est un disque noir de 51px de rayon, sur du beige.

### 5. Une image, aucune copie

`53%` est la largeur de l'image : 222,6px. La hauteur n'est pas donnée, l'image est donc aussi haute que body, 320px. `164q` la place à 155px du côté gauche de body, donc à x = 145 sur le canevas. En hauteur, elle est centrée.

Par défaut, un fond se répète. Une copie se placerait juste à gauche de l'image et cacherait le bleu. `space` ne dessine que des images entières. Il faudrait 445,2px pour en mettre deux, et body en a 420. Il n'y en a donc qu'une, et elle reste à la position donnée.

Le reste de body a la couleur `#226AA9` :

| | x |
| --- | --- |
| bleu | -10 à 145 |
| image | 145 à 367,6 |
| encore du bleu | 367,6 à 410 |

Le disque a son centre en (256,3 ; 150). Le bleu de droite ne se voit jamais : le polygone le coupe.

### 6. Quatre points, dont le premier très loin

`clip-path` garde ce qui est dans le polygone. Ses pourcentages sont ceux de body, 420 × 320px :

| point | sur le canevas |
| --- | --- |
| `-1e9%0` | très loin à gauche, y = -10 |
| `37%25%` | (145,4 ; 70) |
| `63%50%` | (254,6 ; 150) |
| `37%75%` | (145,4 ; 230) |

Les trois derniers points font la pointe. Pour un corps aux deux côtés parallèles, il faudrait deux points de plus à gauche. Ici, il n'y en a qu'un : `-1e9%`, c'est moins un milliard de pour cent de 420px, donc 4,2 milliards de pixels vers la gauche.

Les deux côtés du crayon vont vers ce point. Il est 80px plus haut que le côté du haut et 240px plus haut que celui du bas, mais si loin que cela ne compte pas. D'après le calcul, chaque côté bouge de moins de 0,00001px sur tout le canevas. Ils ont l'air horizontaux, à y = 70 et y = 230.

Le polygone se ferme tout seul, du dernier point au premier.

### 7. La pointe coupe la mine

La pointe du polygone est à x = 254,6, et le centre du disque à x = 256,3. Il ne reste donc qu'une tranche du disque, à gauche de son centre : la mine. Son arrière arrondi est le bord du disque, à x = 205,2. Ses deux côtés droits sont ceux du polygone.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| corps bleu | 0 à 145 | 70 à 230 |
| pointe beige et noire | de 145 à un point entre 254 et 255 | 70 à 230 |
| mine noire | à partir de 205 | 121 à 179 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul point très loin en remplace deux. Avec `0 25%` et `0 75%` sur le bord gauche de body, la même image prend 157 caractères.
- `-1e9%` est aussi long que `-100%`. Avec `-100%`, les deux côtés penchent beaucoup, et 6 058 pixels changent. Avec `-999%`, 928 pixels changent encore, et avec `-1e4%`, 270.
- `1q` fait un cercle et repousse le beige à `54q`. Avec `circle` (156 caractères), le beige va jusqu'au coin le plus éloigné, le noir s'y fond lentement, et 7 364 pixels changent. Il faut `circle` et un `0` après le beige, soit 158 caractères, pour retrouver la même image.
- Sans `1q`, mais avec ce `0` (151 caractères), le bord redevient net. Mais le dégradé est une ellipse aux proportions de l'image : la mine est trop haute, et 116 pixels changent.
- Sans `space` (147 caractères), une copie cache le bleu, et 23 338 pixels changent. Avec `no-repeat`, la même image prend 156 caractères.
- `53%` doit dépasser la moitié. Avec `50%` (152 caractères aussi), deux images tiennent. `space` les envoie contre les deux côtés de body sans tenir compte de `164q`, et 24 888 pixels changent.
- Le bleu est une simple couleur de fond. Sans lui (145 caractères), le corps du crayon est aussi rose que le canevas, et 23 550 pixels changent.
- Le fond de html ne sert pas qu'à colorer le canevas. Sans lui (135 caractères), c'est celui de body qui va au canevas, et le polygone ne le coupe plus. 89 952 pixels changent.
- Avec `margin:0` (150 caractères), body fait 400 × 300px, les pourcentages donnent d'autres points, et 4 037 pixels changent. Sans aucune marge écrite (141 caractères), body garde ses 8px par défaut, et 7 886 pixels changent.
- `#f181` prend deux caractères de moins que la couleur opaque `#FFEFF7`. Avec la couleur opaque, seuls 195 pixels changent, sur les bords, de 2 niveaux sur 255 au plus.
- `54q` prend un caractère de moins que `51px`, et `164q` un de moins que `155px`. Chacune de ces deux valeurs donne la même image en 153 caractères.
- Les règles sont imbriquées. Avec `&{…}` et `& *{…}` côte à côte, la même image prend 154 caractères.
- La marge n'a pas d'unité. Avec `px`, la même image prend 154 caractères.
- Pas d'espace avant le `#` du bleu. Avec un espace, la même image prend 153 caractères.
- Rien n'est fermé à la fin, pas même le polygone. Avec `)}}</style>` en plus, la même image prend 163 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 391 pixels diffèrent de la cible. Ils sont tous sur les deux côtés inclinés de la pointe et sur l'arrière arrondi de la mine, à moins de 1px des bords. Le corps bleu est identique.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée et body n'a pas de hauteur : le crayon disparaît, et 32 174 pixels changent. Ajouter `px` donne le même canevas vide. Le juge de CSS Battle donne 100 % au code officiel.
