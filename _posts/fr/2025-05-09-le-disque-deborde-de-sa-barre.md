---
title: "Le disque déborde de sa barre : deux barres et un disque entaillé en 148 caractères"
ref: 2025-05-09
permalink: /fr/2025/05/09/le-disque-deborde-de-sa-barre/
description: "Comment un seul dégradé radial, partagé par html, body et deux p agrandis, dessine le disque, la tige et les deux barres de la cible CSS Battle du 9 mai 2025."
target: /assets/targets/2025-05-09.png
target_url: https://cssbattle.dev/play/PYZPUGHRANBqQlBIxR26
colors: ["#4f77ff", "#ffffff"]
player: gunnar
chars: 148
score: 697.6
match: 100
code: |
  <p><p><style>&>*{margin:80 45%120;border:11q solid#4F77FF}p{zoom:5;margin:-6-12 8;height:4}*{background:radial-gradient(1q at 50%60%,#FFF 60px,#25fc
---

La cible du 9 mai montre un symbole blanc sur un fond bleu vif. En haut, il y a deux barres horizontales. Une tige descend de la seconde, comme dans un T. En dessous, un disque blanc porte une entaille, et le bas de la tige se tient dans cette entaille sans toucher le disque. Gunnar Bittersmann donne le même dégradé radial à tous les éléments. Sur html, il dessine un disque. Sur body et sur deux p, le même disque blanc est plus grand que la boîte : la boîte est donc toute blanche.

Les **Couleurs pédagogiques** permettent de distinguer les boîtes, et la **Vue large** montre la taille que prend le disque du premier p.

{% include animations/2025-05-09.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                          /* deux p vides : les deux barres */
<style>
& > * {                         /* body (et head, qui n'est pas affiché) */
  margin: 80 45% 120;           /* 40 × 100px */
  border: 11q solid#4F77FF      /* 10px dans mon Chrome, la couleur du fond */
}
p {
  zoom: 5;                      /* tout ce qui suit × 5, le dégradé aussi */
  margin: -6 -12 8;             /* -30px, -60px, 40px */
  height: 4                     /* 20px */
}
* {
  background: radial-gradient(1q at 50% 60%,
    #FFF 60px,                  /* un disque blanc, rayon de 60px */
    #25fc                       /* bleu, opaque à 80 % */
```

## Comment ça marche

### 1. Un dégradé qui fait un disque

`1q` est le rayon du dégradé : un quart de millimètre, soit 0,945px. Une seule longueur en fait aussi un cercle.

Le blanc va jusqu'à 60px, bien au-delà de ce rayon. Le bleu n'a pas de position, il devrait donc arriver au bout du rayon, à 0,945px. Une couleur ne peut pas arriver avant la précédente : le bleu est repoussé à 60px lui aussi. Le blanc et le bleu se rejoignent au même endroit, et le bord est net.

Sur html, le centre est à 50 % de 400px et à 60 % de 300px, donc en (200 ; 180). Le disque va de x = 140 à x = 260, et de y = 120 à y = 240.

### 2. Le bleu est translucide

`#25fc` est la forme courte de `#2255ffcc` : le bleu `#2255ff`, opaque à 80 %. Derrière html, il n'y a que le canevas blanc. 80 % de ce bleu et 20 % de blanc donnent `rgb(78, 119, 255)` dans mon rendu. La cible a `rgb(79, 119, 255)`.

### 3. body est la tige

En dehors de toute autre règle, `&` vise html, donc `&>*` vise ses enfants : head, qui n'est pas affiché, et body.

Des marges de 45 % des deux côtés laissent 10 % des 400px : 40px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, moins ses marges : 300 − 80 − 120 = 100px.

La bordure prend 10px de chaque côté. À l'intérieur, il reste 20 × 80px. Le centre du dégradé y est à 10px des côtés et à 48px du haut. Le coin le plus éloigné est à 49px, moins que 60px : cette partie est toute blanche.

### 4. Sa bordure est l'entaille

La bordure a la couleur du fond. Sur le disque, elle dessine un U bleu autour de la tige : c'est l'entaille, large de 40px, qui descend jusqu'à y = 180. Plus haut, elle est bleue sur du bleu, et personne ne la voit.

### 5. Deux p, cinq fois plus grands

La balise `<style>` se retrouve dans le second p et n'est pas affichée, les deux p sont donc vides. `zoom:5` multiplie leurs longueurs par cinq :

| | écrit | avec le zoom |
| --- | --- | --- |
| hauteur | 4 | 20px |
| marge du haut | -6 | -30px |
| marges des côtés | -12 | -60px |
| marge du bas | 8 | 40px |

L'intérieur de body fait 20px de large. Avec 60px de plus de chaque côté, un p fait 20 + 2 × 60 = 140px de large.

Le premier p commence 30px au-dessus de l'intérieur de body : 90 − 30 = 60. Entre les deux p, les marges de 40px et de -30px fusionnent. L'une est positive et l'autre négative, elles s'additionnent donc : il reste 10px.

| | x | y | taille |
| --- | --- | --- | --- |
| body | 180 à 220 | 80 à 180 | 40 × 100px |
| intérieur de body | 190 à 210 | 90 à 170 | 20 × 80px |
| premier p | 130 à 270 | 60 à 80 | 140 × 20px |
| second p | 130 à 270 | 90 à 110 | 140 × 20px |

Le second p est peint par-dessus body. Il couvre le haut de la tige et de sa bordure.

### 6. Le zoom agrandit aussi le disque

Une barre fait 140px de large, ses bouts sont donc à 70px du centre du dégradé. Avec un disque de 60px, ils seraient bleus.

Mais le zoom s'applique aussi aux `60px` du dégradé. Sur un p, le disque a un rayon de 5 × 60 = 300px. J'ai vérifié sur un p beaucoup plus haut : le disque fait 600px de large. La barre est loin à l'intérieur, elle est donc toute blanche.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé suffit pour toutes les boîtes. Avec le dégradé sur html seulement, un fond `#FFF` pour les autres, et `margin:-30-60 40;height:20` à la place du zoom, la même image prend 162 caractères.
- Le zoom est là pour le dégradé. Sans lui, `margin:-30-60 40;height:20` met les barres au même endroit, en 144 caractères. Mais les bouts des barres deviennent bleus, et 816 pixels changent.
- `#25fc` prend deux caractères de moins que `#4F77FF`. Avec `#4F77FF` dans le dégradé (150 caractères), 81 566 pixels changent, d'un seul niveau de rouge sur 255.
- `1q` a deux rôles : il donne un cercle, et il fixe un rayon plus court que 60px. Avec `circle` et un `0` après le bleu, la même image prend 154 caractères. Sans rien avant `at` (145 caractères), le blanc passe lentement au bleu, et 102 981 pixels changent.
- Le bleu n'a pas besoin de position. Avec `60px` écrit après lui aussi, la même image prend 153 caractères.
- `at 50%60%` descend le disque. Sans cela (138 caractères), le disque est centré à y = 150, et 5 448 pixels changent.
- `11q` prend un caractère de moins que `10px`, et `45%` un de moins que ` 180`, avec l'espace qu'il lui faut. Chacune de ces deux valeurs donne la même image en 149 caractères.
- `&>*` prend un caractère de moins que `body`. Avec `body`, la même image prend 149 caractères.
- Les deux `<p>` ne sont jamais fermés. Avec un seul (145 caractères), il manque une barre, et 2 400 pixels changent.
- La troisième valeur de `margin:-6-12 8` fait l'écart. Sans elle (146 caractères), les deux barres se chevauchent, et 3 800 pixels changent.
- Pas d'espace là où CSS s'en passe : après un `%`, ou avant un signe moins. Avec un espace dans `45% 120`, `50% 60%` et `-6 -12`, la même image prend 151 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 161 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 158 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 176 pixels au bord du disque diffèrent de la cible, tous à moins de 1px de la courbe. Le bleu peint par html est aussi à un niveau de rouge près : 78 au lieu de 79, sur 81 501 autres pixels. Les bords rectilignes sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, html ne fait que 116px de haut et son dégradé se répète vers le bas du canevas : 46 165 pixels changent. Ajouter `px` ne suffit pas : 8 288 pixels changent encore. Le juge de CSS Battle donne 100 % au code officiel.
