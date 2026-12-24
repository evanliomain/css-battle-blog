---
title: "Une boîte 6px plus large que le canevas : trois disques et deux bandes en 107 caractères"
ref: 2025-07-15
permalink: /fr/2025/07/15/une-boite-6px-plus-large-que-le-canevas/
description: "Comment une seule boîte, son ombre et un dégradé répété dessinent les trois disques et les deux bandes de la cible CSS Battle du 15 juillet 2025."
target: /assets/targets/2025-07-15.png
target_url: https://cssbattle.dev/play/z2KAKTtg7X5PYRuGJTSn
colors: ["#2f5a76", "#f5bb60"]
player: h_blierzt
chars: 107
score: 744.26
match: 100
code: |
  <stylE>&{margin:30-3;box-shadow:2in 0 0 57q#F5BB60;background:-8%/32%radial-gradient(1q,#F5BB60,5vh,#2F5A76
---

La cible du 15 juillet montre trois petits disques jaune orangé alignés sur un fond bleu pétrole. Deux bandes de la même couleur longent le haut à droite et le bas à droite. H_Bliertz dessine tout avec html seulement. Son ombre fait les deux bandes, et un dégradé qui se répète fait les trois disques. html est un peu plus large que le canevas : 32 % de sa largeur donnent ainsi presque exactement l'écart entre deux disques.

La **Vue large** montre l'ombre entière et les disques qui tombent hors du canevas, et les **Couleurs pédagogiques** permettent de distinguer l'ombre des disques.

{% include animations/2025-07-15.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
& {                                /* html */
  margin: 30-3;                    /* 30px, puis -3px : 406 × 240px */
  box-shadow: 2in 0 0 57q#F5BB60;  /* 192px à droite, 53,86px de plus */
  background:
    -8%/32%                        /* position / largeur du carreau */
    radial-gradient(
      1q,                          /* un cercle de 0,945px de rayon */
      #F5BB60,
      5vh,                         /* une indication : 15px */
      #2F5A76
```

## Comment ça marche

### 1. Une boîte plus large que le canevas

`&`, en dehors de toute autre règle, vise html. `30-3` se lit comme deux nombres, 30 et -3 : 30px en haut et en bas, -3px sur les côtés.

- Largeur : 400 + 2 × 3 = 406px. html va de x = -3 à x = 403.
- Hauteur : la page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur de la fenêtre moins ses marges. Cela fait 300 − 2 × 30 = 240px, de y = 30 à y = 270.

### 2. Une ombre qui dépasse

L'ombre a la taille de html, puis deux valeurs la changent :

- `2in` fait 192px. L'ombre part vers la droite.
- `57q` est l'étalement, 53,86px. L'ombre grandit d'autant de chaque côté.

Son bord gauche est à -3 + 192 − 53,86 = 135,14px. Elle va de y = -23,86 à y = 323,86, au-delà du haut et du bas du canevas. À droite, elle s'arrête à x = 648,86, loin dehors.

### 3. html découpe sa propre ombre

L'ombre d'une boîte n'est jamais peinte sous cette boîte. Tout ce qui est entre y = 30 et y = 270 est retiré, et html couvre toute la largeur du canevas. Il ne reste que deux bandes, au-dessus et au-dessous de html.

Ce n'est pas le fond qui cache l'ombre. Sans aucun fond, le milieu du canevas est blanc, et les deux bandes sont toujours au même endroit.

| cible | x | y | taille |
| --- | --- | --- | --- |
| bande du haut | 135 à 400 | 0 à 30 | 265 × 30px |
| bande du bas | 135 à 400 | 270 à 300 | 265 × 30px |

### 4. Un carreau de 32 %

Dans `-8%/32%`, la taille vient après la barre oblique. Il n'y a qu'une valeur, c'est donc la largeur : 0,32 × 406 = 129,92px. La hauteur est automatique. Un dégradé n'a pas de hauteur à lui, le carreau prend donc celle de html, 240px.

`-8%` est la position horizontale. Un pourcentage s'applique à la place qui reste à côté du carreau : 406 − 129,92 = 276,08px. Le carreau se décale de -0,08 × 276,08 = -22,09px par rapport au bord gauche de html, il commence donc à x = -25,09. La position verticale n'est pas écrite, elle est donc centrée. Comme le carreau est aussi haut que html, il commence à y = 30.

### 5. Une indication qui rend le disque net

Le dégradé est un cercle de `1q` de rayon, soit 0,945px, au centre du carreau. Le jaune est au centre, et le bleu devrait arriver à 0,945px.

`5vh`, seul entre les deux couleurs, est une indication de couleur (*color hint*) : elle dit où se trouve le milieu du mélange. 5 % de 300px font 15px, plus loin que le bleu. Dans un dégradé, rien ne peut passer avant ce qui est écrit plus tôt, le bleu est donc repoussé à 15px lui aussi. L'indication et le bleu sont au même endroit. Il n'y a plus de place pour un mélange : le jaune reste uni jusqu'à 15px, puis le bleu commence d'un coup.

J'ai vérifié en écrivant les deux arrêts en entier, `#F5BB60 15px,#2F5A76 15px` : aucun pixel ne change.

### 6. Trois disques dans le canevas

Le fond de html passe à toute la page, et le carreau se répète dans les deux sens. Sur une rangée, les centres sont espacés de 129,92px :

| disque | centre dans le code | centre sur la cible |
| --- | --- | --- |
| 1 | 39,87 | 40 |
| 2 | 169,79 | 170 |
| 3 | 299,71 | 300 |

Ils sont tous à y = 150 et font 30px de large. Le suivant serait à x = 429,62, hors du canevas. Les rangées du dessus et du dessous sont à 240px de là, à y = -90 et y = 390 : dehors aussi.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le -3 donne sa largeur au carreau. Avec `margin:30 0` (107 caractères aussi), 32 % ne font que 128px, les disques et les bandes bougent, et 720 pixels changent.
- Avec `margin:30` seul (105 caractères), html laisse 30px de chaque côté. L'ombre apparaît aussi le long du bord droit, et 12 012 pixels changent.
- Pas d'espace avant le signe moins. Avec `30 -3`, la même image prend 108 caractères.
- `2in` prend deux caractères de moins que `192px` : avec `192px`, la même image prend 109 caractères.
- La troisième valeur de l'ombre, le 0 du flou, doit rester. Avec `2in 0 57q` (105 caractères), 57q devient le flou, les bandes deviennent floues et 16 460 pixels changent.
- `1q` fait deux choses. Une longueur seule fait du dégradé un cercle, et elle est si petite que l'indication vient toujours après. Avec les arrêts seuls, `radial-gradient(#F5BB60 5vh,#2F5A76 0` (106 caractères), la forme est une ellipse aussi étirée que le carreau, et 1 986 pixels changent. Avec `circle,` devant, la même image prend 113 caractères.
- Sans l'indication (103 caractères), les disques se réduisent à un point, et 2 238 pixels changent.
- `5vh` prend un caractère de moins que `15px` : avec `15px`, la même image prend 108 caractères.
- Un `%` n'a pas besoin d'espace avant le mot suivant. Avec une largeur en pixels, `/130px radial-gradient(…` prend 110 caractères, et 180 pixels changent sur les bords des disques.
- La position et la taille sont écrites avant le dégradé, sa parenthèse n'est donc jamais fermée. Avec `)-8%/32%` à la fin, la même image prend 108 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `30px -3px`, la même image prend 112 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 285 pixels diffèrent de la cible :

- 60 sont sur le bord gauche des deux bandes, dans la colonne x = 135. L'ombre commence à 135,14 au lieu de 135. Avec `54px` à la place de `57q` (108 caractères), ces 60 pixels sont identiques.
- 225 sont sur les bords des disques, 75 sur chacun, à moins de 1px du cercle.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 36 584 pixels changent. Ajouter `px` ne suffit pas : html fait toujours 8px de haut, et 39 246 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
