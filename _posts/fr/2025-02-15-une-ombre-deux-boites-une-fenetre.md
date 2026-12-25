---
title: "Une ombre, deux boîtes, une fenêtre : une tour en 88 caractères"
ref: 2025-02-15
permalink: /fr/2025/02/15/une-ombre-deux-boites-une-fenetre/
description: "Comment un seul box-shadow, peint autour de html et autour de body, dessine la tour, sa base et sa fenêtre dans la cible CSS Battle du 15 février 2025."
target: /assets/targets/2025-02-15.png
target_url: https://cssbattle.dev/play/smUEpUgMOlL7PcabdUtf
colors: ["#fade8b", "#61a74e"]
player: selenit
chars: 88
score: 772.9
match: 100
code: |
  <style>*{background:#FADE8B;margin:169 45%;box-shadow:0-79q 0 5em#61A74E;*{margin:200-20
---

La cible du 15 février montre une tour verte sur un fond jaune pâle. Elle est posée sur une base plus large, qui descend jusqu'au bord du bas. Un petit rectangle est découpé juste au-dessus de la base : je l'appelle la fenêtre. Ilya Streltsyn écrit un seul `box-shadow` pour html et pour body. Autour de html, il fait la tour, avec un trou au milieu. Autour de body, il fait la base, et ferme le bas du trou.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres, et la **Vue large** montre body, qui est sous le canevas.

{% include animations/2025-02-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                  /* html et body */
  background: #FADE8B;               /* celui de html va à tout le canevas */
  margin: 169 45%;                   /* html : 40px de large, à partir de y = 169 */
  box-shadow: 0-79q 0 5em#61A74E;    /* 74,65px plus haut, sans flou, 80px de plus par côté */
  * {                                /* body seulement */
    margin: 200-20                   /* 200px sous le haut de html, 80px de large */
```

## Comment ça marche

### 1. Deux boîtes étroites

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. Le premier `*` vise les deux. Le `*` imbriqué vise ce qui se trouve dans un autre élément : des deux boîtes, seulement body. Il a la même spécificité que la première règle, mais il vient après, c'est donc sa marge qui gagne.

Pour html, `45%` de 400px font 180px de chaque côté. Il reste une largeur de 400 − 2 × 180 = 40px. Pour body, la marge de -20px de chaque côté s'ajoute à la largeur : 40 + 2 × 20 = 80px.

body est vide, sa hauteur est donc de 0. Ses marges du haut et du bas fusionnent en une seule, de 200px. Elles ne fusionnent pas avec celle de html : elles restent à l'intérieur, et lui donnent 200px de haut. body se retrouve tout en bas de html, à 169 + 200 = 369px. C'est sous le canevas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 180 à 220 | 169 à 369 | 40 × 200px |
| body | 160 à 240 | 369 | 80 × 0px |

### 2. Une ombre pour les deux

`0-79q 0 5em#61A74E` se lit ainsi :

- `0` : pas de décalage sur le côté ;
- `-79q` : 74,65px vers le haut (1q est un quart de millimètre, 0,945px) ;
- `0` : pas de flou ;
- `5em` : une extension de 80px, l'ombre dépasse donc de 80px de chaque côté.

Une boîte sans hauteur peut aussi avoir une ombre : avec l'extension, celle de body fait 0 + 2 × 80 = 160px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| ombre de html | 100 à 300 | 14,35 à 374,35 | 200 × 360px |
| ombre de body | 80 à 320 | 214,35 à 374,35 | 240 × 160px |

La première est la tour, la deuxième est la base. Les 200px entre leurs hauts sont la marge du haut de body. La base dépasse de 20px de chaque côté : c'est le -20.

### 3. Le trou dans la tour

Une ombre extérieure n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. L'ombre de html monte, mais le trou reste là où est html : 40px de large, de y = 169 à y = 369.

Ce qu'on voit dans le trou, c'est le canevas. Le fond de html va à tout le canevas, et body, sans hauteur, n'a rien à peindre. Sans le `background`, le trou devient blanc, comme le reste de la page.

### 4. body ferme le bas

body est peint après html, son ombre passe donc par-dessus le trou. Elle commence à y = 214,35 : il reste du trou une fenêtre de 40 × 45,35px, de y = 169 à y = 214,35. L'ombre de body a aussi un trou, en théorie, mais sa boîte n'a pas de hauteur.

Sans l'ombre de body, le trou descend jusqu'en bas du canevas, la base est aussi étroite que la tour, et 7 040 pixels changent.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| tour | 100 à 300 | 14 à 214 | 200 × 200px |
| fenêtre | 180 à 220 | 169 à 214 | 40 × 45px |
| base | 80 à 320 | 214 à 300 | 240 × 86px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre est écrite une seule fois, sur `*`. Avec l'ombre écrite une deuxième fois pour body, et `&` à la place du premier `*`, la même image prend 118 caractères.
- `79q` prend un caractère de moins que `75px`. Avec `75px` (89 caractères), les bords sont exactement à y = 14 et y = 214. Avec `79q`, ils sont 0,35px plus bas, et 440 pixels changent de couleur entre les deux. 79 est le nombre entier le plus proche : `80q` remonte les bords à 13,41 et 213,41.
- `5em` fait 5 × 16 = 80px dans mon Chrome. Avec `80px`, la même image prend 89 caractères.
- Le deuxième `*` est plus court que `body` : avec `body`, la même image prend 91 caractères. Avec les deux règles côte à côte, `*{` et `* *{`, elle en prend 90.
- La règle imbriquée doit venir en dernier. Placée en premier (88 caractères aussi), elle perd, et body garde les marges de la première règle : il ne fait que 4px de large, à y = 338. La base disparaît, la fenêtre est moins haute, et 5 004 pixels changent.
- `margin:200-20` contient deux valeurs. Après un nombre, un signe moins en commence un autre, l'espace est donc inutile. C'est pareil dans `0-79q`, et le `#` peut toucher `5em`. Avec ces trois espaces, la même image prend 91 caractères.
- Sans le -20, avec `margin:200 0` (87 caractères), la base est aussi large que la tour, et 3 440 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 95 caractères, et il faut remettre un espace. Dans `200px-20px`, le navigateur lit un seul nombre, avec une unité inconnue : la marge est ignorée.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 98 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le haut de la tour et le haut de la base tombent entre deux pixels. Dans les rangées y = 14 et y = 214, 280 pixels sont un mélange de vert et de jaune. La cible est une image JPEG, ses couleurs ne sont donc pas parfaitement unies non plus : 1 389 pixels diffèrent de mon rendu de plus de 8 niveaux sur un canal, 57 au plus, tous à moins de 6px d'un bord. Si je remplace chaque pixel par la plus proche des deux couleurs, dans les deux images, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html prend toute la largeur, et 64 440 pixels changent. Avec `px` sur les marges, le doctype ne change rien.

Cachez les barres de défilement : la page fait 538px de haut, on peut donc la faire défiler. Dans une page de 385px de large, comme avec une barre de 15px, 45 % ne font que 173,25px, et la tour fait 198,5px de large. Le juge de CSS Battle donne 100 % au code officiel.
