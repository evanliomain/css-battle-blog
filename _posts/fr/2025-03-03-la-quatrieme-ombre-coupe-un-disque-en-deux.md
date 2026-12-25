---
title: "La quatrième ombre coupe un disque en deux : un morceau de yin-yang en 148 caractères"
ref: 2025-03-03
permalink: /fr/2025/03/03/la-quatrieme-ombre-coupe-un-disque-en-deux/
description: "Comment six ombres d'une seule boîte invisible, rangée au-dessus du canevas, dessinent le fond et la forme grise de la cible CSS Battle du 3 mars 2025."
target: /assets/targets/2025-03-03.png
target_url: https://cssbattle.dev/play/W279oUn7WCme8Oe4MP3X
colors: ["#343d42", "#eac049"]
player: gabriele19
chars: 148
score: 697.6
match: 100
code: |
  <style>&{color:EAC049;border-radius:5in;margin:-79 50%75%120;box-shadow:5em 5cm,0 242q 0-5vw,0 5cm#343D42,0 6in 0 9cm,5ch 5cm 0 5ch#343D42,0 0 0 5in
---

La cible du 3 mars montre une forme gris foncé sur un fond jaune moutarde, comme un morceau de yin-yang. C'est la moitié haute d'un grand disque. Un disque jaune la creuse à droite. Un disque gris plus petit la prolonge en bas à gauche, et un petit disque jaune entaille ce dernier en bas. Gabriele dessine tout avec une seule boîte, html, que personne ne voit : elle est juste au-dessus du canevas. Ce sont ses six ombres qui travaillent. Deux sont grises, trois sont jaunes et effacent, et la dernière fait le fond.

Les **Couleurs pédagogiques** permettent de distinguer les ombres jaunes, et la **Vue large** montre la boîte.

{% include animations/2025-03-03.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  color: EAC049;                /* moutarde, pour les ombres sans couleur */
  border-radius: 5in;           /* le plus rond possible */
  margin: -79 50% 75% 120;      /* 80 × 79px, au-dessus du canevas */
  box-shadow:                   /* la première est au-dessus */
    5em 5cm,                    /* disque de droite, jaune */
    0 242q 0 -5vw,              /* petit disque, jaune */
    0 5cm #343D42,              /* disque de gauche, gris */
    0 6in 0 9cm,                /* forme géante, jaune : elle coupe */
    5ch 5cm 0 5ch #343D42,      /* grand disque, gris */
    0 0 0 5in                   /* le fond, jaune */
```

## Comment ça marche

### 1. Une seule boîte, juste au-dessus du canevas

Le code est une seule balise style. En dehors de toute autre règle, `&` vise html. Le navigateur ajoute aussi body, mais il est vide et rien ne le peint.

Dans `margin`, les pourcentages se calculent sur la largeur du canevas, 400px, même pour la marge du bas :

- sur les côtés, 50 % font 200px, la largeur est donc de 400 − 200 − 120 = 80px ;
- en bas, 75 % font 300px, soit la hauteur du canevas. Le bas de la boîte est à y = 0.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Avec -79px en haut et 300px en bas, cela donne 300 + 79 − 300 = 79px. La boîte va de y = -79 à y = 0.

`5in` fait 480px, beaucoup trop pour cette boîte. Le navigateur réduit le rayon à 39,5px, la moitié de la hauteur. La boîte est presque un cercle : elle fait 1px de plus en largeur qu'en hauteur.

### 2. Six ombres

La boîte n'a pas de fond, on ne voit donc que ses ombres. Ici, les ombres n'ont pas de flou. Chacune copie la forme ronde, et sa quatrième longueur la fait grandir, ou rétrécir si elle est négative. La première ombre de la liste est peinte par-dessus les autres.

| | x | y | taille | couleur |
| --- | --- | --- | --- | --- |
| 1. disque de droite | 200 à 280 | 109,98 à 188,98 | 80 × 79px | jaune |
| 2. petit disque | 140 à 180 | 169,66 à 208,66 | 40 × 39px | jaune |
| 3. disque de gauche | 120 à 200 | 109,98 à 188,98 | 80 × 79px | gris |
| 4. forme géante | -220,16 à 540,16 | 156,84 à 916,16 | 760,31 × 759,31px | jaune |
| 5. grand disque | 120 à 280 | 69,98 à 228,98 | 160 × 159px | gris |
| 6. fond | -360 à 680 | -559 à 480 | 1 040 × 1 039px | jaune |

Une ombre sans couleur prend la couleur du texte de sa boîte. Voilà pourquoi `color` n'est écrit qu'une fois, pour quatre ombres.

Une ombre n'est pas dessinée sous sa propre boîte. Ici, ce trou est au-dessus du canevas, et le fond n'a donc pas de trou.

### 3. La quatrième ombre coupe le grand disque

Le grand disque est un disque entier. Sa moitié basse doit disparaître. La quatrième ombre descend de 6in, soit 576px, mais elle grandit de 9cm, soit 340,16px. Son bord du haut arrive à -79 + 576 − 340,16 = 156,84.

Dans Chrome 134, sorti en mars 2025, cette forme géante n'est pas un disque. Ses coins ont un rayon de 145px, et son bord du haut est donc plat sur toute la largeur du grand disque.

La cible coupe le grand disque à y = 150, presque 7px plus haut. Cela se voit à peine. Autour de cette hauteur, les côtés du grand disque sont presque verticaux. Ils suivent le disque de gauche d'un côté et le disque jaune de l'autre, et ces deux disques se touchent au milieu. Dans Chrome 134, il reste deux fins traits gris sous y = 150 : un entre les deux disques, large de 0,63px au plus, et un tout à droite, large de 0,38px au plus.

### 4. Trois disques par-dessus

Le disque de gauche vient ensuite. C'est une simple copie de la boîte, 5cm plus bas. Il est peint par-dessus la forme géante, et le gris redescend donc à gauche.

Le petit disque est peint par-dessus. `-5vw` enlève 20px de chaque côté : 80 − 2 × 20 = 40px.

Le disque de droite est une autre simple copie, 80px plus à droite. Il touche le disque de gauche à x = 200. C'est là que le bord de la forme change de sens, comme dans un yin-yang.

Sur la cible, je mesure :

- le haut de la forme à y = 70, le haut du disque de droite à y = 110, et le haut du petit disque à y = 170 ;
- le bord gauche à x = 120 ;
- les deux pointes du bas à y = 185.

Les ombres sont à moins de 0,4px de ces trois hauts.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change dans mon Chrome 159, par rapport à mon rendu du code officiel.

- `color` est écrit une fois et quatre ombres s'en servent. Avec `#EAC049` dans chacune et plus de `color`, la même image prend 163 caractères. Avec le gris dans `color` et le jaune dans les quatre ombres, elle en prend 162.
- Le fond est aussi une ombre. Avec `background:#EAC049` à la place, la même image prend 157 caractères. Sans rien à la place (138 caractères), 58 789 pixels changent.
- La quatrième ombre doit venir avant la cinquième. Si on les échange (148 caractères aussi), le bas du grand disque revient, et 4 589 pixels changent.
- `50%75%` remplace 200px et 300px, et un `%` n'a pas besoin d'espace après lui. Avec `200 300`, la même image prend 150 caractères, et avec `50% 75% 120` aussi.
- Les -79px vont avec `5cm`, qui fait 188,98px. Avec `-80` (148 caractères aussi), la boîte est un vrai cercle, mais tout monte de 1px, et 1 499 pixels changent.
- `5cm` est écrit trois fois. Avec `189px`, le code prend 154 caractères, et 155 pixels changent.
- `5em` prend un caractère de moins que `80px`, `5vw` un de moins que `20px`, et `5ch` un de moins que `40px`, deux fois. La police fait 16px et son 0 fait 8px de large dans mon Chrome. Chacun de ces trois changements donne la même image, en 149, 149 et 150 caractères.
- `242q` prend un caractère de moins que `229px`, pour une valeur de 228,66px. Avec `229px`, le code prend 149 caractères, et 113 pixels changent.
- Pas d'espace avant le moins de `-5vw`, ni avant les deux `#`. Avec le premier, la même image prend 149 caractères, et avec les deux autres, 150.
- `&` est html. Avec `html`, la même image prend 151 caractères. Avec `*` (148 caractères aussi), body reçoit lui aussi six ombres, et 16 647 pixels changent.
- `color` n'a pas de `#` : le mode quirks l'accepte à cet endroit. Avec un `#`, la même image prend 149 caractères. Dans `box-shadow`, le `#` reste.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 152 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 157 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), une fine pointe grise apparaît à droite, en bas du disque jaune. Elle s'arrête à y = 172,63 et fait jusqu'à 3,75px de large. La cible ne l'a pas.

Elle vient de la quatrième ombre. Dans Chrome 159, ses coins sont plus ronds : leur rayon est de 371px au lieu de 145px. Le bord du haut n'est plus plat. Il est à y = 156,84 au milieu, mais à y = 173,49 près de x = 279, et une partie du grand disque reste visible au-dessus. Dans Chrome 134, le même code ne donne pas de pointe. L'animation montre le bord plat de Chrome 134.

Dans Chrome 159, 1 081 pixels diffèrent de la cible, dont 448 d'un seul niveau de couleur. Dans Chrome 134, 1 061 pixels diffèrent, dont 478 d'un seul niveau.

La page ne doit pas avoir de doctype. Avec un doctype, la couleur sans `#` et les marges sans unité sont ignorées, html fait 400 × 8px, et 118 096 pixels changent. Ajouter `#` et `px` ne suffit pas : html ne fait que 8px de haut, et 8 177 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
