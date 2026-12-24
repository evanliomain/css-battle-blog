---
title: "Le même dégradé sans son jaune : un disque entamé en 111 caractères"
ref: 2026-01-23
permalink: /fr/2026/01/23/le-meme-degrade-sans-son-jaune/
description: "Comment un seul dégradé radial, dessiné avec deux polices, donne un anneau et l'entaille de son centre jaune dans la cible CSS Battle du 23 janvier 2026."
target: /assets/targets/2026-01-23.png
target_url: https://cssbattle.dev/play/jlB7i2EIFoWvji8scttj
colors: ["#d6adad", "#401c1d", "#f4da64"]
player: emohdaziz
chars: 111
score: 738.87
match: 100
code: |
  <style>*{*{--x:0 60Q;font:0/7Q""}background:radial-gradient(1Q,#f4da64,5ch,#401c1d 0 5.56lh,#0000)var(--x,#9336
---

La cible du 23 janvier montre un grand disque brun très foncé sur un fond vieux rose. En son centre, il y a un disque jaune, entamé en bas par un arrondi brun. Mohamed Ali écrit un seul dégradé radial, que html et body dessinent tous les deux. Sur html, il donne le disque jaune et le brun autour. Sur body, la police a une taille de 0 : le jaune disparaît, le disque brun rétrécit, et c'est lui qui entame le jaune.

L'entaille est brune sur du brun. Avec les **Couleurs pédagogiques**, le dégradé de body est vert : on le voit en entier.

{% include animations/2026-01-23.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  * {                        /* body seulement */
    --x: 0 60Q;              /* une position : 56,7px plus bas */
    font: 0 / 7Q ""          /* taille 0, ligne de 6,61px */
  }
  background:
    radial-gradient(
      1Q,                    /* un cercle */
      #f4da64,               /* jaune */
      5ch,                   /* un repère : jaune jusqu'ici */
      #401c1d 0 5.56lh,      /* brun, de 5ch à 5,56lh */
      #0000                  /* puis transparent */
    )
    var(--x, #9336           /* body : la position, html : le rose */
```

## Comment ça marche

### 1. Deux règles pour deux boîtes

La page ne contient que html, head, body et `<style>`. Head et `<style>` ne s'affichent pas : html et body sont donc les seules boîtes.

Le `*` extérieur les désigne tous les deux : ils reçoivent le même `background`. Le `*` imbriqué désigne tout ce qui est dans un autre élément, donc body mais pas html. Seul body reçoit `--x` et la `font`.

### 2. Une variable, deux sens

Le fond se termine par `var(--x,#9336` : la valeur de `--x`, ou `#9336` si elle n'existe pas.

- Sur html, `--x` n'est pas définie. La valeur de repli est une couleur : elle devient la couleur de fond.
- Sur body, `--x` vaut `0 60Q`. C'est une position : elle déplace le dégradé. Il n'y a plus de couleur, et body reste transparent autour de son disque.

`#9336` a quatre chiffres : le dernier est l'opacité. C'est le rouge sombre `#933` à 40 %. Sur le blanc de la page, mon Chrome peint `#d6adad`. C'est le rose.

### 3. Du jaune, puis du brun, avec un bord net

`5ch` est seul entre deux couleurs. Ce n'est pas un arrêt de couleur, mais un repère : il dit où doit se trouver le milieu du mélange.

Le brun commence à `0`. C'est plus petit que les 5ch qui précèdent, le navigateur le remonte donc à 5ch. Le repère et le brun sont alors au même endroit, et il n'y a plus de place pour le mélange. Le jaune reste uni jusqu'à 5ch, puis le brun commence d'un coup. Avec `#f4da64 5ch`, un arrêt de couleur normal, aucun pixel ne change.

Le brun s'arrête à 5,56lh. `#0000`, transparent, n'a pas de position : il va donc à la fin du dégradé. C'est à 1Q du centre, soit 0,945px. Là encore, c'est trop petit, et il est remonté à 5,56lh : un autre bord net.

### 4. Sur html, la police par défaut

`ch` et `lh` dépendent de la police de l'élément. html a celle par défaut, Times en 16px dans mon Chrome.

- 1ch est la largeur d'un zéro : 8px. Le jaune a un rayon de 5 × 8 = 40px.
- 1lh est la hauteur d'une ligne : 18px. Le brun va jusqu'à 5,56 × 18 = 100,08px.

Le fond de html couvre tout le canevas, et le dégradé est en son centre, à (200 ; 150).

### 5. Sur body, une police de taille 0

`font:0/7Q""` donne une taille de 0, une hauteur de ligne de 7Q, et une police au nom vide. Chrome l'accepte.

- 1ch vaut maintenant 0px, et 5ch aussi. Le jaune n'a plus de place.
- 1lh vaut 7Q, soit 6,61px. Le brun va jusqu'à 5,56 × 6,61 = 36,77px.

Le même dégradé donne donc un disque brun uni.

### 6. 60Q plus bas

body a la marge par défaut de 8px. Il n'y a pas de doctype, il remplit donc la hauteur de html : sa boîte fait 384 × 284px, à (8 ; 8). Son centre est aussi (200 ; 150).

La position `0 60Q` descend le dégradé de 60Q, soit 56,69px. Le disque est maintenant centré sur (200 ; 206,69), et son sommet est à y = 169,92.

Un fond se répète : il y a donc une autre copie 284px plus haut. Son disque serait centré sur y = -77,31. C'est au-dessus de la boîte de body, il n'est donc jamais peint.

### 7. Ce que l'on voit

body est peint par-dessus html. Son disque couvre le bas du disque jaune. Partout ailleurs, il est posé sur l'anneau, qui a le même brun : on ne peut pas le voir.

| Forme | Sur la cible |
| --- | --- |
| Disque brun | centre (200 ; 150), de x = 100 à 300 et de y = 50 à 250 |
| Disque jaune | centre (200 ; 150), de x = 160 à 240, sommet à y = 110 |
| Entaille | sommet à y = 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un dégradé pour deux boîtes. Avec un `background` pour html et un autre pour body, `radial-gradient(1Q,#401c1d 38.9q,#0000)0 60Q`, la même image prend 137 caractères. Avec les deux dégradés dans un seul `background`, sur html, elle en prend 124.
- La règle imbriquée vient en premier : rien n'est donc à fermer après le `background`. Avec `*{--x:0 60Q;font:0/7Q""` à la fin, dans une règle à part, la même image prend 112 caractères.
- La valeur de repli de `var()` contient le rose de html. Avec `#9336` seul à sa place (103 caractères), body prend aussi le rose et son disque reste au milieu : 108 526 pixels changent.
- C'est la `font` qui rend les deux disques différents. Sans elle (99 caractères), body dessine une seconde fois le disque jaune et son anneau, 60Q plus bas, et 20 312 pixels changent.
- Les `""` sont nécessaires. Une `font` sans nom de police n'est pas valide : avec `font:0/7Q` (109 caractères), je retrouve les mêmes 20 312 pixels.
- `font` règle deux choses à la fois. Avec `line-height:7Q;font-size:0`, la même image prend 126 caractères.
- `5ch` doit tomber à zéro sur body. Avec `40px` (112 caractères), body dessine un disque jaune au lieu d'un brun, et 4 908 pixels changent.
- `5.56lh` doit rétrécir aussi. Avec `25vw`, qui vaut 100px pour les deux boîtes (109 caractères), le grand disque brun de body cache tout le jaune, et 15 596 pixels changent.
- Le `0` après le brun donne le bord net. Sans lui (109 caractères), le jaune passe peu à peu au brun, et 27 088 pixels changent.
- `1Q` a deux rôles : une seule longueur donne un cercle, et elle est si petite que `#0000` n'a pas besoin de position. Sans elle, et avec `#0000 0` (110 caractères), les disques deviennent des ovales, et 8 694 pixels changent. Avec `circle` et `#0000 0`, la même image prend 117 caractères.
- `60Q` a un caractère de moins que `57px`.
- `#9336` a deux caractères de moins que `#d6adad`, pour les mêmes pixels.
- Avec `body` à la place du `*` imbriqué, la même image prend 114 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 121 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rose est `#d6adad` et celui de la cible est `#d5acad` : une unité d'écart en rouge et en vert. Cela ne se voit pas.

En dehors de cela, 499 pixels diffèrent de la cible de plus de 8 sur un canal. Ils sont tous sur les bords des disques : 344 autour du brun, 89 autour du jaune, et 66 sur l'entaille. L'entaille est aussi un peu différente : sur la cible, elle appartient à un cercle plus grand. Avec un disque brun de 40px de rayon, 60px sous le centre, il ne reste que 28 de ces 66 pixels.

Avec un doctype, body a une hauteur de 0 et html ne fait que 8px de haut. Le dégradé se répète tous les 8px, et les disques deviennent des barres verticales. Le juge de CSS Battle donne 100 % au code officiel.
