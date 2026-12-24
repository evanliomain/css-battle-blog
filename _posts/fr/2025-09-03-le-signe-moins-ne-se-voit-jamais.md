---
title: "Le signe moins ne se voit jamais : un viseur en 123 caractères"
ref: 2025-09-03
permalink: /fr/2025/09/03/le-signe-moins-ne-se-voit-jamais/
description: "Comment un seul dégradé radial et un signe plus-moins géant dessinent les cercles coupés de la cible CSS Battle du 3 septembre 2025."
target: /assets/targets/2025-09-03.png
target_url: https://cssbattle.dev/play/qq0MyvlrWpqzr4uvnfSi
colors: ["#243d83", "#ffffff"]
player: ludvig
chars: 123
score: 723.86
match: 100
code: |
  ±<STYLE>&{color:243D83;margin:-56;font:962q/43%a;background:radial-gradient(1q,#FFF 60px,#243D83 0 25vw,#FFF 0 30vw,#243D83
---

La cible du 3 septembre montre un disque blanc dans un anneau blanc, sur un fond bleu marine. Une large croix, de la couleur du fond, les coupe tous les deux en quatre. Ludvig dessine les cercles avec un seul dégradé, et la croix avec un seul caractère : un `±` géant. Son plus coupe les cercles. Son moins se retrouve sous le canevas, où personne ne le voit.

Les **Couleurs pédagogiques** montrent le caractère et la bande bleue, et la **Vue large** montre où va le moins.

{% include animations/2025-09-03.html lang=page.lang %}

## Le code, aéré

```css
±                         /* le seul texte de la page */
<STYLE>
& {                       /* html */
  color: 243D83;          /* le texte a la couleur du fond */
  margin: -56;            /* html : 512 × 412px */
  font: 962q/43% a;       /* 909px, sur une ligne de 390,9px */
  background: radial-gradient(
    1q,                   /* un cercle */
    #FFF 60px,            /* le disque */
    #243D83 0 25vw,       /* jusqu'à 100px */
    #FFF 0 30vw,          /* l'anneau, jusqu'à 120px */
    #243D83               /* tout le reste */
```

## Comment ça marche

### 1. Un dégradé pour tous les cercles

Le dégradé est sur html, et il va à tout le canevas. Par défaut, un dégradé radial est une ellipse. Avec une seule longueur comme taille, c'est un cercle. `1q` est un quart de millimètre, 0,945px.

Cette taille ne limite pas le dessin, car les couleurs ont leurs propres longueurs :

- blanc jusqu'à 60px ;
- bleu jusqu'à `25vw`, 25 % des 400px du canevas : 100px ;
- blanc jusqu'à `30vw` : 120px ;
- bleu pour tout le reste.

Une couleur ne peut pas commencer avant la fin de la précédente. Un `0` veut donc dire « juste là où la dernière couleur s'arrête », et le bord est net.

Le dernier bleu n'a pas de position. Il prend celle par défaut, 100 % de la taille du dégradé. Ici, cela fait 0,945px, bien avant 120px. Il commence donc à 120px lui aussi, avec un bord net.

### 2. Un caractère pour la croix

`±` est le seul texte de la page. Il a la couleur du fond, il ne se voit donc que là où il couvre du blanc.

`962q` fait 909px. Aucune police ne s'appelle `a` sur mon ordinateur, et mon Chrome prend Times. Avec elle, le plus dépasse du canevas dans les deux sens. Je mesure :

| | x | y |
| --- | --- | --- |
| barre verticale du plus | 171,7 à 233,8 | -17,3 à 345,3 |
| barre horizontale du plus | -27,1 à 431,3 | 136,2 à 194,8 |
| moins | -27,1 à 431,3 | 382,1 à 442 |

Les bouts du plus sont loin des cercles, on ne les voit donc pas. Le moins est 82px sous le canevas.

### 3. La marge déplace le caractère, pas les cercles

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Avec -56px de chaque côté, html fait 400 + 2 × 56 = 512px de large et 300 + 2 × 56 = 412px de haut.

Les quatre marges sont égales, le centre de html reste donc à (200 ; 150), le centre du canevas. Les cercles y restent aussi. Le texte, lui, part du coin en haut à gauche. body a une marge de 8px par défaut, la ligne commence donc à -56 + 8 = -48px, dans les deux sens.

### 4. Une ligne qui tient dans body

Dans mon Chrome, cette police fait une ligne de 1 045px à cette taille. html grandirait avec elle, et le centre des cercles descendrait à y = 474,5.

`43%` donne une ligne de 390,9px de haut. body fait 412 − 2 × 8 = 396px de haut. La ligne tient dedans, et html garde sa hauteur.

Le navigateur centre aussi le caractère sur sa ligne. Ce pourcentage règle donc la hauteur du plus.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| disque | 140 à 260 | 90 à 210 | rayon de 60px |
| anneau | 80 à 320 | 30 à 270 | rayon de 100 à 120px |
| barre verticale de la croix | 178 à 223,6 | sur toute la hauteur | 45,6px d'épaisseur |
| barre horizontale de la croix | sur toute la largeur | 128 à 173,6 | 45,6px d'épaisseur |

La croix cache les points des cercles qui sont juste au-dessus, au-dessous, à gauche et à droite du centre.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Dans les nombres de pixels, je laisse de côté les écarts d'un seul niveau sur 255.

- Un seul caractère dessine toute la croix. Le code sans le `±`, sa couleur, sa marge et sa police prend 83 caractères : la croix en coûte 40.
- Un `+` est aussi un seul caractère, mais la police ne le met pas à la même hauteur. Avec `+` (123 caractères), la barre horizontale est 45,3px plus bas dans mon Chrome, et 8 310 pixels changent.
- Le `±` est écrit tel quel. Avec `&#177`, la même image prend 127 caractères.
- Le texte vient avant `<STYLE>`. Placé après, il faut fermer la règle et la balise, et la même image prend 133 caractères.
- `1q` a deux rôles. Avec `circle` (127 caractères), le dernier bleu ne commence qu'au coin le plus éloigné de html, le blanc s'efface lentement, et 61 576 pixels changent. Il faut alors un `0` à la dernière couleur, et la même image prend 129 caractères.
- Deux positions pour une même couleur, `#243D83 0 25vw`, évitent de la répéter. Avec chaque couleur écrite deux fois, la même image prend 136 caractères.
- `0` remplace la position précédente. Avec toutes les positions écrites en entier, la même image prend 134 caractères. Sans les deux `0` (119 caractères), les couleurs se fondent l'une dans l'autre, et 19 117 pixels changent.
- `25vw` prend un caractère de moins que `100px`, et `30vw` un de moins que `120px`. Chacune de ces deux valeurs donne la même image en 124 caractères.
- `margin:-56` met le caractère en place. Sans elle (112 caractères), la croix se décale de 56px vers le bas et vers la droite, les cercles descendent de 53,4px, et 21 155 pixels changent.
- `font` règle la taille et la hauteur de ligne. Avec `font-size` et `line-height`, la même image prend 139 caractères. Sans le `/43%` (120 caractères), 10 495 pixels changent.
- 43 % est proche de la limite. Avec 44 % (123 caractères), la ligne fait 400px de haut, plus que body. Les cercles descendent de 2px, la croix bouge aussi, et 2 226 pixels changent.
- Après un `%`, pas besoin d'espace avant la police. Avec `.43 a`, la même image prend 124 caractères.
- `&` vise html. Avec `html`, la même image prend 126 caractères. Avec `*` (123 caractères), body reçoit aussi la marge et le dégradé, et 17 897 pixels changent.
- Le mode quirks lit `243D83` comme une couleur et `-56` en pixels. Avec `#243D83`, la même image prend 124 caractères. Avec `-56px`, elle en prend 125. Dans le dégradé, le `#` reste.
- Rien n'est fermé à la fin. Avec `)}</STYLE>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

La croix vient de la police, et celle que prend mon Chrome (version 159 au moment d'écrire) ne convient pas. 4 979 pixels diffèrent de la cible. 4 081 viennent de la croix : avec Times, ses barres font 62,1px et 58,6px d'épaisseur, et pas 45,6. Les 898 autres sont à moins de 1px du bord d'un cercle.

J'ai aussi essayé Times New Roman à la place de `a`. Les barres sont alors trop fines : de x = 176,6 à x = 212,1, et de y = 132,5 à y = 169. 3 365 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, la couleur et la marge sont ignorées, et 49 889 pixels changent. Avec `#243D83` et `-56px`, html reste 5,1px moins haut qu'en mode quirks. Les cercles montent de 2,6px, et 1 675 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
