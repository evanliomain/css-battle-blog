---
title: "Une tranche de disque répétée : un visage impassible en 164 caractères"
ref: 2025-08-24
permalink: /fr/2025/08/24/une-tranche-de-disque-repetee/
description: "Comment un dégradé radial en tuiles, une bordure en pointillés et une ombre dessinent le visage ondulé de la cible CSS Battle du 24 août 2025."
target: /assets/targets/2025-08-24.png
target_url: https://cssbattle.dev/play/b150AE1x633kzUxkl6cC
colors: ["#3b240c", "#62e383"]
player: nicktheromaniancoder
chars: 164
score: 683.8
match: 100
code: |
  <style>*{*{--b:5vw dotted;margin:60%60 170;box-shadow:0 5ch}background:radial-gradient(1q,#3B240C 95q,#62E383)69q/35%;color:#62E383;border-inline:var(--b,25vw solid
---

La cible du 24 août montre un visage brun foncé sur un fond vert vif. Ses côtés sont droits, ses bords haut et bas ont chacun trois bosses. Deux yeux ronds et une bouche plate sont verts. Nick dessine un grand disque brun, n'en garde qu'une tranche, et répète cette tranche : ce sont les bosses. Les yeux sont la bordure en pointillés de body, et la bouche est son ombre.

Les **Couleurs pédagogiques** montrent quelle partie du code peint quelle forme. L'étape 4 montre aussi les tranches cachées derrière les bordures de html.

{% include animations/2025-08-24.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                 /* html et body */
  * {                               /* body, pas html */
    --b: 5vw dotted;                /* sa bordure à lui : des points de 20px */
    margin: 60%60 170;              /* 120px, 60px, 170px : body fait 80 × 10px */
    box-shadow: 0 5ch               /* la bouche, 40px plus bas */
  }
  background: radial-gradient(1q,   /* un cercle */
    #3B240C 95q,                    /* brun jusqu'à 89,8px */
    #62E383)                        /* puis vert, d'un coup */
    69q / 35%;                      /* des tuiles de 70px, à partir de 65,2px */
  color: #62E383;                   /* pour les bordures et l'ombre */
  border-inline: var(--b,           /* body : 5vw dotted */
    25vw solid                      /* html : 100px de chaque côté */
```

## Comment ça marche

### 1. Une ligne de bordure, deux bordures

`*` vise html et body. Le `*` imbriqué vise ce qui se trouve dans un autre élément : body, mais pas html.

La règle imbriquée donne à `--b` la valeur `5vw dotted`. Ensuite, `border-inline:var(--b,25vw solid` est écrit une seule fois, pour les deux boîtes :

- sur html, `--b` n'existe pas, c'est donc la valeur de secours qui sert : 25vw, soit 100px, en trait plein ;
- sur body, `--b` existe : 5vw, soit 20px, en pointillés.

`border-inline` ne fait que les bordures gauche et droite. Sur html, elles couvrent x = 0 à 100 et x = 300 à 400. Elles sont vertes, comme le fond, et il reste 200px entre elles. Ce sont les côtés droits du visage.

Les trois dernières déclarations viennent après la règle imbriquée, mais elles appartiennent toujours au `*` extérieur. Elles ne touchent à rien de ce que fixe la règle imbriquée, donc rien n'est remplacé.

### 2. Un disque au bord net

`radial-gradient(1q,…)` est un cercle de 1Q de rayon, soit 0,945px. Le brun s'arrête à 95Q, soit 89,8px, bien au-delà de ce rayon.

Le vert n'a pas de position, il devrait donc arriver au bout du cercle, à 1Q. Mais une couleur ne peut pas passer avant la précédente. Il se retrouve donc à 95Q lui aussi. Le brun et le vert se touchent au même endroit, et le bord est net.

### 3. Une tuile plus étroite que le disque

`69q/35%` donne la position, puis la taille. 35 % des 200px entre les bordures font 70px. La hauteur n'est pas écrite, la tuile prend donc toute la hauteur : 300px.

Le disque fait 179,5px de large, et la tuile seulement 70px. Chaque tuile garde la tranche du milieu du disque. Son haut est un arc : à 60,2px du haut du canevas au milieu, à 67,3px sur les bords de la tuile. Le bas est pareil, à l'envers.

Les tuiles se répètent, et chacune apporte une bosse. `69q` fait 65,2px, comptés depuis l'intérieur de la bordure gauche. Les trois disques visibles ont leur centre à x = 130,2 ; 200,2 et 270,2. Les tuiles continuent derrière les bordures de html, qui les cachent.

### 4. Les marges placent body

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de html, moins ses marges, et une marge sans unité est en pixels.

- en haut : 60 %, toujours comptés sur une largeur. 60 % de 200px font 120px ;
- sur les côtés : 60px, il reste donc 200 − 2 × 60 = 80px ;
- en bas : 170px, il reste donc 300 − 120 − 170 = 10px.

body va de x = 160 à x = 240, et de y = 120 à y = 130. Il a le même dégradé que html, en tuiles beaucoup plus petites. Tout y est à moins de 95Q du centre, son fond est donc brun partout. Avec un body transparent, aucun pixel ne change.

### 5. Les yeux et la bouche

Chaque bordure de body fait 20px de large et 10px de haut. Dans mon Chrome, elle reçoit un seul point, peint en entier : un disque de 20px qui commence en haut de body et dépasse de 10px en bas. Ce sont les yeux.

`box-shadow:0 5ch` copie la boîte de body, 80 × 10px, et la descend. `5ch` fait cinq fois la largeur d'un 0, soit 40px dans mon Chrome. L'ombre reste rectangulaire : les points ne changent pas sa forme. C'est la bouche.

Ni les bordures ni l'ombre n'ont de couleur à elles. Elles prennent celle du texte, fixée par `color` : le vert.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| visage | 100 à 300 | 60 à 240 |
| yeux | 160 à 180, 220 à 240 | 120 à 140 |
| bouche | 160 à 240 | 160 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `var(--b,…)` évite d'écrire `border-inline` deux fois. Avec la règle imbriquée à la fin et son propre `border-inline:5vw dotted`, la même image prend 166 caractères.
- `border-inline` ne peut pas devenir `border` ici (157 caractères). html reçoit aussi une bordure en haut et en bas, il passe à 521px de haut, et 30 716 pixels changent.
- `1q` fait un cercle et donne en plus le bord net gratuitement. Avec `circle` et un `0` après le vert, la même image prend 170 caractères.
- Avec `circle` mais sans ce `0` (168 caractères), le brun se fond dans le vert, et 24 980 pixels changent.
- Le vert de `color` sert aux deux bordures et à l'ombre. Écrit à chacun des trois endroits, il donne la même image en 171 caractères.
- `60%` est suivi de `60` sans espace. Avec `120 60 170`, ou avec un espace après le `%`, la même image prend 165 caractères.
- La troisième valeur de la marge fixe la hauteur de body. Sans elle (160 caractères), body fait 60px de haut, chaque côté reçoit deux points, l'ombre fait aussi 60px de haut, et 4 188 pixels changent.
- `5vw`, `25vw`, `5ch` et `35%` prennent chacun un caractère de moins que `20px`, `100px`, `40px` et `70px`. Chacune de ces valeurs donne la même image en 165 caractères.
- Avec `0` à la place de `69q` (162 caractères), les bosses se décalent d'environ 5px vers la droite, et 386 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 168 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 174 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 407 pixels diffèrent de la cible : 265 sur les bords ondulés et 142 sur le bord des yeux. Ils sont tous à moins de 1px de la courbe. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 84 856 pixels changent. Ajouter `px` ne suffit pas : html ne fait alors que 170px de haut, body n'a plus de hauteur, et 52 395 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
