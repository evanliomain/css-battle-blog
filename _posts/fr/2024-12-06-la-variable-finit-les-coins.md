---
title: "La variable finit les coins : un 2 géant en 126 caractères"
ref: 2024-12-06
permalink: /fr/2024/12/06/la-variable-finit-les-coins/
description: "Comment trois p vides, empilés par une marge négative, et un seul border-radius avec une variable au bout, dessinent le 2 géant de la cible CSS Battle du 6 décembre 2024."
target: /assets/targets/2024-12-06.png
target_url: https://cssbattle.dev/play/l4Mx1tHWDAlWYJdaXCR4
colors: ["#f3ac3c", "#0b2429"]
player: levito
chars: 126
score: 720.37
match: 100
code: |
  <p><p><p><style>p{margin:180 102-300;border:32q solid#F3AC3C}*+*{+p{--r:1in 0 0}background:#0B2429;border-radius:1in var(--r,0
---

La cible du 6 décembre montre un 2 géant, orange, sur un fond bleu très sombre. Son côté droit est un demi-cercle, sa base est carrée, et deux fines pointes sombres entrent dedans, une par la gauche et une par la droite. Veit Lehmann découpe le 2 en trois bandes de même taille, l'une au-dessus de l'autre. Chaque bande est un p vide, fait seulement de sa bordure. Un seul `border-radius` arrondit les coins : il écrit la première valeur, et une variable écrit la suite.

Les **Couleurs pédagogiques** permettent de distinguer les trois bandes, et la **Vue large** montre d'où elles partent sans la marge négative.

{% include animations/2024-12-06.html lang=page.lang %}

## Le code, aéré

```css
<p><p><p>                       /* trois bandes vides */
<style>
p {
  margin: 180 102 -300;         /* côtés à x = 110 et x = 290, chaque p au-dessus du précédent */
  border: 32q solid#F3AC3C      /* 30px, donc 60px de haut */
}
* + * {                         /* body, deuxième p, troisième p */
  + p {                         /* seulement le troisième p */
    --r: 1in 0 0                /* la fin de son rayon */
  }
  background: #0B2429;          /* le canevas, grâce à body */
  border-radius: 1in var(--r,0  /* 1in 0, ou 1in 1in 0 0 */
```

## Comment ça marche

### 1. Trois bordures sans rien dedans

Le navigateur ajoute html, head et body. Un nouveau `<p>` ferme le précédent, les trois p se suivent donc dans body. La balise `<style>` se retrouve dans le dernier, et elle n'est pas affichée. Les trois p sont vides.

`32q` fait 30,24px, car un `q` est un quart de millimètre. Mon Chrome arrondit une bordure au nombre entier de pixels inférieur : 30px. Un p vide n'a pas de hauteur à lui, sa bordure du haut et celle du bas se touchent donc : 30 + 30 = 60px. Chaque p est une bande pleine.

La page n'a pas de doctype, elle est donc en mode quirks, où une marge sans unité se lit en pixels. body garde sa marge par défaut de 8px, et chaque p ajoute 102px. La bande fait 400 − 2 × (8 + 102) = 180px de large, de x = 110 à x = 290.

### 2. Empilées de bas en haut

Le premier p commence à y = 180 : sa marge du haut et celle de body fusionnent, et la plus grande gagne.

Entre deux p, la marge du bas de l'un rencontre la marge du haut du suivant. Quand l'une est négative, le navigateur les additionne : 180 − 300 = -120px. Une bande fait 60px de haut, la suivante commence donc à 60 − 120 = -60px du haut de la précédente, c'est-à-dire 60px plus haut. C'est exactement la hauteur d'une bande.

| | avec `180 102 0` | avec `180 102-300` |
| --- | --- | --- |
| premier p, y | 180 à 240 | 180 à 240 |
| deuxième p, y | 420 à 480 | 120 à 180 |
| troisième p, y | 660 à 720 | 60 à 120 |

Le premier p du code est donc le bas du 2, et le dernier en est le haut.

### 3. Le premier p est laissé de côté

`*+*` vise un élément qui en suit directement un autre, avec le même parent. Ici :

- body suit head ;
- le deuxième p suit le premier ;
- le troisième p suit le deuxième.

Le premier p ne suit rien. Il n'a pas de rayon, et la base du 2 n'en a pas besoin.

Dans cette règle, `+p` veut dire `*+*+p` : un p qui suit un élément qui en suit lui-même un autre. Il faut deux éléments avant lui, seul le troisième p est donc visé.

### 4. La variable écrit la fin du rayon

`border-radius` commence toujours par `1in`. Ensuite vient `var(--r,0` : la valeur de `--r`, ou `0` s'il n'y a pas de `--r`. Le navigateur ferme lui-même la parenthèse à la fin du code.

- **Sur le deuxième p**, il n'y a pas de `--r` : le rayon vaut `1in 0`. Avec deux valeurs, la première est pour les coins en haut à gauche et en bas à droite, la seconde pour les deux autres.
- **Sur le troisième p**, `--r` vaut `1in 0 0` : le rayon vaut `1in 1in 0 0`. Avec quatre valeurs, les coins se lisent dans le sens des aiguilles d'une montre, en partant d'en haut à gauche. Les deux coins du haut sont ronds, les deux autres sont carrés.

Le coin en haut à gauche est rond sur les deux. La variable décide seulement où va l'autre.

| | `--r` | rayon | coins ronds |
| --- | --- | --- | --- |
| premier p | absente | `0` | aucun |
| deuxième p | absente | `1in 0` | en haut à gauche, en bas à droite |
| troisième p | `1in 0 0` | `1in 1in 0 0` | en haut à gauche, en haut à droite |

### 5. 96px qui deviennent 60px

`1in` fait 96px, mais une bande ne fait que 60px de haut. Quand les coins d'un côté ne tiennent pas, le navigateur les réduit tous dans la même proportion : 96 × 60 ÷ 96 = 60px. Chaque coin rond est un quart de cercle aussi haut que la bande.

À droite, le coin du haut du troisième p et le coin du bas du deuxième ont le même centre, en (230 ; 120). Ensemble, ils font un demi-cercle de 120px de haut.

À gauche, les deux coins ronds sont en haut. La courbe du deuxième p part de (170 ; 120), juste sous le bas plat du troisième. Elle laisse une fine pointe sombre entre les deux bandes. À droite, la courbe du deuxième p finit en (230 ; 180), sur le haut du premier p, et fait l'autre pointe.

### 6. Le fond vient de body

Le `background` est dans la règle `*+*`, body le reçoit donc, et deux des p aussi. html n'a pas de fond, celui de body va donc à tout le canevas. body reçoit aussi un rayon, mais il ne se voit pas. Sur les p, le fond ne se voit pas non plus : la bordure le couvre en entier. Peint en rouge sur ces deux p, il ne change pas un seul pixel.

### 7. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| le 2, x | 110 à 290 | 110 à 290 |
| le 2, y | 60 à 240 | 60 à 240 |
| pointe de gauche, sous | y = 120 | y = 120 |
| pointe de droite, au-dessus de | y = 180 | y = 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite un second `border-radius`. Avec `border-radius:1in 0`, puis `border-radius:1in 1in 0 0` pour le troisième p, la même image prend 132 caractères.
- Sans la règle de `--r` (111 caractères), le troisième p a la même diagonale que le deuxième, et 1 384 pixels changent.
- La valeur de repli compte. Avec `var(--r,` et rien après la virgule (125 caractères), les quatre coins du deuxième p sont ronds, et 1 646 pixels changent. Avec `var(--r` (124 caractères), le deuxième p n'a plus de rayon du tout, et 1 663 pixels changent.
- `*+*` épargne le premier p. Avec `*` (124 caractères), la règle le touche aussi, et `+p` vise en plus le deuxième p : 3 229 pixels changent.
- `*+*` vise aussi body, pour le fond. Avec `body,p+p`, la même image prend 131 caractères. Avec le fond dans sa propre règle, `&{background:#0B2429}`, elle en prend 128.
- Dans la règle des p (126 caractères aussi), le fond n'arrive pas à body. Le canevas reste blanc, et 90 922 pixels changent.
- La règle imbriquée vient en premier. À la fin de la règle `*+*`, elle économise son `}`, mais il faut fermer `var(` et ajouter un `;` : 127 caractères pour la même image. En règle séparée, `*+*+p{` avant `*+*{`, il en faut 129.
- Une seule marge place les trois bandes. Avec `-240` (126 caractères aussi), les trois p tombent au même endroit, de y = 180 à y = 240, et 18 932 pixels changent.
- Chaque `<p>` est une bande. Avec deux p (123 caractères), il manque le haut du 2, et 9 353 pixels changent.
- `32q` prend un caractère de moins que `30px`, qui donne la même image en 127 caractères. Avec `31q`, la bordure fait 29px, et 3 228 pixels changent.
- `1in` doit seulement être assez grand. Avec `60px`, le vrai rayon, deux fois, la même image prend 128 caractères. Le mode quirks n'aide pas ici : avec `60`, sans unité, le rayon est ignoré, et 3 330 pixels changent.
- `102-300` n'a pas besoin d'espace : un signe moins commence un nouveau nombre. Avec un espace, la même image prend 127 caractères.
- Les marges n'ont pas d'unité. Avec `px`, il faut remettre l'espace avant `-300px`, et la même image prend 133 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 127 caractères.
- Rien n'est fermé à la fin, pas même `var(`. Avec `)}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 448 pixels diffèrent de la cible. Ils sont tous sur les bords des quatre quarts de cercle, à moins de 1px de la courbe. Les bords rectilignes sont identiques.

La page fait 592px de haut, elle défile donc. Mes rendus cachent la barre de défilement. Quand elle s'affiche, elle prend 15px dans mon Chrome, et le 2 ne fait plus que 165px de large.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 51 588 pixels changent. Ici, ajouter `px` suffit : je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
