---
title: "Le rose passe derrière le U : un bloc entaillé et deux disques en 122 caractères"
ref: 2025-12-07
permalink: /fr/2025/12/07/le-rose-passe-derriere-le-u/
description: "Comment la bordure de html, deux points géants et un fond qui quitte body pour le canevas dessinent la cible CSS Battle du 7 décembre 2025."
target: /assets/targets/2025-12-07.png
target_url: https://cssbattle.dev/play/a8STo9oGP1M4QSlJs49M
colors: ["#e3516e", "#511818"]
player: emohdaziz
chars: 122
score: 725.05
match: 100
code: |
  . .<stYle>&{color:511818;border:solid;border-width:0 70 60;margin:25%90;*{background:#e3516e;margin:-168-2;font:356q/35vw"
---

La cible du 7 décembre montre un bloc brun foncé sur un fond rose. Une entaille est creusée au milieu de son bord supérieur : il ressemble à un U large au fond épais. Un disque brun se trouve dans l'entaille, et un autre sous le bloc. Mohamed Ali dessine le bloc avec la bordure de html, et les deux disques sont des points dans une police géante. Le rose est écrit sur body, qui couvre une partie du bloc. Mais ce rose va au canevas, derrière le bloc, et rien n'est caché.

La **Vue large** montre body, plus haut que le canevas. Avec les **Couleurs pédagogiques**, le bloc et les points ont chacun leur couleur.

{% include animations/2025-12-07.html lang=page.lang %}

## Le code, aéré

```css
. .                          /* le texte de body : deux points */
<stYle>
& {                          /* html */
  color: 511818;             /* pour la bordure et le texte */
  border: solid;
  border-width: 0 70 60;     /* rien en haut : un U large */
  margin: 25% 90;            /* 220 × 100px, en (90 ; 100) */
  * {                        /* body */
    background: #e3516e;     /* va à tout le canevas */
    margin: -168 -2;         /* remonte le texte, fixe sa largeur */
    font: 356q/35vw "        /* police de 336,4px, lignes de 140px */
```

## Comment ça marche

### 1. Le texte d'abord

Le code commence par `. .`. Ce texte ouvre body, et la balise `<stYle>` qui le suit se retrouve aussi dans body. Les noms de balises ne tiennent pas compte des majuscules : `<stYle>` est une balise style normale.

`&`, au premier niveau, vise html. Le `*` imbriqué vise tout ce qui est dans html : head, body et style. Seul body est affiché, la règle ne sert donc en pratique qu'à body.

### 2. html est le bloc

Une marge en % se calcule sur la largeur, même en haut. `25%` de 400 font 100px. Le code n'a pas de doctype, la page est donc en mode quirks. Dans ce mode, un nombre sans unité est lu en px, et html remplit la hauteur de la fenêtre, moins ses marges :

- largeur : 400 − 2 × 90 = 220px ;
- hauteur : 300 − 2 × 100 = 100px.

`border-width:0 70 60` donne rien en haut, 70px de chaque côté et 60px en bas. L'intérieur ne fait plus que 220 − 2 × 70 = 80px de large et 100 − 60 = 40px de haut. Il est ouvert en haut : c'est l'entaille.

### 3. body est par-dessus le bloc

L'intérieur de html fait 80 × 40px, et body le remplit. Les marges `-168-2` sont négatives, elles l'agrandissent donc : 80 + 2 × 2 = 84px de large et 40 + 2 × 168 = 376px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 310 | 100 à 200 | 220 × 100px |
| intérieur de html | 160 à 240 | 100 à 140 | 80 × 40px |
| body | 158 à 242 | -68 à 308 | 84 × 376px |

### 4. Le rose passe derrière

body est peint après html. Si le rose restait dans la boîte de body, il couvrirait le milieu du bloc.

Il n'y reste pas. html n'a pas de fond, le navigateur prend donc celui de body et le peint sur tout le canevas. Il n'est plus peint dans body. La bordure de html vient par-dessus, et rien ne la cache.

J'ai vérifié : avec le même rose sur html aussi, body garde son propre fond, et 5 200 pixels du bloc disparaissent. C'est 84 × 100, moins les 80 × 40 de l'entaille.

### 5. Deux points, deux lignes

`356q` font 356 × 96 / 101,6 = 336,4px. Dans mon Chrome, un point fait 84,1px de large à cette taille, et un espace aussi. Sur une seule ligne, `. .` prendrait 252,3px. body en a 84. Le texte est coupé à l'espace, et l'espace lui-même ne prend pas de place.

Chaque ligne fait `35vw` de haut : 35 % de 400, soit 140px. Le deuxième point a le même x que le premier, et il est exactement 140px plus bas. Sur la cible, les centres des deux disques sont aussi à 140px l'un de l'autre.

La première ligne va de y = -68 à 72. La police est bien plus grande que la ligne, le point est donc dessiné sous sa propre ligne, dans l'entaille.

### 6. Une couleur pour trois formes

`border:solid` ne donne pas de couleur. La bordure prend alors la `color` de html, et body hérite de cette même couleur pour son texte.

`511818` n'a pas de `#`. En mode quirks, `color` l'accepte. Le raccourci `background` ne l'accepte pas : là, il faut le `#`.

### 7. Un guillemet seul comme police

Le raccourci `font` a besoin d'un nom de police après la taille. Ici, c'est un `"` seul. Il ouvre une chaîne, et la fin du code la ferme : le nom est vide. Dans mon Chrome, le texte prend alors la police par défaut : `serif` ou `Times` à sa place donne la même image. Dans cette police, un point est rond.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bloc | 90 à 310 | 100 à 200 | 220 × 100px |
| entaille | 160 à 240 | 100 à 140 | 80 × 40px |
| disque du haut | 180 à 220 | 80 à 120 | 40px de large |
| disque du bas | 180 à 220 | 220 à 260 | 40px de large |

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change du tout.

- Une seule `color` sert à la bordure et au texte. Avec la couleur écrite aux deux endroits, `border:solid#511818` et `color:511818` sur body, la même image prend 129 caractères. Avec la couleur dans la bordure seulement, le code fait 116 caractères, mais les disques sont noirs, et 2 278 pixels changent.
- `color` n'a pas besoin de `#` : avec lui, la même image prend 123 caractères. `background` a besoin du sien. Sans lui (121 caractères), le canevas reste blanc, et 99 118 pixels changent.
- L'espace entre les points crée la deuxième ligne. Sans lui (121 caractères), les deux points restent côte à côte, et 1 897 pixels changent.
- `-2` garde body étroit. Avec `margin:-168` (120 caractères), body fait 416px de large, les deux points tiennent sur une ligne, et 2 557 pixels changent. `-168 0` a la même longueur que `-168-2`, mais les deux disques vont 2px plus à droite, et 504 pixels changent.
- `-168` remonte le texte, et empêche aussi les lignes d'étirer html. Avec `0-2` (119 caractères), html doit contenir deux lignes de 140px. Il fait 340px de haut, sa bordure du bas sort du canevas, et 21 919 pixels changent.
- `/35vw` fixe la distance entre les disques. Sans lui (117 caractères), chaque ligne fait 386px de haut, html 496px, et 21 270 pixels changent. `140px` donne la même image en 123 caractères.
- `"` est un nom de police en un caractère. Sans lui (121 caractères), la déclaration `font` est ignorée, le texte garde sa taille par défaut de 16px et se trouve au-dessus du canevas, et 2 292 pixels changent. Avec un nom comme `a`, il faut un espace : 123 caractères pour la même image.
- `font:356q/35vw"` fixe la taille et la hauteur de ligne d'un coup. Avec `font-size:356q;line-height:35vw`, la même image prend 138 caractères.
- Le premier `0` de `border-width:0 70 60` ouvre l'entaille. Avec `60 70` (120 caractères), le haut est fermé, html fait 120px de haut, et 9 728 pixels changent. Un `border-top:0` ajouté après redonne la même image, en 133 caractères.
- `25%90` n'a pas besoin d'espace après le `%`. `100 90` et `25% 90` donnent la même image en 123 caractères. `-168-2` n'en a pas besoin non plus : avec un espace, 123 caractères aussi.
- `&` prend 3 caractères de moins que `html`, et le `*` imbriqué 3 de moins que `body`. Chacun de ces changements, seul, donne la même image en 125 caractères.
- Les marges et les bordures n'ont pas besoin d'unité. Avec `px` partout, la même image prend 133 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>`, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 660 pixels diffèrent de la cible de plus de 8 sur un canal. La cible est un JPEG, et une partie vient de sa compression : un dessin net du bloc et des deux disques de 40px en diffère sur 966 pixels.

Le bloc est au bon endroit. Le reste vient des disques. Dans mon rendu, ils font 37,3px de large au lieu de 40, et leurs centres sont 12,8px plus à droite et 3,6px plus haut. C'est la police qui en décide. Avec `arial` à la place de `"`, ce sont des carrés, et 1 708 pixels changent. L'animation montre les disques là où la cible les place.

La page ne doit pas avoir de doctype. Avec un doctype, mon Chrome ignore les nombres sans unité et la couleur sans `#`. Même en ajoutant `px` et `#`, html ne remplit plus la hauteur : c'est une barre de 220 × 60px sans entaille, et 11 614 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
