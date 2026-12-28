---
title: "Un point, quatre bosses de plus : une tortue jaune en 135 caractères"
ref: 2024-11-10
permalink: /fr/2024/11/10/un-point-quatre-bosses-de-plus/
description: "Comment un seul point sur une ligne très haute ouvre deux boîtes, et comment quatre rotations de 60 degrés répartissent les six bosses de la cible CSS Battle du 10 novembre 2024."
target: /assets/targets/2024-11-10.png
target_url: https://cssbattle.dev/play/f13YsyALgghThmeRWn7W
colors: ["#eeb850", "#924a4a"]
player: gabriele19
chars: 135
score: 710.47
match: 100
code: |
  <dl><p>.<style>*{+*{margin:25 175;font:27q/979%a}rotate:60deg;border-radius:1in/56%;background:radial-gradient(4em,#EEB850,156%,#924A4A
---

La cible du 10 novembre montre un grand disque jaune sur un fond rouge brique. Six bosses arrondies en dépassent, une tous les 60 degrés. On dirait un peu une tortue vue du dessus. Gabriele dessine le disque avec html, et les bosses avec trois bandes étroites, l'une dans l'autre. Chaque bande dépasse du disque aux deux bouts, et tourne de 60° de plus que celle qui la contient. Deux de ces bandes n'auraient aucune hauteur sans le point tapé juste après `<p>`.

Les **Couleurs pédagogiques** permettent de distinguer les trois bandes, et la **Vue large** montre jusqu'où irait le jaune d'une bande.

{% include animations/2024-11-10.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>.                        /* html > body > dl > p, et un point dans p */
<style>
* {                             /* les quatre boîtes */
  + * {                         /* body seulement */
    margin: 25 175;             /* une bande de 50 × 250px */
    font: 27q / 979% a          /* texte de 25,5px, ligne de 249,8px */
  }
  rotate: 60deg;                /* en plus de la rotation du parent */
  border-radius: 1in / 56%;     /* bouts ronds, 25 × 36,4px à l'arrivée */
  background:
    radial-gradient(
      4em,                      /* 64px sur html, 102px sur les autres */
      #EEB850, 156%,            /* jaune : jusqu'à 99,8px, ou 159,2px */
      #924A4A                   /* puis rouge, bord net */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. dl est dans body, p est dans dl, et la balise `<style>` se retrouve dans p, après le point. head et style ne sont pas affichés. Il reste quatre boîtes : html, body, dl et p.

`*` leur donne à toutes les quatre la même rotation, les mêmes coins arrondis et le même fond. Le `+*` imbriqué vise un élément placé juste après un autre. Il n'y a que body : il suit head. body est donc le seul à recevoir les marges. Il reçoit aussi la police, mais dl et p en héritent.

### 2. html peint le disque

Le fond de html va à tout le canevas. `radial-gradient(4em,…)` a une seule longueur, c'est donc un cercle. La police de html fait 16px : le rayon est de 4 × 16 = 64px.

`156%`, seul entre les deux couleurs, est une indication de couleur (*color hint*) : elle dit où tombe le milieu du mélange. 1,56 × 64 = 99,84px. Le rouge n'a pas de position, il va donc à 100 %. C'est avant l'indication, il est donc repoussé à 156 % lui aussi. Le milieu du mélange se retrouve tout au bout : le jaune reste uni jusqu'à 99,84px, et le rouge commence d'un coup.

### 3. body, une bande de 50 × 250px

175px de chaque côté laissent 400 − 2 × 175 = 50px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge peut se passer d'unité, et body remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 25 = 250px.

Cela ne marche que pour body. dl et p prennent la largeur de leur parent, 50px, mais leur hauteur est seulement celle de leur contenu.

### 4. Un point ouvre deux boîtes

`27q` donne une taille de police de 25,51px : 1q est un quart de millimètre, soit 0,945px. La hauteur de ligne en fait 979 %, soit 249,76px. Le point est le seul texte de la page, et il fait une ligne. p a donc 249,76px de haut, dl entoure p, et les deux tombent sur body.

Sans le point, je mesure une hauteur de 0 pour dl et p. Il ne reste que les deux bosses de body, en haut à gauche et en bas à droite.

dl et p ont aussi par défaut des marges de 1em en haut et en bas, soit 25,51px ici. En haut, elles ne poussent rien : dans mon Chrome, les trois boîtes commencent à y = 25. En bas, elles fusionnent avec les 25px de body, et la plus grande gagne. La page fait 300,27px de haut au lieu de 300, et le centre du disque n'est trop bas que de 0,13px.

### 5. Le même dégradé, trop grand pour montrer son bord

Les trois bandes ont le même dégradé que html, mais `em` suit la police :

| | 1em | 4em | 156 % de 4em |
| --- | --- | --- | --- |
| html | 16px | 64px | 99,84px |
| body, dl, p | 25,51px | 102,05px | 159,19px |

Les coins d'une bande sont à √(25² + 125²) = 127,5px de son centre. Le jaune va plus loin que ça, les bandes sont donc entièrement jaunes.

### 6. Des bouts arrondis

Dans `1in/56%`, la première valeur est le rayon horizontal et la deuxième le rayon vertical. `1in` fait 96px, et deux rayons de cette taille ne tiennent pas dans 50px de large. Le navigateur réduit alors tous les rayons dans le même rapport, 50 / 192 = 0,26 :

- à l'horizontale, 96 devient 25px, la moitié de la largeur : il ne reste rien de plat au bout ;
- à la verticale, 56 % de 249,76 font 139,9px, qui deviennent 36,4px.

Chaque bout est donc une demi-ellipse de 50px de large et de 36,4px de haut. Elle commence à 88,5px du centre, à l'intérieur du disque. Les côtés rectilignes des bandes restent cachés dans le jaune.

### 7. 60° de plus à chaque fois

`rotate` s'ajoute d'une boîte à la suivante. Les trois bandes sont posées l'une sur l'autre, elles tournent donc autour du même point. Je le mesure en (200,22 ; 150,01).

| boîte | rotation totale | ce qu'elle dessine |
| --- | --- | --- |
| html | 60° | le disque |
| body | 120° | les bosses en haut à gauche et en bas à droite |
| dl | 180° | les bosses du haut et du bas |
| p | 240° | les bosses en haut à droite et en bas à gauche |

dl a fait un demi-tour, il a donc l'air de nouveau vertical. Entre deux bandes, il y a toujours 60° : trois bandes suffisent pour six bosses.

La rotation de html ne fait pas tourner le canevas. J'ai essayé avec un fond coupé en deux moitiés, rouge et bleue : la coupure reste verticale. Mais elle fait bien tourner tout ce que html contient.

Sur la cible, je mesure :

| | position |
| --- | --- |
| disque | x de 100 à 300, à la hauteur du centre |
| bosse du haut | jusqu'à y = 25 |
| bosse du bas | jusqu'à y = 275 |
| bosses des côtés | de x = 89 à x = 311 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le point donne leur hauteur à dl et p pour un seul caractère. Sans lui (134 caractères), il manque quatre bosses, et 4 036 pixels changent. Avec `*{height:250}` pour les boîtes à l'intérieur de html, à la place du point et de `/979%`, le code prend 143 caractères. 611 pixels changent, tous sur les bords ou sur le point.
- La hauteur de ligne est écrite en %, elle peut donc toucher le nom de la police. Avec `250px a`, le code prend 137 caractères, et 692 pixels changent, sur les bords ou sur le point.
- `font` donne la taille et la hauteur de ligne d'un coup. Avec `font-size:27q;line-height:979%`, la même image prend 151 caractères. Il lui faut un nom, même inventé : sans le `a` (134 caractères), toute la déclaration est ignorée, et 5 668 pixels changent.
- `+*` prend deux caractères de moins que `body`. Avec `body{`, la même image prend 137 caractères. Avec un simple `*{` à la place (134 caractères), dl et p reçoivent aussi les marges de 175px. Ils n'ont plus de largeur, et 4 038 pixels changent.
- Un seul `rotate` suffit pour les trois directions. Sans lui (122 caractères), les trois bandes restent verticales, l'une sur l'autre, et 4 067 pixels changent.
- html peut tourner avec les autres, puisque cela ne se voit pas. Avec `*{rotate:60deg}` imbriqué dans la règle, pour laisser html de côté, le code prend 137 caractères. 642 pixels changent : les bords bougent d'une fraction de pixel, et le point tombe ailleurs.
- dl est là pour sa bande. Sans dl (131 caractères), il manque les bosses en haut à droite et en bas à gauche, et 1 988 pixels changent.
- `4em` marche aux deux échelles. Avec `1q,#EEB850,25vw` (134 caractères), le jaune s'arrête à 100px du centre sur toutes les boîtes. Les six bosses disparaissent, et 5 766 pixels changent.
- La police ne peut pas être beaucoup plus grande : les marges par défaut de dl et p la suivent. Avec `font:1in/260%a` (135 caractères aussi), elles font 96px. La page fait 370,6px de haut, le disque descend, et 16 933 pixels changent.
- L'indication de couleur n'économise rien : `#EEB850 156%` a la même longueur, et donne la même image. Mais il faut une position. Sans `156%` (130 caractères), le jaune fond peu à peu vers le rouge, et 37 081 pixels changent.
- `4em` fixe aussi la forme. Avec `circle,#EEB850 6.24em,#924A4A 0`, la même image prend 142 caractères.
- `1in/56%` compte sur le navigateur pour être réduit. Avec les rayons d'arrivée, `25px/36.42px`, le code prend 140 caractères, et 63 pixels changent, sur les bords.
- Le deuxième rayon donne leur forme aux bosses. Avec `1in` seul (131 caractères), les bouts sont des demi-disques, trop aplatis, et 1 283 pixels changent. Avec `50%` (131 caractères), les bandes sont des ellipses, trop pointues, et 2 827 pixels changent.
- Les règles sont imbriquées. Avec `*+*{` et `*{` écrits côte à côte, la même image prend 136 caractères.
- `979%a` n'a pas besoin d'espace. Avec un espace, la même image prend 136 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le point reste visible : il est noir sur le jaune, autour de (216 ; 164), en bas à droite du centre. Avec `color:#EEB850` en plus dans la règle de body, 13 pixels changent. La cible n'a pas de point à cet endroit.

L'image de la cible est un JPEG, et ses couleurs sont un peu décalées : son fond est surtout `#924a4b`, et son jaune `#edb850`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs du code. 288 pixels diffèrent alors de la cible : 8 sur le point, et 280 sur les bords, à moins de 1px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, les bandes font 384px de large, et 41 771 pixels changent. Avec `px` sur les marges en plus, seuls 917 pixels changent, sur les bords ou autour du point. Le juge de CSS Battle donne 100 % au code officiel.
