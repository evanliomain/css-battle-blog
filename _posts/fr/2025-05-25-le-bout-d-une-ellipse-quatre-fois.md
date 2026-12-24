---
title: "Le bout d'une ellipse, quatre fois : deux lentilles et une boucle en 158 caractères"
ref: 2025-05-25
permalink: /fr/2025/05/25/le-bout-d-une-ellipse-quatre-fois/
description: "Comment border-image coupe les bouts d'une ellipse géante pour dessiner deux lentilles, et comment deux anneaux font la bande et la boucle de la cible CSS Battle du 25 mai 2025."
target: /assets/targets/2025-05-25.png
target_url: https://cssbattle.dev/play/CvNROnWqTk2boFBkxy0A
colors: ["#243d83", "#4a9a86", "#e3cc9e"]
player: gabriele19
chars: 158
score: 688.73
match: 100
code: |
  <p><p><style>&{border-image:radial-gradient(#E3CC9E,310q,#243D83 0)21%669/50%/310q}p{height:300;border:53q solid#4A9A86;border-radius:9in;margin:85 192-755-68
---

La cible du 25 mai montre une bande verte verticale sur un fond bleu marine. À gauche, la bande s'ouvre en une boucle ronde qui dépasse du canevas. Au milieu de la boucle, il y a une lentille crème. Une seconde lentille, de la même taille, est seule à droite. Gabriele dessine le fond et les deux lentilles avec un seul dégradé : `border-image` ne garde que les bouts d'une ellipse géante. La bande et la boucle sont deux anneaux qui se croisent.

La **Vue large** montre l'ellipse et les anneaux, bien plus grands que le canevas. Les **Couleurs pédagogiques** permettent de distinguer les quatre morceaux de l'image.

{% include animations/2025-05-25.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                          /* les deux anneaux */
<style>
& {                             /* html, 400 × 300px */
  border-image:
    radial-gradient(
      #E3CC9E, 310q,            /* crème jusqu'à 293px */
      #243D83 0                 /* bleu marine ensuite */
    )
    21% 669 /                   /* où couper l'image */
    50% /                       /* chaque coin prend un quart du cadre */
    310q                        /* le cadre dépasse html de 293px */
}
p {
  height: 300;                  /* 400px avec les bordures */
  border: 53q solid#4A9A86;     /* 50px dans mon Chrome */
  border-radius: 9in;           /* des demi-cercles aux deux bouts */
  margin: 85 192-755-68         /* 260px de large, et le second p remonte */
```

## Comment ça marche

### 1. Une image plus grande que le canevas

html a la taille du canevas, 400 × 300px. Une image de bordure est peinte dans un cadre, et ce cadre est html par défaut. La dernière valeur, `310q`, l'écarte de chaque côté. 1q fait un quart de millimètre, donc 310q font 292,9px. Le cadre fait 400 + 2 × 292,9 = 985,8px de large, et 300 + 2 × 292,9 = 885,8px de haut.

Le dégradé n'a pas de taille à lui, il remplit donc le cadre. Par défaut, c'est une ellipse qui a les proportions du cadre.

### 2. Une longueur seule entre deux couleurs

Dans le dégradé, `310q` vient après une virgule. Cette longueur n'appartient à aucune couleur. Elle dit où se trouve le milieu du fondu entre les deux couleurs.

Ensuite, `#243D83 0` demande du bleu marine à 0. Une position ne peut pas revenir avant la précédente, le bleu commence donc aussi à `310q`. Il ne reste pas de place pour un fondu : le crème s'arrête et le bleu commence au même endroit.

La longueur se mesure sur l'axe horizontal. L'ellipse va à 292,9px de son centre sur les côtés, et à 292,9 × 885,8 ÷ 985,8 = 263,2px de son centre en haut. Elle couvre tout le canevas.

### 3. Une coupe qui ne prend que le bout

`21% 669` dit où couper l'image.

- `21%` se compte sur la hauteur : 21 % de 885,8 font 186,0px, depuis le haut et depuis le bas.
- `669` fait 669px, depuis la gauche et depuis la droite.

Le haut de l'ellipse est à 442,9 − 263,2 = 179,7px du haut de l'image. La bande s'arrête à 186,0px. Seul le bout de l'ellipse entre donc dans la bande, sur 6,3px. C'est pareil en bas.

La coupe de gauche et celle de droite se chevauchent, car 669 dépasse la moitié de 985,8. Le morceau en haut à gauche va de 0 à 669px, et celui en haut à droite de 316,8 à 985,8px. Le bout est au milieu, à 492,9px : il est entier dans les deux morceaux.

### 4. Chaque morceau est étiré sur un quart

`50%` donne à chaque coin la moitié de la largeur et la moitié de la hauteur du cadre : 492,9 × 442,9px. Les quatre coins remplissent tout, il ne reste rien pour les côtés et le centre.

Chaque morceau de 669 × 186px est étiré à cette taille :

- la hauteur est multipliée par 442,9 ÷ 186,0 = 2,38, le bout passe donc de 6,3px à 15px ;
- la largeur est multipliée par 492,9 ÷ 669 = 0,737, le milieu du bout passe donc de 492,9px à 363,2px. Sur le canevas, cela fait 363,2 − 292,9 = 70,3px depuis le bord gauche.

Les morceaux du haut finissent à y = 150, et ceux du bas commencent là. Le bout du haut et le bout du bas se rejoignent sur cette ligne et forment une lentille. Le côté droit fait la même chose, en miroir. Le reste des morceaux est bleu marine : c'est le fond.

### 5. Deux anneaux qui se croisent

html n'a pas de bordure à lui, mais les deux p en ont une. Ils n'ont pas de texte, seulement une bordure verte. body a une marge de 8px, un p commence donc à 8 − 68 = -60px et finit à 392 − 192 = 200px. Avec `height:300` et les deux bordures, il fait 400px de haut.

`border-radius:9in` fait 864px, bien trop pour une boîte de 260px de large. Le navigateur le réduit à 130px, la moitié de la largeur. Les deux bouts sont des demi-cercles.

La marge du bas du premier p et celle du haut du second fusionnent : 85 − 755 = -670px entre les deux boîtes.

| | x | y |
| --- | --- | --- |
| premier p | -60 à 200 | 85 à 485 |
| second p | -60 à 200 | -185 à 215 |

Le premier p donne le haut de la boucle, et le second le bas. Leurs côtés droits se suivent du haut au bas du canevas : c'est la bande. Les côtés gauches sont hors du canevas.

### 6. Le trou a la forme de la lentille

Dans le premier anneau, la partie vide commence à y = 135. Dans le second, elle s'arrête à y = 165. Là où les deux parties vides se superposent, il y a un trou en forme de lentille.

La lentille de gauche est juste à cet endroit. Dans mon Chrome, les anneaux n'en cachent aucun pixel. Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| lentille de gauche | 23 à 116 | 135 à 165 |
| lentille de droite | 283 à 376 | 135 à 165 |
| boucle | de 0 à la bande | 85 à 215 |
| bande, en haut et en bas | 150 à 200 | |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `#243D83 0` ne répète pas la longueur. Avec `#243D83 310q`, la même image prend 161 caractères. Avec `#243D83` seul (156 caractères), les deux couleurs se fondent l'une dans l'autre, et 90 821 pixels changent.
- La taille de l'ellipse est précise. Avec `309q`, 736 pixels changent, et avec `311q`, 506. Sans cette longueur (153 caractères), les deux lentilles disparaissent, et 3 780 pixels changent.
- `21%` est tout aussi précis. Avec `20%`, la bande s'arrête avant l'ellipse, et les deux lentilles disparaissent. Avec `22%`, la lentille de droite devient bien plus grande, et 4 886 pixels changent. Celle de gauche ne peut pas grandir : les anneaux cachent ce qui dépasse du trou.
- `669` écarte les lentilles. Avec `50%` à la place, chaque morceau prend la moitié du bout. Il n'y a plus qu'une lentille au milieu du canevas, à moitié cachée par la bande, et 5 489 pixels changent. Avec `21%` seul (155 caractères), les morceaux de gauche et de droite n'atteignent pas le bout, et les deux lentilles disparaissent.
- Sans le dernier `/310q` (153 caractères), le cadre a la taille de html. Tout le fond devient crème, et 87 043 pixels changent.
- Sans `50%` mais avec ses deux barres obliques (155 caractères), le cadre n'a pas d'épaisseur, car html n'a pas de bordure. Rien n'est peint, et 90 823 pixels changent.
- `9in` prend deux caractères de moins que `130px`, pour la même image. `1in` est trop petit : la boucle s'aplatit, et 4 788 pixels changent.
- `53q` prend un caractère de moins que `50px`, pour la même image.
- Les deux p ont les mêmes marges. Avec une marge de 0 en bas (`margin:85 192 0-68`, 156 caractères), le second anneau passe sous le canevas, et 17 374 pixels changent.
- Les signes moins remplacent les espaces dans `192-755-68`. Avec des espaces, la même image prend 160 caractères.
- Pas d'espace après un `%` ni avant un `#`. Avec un espace dans `21% 669`, ou dans `solid #4A9A86`, la même image prend 159 caractères.
- La hauteur et les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 170 caractères.
- `&` vise html ici. Avec `html` écrit en entier, la même image prend 161 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 167 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 040 pixels diffèrent de la cible. 892 d'entre eux sont sur les bords des courbes, à 1px au plus. Les 148 autres sont à l'intérieur du vert, et diffèrent d'un niveau sur 255. Les bords rectilignes de la bande sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, la hauteur et les marges sans unité sont ignorées, et 62 852 pixels changent. Ajouter `px` ne suffit pas : les lentilles passent sur le bord du haut du canevas, et 7 484 pixels changent. Avec une hauteur de 300px sur html en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.
