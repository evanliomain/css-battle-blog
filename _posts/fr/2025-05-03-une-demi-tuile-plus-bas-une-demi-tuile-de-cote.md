---
title: "Une demi-tuile plus bas, une demi-tuile de côté : deux demi-anneaux et deux demi-disques en 121 caractères"
ref: 2025-05-03
permalink: /fr/2025/05/03/une-demi-tuile-plus-bas-une-demi-tuile-de-cote/
description: "Comment un seul dégradé radial, partagé par html et body, dessine les deux demi-anneaux et les deux demi-disques de la cible CSS Battle du 3 mai 2025."
target: /assets/targets/2025-05-03.png
target_url: https://cssbattle.dev/play/lPS2rJvDHe10t9s3fLQi
colors: ["#5c8d8f", "#f4da64"]
player: selenit
chars: 121
score: 726.24
match: 100
code: |
  <style>*{*{--x:50vw;margin:0;font:0%a}background:radial-gradient(1q,#0000 5em,#F4DA64 0 130px,#0000)var(--x,0 50vh#5C8D8F
---

La cible du 3 mai montre de grandes formes jaunes sur un fond vert grisé. Un demi-disque est posé sur le bord gauche, un autre sur le bord droit. Deux demi-anneaux épais sont coupés par le haut et le bas du canevas. Ilya Streltsyn dessine les quatre avec un seul dégradé radial, partagé par html et body. Sur html, il fait les anneaux ; sur body, il fait les disques. Chaque boîte décale le dégradé d'une demi-tuile, dans sa propre direction.

Les **Couleurs pédagogiques** permettent de distinguer les anneaux des disques, et la **Vue large** montre les moitiés qui tombent hors du canevas.

{% include animations/2025-05-03.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  * {                           /* body seulement */
    --x: 50vw;                  /* 200px : la position de la tuile de body */
    margin: 0;                  /* body remplit le canevas */
    font: 0%a                   /* taille de police 0, donc 5em fait 0 */
  }
  background:
    radial-gradient(
      1q,                       /* un cercle, 0,945px */
      #0000 5em,                /* le trou : 80px sur html, 0 sur body */
      #F4DA64 0 130px,          /* du jaune jusqu'à 130px */
      #0000                     /* transparent ensuite */
    )
    var(--x,                    /* html n'a pas de --x : il prend la suite */
      0 50vh                    /* 150px vers le bas */
      #5C8D8F                   /* la couleur du fond, pour html seulement */
```

## Comment ça marche

### 1. Deux boîtes de la taille du canevas

`*` vise html et body. Le `*` imbriqué ne vise que ce qui se trouve dans un autre élément : body, mais pas html. head et la balise `<style>` sont visés aussi, mais ils ne sont pas affichés.

La page n'a pas de doctype, elle est donc en mode quirks, et html et body remplissent la hauteur de la fenêtre. Avec `margin:0`, les deux boîtes font 400 × 300px, l'une sur l'autre. L'image de leur dégradé a la même taille, et elle se répète : je l'appelle une tuile.

### 2. Un dégradé, un trou qui dépend de la police

Le dégradé part du milieu de la tuile. Il est transparent jusqu'à `5em`, jaune jusqu'à 130px, puis de nouveau transparent. Le `0` devant `130px` est plus petit que l'arrêt précédent, le navigateur le remonte donc à `5em` : le bord est net.

Le dernier `#0000` n'a pas de position. Il devrait être au bout du rayon, à `1q`, soit 0,945px. C'est moins que 130px, il est donc remonté à 130px, et ce bord est net aussi.

`5em` fait cinq fois la taille de police de la boîte :

- sur html, la taille de police est de 16px dans mon Chrome. Le trou a un rayon de 80px, et le jaune est un anneau de 130 − 80 = 50px d'épaisseur ;
- sur body, `font:0%a` met la taille de police à 0. `5em` fait 0, le trou disparaît, et le jaune est un disque plein.

### 3. html : une demi-tuile plus bas

`var(--x,…)` lit la variable `--x`. Elle n'existe pas sur html, c'est donc le repli qui sert : `0 50vh#5C8D8F`, une position et une couleur.

`50vh` fait la moitié de 300px. La tuile descend de 150px, et le centre de l'anneau passe de (200 ; 150) à (200 ; 300), sur le bord du bas. La copie du dessus a son centre en (200 ; 0), sur le bord du haut. Le canevas montre la moitié de chacun.

### 4. body : une demi-tuile de côté

Sur body, `--x` vaut `50vw`, la moitié de 400px. Avec une seule valeur, la position verticale est `center`, et comme la tuile est aussi haute que body, elle ne monte pas et ne descend pas.

La tuile se décale de 200px vers la droite. Le centre du disque arrive en (400 ; 150), sur le bord droit. La copie à sa gauche a son centre en (0 ; 150), sur le bord gauche.

### 5. La couleur reste sur html

La couleur est dans le repli. Sur body, `--x` remplace tout le repli, body ne reçoit donc qu'une position. Mon Chrome calcule `rgb(92, 141, 143)` pour la couleur de fond de html, et `rgba(0, 0, 0, 0)` pour celle de body.

C'est important, car body est peint par-dessus html. Il est transparent autour de ses disques, les anneaux restent donc visibles. Les disques et les anneaux se chevauchent un peu, jaune sur jaune.

Sur la cible, je mesure :

| | centre | partie visible |
| --- | --- | --- |
| anneau du haut | (200 ; 0) | jaune de y = 80 à y = 130, en x = 200 |
| anneau du bas | (200 ; 300) | jaune de y = 170 à y = 220, en x = 200 |
| disque de gauche | (0 ; 150) | jaune de x = 0 à x = 130, en y = 150 |
| disque de droite | (400 ; 150) | jaune de x = 270 à x = 400, en y = 150 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé fait le travail de deux. Avec un deuxième fond écrit pour body, `radial-gradient(1q,#F4DA64 130px,#0000)50vw`, sans variable et sans police, la même image prend 150 caractères.
- La couleur est dans le repli. Avec le `var()` fermé juste avant elle (122 caractères), body est vert aussi et cache les anneaux : 31 092 pixels changent.
- Sans `--x:50vw;` (112 caractères), body reçoit la position et la couleur de html. Ses disques tombent sur les anneaux, les côtés sont vides, et 71 308 pixels changent.
- `5em` peut suivre la police, `80px` non. Avec `80px` (122 caractères), les deux disques gardent un trou, et 20 108 pixels changent.
- `font:0%a` est court, mais le `a` est nécessaire : ce raccourci exige un nom de police. Avec `font:0` (119 caractères), la déclaration est ignorée, et les mêmes 20 108 pixels changent. Avec `font-size:0`, la même image prend 124 caractères.
- `1q,` fait deux choses : il donne un cercle, et il place le dernier arrêt avant 130px. Avec `circle,`, le dernier arrêt a besoin d'un `0`, et la même image prend 127 caractères.
- `#F4DA64 0 130px` ne répète pas la taille du trou. Avec `5em` à la place du `0`, la même image prend 123 caractères.
- `50vw` prend un caractère de moins que `200px`, et `50vh` un de moins que `150px`. Chacune de ces deux valeurs donne la même image en 122 caractères.
- `margin:0;` coûte 9 caractères. Sans lui, body fait 384 × 284px et commence en (8 ; 8). Ses disques sont coupés à 8px des bords, celui de gauche est centré en x = 16, et 6 048 pixels changent.
- La règle imbriquée vient en premier. Le `var()` est alors la dernière chose du code, et il peut rester ouvert. Avec la règle imbriquée à la fin, la même image prend 122 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 131 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 795 pixels diffèrent de la cible. Ils sont tous sur les bords des anneaux et des disques, à moins de 1px des courbes. La cible a des teintes intermédiaires à ces endroits, et mon rendu n'a que les deux couleurs du code.

La page ne doit pas avoir de doctype. Avec un doctype, html et body font 0px de haut, aucun jaune n'est peint, et 84 188 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
