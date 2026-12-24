---
title: "Une couche entière dans un repli : deux arcs croisés sur un disque en 149 caractères"
ref: 2025-09-17
permalink: /fr/2025/09/17/une-couche-entiere-dans-un-repli/
description: "Comment un seul fond partagé par html et body, et un repli de var() qui contient une deuxième couche, dessinent le disque et les deux arcs de la cible CSS Battle du 17 septembre 2025."
target: /assets/targets/2025-09-17.png
target_url: https://cssbattle.dev/play/iv9lcjL9TuCndTIaWMNI
colors: ["#fae29e", "#4a9a86"]
player: pinpal
chars: 149
score: 696.67
match: 100
code: |
  <style>*{*{--c:129q;scale:-1}background:radial-gradient(1q at 0,#0000 110px,#FAE29E+0+35vw,#0000)var(--c,138q,radial-gradient(1q,#4A9A86 70vh,#FAE29E
---

La cible du 17 septembre montre un grand disque vert d'eau sur un fond jaune pâle. Le disque est coupé par les quatre côtés du canevas. Au milieu, deux épais demi-anneaux jaune pâle se croisent, et leurs bouts sont coupés net. PINPAL donne le même fond à html et à body : un demi-anneau chacun, et `scale:-1` retourne celui de body. Le disque est une deuxième couche, écrite dans le repli d'une variable : seul html la reçoit.

Les **Couleurs pédagogiques** permettent de distinguer les deux demi-anneaux, et la **Vue large** montre jusqu'où le cercle du disque dépasse du canevas.

{% include animations/2025-09-17.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html, et body aussi */
  * {                       /* body seulement */
    --c: 129q;              /* sa position, 121,9px */
    scale: -1               /* un demi-tour */
  }
  background:
    radial-gradient(        /* première couche : le demi-anneau */
      1q at 0,              /* centré sur le bord gauche */
      #0000 110px,          /* transparent à l'intérieur */
      #FAE29E +0 +35vw,     /* jaune de 110px à 140px */
      #0000                 /* transparent à l'extérieur */
    )
    var(--c,                /* body : 129q, et rien d'autre */
      138q,                 /* html : la position, 130,4px */
      radial-gradient(      /* html : une deuxième couche, le disque */
        1q,
        #4A9A86 70vh,       /* vert d'eau jusqu'à 210px */
        #FAE29E             /* puis jaune pâle */
```

## Comment ça marche

### 1. Deux boîtes

La balise `<style>` va dans head, et body est vide. head et style ne sont pas affichés, il reste donc deux boîtes : html et body.

`*` vise les deux. Le second `*` est à l'intérieur du premier, il vise donc ce qui est dans html : body, mais pas html. C'est là que sont écrits `--c` et `scale:-1`.

La page n'a pas de doctype, elle est donc en mode quirks : html et body remplissent la hauteur de la fenêtre. body garde sa marge par défaut de 8px.

| | x | y | taille | `--c` |
| --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px | absente |
| body | 8 à 392 | 8 à 292 | 384 × 284px | `129q` |

### 2. Un anneau coupé en deux

La première couche est un dégradé radial. `1q` est le rayon de son cercle, 0,945px. C'est presque rien, mais les arrêts ont leurs propres longueurs et vont bien plus loin :

- transparent jusqu'à 110px ;
- `#FAE29E+0+35vw` est une couleur avec deux positions, `0` et `35vw`. Les signes `+` les séparent, là où un espace suffirait. Un arrêt ne peut pas passer avant le précédent, `0` devient donc 110px. `35vw` fait 140px. L'anneau a 30px d'épaisseur ;
- le dernier `#0000` n'a pas de position, il va donc à 100 %, soit 1q. C'est aussi avant 140px, il commence donc à 140px, avec un bord net.

`at 0` met le centre sur le bord gauche de la boîte, à mi-hauteur. Seule la moitié droite de l'anneau est dans la couche.

### 3. Une virgule, deux fonds

Après l'anneau vient `var(--c,138q,radial-gradient(…`. Le repli de `var()` commence après la première virgule et va jusqu'à la parenthèse fermante. Les autres virgules en font partie. Ici rien n'est fermé, il va donc jusqu'à la fin du code.

- **html** n'a pas de `--c`. Il reçoit tout le repli : `138q`, une virgule, et un deuxième dégradé. La virgule termine la première couche. Dans mon Chrome, html a deux images de fond.
- **body** a `--c:129q`. Le repli ne sert pas. body a une seule image de fond, à `129q`, transparente autour de l'anneau.

### 4. Le disque

La deuxième couche n'a pas de `at`, son centre est donc celui du canevas, (200 ; 150). `70vh` fait 210px. La dernière couleur n'a pas de position, elle commence donc à 210px, avec un bord net.

Un disque de 420px est plus grand que le canevas, en largeur comme en hauteur. Seuls les quatre coins restent jaune pâle. La première couche est au-dessus : l'anneau de html est peint par-dessus le disque.

### 5. Deux demi-anneaux face à face

Avec une seule valeur, la position décale la couche sur le côté. Le bord gauche de la couche se décale avec elle, et c'est ce bord qui coupe l'anneau net.

- html : `138q` fait 130,4px.
- body : `129q` fait 121,9px. body commence à 8px, son demi-anneau commence donc à 129,9px.

À ce stade, les deux demi-anneaux sont presque au même endroit. Puis `scale:-1` retourne body de gauche à droite et de haut en bas. Son centre est celui du canevas, 129,9 devient donc 400 − 129,9 = 270,1px.

Un fond décalé sur le côté se répète aussi. Les copies suivantes des demi-anneaux sont à 400px sur html et à 384px sur body : aucune n'atteint le canevas.

Sur la cible, je mesure :

| | x | y | dessiné par |
| --- | --- | --- | --- |
| demi-anneau ouvert à gauche | 130 à 270 | 10 à 290 | html |
| demi-anneau ouvert à droite | 130 à 270 | 10 à 290 | body |
| bouts plats, à gauche | x = 130 | 10 à 40, 260 à 290 | html |
| bouts plats, à droite | x = 270 | 10 à 40, 260 à 290 | body |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le disque est dans le repli, l'anneau n'est donc écrit qu'une fois. Avec un fond pour html et un autre pour body, la même image prend 206 caractères. Avec l'anneau seul dans une variable, elle en prend 170.
- `--c` doit être sur body. Sans elle (140 caractères), body reçoit aussi le disque, il couvre le demi-anneau de html, et 14 908 pixels changent.
- `129q` compense la marge de 8px de body. Avec `138q` pour les deux (149 caractères aussi), 4 892 pixels changent. Avec `margin:0` et un `--c` vide, `138q` peut s'écrire une seule fois avant `var()`, mais le code prend 155 caractères et 974 pixels changent.
- `scale:-1` est plus court que `rotate:180deg` ou `rotate:.5turn`. Chacun donne la même image en 154 caractères. Sans lui (140 caractères), on ne voit qu'un demi-anneau, et 10 578 pixels changent.
- La règle imbriquée vient en premier. Placée après le fond, elle oblige à fermer les deux parenthèses, et la même image prend 151 caractères.
- `1q` est plus court que `circle`, et il place la dernière couleur au bon endroit sans rien ajouter. Avec `circle`, il faut un `0` après cette couleur, et la même image prend 155 caractères si je change un dégradé, 161 si je change les deux.
- Le `0` de `+0+35vw` évite d'écrire `110px` deux fois. Avec `110px 35vw`, la même image prend 153 caractères. Sans le `0` (147 caractères), le jaune arrive en fondu, et 22 034 pixels changent.
- `35vw` et `70vh` prennent un caractère de moins que `140px` et `210px`. Chacune de ces deux valeurs donne la même image en 150 caractères.
- Rien n'est fermé à la fin. Avec `))}</style>` en plus, la même image prend 160 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 752 pixels diffèrent de la cible. Ils sont tous sur les bords des formes, à moins de 1px. `138q` et `129q` ne tombent pas sur des pixels entiers. Avec `130px` et `122px`, 899 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut et body n'a pas de hauteur, et 28 074 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
